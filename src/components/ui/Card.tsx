import React from 'react';
import Box from '@mui/material/Box';
import { alpha } from '@mui/material/styles';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * A frosted-glass card: translucent background + backdrop blur over the
 * page's background blobs, a thin border, and a soft glossy highlight
 * across the top. No tilt, no 3D, no bounce — content should be the
 * only thing drawing attention.
 */
export default function Card({ children, className = '' }: CardProps) {
  return (
    <Box
      className={className}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        p: 3,
        borderRadius: 3,
        backgroundColor: (theme) => alpha(theme.palette.background.paper, 0.7),
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
        transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
        '&:hover': {
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          borderColor: 'primary.main',
        },
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(160deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0) 55%)',
          pointerEvents: 'none',
        }}
      />
      {children}
    </Box>
  );
}
