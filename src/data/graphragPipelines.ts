import type { PipelineStage } from '../components/learn/IsoPipeline';

// Generalized from a production GraphRAG system — stripped of the
// product name, company, and any client-identifying detail. The
// architecture and the reasoning behind it are real; nothing here names
// what it was built for.

export const INGESTION_STAGES: PipelineStage[] = [
  {
    id: 'dedup',
    label: 'Duplicate Check',
    color: '#64748b',
    description:
      "Before any AI call runs, the document's text is hashed and checked against everything already ingested. An exact duplicate is rejected immediately — a generative re-summarization of the same content would get a different title, summary, and grade every time, making near-duplicates nearly impossible to spot later.",
    codeLang: 'python',
    code: `def content_hash(pages: list[str]) -> str:
    return hashlib.sha256("\\n".join(pages).encode()).hexdigest()

existing = store.find_by_hash(content_hash(pages))
if existing:
    raise DuplicateDocument(existing.id)  # 409, no LLM call spent`,
  },
  {
    id: 'chunk',
    label: 'Chunking',
    color: '#b45309',
    description:
      "The document is split into passages. Before that runs, any line repeated verbatim across a third or more of a multi-page source's pages — headers, footers, copyright lines — is stripped first. A real benchmark once showed chunks from a slide deck diluted by a copyright line repeated on every slide, eating into each chunk's size budget.",
    codeLang: 'python',
    code: `def chunk_pages(pages: list[str], size=800, overlap=100) -> list[str]:
    text = strip_repeated_boilerplate(pages)  # drop lines on 1/3+ of pages
    return [
        text[i : i + size]
        for i in range(0, len(text), size - overlap)
    ]`,
  },
  {
    id: 'read',
    label: 'Classify',
    color: '#166534',
    description:
      "A fast model reads a sampled slice of the document — beginning, middle, and end, not just the intro — and returns a structured source card: title, summary, topics, a suggested trust grade, a document type. Marketing or administrative material is explicitly down-graded and stripped of any domain-specific tag an eager model might hallucinate onto it.",
    codeLang: 'python',
    code: `card = client(Role.READER).chat_json(
    system=READER_SYSTEM,
    user=sample_text(pages),       # beginning + middle + end
    schema=SourceCard,              # title, summary, topics, grade, doc_type
)
if card.doc_type in ("marketing", "administrative"):
    card.topics -= DISALLOWED_CLINICAL_TAGS
    card.grade = min(card.grade, 3)`,
  },
  {
    id: 'embed',
    label: 'Embed',
    color: '#1d4ed8',
    description:
      "Every chunk is embedded once. The text actually embedded isn't quite the stored text — the source filename is prepended first, so a chunk that never repeats its own subject matter by name still has something to anchor its embedding on. Embedding is the one step allowed to fail the whole ingest: a document with no embeddings is invisible to fast search entirely.",
    codeLang: 'python',
    code: `# the filename anchors the embedding without costing an LLM call
embed_text = f"{clean_filename}\\n\\n{chunk.text}"
vectors = client(Role.EMBEDDER).embed([embed_text for chunk in chunks])
# chunk.text itself — unanchored — is what gets stored and displayed`,
  },
  {
    id: 'extract',
    label: 'Extract Graph',
    color: '#7c3aed',
    description:
      "A separate pass runs once per passage, concurrently, extracting typed entities and the relationships between them. This step is additive and best-effort — one passage's extraction failing never discards another passage's already-extracted entities, and never aborts the whole document.",
    codeLang: 'python',
    code: `with ThreadPoolExecutor(max_workers=8) as pool:
    futures = {pool.submit(extract_graph, p): p for p in passages}
    for future in as_completed(futures):
        try:
            entities, relationships = future.result()
            all_entities += entities
        except Exception:
            log.warning("extraction failed for one passage, continuing")`,
  },
  {
    id: 'write',
    label: 'Write Graph',
    color: '#be185d',
    description:
      'One write lands the document, its chunks, and every extracted entity/relationship into the graph store together, keyed by content hash for idempotency — re-ingesting the same content again is always a no-op, never a duplicate graph.',
    codeLang: 'cypher',
    code: `MERGE (d:Document {id: $doc_id})
SET d.title = $title, d.grade = $grade, d.hash = $content_hash
WITH d
UNWIND $chunks AS c
  MERGE (ch:Chunk {id: c.id})-[:HAS_CHUNK]-(d)
  SET ch.text = c.text
  WITH ch, c
  UNWIND c.entities AS e
    MERGE (en:Entity {name: e.name, type: e.type})
    MERGE (ch)-[:MENTIONS]->(en)`,
  },
  {
    id: 'mirror',
    label: 'Mirror to Vector Store',
    color: '#0f766e',
    description:
      "Immediately after the graph write, the same chunk text, embeddings, and metadata are copied into a separate vector-search table under matching ids. The duplication is deliberate: it lets a fast lookup skip the graph store entirely, rather than adding latency by querying it with a shortcut.",
    codeLang: 'sql',
    code: `INSERT INTO chunk_embeddings (id, document_id, text, embedding, grade)
VALUES ($1, $2, $3, $4, $5)
ON CONFLICT (id) DO UPDATE SET embedding = EXCLUDED.embedding;
-- wrapped in its own try/except: a mirror failure is logged, never raised —
-- the graph write already succeeded and is the source of truth`,
  },
];

