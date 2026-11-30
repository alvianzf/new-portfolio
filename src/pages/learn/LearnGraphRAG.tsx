import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { Network } from 'lucide-react';
import Card from '../../components/ui/Card';
import Reveal from '../../components/ui/Reveal';
import HeroAccent from '../../components/ui/HeroAccent';
import IsoPipeline from '../../components/learn/IsoPipeline';
import SEO from '../../components/SEO';
import { INGESTION_STAGES, RETRIEVAL_STAGES, TURBO_STAGES, DATA_STORES, ROLE_ROUTING, TECH_STACK } from '../../data/graphragPipelines';

const DECISIONS = [
  {
    title: 'Two stores, on purpose',
    body: "The graph store and the vector store both hold the same chunks. That duplication looks wasteful until you need one query path that never touches the graph at all — the vector mirror exists specifically so the fast path doesn't pay graph-traversal latency for a question that never needed multi-hop reasoning.",
  },
  {
    title: 'A trust grade is a sort order, not a gate',
    body: 'Every retrieval path accepts a minimum-grade parameter — and every one of them uses it only to order results, never to exclude a low-grade chunk from being retrieved at all. A document being less trustworthy is a reason to rank it lower, not a reason to pretend it does not exist.',
  },
  {
    title: 'Seed wide before you narrow',
    body: 'An early version of the deep-research path seeded narrowly and judged relevance immediately at each hop — which compounded into narrowing onto one or two documents well before traversal was actually done. The fix was a deliberately wide first-stage seed, capped per document, before any hop-by-hop judging begins.',
  },
  {
    title: 'One retry, then cut — never ship a flagged guess',
    body: 'When the fact-checking pass flags part of an answer as unsupported, the system gets exactly one bounded rewrite attempt. Whatever still fails after that is removed from the final text outright. The alternative — shipping the claim next to a disclaimer — was considered and rejected.',
  },
  {
    title: 'A hedge and a hallucination are not the same risk',
    body: 'The fact-checking pass flags each sentence as either a factual claim or "meta-commentary" — a sentence describing the evidence itself ("nothing in the knowledge base addresses this") rather than asserting a fact. Meta-commentary passes regardless of citations, because a statement about the evidence cannot itself be a hallucinated claim. Without this split, the model hedging over sparse coverage was flagged exactly like a real fabrication — same risk bucket for two very different problems.',
  },
  {
    title: 'Two citation renderers for two destinations',
    body: 'An answer rendered live in a chat thread gets inline chips showing each source\'s own title, resolved client-side against the sources actually returned for that turn. An answer saved as a finished document gets numbered superscripts baked into the HTML at save time, with a reference list appended — the live-chat renderer assumes a `sources` array sits next to the text forever; a saved document has to be self-contained the moment it is written.',
  },
  {
    title: '"Searched" and "cited" are different questions',
    body: 'Every retrieval path reports two separate lists: everything the pipeline looked at and kept, and the subset the final answer actually cited. Collapsing these into one list answers neither question well — "what did it even consider" and "what does this answer rest on" matter to different people at different moments.',
  },
  {
    title: 'An evaluated alternative, kept out of production on purpose',
    body: 'A second architecture exists in shadow mode: instead of a fixed seed-then-traverse pipeline, the model gets real search tools and decides turn by turn whether it has enough evidence, with a cheap model running the search/decide loop and only the final write paying for the expensive one. It is evaluated against a held-out question set but not wired into the live path — the fixed pipeline stays the default "until a real shadow-mode evaluation shows this path matches or beats it," by the module\'s own rule, not a vague someday.',
  },
  {
    title: 'A context-free question reuses the pipeline, not a copy of it',
    body: "A separate, target-less Q&A surface — ask the knowledge base something with no specific record attached — runs the exact same retrieval pipeline against a neutral, empty context object, rather than a second implementation. Every \"nothing on file\" branch the main pipeline already handles correctly just does the right thing automatically; the only thing that actually changes is the answer prompt.",
  },
  {
    title: 'A context-free answer needs its own prompt, not just less context',
    body: 'Reusing the main answer prompt for the context-free surface produced client-consultation section headers and framing in a conversation that had no client to confirm anything with. The fix was a dedicated prompt for plain research-assistant prose — proof that "same pipeline, less input" is not the same decision as "same prompt, less input."',
  },
];

