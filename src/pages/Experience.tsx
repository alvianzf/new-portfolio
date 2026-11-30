import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { experiences, projects, npmPackages } from '../data';
import {
  Box,
  Container,
  Stack,
  Typography,
  Button,
  Tooltip,
  IconButton,
  Link,
} from '@mui/material';
import Card from '../components/ui/Card';
import Reveal from '../components/ui/Reveal';
import HeroAccent from '../components/ui/HeroAccent';
import WorkMap from '../components/WorkMap';
import { Briefcase, Code, Terminal, Copy, Check } from 'lucide-react';
import SEO from '../components/SEO';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faReact, faNode, faPython, faJs, faPhp, faLaravel, faAws, faVuejs, faDocker, faWordpress, faGoogle
} from '@fortawesome/free-brands-svg-icons';
import { faDatabase, faServer, faFire, faHashtag } from '@fortawesome/free-solid-svg-icons';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

// Helper to map string tech to icons
const getTechIcon = (tech: string): IconDefinition | null => {
  const map: Record<string, IconDefinition> = {
    'React.js': faReact,
    'Next.js': faReact, // closest
    'Vue.js': faVuejs,
    'Node.js': faNode,
    'Express.js': faNode, // closest
    'JavaScript': faJs,
    'TypeScript': faJs, // closest
    'PHP': faPhp,
    'Laravel': faLaravel,
    'CodeIgniter': faFire,
    'Python': faPython,
    'AWS': faAws,
    'GCP': faGoogle,
    'Docker': faDocker,
    'WordPress': faWordpress,
    'PostgreSQL': faDatabase,
    'MongoDB': faDatabase,
    'Firestore': faFire,
    'Redis': faServer,
    'Nginx': faServer,
    'Algolia': faHashtag,
  };

  return map[tech] || null;
};

const tabs = [
  { id: 'roles', label: 'Roles' },
  { id: 'projects', label: 'Projects' },
  { id: 'npm', label: 'NPM Packages' },
] as const;

