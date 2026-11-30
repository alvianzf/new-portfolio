import Box from '@mui/material/Box';

type Shape = 'dot' | 'ring' | 'plus' | 'dash';

interface ParticleDef {
  top: string;
  left: string;
  size: number;
  shape: Shape;
  opacity: number;
  duration: number;
  delay: number;
  float: 1 | 2 | 3;
}

// Hand-placed, not randomized, so the layout is stable and reviewable —
// scattered across the viewport rather than clustered.
const PARTICLES: ParticleDef[] = [
  { top: '12%', left: '8%', size: 16, shape: 'ring', opacity: 0.45, duration: 13, delay: 0, float: 1 },
  { top: '22%', left: '82%', size: 10, shape: 'dot', opacity: 0.5, duration: 16, delay: 1, float: 2 },
  { top: '8%', left: '55%', size: 20, shape: 'plus', opacity: 0.35, duration: 19, delay: 2, float: 3 },
  { top: '40%', left: '14%', size: 26, shape: 'dash', opacity: 0.3, duration: 15, delay: 0.5, float: 2 },
  { top: '35%', left: '92%', size: 14, shape: 'ring', opacity: 0.4, duration: 17, delay: 3, float: 1 },
  { top: '55%', left: '4%', size: 12, shape: 'dot', opacity: 0.5, duration: 14, delay: 1.5, float: 3 },
  { top: '62%', left: '45%', size: 18, shape: 'plus', opacity: 0.35, duration: 18, delay: 2.5, float: 1 },
  { top: '48%', left: '70%', size: 10, shape: 'dot', opacity: 0.55, duration: 12, delay: 0, float: 2 },
  { top: '75%', left: '18%', size: 22, shape: 'ring', opacity: 0.35, duration: 20, delay: 4, float: 3 },
  { top: '80%', left: '60%', size: 16, shape: 'dash', opacity: 0.4, duration: 16, delay: 1, float: 1 },
  { top: '70%', left: '88%', size: 12, shape: 'dot', opacity: 0.5, duration: 15, delay: 2, float: 2 },
  { top: '90%', left: '35%', size: 14, shape: 'plus', opacity: 0.4, duration: 17, delay: 3.5, float: 3 },
];

// Literal strings, not a template literal — Tailwind's content scanner only
// keeps @layer utility classes it finds as literal text in source files, and
// `animate-particle-${n}` would never match since the class name is built
// at runtime.
const FLOAT_CLASS: Record<1 | 2 | 3, string> = {
  1: 'animate-particle-1',
  2: 'animate-particle-2',
  3: 'animate-particle-3',
};

function ParticleShape({ shape, size }: { shape: Shape; size: number }) {
  const mid = size / 2;
  switch (shape) {
    case 'ring':
      return <circle cx={mid} cy={mid} r={mid - 1.5} fill="none" stroke="currentColor" strokeWidth="1.5" />;
    case 'plus':
      return (
        <path d={`M ${mid} 2 V ${size - 2} M 2 ${mid} H ${size - 2}`} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      );
    case 'dash':
      return <line x1="2" y1={mid} x2={size - 2} y2={mid} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />;
    case 'dot':
    default:
      return <circle cx={mid} cy={mid} r={mid - 1} fill="currentColor" />;
  }
}

/**
 * A field of small line-art shapes (dots, rings, pluses, dashes) drifting
 * slowly behind all page content — the "particles/vectors" ambient
 * background, replacing the earlier blurred color blobs. Same quiet,
 * accent-colored line-art style as HeroAccent.
 */
export default function BackgroundParticles() {
  return (
    <Box
      aria-hidden
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {PARTICLES.map((p, i) => (
        <Box
          key={i}
          component="svg"
          viewBox={`0 0 ${p.size} ${p.size}`}
          className={FLOAT_CLASS[p.float]}
          sx={{
            position: 'absolute',
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            color: 'primary.main',
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          <ParticleShape shape={p.shape} size={p.size} />
        </Box>
      ))}
    </Box>
  );
}