export default function LearnGraphRAG() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'GraphRAG: Dual-Path Knowledge Retrieval',
    description:
      'An interactive walkthrough of a production GraphRAG architecture: dual-store ingestion, fast vector lookup, multi-hop graph traversal, and an independent fact-checking pass.',
  };

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <SEO
        title="GraphRAG: Dual-Path Knowledge Retrieval — Learn"
        description="An interactive, isometric walkthrough of a production GraphRAG system: ingestion, dual-store retrieval, and automated fact-checking."
        keywords={['GraphRAG', 'Retrieval Augmented Generation', 'Neo4j', 'pgvector', 'LLM architecture']}
        schema={schema}
      />

      <Container maxWidth="md" sx={{ position: 'relative', pt: { xs: '7rem', md: '9rem' }, pb: { xs: 6, md: 8 } }}>
        <HeroAccent variant="timeline" sx={{ top: '1.5rem', right: '-3rem' }} />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'primary.main', mb: 1.5 }}>
            <Network size={16} />
            <Typography sx={{ fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Learn · System Design
            </Typography>
          </Stack>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.25rem', md: '3rem' }, fontWeight: 800, color: 'text.primary', lineHeight: 1.15, mb: 3 }}>
            GraphRAG: <Box component="span" sx={{ color: 'primary.main' }}>Dual-Path</Box> Knowledge Retrieval
          </Typography>
          <Typography sx={{ fontSize: '1.0625rem', color: 'text.secondary', lineHeight: 1.7, maxWidth: '38rem' }}>
            A walkthrough of a real GraphRAG architecture I built and operate in production — generalized here, with
            the product name and any identifying detail removed. Click through each stage below; the diagram and the
            explanation stay in sync.
          </Typography>
        </motion.div>
      </Container>

      <Container maxWidth="md" sx={{ px: 3, pb: { xs: 8, md: 10 } }}>
        <Stack spacing={{ xs: 6, md: 8 }}>
          <Reveal>
            <Typography sx={{ fontSize: '1.0625rem', color: 'text.secondary', lineHeight: 1.8 }}>
              GraphRAG means grounding an LLM's answers in a knowledge graph instead of — or alongside — plain vector
              search. The system below keeps <strong>both</strong>: every document is written into a graph store for
              deep, multi-hop reasoning, and mirrored into a vector store for a cheap, single-hop lookup when that's
              all a question actually needs. Which path a question takes is a runtime choice, not an architectural
              compromise.
            </Typography>
          </Reveal>

          <Reveal>
            <Typography variant="h4" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' }, fontWeight: 700, color: 'text.primary', mb: 2 }}>
              The stack
            </Typography>
            <Grid container spacing={2}>
              {TECH_STACK.map((s) => (
                <Grid key={s.name} size={{ xs: 12, sm: 6 }}>
                  <Card>
                    <Typography sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5, fontSize: '0.9375rem' }}>{s.name}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>{s.role}</Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Reveal>

          <Reveal>
            <Typography variant="h4" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' }, fontWeight: 700, color: 'text.primary', mb: 1 }}>
              It's never just the question
            </Typography>
            <Typography sx={{ fontSize: '0.9375rem', color: 'text.secondary', lineHeight: 1.7, mb: 3 }}>
              Every retrieval call runs against a context object assembled before anything else happens — not the raw
              question text alone. For a question about a specific record, that means the record's own stored
              fields split by kind (current state, history, recent activity, a catch-all bucket for anything
              recorded before today's categories existed), the latest structured intake data, and the filenames of
              anything already uploaded for it — each field stated explicitly even when empty ("none recorded")
              rather than left out, specifically so the model downstream can tell "checked, nothing there" apart
              from "never looked." A second, more expensive step then pulls the handful of chunks from that
              record's own uploaded documents most relevant to <em>this specific question</em> — split out from the
              cheap context assembly because it costs a real embedding call and needs to know the question first.
              Multi-turn continuity is a deliberately simple stopgap on top of all this: the last several turns of
              conversation get folded in as a text prefix before the question ever reaches retrieval, rather than
              threaded through every function as its own parameter.
            </Typography>
          </Reveal>

          <Reveal>
            <Typography variant="h4" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' }, fontWeight: 700, color: 'text.primary', mb: 1 }}>
              Three data stores, one truth
            </Typography>
            <Typography sx={{ fontSize: '0.9375rem', color: 'text.secondary', lineHeight: 1.7, mb: 3 }}>
              Nothing here is one database with three tables — it's three different storage engines, each earning
              its place for a reason the others can't cover.
            </Typography>
            <Grid container spacing={2}>
              {DATA_STORES.map((s) => (
                <Grid key={s.name} size={{ xs: 12 }}>
                  <Card>
                    <Typography sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>{s.name}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 1 }}>{s.role}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, fontStyle: 'italic' }}>{s.why}</Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Reveal>

          <Reveal>
            <IsoPipeline
              title="Ingestion"
              subtitle="How a document becomes queryable — click a stage, or press play."
              stages={INGESTION_STAGES}
            />
          </Reveal>

          <Reveal>
            <IsoPipeline
              title="Retrieval & Reasoning"
              subtitle="How a question becomes a cited, fact-checked answer — the default path."
              stages={RETRIEVAL_STAGES}
            />
          </Reveal>

          <Reveal>
            <IsoPipeline
              title="Turbo Mode"
              subtitle="An opt-in third path that inverts the order entirely: draft first, retrieve to verify."
              stages={TURBO_STAGES}
            />
          </Reveal>

          <Reveal>
            <Typography variant="h4" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' }, fontWeight: 700, color: 'text.primary', mb: 1 }}>
              Six roles, two cost tiers
            </Typography>
            <Typography sx={{ fontSize: '0.9375rem', color: 'text.secondary', lineHeight: 1.7, mb: 3 }}>
              Every AI call in the system is made on behalf of a named role, not a hardcoded model string — and
              each role is deliberately routed to a model tier based on how much its output quality matters versus
              how often it runs.
            </Typography>
            <Card>
              <Box sx={{ overflowX: 'auto' }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700, color: 'text.primary' }}>Role</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: 'text.primary' }}>Model tier</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: 'text.primary' }}>Why</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {ROLE_ROUTING.map((r) => (
                      <TableRow key={r.role}>
                        <TableCell sx={{ fontWeight: 600, color: 'text.primary', whiteSpace: 'nowrap' }}>{r.role}</TableCell>
                        <TableCell sx={{ color: 'primary.main', whiteSpace: 'nowrap' }}>{r.tier}</TableCell>
                        <TableCell sx={{ color: 'text.secondary' }}>{r.why}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            </Card>
          </Reveal>

          <Reveal>
            <Typography variant="h4" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' }, fontWeight: 700, color: 'text.primary', mb: 3 }}>
              Design decisions worth knowing
            </Typography>
            <Stack spacing={2}>
              {DECISIONS.map((d) => (
                <Card key={d.title}>
                  <Typography sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>{d.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>{d.body}</Typography>
                </Card>
              ))}
            </Stack>
          </Reveal>
        </Stack>
      </Container>
    </Box>
  );
}