export default function Experience() {
  const [activeTab, setActiveTab] = useState<'roles' | 'projects' | 'npm'>('roles');
  const [copiedPkg, setCopiedPkg] = useState<string | null>(null);

  const handleCopy = (command: string) => {
    navigator.clipboard.writeText(command);
    setCopiedPkg(command);
    setTimeout(() => setCopiedPkg(null), 2000);
  };

  const experienceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "mainEntity": {
      "@type": "Person",
      "name": "Alvian Zachry Faturrahman",
      "url": "https://alvianzf.id",
      "hasCredential": experiences.map(exp => ({
        "@type": "EducationalOccupationalCredential",
        "name": exp.title,
        "recognizedBy": { "@type": "Organization", "name": exp.company }
      })),
      "hasOccupation": experiences.map(exp => ({
        "@type": "Role",
        "roleName": exp.title,
        "worksFor": { "@type": "Organization", "name": exp.company },
        "startDate": exp.period.split("–")[0].trim(),
        "description": Array.isArray(exp.description) ? exp.description[0] : exp.description
      }))
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', pb: { xs: 10, md: 16 } }}>
      <SEO
        title="Professional Experience"
        description="13+ years of full-stack engineering, program management, technical leadership, and developer hiring. Roles at Devshore Partners, TiketQ, Hacktiv8, and more."
        keywords={["Experience", "Resume", "CV", "Software Engineer", "Program Manager", "Tech Lead", "Alvian Zachry Faturrahman", "Indonesia", "Batam"]}
        schema={experienceSchema}
      />

      <Container maxWidth="md" sx={{ position: 'relative', pt: { xs: '7rem', md: '9rem' }, pb: { xs: 6, md: 8 } }}>
        <HeroAccent variant="timeline" sx={{ top: '2rem', right: '-3rem' }} />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Typography sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.06em', mb: 1.5 }}>
            Career Timeline
          </Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.25rem', md: '3rem' }, fontWeight: 800, color: 'text.primary', lineHeight: 1.15, mb: 3 }}>
            13+ Years of <Box component="span" sx={{ color: 'primary.main' }}>"It Works Locally."</Box>
          </Typography>
          <Box sx={{ borderLeft: '3px solid', borderColor: 'primary.main', pl: 2.5 }}>
            <Typography sx={{ fontSize: '1.0625rem', color: 'text.secondary', lineHeight: 1.7, fontStyle: 'italic' }}>
              "Recovering engineer turned manager who wears too many hats. I've gone from writing PHP (sorry) to judging other people's algorithms. I build systems, manage chaos, and occasionally claim credit for my team's hard work."
            </Typography>
          </Box>
        </motion.div>
      </Container>

      {/* Where I've worked — hover a pin for company + years */}
      <Container maxWidth="md" sx={{ pb: { xs: 6, md: 8 } }}>
        <Reveal>
          <Card>
            <Typography sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>Where I've Worked</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
              Hover a pin to see the company and years.
            </Typography>
            <WorkMap interactive height={320} />
          </Card>
        </Reveal>
      </Container>

      {/* Tabs — plain underlined text */}
      <Box sx={{ position: 'sticky', top: '4.5rem', zIndex: 20, bgcolor: 'background.default', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="md">
          <Stack direction="row" spacing={{ xs: 3, md: 5 }}>
            {tabs.map((tab) => (
              <Box
                key={tab.id}
                component="button"
                onClick={() => setActiveTab(tab.id)}
                sx={{
                  bgcolor: 'transparent',
                  border: 0,
                  cursor: 'pointer',
                  py: 2.5,
                  fontSize: { xs: '0.9375rem', md: '1rem' },
                  fontWeight: 600,
                  fontFamily: 'inherit',
                  color: activeTab === tab.id ? 'text.primary' : 'text.secondary',
                  position: 'relative',
                  '&:hover': { color: 'text.primary' },
                }}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="experience-tab-underline"
                    style={{ position: 'absolute', left: 0, right: 0, bottom: -1, height: 2, background: 'var(--accent-primary)' }}
                  />
                )}
              </Box>
            ))}
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ pt: { xs: 6, md: 8 } }}>
        <AnimatePresence mode="wait">
          {/* ROLES — a plain vertical timeline */}
          {activeTab === 'roles' && (
            <motion.div
              key="roles"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Stack spacing={0}>
                {experiences.map((exp, index) => (
                  <Box key={index} sx={{ display: 'flex', gap: { xs: 3, md: 5 }, pb: index < experiences.length - 1 ? 6 : 0 }}>
                    <Box sx={{ flexShrink: 0, width: { xs: 70, md: 120 }, textAlign: 'right', pt: 0.5 }}>
                      <Typography sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' }, fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase' }}>
                        {exp.period}
                      </Typography>
                    </Box>
                    <Box sx={{ position: 'relative', flexShrink: 0, width: 2, bgcolor: 'divider' }}>
                      <Box sx={{ position: 'absolute', top: 6, left: '50%', transform: 'translateX(-50%)', width: 10, height: 10, borderRadius: '50%', bgcolor: 'primary.main' }} />
                    </Box>
                    <Box sx={{ flex: 1, pb: 1 }}>
                      <Typography variant="h3" sx={{ fontSize: '1.25rem', fontWeight: 700, color: 'text.primary' }}>
                        {exp.title}
                      </Typography>
                      <Typography sx={{ color: 'text.secondary', fontWeight: 500, mb: 1.5 }}>{exp.company}</Typography>

                      <Box sx={{ color: 'text.secondary', lineHeight: 1.75, fontSize: '0.9375rem', mb: 1.5 }}>
                        {Array.isArray(exp.description) ? (
                          <Stack component="ul" spacing={1} sx={{ listStyle: 'disc', pl: 2.5, m: 0 }}>
                            {exp.description.map((item, i) => <li key={i}>{item}</li>)}
                          </Stack>
                        ) : (
                          <Typography sx={{ fontSize: '0.9375rem' }}>{exp.description}</Typography>
                        )}
                      </Box>

                      {exp.techStack && (
                        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1.5 }}>
                          {exp.techStack.map((tech) => (
                            <Stack key={tech} direction="row" spacing={0.5} alignItems="center" sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}>
                              {getTechIcon(tech) && <FontAwesomeIcon icon={getTechIcon(tech)!} style={{ width: 11, height: 11, opacity: 0.6 }} />}
                              <span>{tech}</span>
                            </Stack>
                          ))}
                        </Stack>
                      )}
                    </Box>
                  </Box>
                ))}
              </Stack>
            </motion.div>
          )}

          {/* PROJECTS */}
          {activeTab === 'projects' && (
            <motion.div key="projects" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 3 }}>
                {projects.map((proj, index) => {
                  const IconComponent = proj.icon || Code;
                  return (
                    <Card key={index} className="h-full">
                      <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                        <Box sx={{ color: 'primary.main' }}>
                          {IconComponent && typeof IconComponent === 'object' && 'prefix' in IconComponent ? (
                            <FontAwesomeIcon icon={IconComponent as IconDefinition} style={{ width: 22, height: 22 }} />
                          ) : IconComponent ? (
                            <IconComponent size={22} />
                          ) : null}
                        </Box>
                        <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: 'text.secondary' }}>{proj.period}</Typography>
                      </Stack>
                      <Typography variant="h3" sx={{ fontSize: '1.125rem', fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
                        {proj.title}
                      </Typography>
                      <Typography sx={{ fontSize: '0.875rem', color: 'primary.main', fontWeight: 500, mb: 1.5 }}>{proj.company}</Typography>
                      <Typography sx={{ color: 'text.secondary', fontSize: '0.875rem', lineHeight: 1.7, mb: 2 }}>
                        {Array.isArray(proj.description) ? proj.description[0] : proj.description}
                      </Typography>
                      {proj.link && (
                        <Link href={proj.link} target="_blank" rel="noopener noreferrer" underline="hover" sx={{ fontSize: '0.75rem', fontWeight: 700, color: 'primary.main' }}>
                          View Project →
                        </Link>
                      )}
                    </Card>
                  );
                })}
              </Box>
            </motion.div>
          )}

          {/* NPM PACKAGES */}
          {activeTab === 'npm' && (
            <motion.div key="npm" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 3 }}>
                {npmPackages.map((pkg, index) => (
                  <Card key={index} className="h-full">
                    <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                      <Terminal size={28} color="currentColor" style={{ opacity: 0.6 }} />
                      <Link href={pkg.url} target="_blank" rel="noopener noreferrer" underline="hover" sx={{ fontSize: '0.75rem', fontWeight: 700, color: 'primary.main' }}>
                        View on NPM →
                      </Link>
                    </Stack>
                    <Typography variant="h3" sx={{ fontSize: '1.0625rem', fontWeight: 700, color: 'text.primary', mb: 1, fontFamily: 'monospace' }}>
                      {pkg.name}
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', fontSize: '0.875rem', mb: 2.5, minHeight: 40 }}>{pkg.description}</Typography>
                    <Box sx={{ position: 'relative' }}>
                      <Box
                        component="code"
                        sx={{ display: 'block', bgcolor: 'background.default', borderRadius: 1, p: 1.5, pr: 6, fontFamily: 'monospace', fontSize: '0.75rem', color: 'text.secondary', overflowX: 'auto', whiteSpace: 'nowrap', border: '1px solid', borderColor: 'divider' }}
                      >
                        {pkg.command}
                      </Box>
                      <Tooltip title="Copy to install">
                        <IconButton
                          onClick={() => handleCopy(pkg.command)}
                          size="small"
                          sx={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', color: 'text.secondary' }}
                        >
                          {copiedPkg === pkg.command ? <Check size={16} color="#22c55e" /> : <Copy size={16} />}
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Card>
                ))}
              </Box>
            </motion.div>
          )}
        </AnimatePresence>

        <Reveal>
          <Box sx={{ mt: { xs: 10, md: 14 }, textAlign: 'center', maxWidth: '36rem', mx: 'auto' }}>
            <Card>
              <Typography variant="h3" sx={{ fontSize: '1.375rem', fontWeight: 700, color: 'text.primary', mb: 1.5 }}>
                Want to land a role like these?
              </Typography>
              <Typography sx={{ color: 'text.secondary', mb: 3 }}>
                I mentor aspiring engineers to help them crack technical interviews and level up their careers.
              </Typography>
              <Button href="/mentorship" variant="contained" size="large" sx={{ px: 3, py: 1.25, borderRadius: 1.5, fontWeight: 600 }}>
                Explore Mentorship
              </Button>
            </Card>

            <Link
              href="/Alvian_Zachry_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              underline="hover"
              sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mt: 4, fontWeight: 600, color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
            >
              <Briefcase size={16} />
              Download Curated Resume
            </Link>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
}