export const TURBO_STAGES: PipelineStage[] = [
  {
    id: 'titles',
    label: 'List Titles Only',
    color: '#64748b',
    description:
      'An opt-in third mode inverts the whole order: every other mode retrieves first, then grounds an answer in what it found. Turbo starts from document titles only — no content, no embeddings — filtered by the same access rules as everything else, but deliberately not trust-graded: a bare title has nothing to grade in the first place.',
    codeLang: 'python',
    code: `titles = store.catalogue(min_grade=1)  # titles only — every one, no grading
# NOT store.catalogue(min_grade) — that line was the bug: it excluded
# low-grade titles from a list that has no content to grade in the first place`,
  },
  {
    id: 'draft',
    label: 'Draft Blind',
    color: '#b45309',
    description:
      "The model drafts an answer from general knowledge, given only those titles as light context — explicitly told it has not read the documents. The draft is forbidden from using citation markers at all: nothing has been retrieved yet, so any citation would be fabricated by construction.",
    codeLang: 'python',
    code: `draft = reasoner.draft_answer_streaming(
    question=question,
    known_titles=titles,          # "you have NOT read these documents"
    system=TURBO_DRAFT_SYSTEM,    # forbids [1]/[2] markers entirely
)`,
  },
  {
    id: 'verify',
    label: 'Verify After the Fact',
    color: '#1d4ed8',
    description:
      'Only after the draft exists does a real search run — the fast vector-plus-keyword lookup, using the draft text itself as the query. This is the inversion: verification happens after the claim, not before it.',
    codeLang: 'python',
    code: `# the draft text IS the query — no query-forming round-trip needed,
# there's already real text to search with
evidence = general_lookup.lookup(query=draft.text, context=neutral_context)`,
  },
  {
    id: 'disclose',
    label: 'Disclose, Never Delete',
    color: '#be185d',
    description:
      "The same independent fact-checking pass runs against the fresh evidence, but its output is treated completely differently here: nothing gets stripped. Turbo's whole point is a fast answer that may go beyond the knowledge base — verification exists to disclose what is and isn't confirmed, not to cut the answer down to only what matches.",
    codeLang: 'python',
    code: `verdict = llm_checker.check(draft, evidence) if evidence else WEAK_NO_EVIDENCE
result["check"] = verdict              # unsupported list ships to the frontend
result["answer"] = draft.text          # ...but the answer text stays whole
# turbo is the one mode that never calls _strip_unsupported()`,
  },
];

