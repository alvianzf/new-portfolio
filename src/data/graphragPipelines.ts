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
