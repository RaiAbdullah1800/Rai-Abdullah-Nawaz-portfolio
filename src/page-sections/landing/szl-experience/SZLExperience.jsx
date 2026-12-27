import React from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import SchoolIcon from '@mui/icons-material/School';
import SectionTitle from '@/components/section-title';

const EXPERIENCES = [
  {
    id: 'uor',
    current: true,
    role: 'AI Automation Engineer',
    department: 'Office of AI Transformation & Governance',
    organization: 'University of Rawalpindi (UOR)',
    location: 'Rawalpindi, Pakistan',
    duration: 'Aug 2026 – Present',
    bullets: [
      'Architected, built, and deployed a containerized Enterprise LMS (Moodle 4.5 LTS, PHP 8.3, PostgreSQL 16, Redis 7, Nginx) across Staging & Production Linux VMs with 57,000+ LOC and solo end-to-end ownership.',
      'Engineered a decoupled Python automation bridge (Oracle 10g/11g Thick Mode) eliminating manual course provisioning, enrollment reconciliation, Google Workspace OAuth 2.0 IAM/SSO, and HEC 75% attendance compliance.',
      'Built flagship institutional automation suites including ODL Activity-Based Attendance (H5P/xAPI telemetry), Maker-Checker Governance, Master Course Merging, and Double-Blind QEC Evaluation with automated A4 PDF reporting.',
      'Engineered the UOR Automated Outbound Calling Campaign System (FastAPI, Asterisk ARI, PJSIP, Redis, Celery, WebSockets) scaling lead qualification across 90,000+ prospects with 10-DID rotation and circuit-breaker safeguards.',
      'Automated zero-SSH release engineering with self-hosted GitHub Actions GitOps CI/CD, daily backups, SSL renewal, PII-sanitized Staging rehydration, and led official UOR faculty training on Moodle & ERP workflows.'
    ],
    actions: [
      {
        label: 'View UOR Case Studies',
        to: '/projects',
        variant: 'contained'
      },
      {
        label: 'Official UOR Training Feature',
        href: 'https://uor.edu.pk/news-event/university-of-rawalpindi-conducts-training-on-ai-integrated-academic-workflows-and-moodle-management',
        variant: 'outlined',
        icon: 'school'
      }
    ]
  },
  {
    id: 'szl',
    current: false,
    role: 'AI Engineer',
    organization: 'Smart Zone Leaders (Pvt) Ltd',
    location: 'Kharian, Pakistan',
    duration: 'Dec 2024 – Sep 2025',
    bullets: [
      'Designed and deployed AI-powered full-stack web applications for real-world business use cases, bridging ML models with production software.',
      'Developed scalable FastAPI backend services to serve trained models as REST & WebSocket APIs for real-time inference and voice AI workflows.',
      'Integrated modern React.js / TypeScript frontends with AI services, Docker containerization, and GitHub Actions CI/CD pipelines.',
      'Collaborated with cross-functional teams to deliver, monitor, and iteratively improve production-ready intelligent applications.'
    ]
  },
  {
    id: 'uog-research',
    current: false,
    role: 'Research Associate',
    organization: 'Dr. Zahid Iqbal Lab, University of Gujrat',
    location: 'Gujrat, Pakistan',
    duration: 'Jul 2024 – Dec 2024',
    bullets: [
      'Conducted Computer Vision & OCR research, experimentation, and data analysis leading to a peer-reviewed journal publication (IJIST, 2025).',
      'Managed the end-to-end research workflow from model benchmarking and documentation to manuscript preparation and publication.',
      'Coordinated research activities and technical communication under the supervision of Dr. Zahid Iqbal.'
    ],
    actions: [
      {
        label: 'View Published Research',
        to: '/publication',
        variant: 'outlined'
      }
    ]
  }
];

export default function SZLExperience() {
  const cvLink = 'https://drive.google.com/file/d/1-MT7z7UKPi0S67FIYlYOkhOvr0nLKyTc/view?usp=sharing';

  return (
    <Box mt={4} mb={6}>
      <SectionTitle title="Work Experience" />

      <Stack spacing={3}>
        {EXPERIENCES.map((exp) => (
          <Card
            key={exp.id}
            sx={{
              p: { xs: 2.5, sm: 3.5 },
              border: exp.current ? '1.5px solid' : '1px solid',
              borderColor: exp.current ? 'primary.main' : 'divider'
            }}
          >
            <Stack spacing={2}>
              <Box>
                <Stack
                  direction="row"
                  spacing={1.25}
                  alignItems="center"
                  flexWrap="wrap"
                  useFlexGap
                  mb={0.5}
                >
                  <Typography variant="h6" fontWeight={700}>
                    {exp.role}
                  </Typography>
                  {exp.current && (
                    <Chip
                      label="Current Role"
                      color="primary"
                      size="small"
                      sx={{ height: 22, fontSize: 11, fontWeight: 600 }}
                    />
                  )}
                </Stack>

                {exp.department && (
                  <Typography variant="body2" color="primary.main" fontWeight={600} mb={0.25}>
                    {exp.department}
                  </Typography>
                )}

                <Typography variant="body2" color="text.secondary">
                  {exp.organization} — {exp.location} • {exp.duration}
                </Typography>
              </Box>

              <List dense sx={{ pt: 0 }}>
                {exp.bullets.map((text, idx) => (
                  <ListItem key={idx} alignItems="flex-start" disableGutters sx={{ py: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 24, mt: 0.6 }}>
                      <FiberManualRecordIcon sx={{ fontSize: 8, color: 'primary.main' }} />
                    </ListItemIcon>
                    <ListItemText
                      primaryTypographyProps={{ variant: 'body2', sx: { lineHeight: 1.65 } }}
                      primary={text}
                    />
                  </ListItem>
                ))}
              </List>

              {exp.actions && (
                <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
                  {exp.actions.map((action, aIdx) =>
                    action.to ? (
                      <Button
                        key={aIdx}
                        component={Link}
                        to={action.to}
                        variant={action.variant}
                        size="small"
                        endIcon={<KeyboardArrowRightIcon />}
                      >
                        {action.label}
                      </Button>
                    ) : (
                      <Button
                        key={aIdx}
                        component="a"
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant={action.variant}
                        size="small"
                        startIcon={action.icon === 'school' ? <SchoolIcon fontSize="small" /> : undefined}
                        endIcon={<OpenInNewIcon sx={{ fontSize: 15 }} />}
                      >
                        {action.label}
                      </Button>
                    )
                  )}
                </Stack>
              )}
            </Stack>
          </Card>
        ))}
      </Stack>

      <Box mt={3}>
        <Button
          variant="contained"
          startIcon={<DownloadIcon />}
          component="a"
          href={cvLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          Click for CV
        </Button>
      </Box>
    </Box>
  );
}
