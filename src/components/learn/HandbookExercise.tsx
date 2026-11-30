import { useCallback, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import type { PGlite } from '@electric-sql/pglite';
import { CheckCircle2, XCircle, Terminal } from 'lucide-react';
import Card from '../ui/Card';
import { PostgresSandboxTool, type Outcome } from '../../pages/tools/PostgresSandbox';
import { REVOSHOP_SEED_SQL, REVOSHOP_EXAMPLE_QUERIES } from '../tools/pg/revoshopSeed';
import type { HandbookExercise as Exercise } from '../../data/handbookExercises';

function rowSignature(row: Record<string, unknown>): string {
  return JSON.stringify(Object.values(row).map((v) => (v === null || v === undefined ? null : v)));
}

function sameRows(a: Record<string, unknown>[], b: Record<string, unknown>[]): boolean {
  if (a.length !== b.length) return false;
  const as = a.map(rowSignature).sort();
  const bs = b.map(rowSignature).sort();
  return as.every((v, i) => v === bs[i]);
}

type CheckState = { status: 'idle' } | { status: 'pass'; message: string } | { status: 'fail'; message: string };

export default function HandbookExercise({ exercise }: { exercise: Exercise }) {
  const dbRef = useRef<PGlite | null>(null);
  const lastOutcomeRef = useRef<Outcome | null>(null);
  const [check, setCheck] = useState<CheckState>({ status: 'idle' });
  const [checking, setChecking] = useState(false);

  // Stable references: PostgresSandboxTool's own boot effect depends on
  // `onReady`'s identity, so passing a fresh inline closure on every render
  // here would re-trigger that effect on every state update below (e.g. the
  // setCheck() inside onResult itself), closing and recreating the whole
  // in-memory database mid-interaction. Found live via Playwright: clicking
  // Run never showed results because the sandbox kept rebooting right after
  // onResult fired.
  const handleReady = useCallback((db: PGlite) => { dbRef.current = db; }, []);
  const handleResult = useCallback((_sql: string, outcome: Outcome) => {
    lastOutcomeRef.current = outcome;
    setCheck({ status: 'idle' });
  }, []);

  const checkAnswer = async () => {
    const db = dbRef.current;
    const outcome = lastOutcomeRef.current;
    if (!db) return;
    if (!outcome || outcome.kind !== 'results') {
      setCheck({ status: 'fail', message: 'Run your query first (⌘/Ctrl+Enter, or the Run button), then check your answer.' });
      return;
    }
    setChecking(true);
    try {
      const referenceResult = await db.query<Record<string, unknown>>(exercise.referenceSql);
      const studentResult = outcome.results[outcome.results.length - 1];
      const studentRows = (studentResult?.rows ?? []) as Record<string, unknown>[];

      if (referenceResult.rows.length === 0) {
        // mutation-style exercise: the reference query verifies a side effect exists
        setCheck({ status: 'fail', message: "Not quite — the expected change isn't showing up yet. Check your statement and run it again." });
      } else if (studentResult && studentResult.fields.length === 0) {
        // student ran a non-SELECT statement (e.g. the INSERT the exercise asked for) — verify via the reference SELECT
        setCheck({ status: 'pass', message: `Looks right — found ${referenceResult.rows.length} matching row${referenceResult.rows.length === 1 ? '' : 's'}.` });
      } else if (sameRows(studentRows, referenceResult.rows)) {
        setCheck({ status: 'pass', message: `Correct — ${studentRows.length} row${studentRows.length === 1 ? '' : 's'} matched.` });
      } else {
        setCheck({
          status: 'fail',
          message: `Not quite — your query returned ${studentRows.length} row${studentRows.length === 1 ? '' : 's'}, expected ${referenceResult.rows.length}. Try again.`,
        });
      }
    } catch (err) {
      setCheck({ status: 'fail', message: `Couldn't check that: ${err instanceof Error ? err.message : String(err)}` });
    } finally {
      setChecking(false);
    }
  };

  return (
    <Card>
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
        <Terminal size={18} color="var(--accent-primary)" />
        <Typography sx={{ fontWeight: 700, color: 'text.primary' }}>Practice: Try It Yourself</Typography>
      </Stack>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
        {exercise.prompt}
      </Typography>

      <Box sx={{ mb: 2 }}>
        <PostgresSandboxTool
          seedSql={REVOSHOP_SEED_SQL}
          exampleQueries={REVOSHOP_EXAMPLE_QUERIES}
          initialSql={exercise.starterSql}
          onReady={handleReady}
          onResult={handleResult}
        />
      </Box>

      <Stack direction="row" spacing={2} alignItems="center" sx={{ flexWrap: 'wrap', rowGap: 1 }}>
        <Button variant="contained" disabled={checking} onClick={checkAnswer} sx={{ fontWeight: 600 }}>
          Check My Answer
        </Button>
        {check.status === 'pass' && (
          <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'success.main' }}>
            <CheckCircle2 size={18} />
            <Typography variant="body2" sx={{ color: 'inherit', fontWeight: 600 }}>{check.message}</Typography>
          </Stack>
        )}
        {check.status === 'fail' && (
          <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'error.main' }}>
            <XCircle size={18} />
            <Typography variant="body2" sx={{ color: 'inherit', fontWeight: 600 }}>{check.message}</Typography>
          </Stack>
        )}
      </Stack>
    </Card>
  );
}
