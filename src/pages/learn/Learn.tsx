import { motion } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ArrowRight, Network, Database } from 'lucide-react';
import Card from '../../components/ui/Card';
import Reveal from '../../components/ui/Reveal';
import HeroAccent from '../../components/ui/HeroAccent';
import SEO from '../../components/SEO';

const RESOURCES = [
  {
    to: '/learn/graphrag',
    icon: Network,
    title: 'GraphRAG: Dual-Path Knowledge Retrieval',
    description:
      'An interactive, isometric walkthrough of a production GraphRAG system — dual-store ingestion, fast vector lookup, multi-hop graph traversal, and an independent fact-checking pass.',
    tags: ['System Design', 'LLMs', 'Neo4j'],
  },
  {
    to: '/learn/postgresql-handbook',
    icon: Database,
    title: 'RevoShop Database Handbook',
    description:
      'A book on PostgreSQL and API design, built around one running example: schema design, transactions, JOINs, locking, Row Level Security, and migrations.',
    tags: ['PostgreSQL', 'SQL', 'API Design'],
  },
];

export default function Learn() {
  return (
    <Box sx={{ minHeight: '100vh' }}>
      <SEO
        title="Learn"
        description="Interactive, educational deep dives into real systems I've built — GraphRAG architecture, PostgreSQL and API design."
        keywords={['Learn', 'GraphRAG', 'PostgreSQL', 'System Design', 'Educational Resources']}
      />

      <Container maxWidth="md" sx={{ position: 'relative', pt: { xs: '7rem', md: '9rem' }, pb: { xs: 6, md: 8 } }}>
        <HeroAccent variant="flame" sx={{ top: '1.5rem', right: '-3rem' }} />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'primary.main', mb: 1.5 }}>
            <Typography sx={{ fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Resources · Learn
            </Typography>
          </Stack>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.25rem', md: '3rem' }, fontWeight: 800, color: 'text.primary', lineHeight: 1.15, mb: 3 }}>
            Things I've Built, <Box component="span" sx={{ color: 'primary.main' }}>Explained</Box>
          </Typography>
          <Typography sx={{ fontSize: '1.0625rem', color: 'text.secondary', lineHeight: 1.7, maxWidth: '38rem' }}>
            Interactive, click-through breakdowns of real systems — not slideware. Pick one below.
          </Typography>
        </motion.div>
      </Container>

      <Container maxWidth="md" sx={{ px: 3, pb: { xs: 10, md: 14 } }}>
        <Grid container spacing={3}>
          {RESOURCES.map((r) => (
            <Grid key={r.to} size={{ xs: 12 }}>
              <Reveal>
                <Box component={RouterLink} to={r.to} sx={{ textDecoration: 'none', display: 'block' }}>
                  <Card>
                    <Stack direction="row" spacing={2.5} alignItems="flex-start">
                      <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'action.hover', color: 'primary.main', display: 'flex', flexShrink: 0 }}>
                        <r.icon size={24} />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ fontWeight: 700, fontSize: '1.125rem', color: 'text.primary', mb: 0.75 }}>
                          {r.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 1.5 }}>
                          {r.description}
                        </Typography>
                        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', rowGap: 1 }}>
                          {r.tags.map((tag) => (
                            <Box
                              key={tag}
                              sx={{ px: 1.25, py: 0.25, borderRadius: 999, fontSize: '0.75rem', fontWeight: 600, bgcolor: 'action.hover', color: 'text.secondary' }}
                            >
                              {tag}
                            </Box>
                          ))}
                        </Stack>
                      </Box>
                      <ArrowRight size={20} style={{ flexShrink: 0, marginTop: 4 }} color="var(--accent-primary)" />
                    </Stack>
                  </Card>
                </Box>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
