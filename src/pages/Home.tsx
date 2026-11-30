import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ArrowRight, Download, Mail, Calendar, Linkedin, Github } from 'lucide-react';
import { Box, Button, Container, Grid, Link as MuiLink, Stack, Typography } from '@mui/material';
// @ts-expect-error png import
import alvian from '../assets/potraits.png';
import { skills, categories } from "../data";
import Card from "../components/ui/Card";
import Reveal from "../components/ui/Reveal";
import WorkMap from "../components/WorkMap";
import SEO from '../components/SEO';

// data.ts mixes FontAwesome icon definitions and lucide components
function SkillIcon({ icon }: { icon: (typeof skills)[number]['icon'] }) {
  if (icon && typeof icon === 'object' && 'prefix' in icon) {
    return <FontAwesomeIcon icon={icon} className="w-4 h-4" />;
  }
  if (icon) {
    const Icon = icon;
    return <Icon className="w-4 h-4" />;
  }
  return null;
}

const devSkillNames = ['JavaScript & TypeScript', 'Python', 'PHP', 'Laravel', 'CodeIgniter', 'React.js & Next.js', 'Vue.js', 'Node.js & Express.js', 'NestJS'];

const contactItems = [
  { title: 'Email', icon: Mail, href: 'mailto:hello@alvianzf.id', label: 'hello@alvianzf.id', external: false },
  { title: 'Schedule a Call', icon: Calendar, href: 'https://calendar.app.google/J3gjDH8fv98BjSHz7', label: 'Book a time', external: true },
  { title: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/in/alvianzf', label: 'linkedin.com/in/alvianzf', external: true },
  { title: 'GitHub', icon: Github, href: 'https://github.com/alvianzf', label: 'github.com/alvianzf', external: true },
];

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Alvian Zachry Faturrahman",
    "alternateName": ["Alvian", "Ary", "alvianzf"],
    "url": "https://alvianzf.id",
    "image": "https://alvianzf.id/potraits.png",
    "sameAs": [
      "https://github.com/alvianzf",
      "https://linkedin.com/in/alvianzf",
      "https://twitter.com/alvianzf"
    ],
    "jobTitle": "Full Stack Engineer",
    "description": "Full Stack Engineer, Program Manager, Technical Lead, and Bootcamp Instructor with 13+ years of experience in software engineering, education, and technical hiring. Based in Batam, Indonesia.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Batam",
      "addressRegion": "Riau Islands",
      "addressCountry": "ID"
    },
    "worksFor": [
      {
        "@type": "Organization",
        "name": "Devshore Partners, s.r.o.",
        "url": "https://devshore.io"
      },
      {
        "@type": "Organization",
        "name": "TiketQ"
      }
    ],
    "hasOccupation": [
      {
        "@type": "Occupation",
        "name": "Full Stack Engineer",
        "skills": "React, TypeScript, Node.js, Express.js, PostgreSQL, Redis, AWS, Docker"
      },
      {
        "@type": "Occupation",
        "name": "Technical Lead & Program Manager",
        "skills": "Engineering Leadership, Agile, Roadmap Planning, Team Management"
      },
      {
        "@type": "Occupation",
        "name": "Talent Acquisition Specialist",
        "skills": "Technical Hiring, Assessment Design, Recruitment"
      }
    ],
    "knowsAbout": [
      "Full Stack Development", "React", "TypeScript", "Node.js", "Python",
      "PHP", "Laravel", "PostgreSQL", "Redis", "AWS", "Docker",
      "Engineering Leadership", "Technical Hiring", "Bootcamp Instruction",
      "Software Architecture", "Agile", "Mentorship"
    ],
    "knowsLanguage": ["Indonesian", "English"]
  };

  const devSkills = skills.filter(s => devSkillNames.includes(s.name));
  const infraSkills = skills.filter(s => !devSkillNames.includes(s.name) && s.category === 'technical');
  const nonTechCategories = categories.filter(cat => cat.name !== 'Technical Skills');

  return (
    <Box sx={{ minHeight: '100vh', overflowX: 'hidden' }}>
      <SEO
        schema={personSchema}
        keywords={[
          "Alvian Zachry Faturrahman", "Software Engineer", "Recruiter", "Bootcamp Tech Instructor",
          "Program Manager", "Technical Lead", "Full Stack Engineer",
          "React Developer", "Engineering Manager", "Tech Mentorship Indonesia"
        ]}
      />

      {/* Hero — a plain, classic two-column layout. A thin SVG ring sits
          behind the portrait as a quiet accent, not a visual centerpiece. */}
      <Container maxWidth="lg" sx={{ px: 3, pt: { xs: '7rem', md: '8rem' }, pb: { xs: 8, md: 12 } }}>
        <Grid container spacing={6} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Typography
                variant="h1"
                sx={{ fontSize: { xs: '2.5rem', sm: '3.25rem', md: '3.75rem' }, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, color: 'text.primary' }}
              >
                Alvian Zachry Faturrahman
              </Typography>
              <Typography
                sx={{ mt: 2.5, fontSize: { xs: '1.0625rem', md: '1.25rem' }, color: 'text.secondary', lineHeight: 1.6, maxWidth: '34rem' }}
              >
                Software Engineer, Recruiter, &amp; Bootcamp Tech Instructor — bridging the gap between people and technology. Currently exploring AI &amp; LLM implementation.
              </Typography>
              <Stack direction="row" spacing={2} sx={{ mt: 4, flexWrap: 'wrap', rowGap: 2 }}>
                <Button href="/experience" variant="contained" size="large" endIcon={<ArrowRight size={16} />} sx={{ px: 3, py: 1.25, borderRadius: 1.5, fontWeight: 600 }}>
                  See my work
                </Button>
                <Button
                  href="/Alvian_Zachry_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  size="large"
                  variant="outlined"
                  endIcon={<Download size={16} />}
                  sx={{ px: 3, py: 1.25, borderRadius: 1.5, fontWeight: 600 }}
                >
                  Download CV
                </Button>
              </Stack>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <Box sx={{ position: 'relative', maxWidth: 360, mx: 'auto' }}>
                {/* Quiet SVG accent — a single thin ring, low-opacity brand red */}
                <Box
                  component="svg"
                  viewBox="0 0 200 200"
                  aria-hidden
                  sx={{ position: 'absolute', top: -20, right: -20, width: 120, height: 120, opacity: 0.5, zIndex: 0 }}
                >
                  <circle cx="100" cy="100" r="92" fill="none" stroke="#990000" strokeWidth="1.5" strokeDasharray="4 6" />
                </Box>
                <Box
                  component="img"
                  src={alvian}
                  alt="Alvian Zachry"
                  sx={{ position: 'relative', zIndex: 1, width: '100%', borderRadius: 2, display: 'block', boxShadow: 3 }}
                />
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      {/* Technical expertise — a simple two-row scrolling list of skills */}
      <Box sx={{ position: 'relative', py: { xs: 5, md: 7 }, borderTop: '1px solid', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Stack spacing={2}>
          <Box sx={{ maxWidth: '100vw', overflow: 'hidden' }}>
            <div className="flex w-max gap-8 animate-marquee pause-on-hover">
              {[...devSkills, ...devSkills, ...devSkills].map((skill, index) => (
                <Stack key={`row1-${skill.name}-${index}`} direction="row" alignItems="center" spacing={1} sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>
                  <SkillIcon icon={skill.icon} />
                  <Typography component="span" sx={{ fontWeight: 500, fontSize: '0.9375rem' }}>{skill.name}</Typography>
                </Stack>
              ))}
            </div>
          </Box>
          <Box sx={{ maxWidth: '100vw', overflow: 'hidden' }}>
            <div className="flex w-max gap-8 animate-marquee-reverse pause-on-hover">
              {[...infraSkills, ...infraSkills, ...infraSkills].map((skill, index) => (
                <Stack key={`row2-${skill.name}-${index}`} direction="row" alignItems="center" spacing={1} sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>
                  <SkillIcon icon={skill.icon} />
                  <Typography component="span" sx={{ fontWeight: 500, fontSize: '0.9375rem' }}>{skill.name}</Typography>
                </Stack>
              ))}
            </div>
          </Box>
        </Stack>
        <Box sx={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '6rem', background: (theme) => `linear-gradient(to right, ${theme.palette.background.default}, transparent)`, pointerEvents: 'none' }} />
        <Box sx={{ position: 'absolute', top: 0, right: 0, height: '100%', width: '6rem', background: (theme) => `linear-gradient(to left, ${theme.palette.background.default}, transparent)`, pointerEvents: 'none' }} />
      </Box>

      <Container maxWidth="md" sx={{ px: 3 }}>
        {/* Biography */}
        <Box component="section" sx={{ pt: { xs: 8, md: 10 }, pb: { xs: 6, md: 8 } }}>
          <Reveal>
            <Typography variant="h4" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' }, fontWeight: 700, color: 'text.primary', mb: 3 }}>
              About Me
            </Typography>
            <Typography sx={{ fontSize: '1.0625rem', color: 'text.secondary', lineHeight: 1.8, mb: 3 }}>
              Hi, I'm Ary! I'm a tech geek at heart who loves bringing people together. I spend my days building full-stack systems and—my favorite part—mentoring the next generation of engineers. I'm really passionate about bridging the gap between talent in Southeast Asia and opportunities in Europe. When I'm not deep in code, I'm usually coaching teams, helping someone pivot their career, or just geeking out on how to make Agile actually work.
            </Typography>
            <Card>
              <WorkMap height={260} />
            </Card>
          </Reveal>
        </Box>
      </Container>

      {/* Soft skills & languages */}
      <Container maxWidth="lg" sx={{ px: 3, pb: { xs: 8, md: 12 } }}>
        <Stack spacing={{ xs: 6, md: 8 }}>
          {nonTechCategories.map((category) => {
            const categorySkills = skills.filter(skill => skill.category === category.name.toLowerCase().split(' ')[0]);
            return (
              <Reveal key={category.name}>
                <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3, pb: 1.5, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Box component={category.icon} sx={{ width: 22, height: 22, color: 'primary.main' }} />
                  <Typography variant="h6" component="h3" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {category.name}
                  </Typography>
                </Stack>
                <Grid container spacing={2}>
                  {categorySkills.map((skill) => (
                    <Grid key={skill.name} size={{ xs: 12, sm: 6, md: 4 }}>
                      <Card className="h-full">
                        <Stack direction="row" spacing={2} alignItems="flex-start">
                          <Box sx={{ color: 'primary.main', mt: 0.5 }}>
                            <SkillIcon icon={skill.icon} />
                          </Box>
                          <Box>
                            <Typography sx={{ fontWeight: 600, color: 'text.primary' }}>{skill.name}</Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>{skill.description}</Typography>
                          </Box>
                        </Stack>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Reveal>
            );
          })}
        </Stack>
      </Container>

      {/* Contact */}
      <Container maxWidth="md" sx={{ px: 3, pb: { xs: 10, md: 14 } }} id="contact">
        <Reveal>
          <Typography variant="h4" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' }, fontWeight: 700, color: 'text.primary', mb: 2 }}>
            Get in Touch
          </Typography>
          <Typography sx={{ fontSize: '1.0625rem', color: 'text.secondary', mb: 4, maxWidth: '34rem' }}>
            Whether you're looking to collaborate on a project, need consulting, or just want to chat about tech and talent—I'd love to hear from you!
          </Typography>

          <Grid container spacing={2}>
            {contactItems.map((item) => (
              <Grid key={item.title} size={{ xs: 12, sm: 6 }}>
                <Card className="h-full">
                  <MuiLink
                    href={item.href}
                    underline="none"
                    {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    sx={{ display: 'flex', alignItems: 'center', gap: 2, color: 'text.primary', '&:hover': { color: 'primary.main' } }}
                  >
                    <item.icon className="w-5 h-5" style={{ flexShrink: 0 }} />
                    <Box>
                      <Typography sx={{ fontWeight: 600, color: 'inherit' }}>{item.title}</Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>{item.label}</Typography>
                    </Box>
                  </MuiLink>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Reveal>
      </Container>
    </Box>
  );
}
