import Box from '@mui/material/Box';
import { motion } from 'framer-motion';

interface IsoCubeProps {
  color: string;
  active: boolean;
  size?: number;
}

/**
 * A single isometric cube built from three flat, skewed faces (the classic
 * CSS-isometric-cube recipe) — no 3D transform on the cube itself, so it
 * renders identically everywhere. Labels/text live outside this component
 * (in flat, unskewed HTML) specifically to avoid the legibility problem of
 * putting text inside a skewed face.
 */
export default function IsoCube({ color, active, size = 56 }: IsoCubeProps) {
  const half = size / 2;

  return (
    <Box
      component={motion.div}
      animate={active ? { y: [0, -6, 0] } : { y: 0 }}
      transition={active ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
      sx={{
        position: 'relative',
        width: size,
        height: size * 0.58,
        mt: `${size * 0.58}px`,
        filter: active ? `drop-shadow(0 6px 14px ${color}66)` : 'none',
        transition: 'filter 0.3s ease',
      }}
    >
      {/* top face */}
      <Box
        sx={{
          position: 'absolute',
          width: size,
          height: size,
          top: -size * 0.58,
          left: 0,
          background: color,
          opacity: active ? 1 : 0.55,
          transform: 'rotate(-30deg) skewX(-30deg) scaleY(0.864)',
          transformOrigin: 'top left',
          transition: 'opacity 0.3s ease',
        }}
      />
      {/* left face */}
      <Box
        sx={{
          position: 'absolute',
          width: half,
          height: size * 0.58,
          top: 0,
          left: 0,
          background: color,
          opacity: active ? 0.75 : 0.35,
          transform: 'skewY(30deg)',
          transformOrigin: 'top left',
          transition: 'opacity 0.3s ease',
        }}
      />
      {/* right face */}
      <Box
        sx={{
          position: 'absolute',
          width: half,
          height: size * 0.58,
          top: 0,
          left: half,
          background: color,
          opacity: active ? 0.55 : 0.2,
          transform: 'skewY(-30deg)',
          transformOrigin: 'top right',
          transition: 'opacity 0.3s ease',
        }}
      />
    </Box>
  );
}
