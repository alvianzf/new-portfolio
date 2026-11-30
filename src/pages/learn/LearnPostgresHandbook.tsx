import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import CircularProgress from '@mui/material/CircularProgress';
import { Database, Download, BookOpen } from 'lucide-react';
import Card from '../../components/ui/Card';
import HeroAccent from '../../components/ui/HeroAccent';
import SEO from '../../components/SEO';
import { fetchHandbook, type HandbookChapter, type HandbookBlock } from '../../lib/handbookApi';
import SchemaDiagram from '../../components/learn/SchemaDiagram';
import HandbookExercise from '../../components/learn/HandbookExercise';
import { findExercise } from '../../data/handbookExercises';

const PDF_PATH = '/revoshop-database-handbook.pdf';

function Block({ block }: { block: HandbookBlock }) {
  switch (block.type) {
    case 'label':
      return (
        <Typography
          sx={{ mt: 3, mb: 1, fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em', color: 'primary.main' }}
        >
          {block.text}
        </Typography>
      );
    case 'code':
      return (
        <Box
          component="pre"
          sx={{
            m: 0,
            mb: 2.5,
            p: 2,
            borderRadius: 1.5,
            bgcolor: '#1a1a1a',
            color: '#e5e5e5',
            fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
            fontSize: '0.8125rem',
            lineHeight: 1.7,
            overflowX: 'auto',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
          }}
        >
          {block.text}
        </Box>
      );
    case 'error':
      return (
        <Box
          component="pre"
          sx={{
            m: 0,
            mb: 2.5,
            p: 2,
            borderRadius: 1.5,
            bgcolor: (theme) => (theme.palette.mode === 'dark' ? 'rgba(220, 38, 38, 0.1)' : '#fef2f2'),
            borderLeft: '3px solid',
            borderColor: '#dc2626',
            color: 'text.primary',
            fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
            fontSize: '0.8125rem',
            lineHeight: 1.7,
            overflowX: 'auto',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
          }}
        >
          {block.text}
        </Box>
      );
    case 'answer':
      return (
        <Box
          sx={{
            mb: 2.5,
            p: 2,
            borderRadius: 1.5,
            bgcolor: 'action.hover',
            border: '1px dashed',
            borderColor: 'divider',
          }}
        >
          <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
            {block.text}
          </Typography>
        </Box>
      );
    case 'table': {
      let parsed: { headers: string[]; rows: string[][] } | null = null;
      try {
        parsed = JSON.parse(block.text);
      } catch {
        return null;
      }
      if (!parsed) return null;
      return (
        <Box sx={{ mb: 2.5, overflowX: 'auto', border: '1px solid', borderColor: 'divider', borderRadius: 1.5 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                {parsed.headers.map((h, i) => (
                  <TableCell key={i} sx={{ fontWeight: 700, color: 'text.primary', fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace', fontSize: '0.8125rem', whiteSpace: 'nowrap' }}>
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {parsed.rows.map((row, i) => (
                <TableRow key={i}>
                  {row.map((cell, j) => (
                    <TableCell key={j} sx={{ color: 'text.secondary', fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace', fontSize: '0.8125rem', whiteSpace: 'nowrap' }}>
                      {cell}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      );
    }
    case 'prose':
    default:
      return (
        <Typography sx={{ mb: 2, fontSize: '0.9375rem', color: 'text.secondary', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
          {block.text}
        </Typography>
      );
  }
}

export default function LearnPostgresHandbook() {
  const [chapters, setChapters] = useState<HandbookChapter[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [selected, setSelected] = useState(0);
  const readerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetchHandbook()
      .then((data) => { if (!cancelled) setChapters(data); })
      .catch(() => { if (!cancelled) setLoadError(true); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    readerRef.current?.scrollTo(0, 0);
  }, [selected]);

  const grouped = useMemo(() => {
    if (!chapters) return [];
    const parts: { part: string; items: { chapter: HandbookChapter; index: number }[] }[] = [];
    chapters.forEach((chapter, index) => {
      let group = parts.find((p) => p.part === chapter.part);
      if (!group) {
        group = { part: chapter.part, items: [] };
        parts.push(group);
      }
      group.items.push({ chapter, index });
    });
    return parts;
  }, [chapters]);

  const active = chapters?.[selected];
  const exercise = active ? findExercise(active.number) : undefined;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: 'RevoShop Database Handbook',
    description: 'A PostgreSQL and API design handbook built around one running example: a schema for users, products, orders, and order items.',
    author: { '@type': 'Person', name: 'Alvian Zachry Faturrahman' },
  };

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <SEO
        title="RevoShop Database Handbook — Learn"
        description="A PostgreSQL and API design handbook: schema design, transactions, JOINs, locking, Row Level Security, and migrations, built around one running example."
        keywords={['PostgreSQL', 'Database Design', 'SQL', 'Row Level Security', 'API Design']}
        schema={schema}
      />

      <Container maxWidth="md" sx={{ position: 'relative', pt: { xs: '7rem', md: '9rem' }, pb: { xs: 5, md: 6 } }}>
        <HeroAccent variant="brackets" sx={{ top: '1.5rem', right: '-3rem' }} />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'primary.main', mb: 1.5 }}>
            <Database size={16} />
            <Typography sx={{ fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Learn · Database Design
            </Typography>
          </Stack>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.25rem', md: '3rem' }, fontWeight: 800, color: 'text.primary', lineHeight: 1.15, mb: 3 }}>
            RevoShop <Box component="span" sx={{ color: 'primary.main' }}>Database Handbook</Box>
          </Typography>
          <Typography sx={{ fontSize: '1.0625rem', color: 'text.secondary', lineHeight: 1.7, maxWidth: '38rem', mb: 3 }}>
            A book I wrote on PostgreSQL and API design — built around one running example (a schema for users,
            products, orders, and order items) from first query to production: transactions, JOINs, locking,
            connection pools, Row Level Security, migrations, and a capstone API. Read a chapter below, or
            download the full handbook.
          </Typography>
          <Button
            href={PDF_PATH}
            download
            variant="contained"
            size="large"
            startIcon={<Download size={18} />}
            sx={{ px: 3, py: 1.25, borderRadius: 1.5, fontWeight: 600 }}
          >
            Download Full Handbook (PDF)
          </Button>
        </motion.div>
      </Container>

      <Container maxWidth="lg" sx={{ px: 3, pb: { xs: 8, md: 10 } }}>
        {loadError && (
          <Card>
            <Typography sx={{ color: 'text.secondary' }}>
              Couldn't load the handbook text right now — you can still{' '}
              <Box component="a" href={PDF_PATH} download sx={{ color: 'primary.main', fontWeight: 600 }}>download the PDF</Box> directly.
            </Typography>
          </Card>
        )}

        {!loadError && !chapters && (
          <Card>
            <Stack direction="row" alignItems="center" justifyContent="center" spacing={1.5} sx={{ py: 10 }}>
              <CircularProgress size={22} thickness={4} />
              <Typography sx={{ color: 'text.secondary' }}>Loading the handbook…</Typography>
            </Stack>
          </Card>
        )}

        {!loadError && chapters && (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Card>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                  <BookOpen size={18} color="var(--accent-primary)" />
                  <Typography sx={{ fontWeight: 700, color: 'text.primary' }}>Contents</Typography>
                </Stack>
                <Box sx={{ maxHeight: { xs: 320, md: 600 }, overflowY: 'auto', pr: 1 }}>
                  <Stack spacing={2.5}>
                    {grouped.map((group) => (
                      <Box key={group.part}>
                        <Typography sx={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'text.secondary', mb: 1 }}>
                          {group.part === 'Appendices' ? 'Appendices' : `Part ${group.part}`}
                        </Typography>
                        <Stack spacing={0.5}>
                          {group.items.map(({ chapter, index }) => (
                            <Box
                              key={chapter.number}
                              component="button"
                              onClick={() => setSelected(index)}
                              sx={{
                                display: 'flex',
                                gap: 1,
                                textAlign: 'left',
                                bgcolor: index === selected ? 'action.hover' : 'transparent',
                                border: 0,
                                borderRadius: 1,
                                px: 1,
                                py: 0.75,
                                cursor: 'pointer',
                                fontFamily: 'inherit',
                                color: index === selected ? 'primary.main' : 'text.secondary',
                                fontWeight: index === selected ? 700 : 500,
                                fontSize: '0.8125rem',
                                '&:hover': { bgcolor: 'action.hover', color: 'primary.main' },
                              }}
                            >
                              <span>{chapter.number}</span>
                              <span>{chapter.title}</span>
                            </Box>
                          ))}
                        </Stack>
                      </Box>
                    ))}
                  </Stack>
                </Box>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 8 }}>
              <Card>
                {active && (
                  <>
                    <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: 'primary.main', textTransform: 'uppercase', letterSpacing: '0.06em', mb: 0.5 }}>
                      {active.part === 'Appendices' ? 'Appendix' : `Part ${active.part} · Chapter ${active.number}`}
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary', mb: 2.5 }}>
                      {active.title}
                    </Typography>
                    {(active.number === '3' || active.number === 'A') && (
                      <Box sx={{ mb: 2.5 }}>
                        <SchemaDiagram />
                      </Box>
                    )}
                    <Box ref={readerRef} sx={{ maxHeight: { xs: 480, md: 600 }, overflowY: 'auto', pr: 1 }}>
                      {active.blocks.map((b, i) => <Block key={i} block={b} />)}
                    </Box>
                  </>
                )}
              </Card>
            </Grid>
          </Grid>
        )}

        {!loadError && chapters && exercise && (
          <Box sx={{ mt: 3 }}>
            <HandbookExercise key={exercise.chapter} exercise={exercise} />
          </Box>
        )}
      </Container>
    </Box>
  );
}
