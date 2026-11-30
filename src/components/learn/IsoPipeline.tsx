import { Fragment, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { alpha } from '@mui/material/styles';
import { Play, Pause, ArrowRight } from 'lucide-react';
import Card from '../ui/Card';
import IsoCube from './IsoCube';
import CodeBlock from './CodeBlock';

export interface PipelineStage {
  id: string;
  label: string;
  description: string;
  color: string;
  code?: string;
  codeLang?: string;
}

interface IsoPipelineProps {
  title: string;
  subtitle?: string;
  stages: PipelineStage[];
}

/**
 * A click-through (or auto-playing) isometric diagram: one cube per
 * pipeline stage, a description panel for whichever stage is active. This
 * is the "game-like interactive window" — clicking/playing through it is
 * how the mechanism is explored, not just read about.
 */
export default function IsoPipeline({ title, subtitle, stages }: IsoPipelineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => setActiveIndex((i) => (i + 1) % stages.length), 2200);
    return () => clearInterval(id);
  }, [playing, stages.length]);

  const active = stages[activeIndex];

  return (
    <Card>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>{title}</Typography>
          {subtitle && <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>{subtitle}</Typography>}
        </Box>
        <Tooltip title={playing ? 'Pause' : 'Play through the stages'}>
          <IconButton
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause animation' : 'Play animation'}
            sx={{ color: 'primary.main', border: '1px solid', borderColor: 'divider', flexShrink: 0 }}
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </IconButton>
        </Tooltip>
      </Stack>

      <Box sx={{ display: 'flex', alignItems: 'flex-start', overflowX: 'auto', pb: 1, gap: 0.5 }}>
        {stages.map((stage, i) => (
          <Fragment key={stage.id}>
            <Box
              component="button"
              onClick={() => { setPlaying(false); setActiveIndex(i); }}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                minWidth: 92,
                bgcolor: 'transparent',
                border: 0,
                p: 0.5,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              <IsoCube color={stage.color} active={i === activeIndex} />
              <Typography
                sx={{
                  mt: 1,
                  fontSize: '0.75rem',
                  fontWeight: i === activeIndex ? 700 : 500,
                  color: i === activeIndex ? 'text.primary' : 'text.secondary',
                  textAlign: 'center',
                  lineHeight: 1.3,
                }}
              >
                {stage.label}
              </Typography>
            </Box>
            {i < stages.length - 1 && (
              <Box sx={{ alignSelf: 'center', mt: `-${28}px`, color: 'text.secondary', opacity: 0.4, flexShrink: 0 }}>
                <ArrowRight size={16} />
              </Box>
            )}
          </Fragment>
        ))}
      </Box>

      <Box
        sx={{
          mt: 2.5,
          p: 2.5,
          borderRadius: 2,
          bgcolor: alpha(active.color, 0.08),
          border: '1px solid',
          borderColor: alpha(active.color, 0.25),
        }}
      >
        <Typography sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>{active.label}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: active.code ? 2 : 0 }}>{active.description}</Typography>
        {active.code && <CodeBlock code={active.code} language={active.codeLang ?? 'python'} />}
      </Box>
    </Card>
  );
}
