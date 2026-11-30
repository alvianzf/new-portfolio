import Box from '@mui/material/Box';

/**
 * Soft, blurred color fields fixed behind all page content. Purely
 * decorative — gives the glass/blur effect on Card and Header something
 * to actually blur against, since a plain flat background makes
 * backdrop-filter invisible. Uses the existing theme accent vars, so it
 * follows light/dark/cyberpunk automatically with no new colors.
 */
export default function BackgroundBlobs() {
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
      <Box
        className="animate-blob-1"
        sx={{
          position: 'absolute',
          top: '-8%',
          left: '-6%',
          width: { xs: 260, md: 440 },
          height: { xs: 260, md: 440 },
          borderRadius: '50%',
          background: 'var(--accent-primary)',
          opacity: 0.1,
          filter: 'blur(90px)',
        }}
      />
      <Box
        className="animate-blob-2"
        sx={{
          position: 'absolute',
          top: '18%',
          right: '-10%',
          width: { xs: 280, md: 480 },
          height: { xs: 280, md: 480 },
          borderRadius: '50%',
          background: 'var(--accent-secondary)',
          opacity: 0.08,
          filter: 'blur(100px)',
        }}
      />
      <Box
        className="animate-blob-3"
        sx={{
          position: 'absolute',
          bottom: '-6%',
          left: '22%',
          width: { xs: 240, md: 400 },
          height: { xs: 240, md: 400 },
          borderRadius: '50%',
          background: 'var(--accent-primary)',
          opacity: 0.07,
          filter: 'blur(90px)',
        }}
      />
    </Box>
  );
}
