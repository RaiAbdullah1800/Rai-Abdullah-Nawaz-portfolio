import React from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Grid2 as Grid,
  Stack,
  Typography
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import SectionTitle from '@/components/section-title';

const EXPERIENCES = [
  {
    id: 'uor',
    current: true,
    duration: 'Aug 2026 — Present',
    location: 'Rawalpindi, Pakistan',
    role: 'AI Automation Engineer',
    organization: 'University of Rawalpindi (UOR)',
    department: 'Office of AI Transformation & Governance',
    summary:
      'Own end-to-end design, development, deployment, and production support for university-wide AI and process automation systems—managing server infrastructure, legacy integrations, live troubleshooting, and faculty training.',
    links: [
      { label: 'View Projects', to: '/projects' },
      {
        label: 'UOR Training Feature',
        href: 'https://uor.edu.pk/news-event/university-of-rawalpindi-conducts-training-on-ai-integrated-academic-workflows-and-moodle-management'
      }
    ]
  },
  {
    id: 'szl',
    current: false,
    duration: 'Dec 2024 — Sep 2025',
    location: 'Kharian, Pakistan',
    role: 'AI Engineer',
    organization: 'Smart Zone Leaders (Pvt) Ltd',
    summary:
      'Engineered and shipped AI-powered full-stack web products for real-world business use cases, handling backend APIs, frontend interfaces, AI integrations, and production deployments.'
  },
  {
    id: 'uog-research',
    current: false,
    duration: 'Jul 2024 — Dec 2024',
    location: 'Gujrat, Pakistan',
    role: 'Research Associate',
    organization: 'Dr. Zahid Iqbal Lab, University of Gujrat',
    summary:
      'Led applied Computer Vision research, model experimentation, and manuscript preparation resulting in a peer-reviewed journal publication (IJIST, 2025).',
    links: [{ label: 'View Publication', to: '/publication' }]
  }
];

export default function SZLExperience() {
  const cvLink = 'https://drive.google.com/file/d/1-MT7z7UKPi0S67FIYlYOkhOvr0nLKyTc/view?usp=sharing';

  return (
    <Box mt={5} mb={6}>
      <Stack
        direction={{ sm: 'row', xs: 'column' }}
        justifyContent="space-between"
        alignItems={{ sm: 'center', xs: 'flex-start' }}
        spacing={2}
        mb={2.5}
      >
        <SectionTitle title="Work Experience" />

        <Button
          variant="outlined"
          size="small"
          startIcon={<DownloadIcon fontSize="small" />}
          component="a"
          href={cvLink}
          target="_blank"
          rel="noopener noreferrer"
          sx={{ borderRadius: 999, px: 2.25, fontWeight: 600 }}
        >
          View Full CV
        </Button>
      </Stack>

      <Card
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          overflow: 'hidden'
        }}
      >
        {EXPERIENCES.map((exp, index) => (
          <React.Fragment key={exp.id}>
            <Box
              sx={{
                px: { xs: 2.5, sm: 4 },
                py: { xs: 2.5, sm: 3.25 },
                borderLeft: exp.current ? '3px solid' : '3px solid transparent',
                borderLeftColor: exp.current ? 'primary.main' : 'transparent',
                transition: 'background-color 0.2s ease',
                '&:hover': {
                  bgcolor: 'action.hover'
                }
              }}
            >
              <Grid container spacing={{ xs: 1.25, md: 3 }} alignItems="flex-start">
                {/* Left Column: Duration & Location */}
                <Grid size={{ md: 3, xs: 12 }}>
                  <Typography
                    variant="caption"
                    fontWeight={700}
                    color={exp.current ? 'primary.main' : 'text.secondary'}
                    sx={{
                      display: 'block',
                      letterSpacing: '0.03em',
                      textTransform: 'uppercase',
                      mt: { md: 0.4, xs: 0 }
                    }}
                  >
                    {exp.duration}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.25 }}>
                    {exp.location}
                  </Typography>
                </Grid>

                {/* Right Column: Role, Organization & Concise Ownership Summary */}
                <Grid size={{ md: 9, xs: 12 }}>
                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    flexWrap="wrap"
                    useFlexGap
                    mb={0.4}
                  >
                    <Typography variant="subtitle1" fontWeight={700} sx={{ lineHeight: 1.3 }}>
                      {exp.role}
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary" sx={{ lineHeight: 1.3 }}>
                      · {exp.organization}
                    </Typography>
                    {exp.current && (
                      <Chip
                        label="Current"
                        color="primary"
                        size="small"
                        sx={{ height: 20, fontSize: 11, fontWeight: 600 }}
                      />
                    )}
                  </Stack>

                  {exp.department && (
                    <Typography
                      variant="caption"
                      color="primary.main"
                      fontWeight={600}
                      sx={{ display: 'block', mb: 1 }}
                    >
                      {exp.department}
                    </Typography>
                  )}

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ lineHeight: 1.7, maxWidth: 680 }}
                  >
                    {exp.summary}
                  </Typography>

                  {exp.links && (
                    <Stack direction="row" spacing={2.5} flexWrap="wrap" useFlexGap mt={1.5}>
                      {exp.links.map((item, lIdx) =>
                        item.to ? (
                          <Box
                            key={lIdx}
                            component={Link}
                            to={item.to}
                            sx={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 0.4,
                              fontSize: 13,
                              fontWeight: 600,
                              color: 'primary.main',
                              textDecoration: 'none',
                              '&:hover': { textDecoration: 'underline' }
                            }}
                          >
                            {item.label}
                            <NorthEastIcon sx={{ fontSize: 14 }} />
                          </Box>
                        ) : (
                          <Box
                            key={lIdx}
                            component="a"
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 0.4,
                              fontSize: 13,
                              fontWeight: 600,
                              color: 'text.primary',
                              textDecoration: 'none',
                              opacity: 0.85,
                              '&:hover': { opacity: 1, textDecoration: 'underline' }
                            }}
                          >
                            {item.label}
                            <NorthEastIcon sx={{ fontSize: 14 }} />
                          </Box>
                        )
                      )}
                    </Stack>
                  )}
                </Grid>
              </Grid>
            </Box>

            {index < EXPERIENCES.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </Card>
    </Box>
  );
}