export const RETRIEVAL_STAGES: PipelineStage[] = [
  {
    id: 'question',
    label: 'Question',
    color: '#64748b',
    description:
      "A user asks a question. Before anything else runs, it's checked for the bare minimum — non-empty, a valid target — so nothing downstream burns an AI call on an empty or malformed request.",
    codeLang: 'python',
    code: `@app.post("/consult")
async def consult(body: ConsultRequest):
    if not body.question.strip():
        raise HTTPException(400, "question required")
    # ...streams agent_start/agent_done/answer_delta/result as SSE`,
  },
  {
    id: 'mode',
    label: 'Pick a Mode',
    color: '#b45309',
    description:
      'The caller picks one of two retrieval paths per question: a fast single-hop vector lookup, or a deeper multi-hop graph traversal. Neither mode is a fallback for the other — they are deliberately different trade-offs between latency and recall, chosen per question.',
    codeLang: 'python',
    code: `retrieve = {
    "general_lookup": general_lookup.lookup,
    "deep_research": two_stage_discover,
}[body.retrieval_mode]
result = await retrieve(question, context)`,
  },
  {
    id: 'fast',
    label: 'Vector + Keyword Search',
    color: '#1d4ed8',
    description:
      "The fast path embeds the question two ways — the raw wording and an LLM-reformed paraphrase — and runs a plain keyword search alongside both, merging all three result sets. The paraphrase alone isn't enough: it can drift from how the source material is actually worded, and a pure embedding search can miss an exact term — a drug name, an error code, an acronym — it never locks onto precisely.",
    codeLang: 'sql',
    code: `-- vector similarity (run twice: raw question, and a reformed paraphrase)
SELECT id, text, 1 - (embedding <=> $1) AS score
FROM chunk_embeddings ORDER BY embedding <=> $1 LIMIT 20;

-- full-text, for the exact term a vector search can miss
SELECT id, text, ts_rank(text_fts, plainto_tsquery($2)) AS score
FROM chunk_embeddings
WHERE text_fts @@ plainto_tsquery($2)
ORDER BY score DESC LIMIT 20;`,
  },
  {
    id: 'traverse',
    label: 'Graph Traversal',
    color: '#7c3aed',
    description:
      'The deep path starts from a deliberately wide, capped seed across many documents, takes one unjudged structural hop outward, then judges relevance in a single batched call before narrowing. From there it walks hop by hop, judging each new neighbor against the original question plus everything already gathered — not just its immediate parent — and stops once nothing new and relevant is left to explore.',
    codeLang: 'cypher',
    code: `MATCH (seed:Chunk)-[:MENTIONS]->(e:Entity)<-[:MENTIONS]-(neighbor:Chunk)
WHERE seed.id IN $frontier AND NOT neighbor.id IN $visited
RETURN DISTINCT neighbor
// one Cypher call per hop; the LLM judges the whole batch of neighbors
// against (question + everything gathered so far), not just this hop`,
  },
  {
    id: 'reason',
    label: 'Reason',
    color: '#166534',
    description:
      'A model drafts the actual answer, required to cite the specific passage or entity behind every claim inline. It may draw a reasonable inference by combining two stated facts, but it may never state a new fact, value, or finding that no passage actually gives.',
    codeLang: 'text',
    code: `SYSTEM: Answer only from the evidence below. Cite every claim as [n].
A reasonable inference across two passages is allowed; a new fact is not.
If nothing supports an answer, say so in one short sentence.

EVIDENCE:
[1] {chunk_1.text}
[2] {chunk_2.text}

QUESTION: {question}`,
  },
  {
    id: 'check',
    label: 'Fact-Check',
    color: '#be185d',
    description:
      'A second, independent pass splits the draft answer into individual sentences and judges each one against every piece of retrieved evidence at once. A sentence that merely describes the evidence ("nothing in the library addresses this") is tagged separately from one making a real factual claim, so a hedge and a hallucination never share the same risk bucket.',
    codeLang: 'json',
    code: `{
  "sentence": "Patients on this medication should have levels checked monthly.",
  "verdict": "supported",
  "supporting_evidence_indices": [2, 5],
  "meta_commentary": false
}`,
  },
  {
    id: 'answer',
    label: 'Final Answer',
    color: '#0f766e',
    description:
      "Any sentence that failed the check gets one bounded retry — rewritten and re-verified — and whatever still doesn't hold up after that is cut from the final text entirely. An unsupported claim never ships in the answer alongside a warning; it's simply removed.",
    codeLang: 'python',
    code: `if verdict.status == "weak":
    draft = reasoner.answer(question, must_fix=verdict.unsupported)
    verdict = llm_checker.check(draft, evidence)   # one retry, never more
final_text = strip_unsupported(draft.text, verdict.still_unsupported)`,
  },
];

