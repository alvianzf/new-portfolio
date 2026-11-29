import React from 'react';
import Box from '@mui/material/Box';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * A plain, professional card: white background, a thin border, a subtle
 * shadow that deepens slightly on hover. No tilt, no 3D, no bounce —
 * content should be the only thing drawing attention.
 */
export default function Card({ children, className = '' }: CardProps) {
  return (
    <Box
      className={className}
      sx={{
        p: 3,
        borderRadius: 2,
        backgroundColor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
        '&:hover': {
          boxShadow: 2,
          borderColor: 'primary.main',
        },
      }}
    >
      {children}
    </Box>
  );
}
