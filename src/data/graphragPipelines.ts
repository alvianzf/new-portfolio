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
  },
  {
    id: 'chunk',
    label: 'Chunking',
    color: '#b45309',
    description:
      "The document is split into passages. Before that runs, any line repeated verbatim across a third or more of a multi-page source's pages — headers, footers, copyright lines — is stripped first. A real benchmark once showed chunks from a slide deck diluted by a copyright line repeated on every slide, eating into each chunk's size budget.",
  },
  {
    id: 'read',
    label: 'Classify',
    color: '#166534',
    description:
      "A fast model reads a sampled slice of the document — beginning, middle, and end, not just the intro — and returns a structured source card: title, summary, topics, a suggested trust grade, a document type. Marketing or administrative material is explicitly down-graded and stripped of any domain-specific tag an eager model might hallucinate onto it.",
  },
  {
    id: 'embed',
    label: 'Embed',
    color: '#1d4ed8',
    description:
      "Every chunk is embedded once. The text actually embedded isn't quite the stored text — the source filename is prepended first, so a chunk that never repeats its own subject matter by name still has something to anchor its embedding on. Embedding is the one step allowed to fail the whole ingest: a document with no embeddings is invisible to fast search entirely.",
  },
  {
    id: 'extract',
    label: 'Extract Graph',
    color: '#7c3aed',
    description:
      "A separate pass runs once per passage, concurrently, extracting typed entities and the relationships between them. This step is additive and best-effort — one passage's extraction failing never discards another passage's already-extracted entities, and never aborts the whole document.",
  },
  {
    id: 'write',
    label: 'Write Graph',
    color: '#be185d',
    description:
      'One write lands the document, its chunks, and every extracted entity/relationship into the graph store together, keyed by content hash for idempotency — re-ingesting the same content again is always a no-op, never a duplicate graph.',
  },
  {
    id: 'mirror',
    label: 'Mirror to Vector Store',
    color: '#0f766e',
    description:
      "Immediately after the graph write, the same chunk text, embeddings, and metadata are copied into a separate vector-search table under matching ids. The duplication is deliberate: it lets a fast lookup skip the graph store entirely, rather than adding latency by querying it with a shortcut.",
  },
];

export const TURBO_STAGES: PipelineStage[] = [
  {
    id: 'titles',
    label: 'List Titles Only',
    color: '#64748b',
    description:
      'An opt-in third mode inverts the whole order: every other mode retrieves first, then grounds an answer in what it found. Turbo starts from document titles only — no content, no embeddings — filtered by the same access rules as everything else, but deliberately not trust-graded: a bare title has nothing to grade in the first place.',
  },
  {
    id: 'draft',
    label: 'Draft Blind',
    color: '#b45309',
    description:
      "The model drafts an answer from general knowledge, given only those titles as light context — explicitly told it has not read the documents. The draft is forbidden from using citation markers at all: nothing has been retrieved yet, so any citation would be fabricated by construction.",
  },
  {
    id: 'verify',
    label: 'Verify After the Fact',
    color: '#1d4ed8',
    description:
      'Only after the draft exists does a real search run — the fast vector-plus-keyword lookup, using the draft text itself as the query. This is the inversion: verification happens after the claim, not before it.',
  },
  {
    id: 'disclose',
    label: 'Disclose, Never Delete',
    color: '#be185d',
    description:
      "The same independent fact-checking pass runs against the fresh evidence, but its output is treated completely differently here: nothing gets stripped. Turbo's whole point is a fast answer that may go beyond the knowledge base — verification exists to disclose what is and isn't confirmed, not to cut the answer down to only what matches.",
  },
];

export const RETRIEVAL_STAGES: PipelineStage[] = [
  {
    id: 'question',
    label: 'Question',
    color: '#64748b',
    description:
      "A user asks a question. Before anything else runs, it's checked for the bare minimum — non-empty, a valid target — so nothing downstream burns an AI call on an empty or malformed request.",
  },
  {
    id: 'mode',
    label: 'Pick a Mode',
    color: '#b45309',
    description:
      'The caller picks one of two retrieval paths per question: a fast single-hop vector lookup, or a deeper multi-hop graph traversal. Neither mode is a fallback for the other — they are deliberately different trade-offs between latency and recall, chosen per question.',
  },
  {
    id: 'fast',
    label: 'Vector + Keyword Search',
    color: '#1d4ed8',
    description:
      "The fast path embeds the question two ways — the raw wording and an LLM-reformed paraphrase — and runs a plain keyword search alongside both, merging all three result sets. The paraphrase alone isn't enough: it can drift from how the source material is actually worded, and a pure embedding search can miss an exact term — a drug name, an error code, an acronym — it never locks onto precisely.",
  },
  {
    id: 'traverse',
    label: 'Graph Traversal',
    color: '#7c3aed',
    description:
      'The deep path starts from a deliberately wide, capped seed across many documents, takes one unjudged structural hop outward, then judges relevance in a single batched call before narrowing. From there it walks hop by hop, judging each new neighbor against the original question plus everything already gathered — not just its immediate parent — and stops once nothing new and relevant is left to explore.',
  },
  {
    id: 'reason',
    label: 'Reason',
    color: '#166534',
    description:
      'A model drafts the actual answer, required to cite the specific passage or entity behind every claim inline. It may draw a reasonable inference by combining two stated facts, but it may never state a new fact, value, or finding that no passage actually gives.',
  },
  {
    id: 'check',
    label: 'Fact-Check',
    color: '#be185d',
    description:
      'A second, independent pass splits the draft answer into individual sentences and judges each one against every piece of retrieved evidence at once. A sentence that merely describes the evidence ("nothing in the library addresses this") is tagged separately from one making a real factual claim, so a hedge and a hallucination never share the same risk bucket.',
  },
  {
    id: 'answer',
    label: 'Final Answer',
    color: '#0f766e',
    description:
      "Any sentence that failed the check gets one bounded retry — rewritten and re-verified — and whatever still doesn't hold up after that is cut from the final text entirely. An unsupported claim never ships in the answer alongside a warning; it's simply removed.",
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
