import Box from '@mui/material/Box';
import { SxProps, Theme } from '@mui/material/styles';

type Variant = 'timeline' | 'flame' | 'brackets';

const PATHS: Record<Variant, React.ReactNode> = {
  // Experience: a dashed timeline with three stop nodes.
  timeline: (
    <>
      <line x1="20" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" />
      <circle cx="40" cy="100" r="5" fill="currentColor" />
      <circle cx="100" cy="100" r="5" fill="currentColor" />
      <circle cx="160" cy="100" r="5" fill="currentColor" />
    </>
  ),
  // Mentorship: a simple flame outline, for "Get Roasted".
  flame: (
    <path
      d="M100 24c18 28 34 44 34 68a34 34 0 11-68 0c0-11 4-20 11-28 1 13 9 19 9 19-5-19 3-40 14-59z"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  ),
  // About: terminal/code brackets, for the README page.
  brackets: (
    <>
      <path d="M70 40 L30 100 L70 160" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M130 40 L170 100 L130 160" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

interface HeroAccentProps {
  variant: Variant;
  sx?: SxProps<Theme>;
}

/**
 * A single quiet, line-art SVG accent for a page's hero section — the
 * same idea as Home's dotted ring, themed per page. Decorative only:
 * low opacity, hidden on small screens, never the focal point.
 */
export default function HeroAccent({ variant, sx }: HeroAccentProps) {
  return (
    <Box
      component="svg"
      viewBox="0 0 200 200"
      aria-hidden
      sx={{
        position: 'absolute',
        width: 160,
        height: 160,
        color: 'primary.main',
        opacity: 0.12,
        pointerEvents: 'none',
        display: { xs: 'none', md: 'block' },
        ...sx,
      }}
    >
      {PATHS[variant]}
    </Box>
  );
}