export interface DataStore {
  name: string;
  role: string;
  why: string;
}

export const DATA_STORES: DataStore[] = [
  {
    name: 'Relational store',
    role: 'Accounts, settings, access grants — everything every part of the system needs regardless of which knowledge-base document it touches.',
    why: "Split by database schema per tenant, not by a tenant-id column on shared tables. A query that never explicitly switches schema simply cannot see another tenant's rows — enforced by the database itself, not by an application-level WHERE clause a missing filter could silently defeat. This was a direct response to a real cross-tenant data leak in an earlier design.",
  },
  {
    name: 'Graph store',
    role: 'The knowledge-base graph: documents, chunks, and the typed entities/relationships extracted from them at ingest time.',
    why: 'The substrate for deep multi-hop reasoning — a question can be answered by walking from one entity to a related one several hops away, something a single similarity search cannot express. Also backs an admin-facing graph view of the whole knowledge base.',
  },
  {
    name: 'Vector store',
    role: 'A duplicate of every chunk the graph store already has — same id, text, embedding, trust grade — written immediately after the graph write, not derived from it later.',
    why: "The duplication is the entire point: a fast lookup can hit this store alone and skip the graph store's traversal latency completely, rather than adding latency by querying the graph with a shortcut. Two stores, one piece of truth.",
  },
];

export interface RoleRoute {
  role: string;
  tier: string;
  why: string;
}

export const ROLE_ROUTING: RoleRoute[] = [
  { role: 'Reasoner', tier: 'Highest-quality model', why: "The final, user-facing answer — quality matters most, it's the one thing a user actually reads." },
  { role: 'Checker', tier: 'High-quality model', why: 'LLM-as-judge anti-hallucination pass — needs real judgment, but runs once per answer (batched), not once per passage.' },
  { role: 'Reader', tier: 'High-quality model', why: 'Per-source summary and trust grade at ingest time — same quality-sensitive, low-volume reasoning as the Checker.' },
  { role: 'Graph Builder', tier: 'Fast, low-cost model', why: 'Per-passage entity extraction, fanned out across every passage of every document — speed and cost matter more than peak quality here.' },
  { role: 'Answer Engine', tier: 'Fast, low-cost model', why: 'Per-hop relevance judging during graph traversal, also fanned out across many candidates per question — same reasoning as Graph Builder.' },
  { role: 'Embedder', tier: 'Dedicated embeddings model', why: 'Always pinned to whichever provider actually serves embeddings — the chat-model provider toggle does not apply here, since not every provider offers an embeddings API at all.' },
];

export interface StackItem {
  name: string;
  role: string;
}

export const TECH_STACK: StackItem[] = [
  { name: 'Python + FastAPI', role: 'HTTP API, streamed over Server-Sent Events for live answer tokens and per-agent progress' },
  { name: 'Neo4j (Cypher)', role: 'The knowledge graph — documents, chunks, typed entities and relationships' },
  { name: 'PostgreSQL + pgvector', role: 'Relational data plus the vector-mirror table for fast single-hop lookup' },
  { name: 'Two OpenAI-compatible LLM providers', role: 'Swappable behind one client interface, routed per role — not hardcoded to one vendor' },
  { name: 'ThreadPoolExecutor', role: 'Concurrent per-passage graph extraction and per-hop relevance judging' },
  { name: 'SvelteKit', role: 'The frontend — consumes the SSE stream and renders citation chips as they resolve' },
];
