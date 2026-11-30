import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface CodeBlockProps {
  code: string;
  language: string;
  label?: string;
}

export default function CodeBlock({ code, language, label }: CodeBlockProps) {
  return (
    <Box sx={{ borderRadius: 1.5, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
      {label && (
        <Box sx={{ px: 1.5, py: 0.75, bgcolor: 'action.hover', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Typography sx={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'text.secondary' }}>
            {label}
          </Typography>
        </Box>
      )}
      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        customStyle={{ margin: 0, padding: '14px', fontSize: '0.8125rem', background: '#1a1a1a' }}
      >
        {code}
      </SyntaxHighlighter>
    </Box>
  );
}
