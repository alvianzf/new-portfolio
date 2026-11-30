import { motion } from 'framer-motion';
import { ExternalLink, Flame, Target, MessageCircle, Zap, CheckCircle2, ArrowRight } from 'lucide-react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import learnWithAndiLogo from '../assets/learnwithandi.png';
import SEO from '../components/SEO';
import { useTheme } from '../context/ThemeContext';
import Card from '../components/ui/Card';
import Reveal from '../components/ui/Reveal';
import HeroAccent from '../components/ui/HeroAccent';

export default function Mentorship() {
  const { theme } = useTheme();
  const isCyberpunk = theme === 'cyberpunk';
  const features = [
    {
      icon: <Flame size={22} />,
      title: "Get Roasted",
      description: "I'll dig into your fundamentals until you discover your own gaps."
    },
    {
      icon: <Target size={22} />,
      title: "Real Interview Simulation",
      description: "Practice with someone who's been on both sides of the interview table."
    },
    {
      icon: <MessageCircle size={22} />,
      title: "Brutally Honest Feedback",
      description: "No nitpicking on hard skills—just pure interview performance."
    },
    {
      icon: <Zap size={22} />,
      title: "Find Your Gaps",
      description: "You'll identify exactly where you need to improve—yourself."
    }
  ];

  const benefits = [
    "Interview communication skills",
    "Fundamentals deep-dive",
    "Problem-solving approach",
    "Thinking out loud",
    "Handling pressure",
    "Self-awareness building"
  ];

  const mentorshipSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Tech Interview Mentorship by Alvian Zachry Faturrahman",
    "url": "https://alvianzf.id/mentorship",
    "provider": {
      "@type": "Person",
      "name": "Alvian Zachry Faturrahman",
      "url": "https://alvianzf.id"
    },
    "serviceType": "Technical Interview Coaching",
    "description": "Brutal, honest mock technical interviews to prepare software engineers for real job interviews. Covers interview communication, fundamentals, problem-solving, and self-awareness.",
    "areaServed": "Worldwide",
    "availableChannel": {
      "@type": "ServiceChannel",
      "serviceUrl": "https://learnwithandi.com",
      "serviceType": "Online"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://learnwithandi.com",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', pb: { xs: 10, md: 16 } }}>
      <SEO
        title="Tech Interview Mentorship"
        description="Brutal, honest mock technical interviews with a recruiter who's been on both sides of the table. Book at learnwithandi.com."
        keywords={[
          "Tech Interview Prep", "Mock Interview", "Software Engineer Interview",
          "Coding Interview", "System Design Interview", "Career Coaching",
          "Mentorship", "Interview Roasting", "Learn With Andi",
          "Recruiter Advice", "Bootcamp Instructor", "Alvian Zachry Faturrahman"
        ]}
        schema={mentorshipSchema}
      />

      {/* Hero */}
      <Container maxWidth="md" sx={{ position: 'relative', pt: { xs: '7rem', md: '9rem' }, pb: { xs: 6, md: 8 } }}>
        <HeroAccent variant="flame" sx={{ top: '1.5rem', right: '-3rem' }} />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'primary.main', mb: 1.5 }}>
            <Flame size={16} />
            <Typography sx={{ fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Now Accepting Students
            </Typography>
          </Stack>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.25rem', md: '3.25rem' }, fontWeight: 800, color: 'text.primary', lineHeight: 1.15, mb: 3 }}>
            I'll <Box component="span" sx={{ color: 'primary.main' }}>Roast</Box> Your Tech Interview Skills.
          </Typography>
          <Typography sx={{ fontSize: '1.125rem', color: 'text.secondary', mb: 4, maxWidth: '36rem', lineHeight: 1.6 }}>
            No fluff. No hand-holding. Just brutal, honest feedback that'll actually prepare you
            for the real thing. Think you're ready? Let's find out.
          </Typography>
          <Button
            href="https://learnwithandi.com?utm_source=alvianzf.id"
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            size="large"
            endIcon={<ExternalLink size={18} />}
            sx={{ px: 3.5, py: 1.5, borderRadius: 1.5, fontWeight: 600 }}
          >
            Book a Session
          </Button>
        </motion.div>
      </Container>

      {/* Features */}
      <Container maxWidth="md" sx={{ pb: { xs: 8, md: 12 } }}>
        <Grid container spacing={3}>
          {features.map((feature) => (
            <Grid key={feature.title} size={{ xs: 12, sm: 6 }}>
              <Reveal>
                <Card className="h-full">
                  <Box sx={{ color: 'primary.main', mb: 1.5 }}>{feature.icon}</Box>
                  <Typography variant="h6" component="h3" sx={{ fontSize: '1.0625rem', fontWeight: 700, color: 'text.primary', mb: 1 }}>
                    {feature.title}
                  </Typography>
                  <Typography sx={{ color: 'text.secondary', fontSize: '0.9375rem' }}>{feature.description}</Typography>
                </Card>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* What you'll get — plain text list beside one dark flagship panel */}
      <Container maxWidth="lg" sx={{ pb: { xs: 8, md: 12 } }}>
        <Reveal>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: { xs: 5, lg: 8 }, alignItems: 'center' }}>
            <Box>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.625rem', md: '2rem' }, fontWeight: 700, color: 'text.primary', mb: 3 }}>
                What You'll Get <Box component="span" sx={{ color: 'primary.main' }}>Grilled</Box> On
              </Typography>
              <Stack spacing={2}>
                {benefits.map((benefit) => (
                  <Stack key={benefit} direction="row" alignItems="center" spacing={1.5}>
                    <CheckCircle2 size={18} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                    <Typography sx={{ color: 'text.secondary', fontWeight: 500, fontSize: '1.0625rem' }}>{benefit}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Box>

            <Box
              sx={{
                p: 4,
                borderRadius: 2,
                ...(isCyberpunk
                  ? { bgcolor: 'background.paper', border: '1px solid', borderColor: 'primary.main', color: 'text.primary' }
                  : { background: 'linear-gradient(to bottom right, #1a1a1a, #2b2b2b)', color: '#ffffff' }),
              }}
            >
              <Box sx={{ textAlign: 'center' }}>
                <Typography sx={{ color: isCyberpunk ? 'text.secondary' : '#cbd5e1', mb: 1 }}>Ready to get uncomfortable?</Typography>
                <Typography variant="h3" sx={{ fontSize: '1.5rem', fontWeight: 700, mb: 2, color: isCyberpunk ? 'text.primary' : '#ffffff' }}>
                  Stop practicing in your comfort zone
                </Typography>
                <Typography sx={{ color: isCyberpunk ? 'text.secondary' : '#94a3b8', mb: 3 }}>
                  Real interviews are stressful. That's why I make our sessions stressful too.
                  The more you sweat in training, the less you bleed in battle.
                </Typography>
                <Button
                  href="https://learnwithandi.com?utm_source=alvianzf.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  endIcon={<ArrowRight size={16} />}
                  sx={{
                    px: 3,
                    py: 1.25,
                    borderRadius: 1.5,
                    fontWeight: 600,
                    ...(isCyberpunk
                      ? { bgcolor: 'primary.main', color: 'primary.contrastText' }
                      : { bgcolor: '#ffffff', color: '#1a1a1a' }),
                    '&:hover': { bgcolor: 'primary.main', color: isCyberpunk ? 'primary.contrastText' : '#ffffff' },
                  }}
                >
                  Visit learnwithandi.com
                </Button>
              </Box>
            </Box>
          </Box>
        </Reveal>
      </Container>

      {/* Footer with Logo */}
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center', pt: 4, borderTop: '1px solid', borderColor: 'divider' }}>
          <Box
            component="a"
            href="https://learnwithandi.com?utm_source=alvianzf.id"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ display: 'inline-block', mb: 2, transition: 'opacity 0.2s', '&:hover': { opacity: 0.8 } }}
          >
            <Box component="img" src={learnWithAndiLogo} alt="Learn With Andi" sx={{ height: 40, mx: 'auto' }} />
          </Box>
          <Typography sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
            Mentoring aspiring engineers to land their dream jobs.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
