import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid2';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';

import SectionTitle from '@/components/section-title';

const CORE_TAGS = [
  'AI Automation',
  'Full-Stack Web & Desktop',
  'Voice & LLM Systems',
  'Enterprise Integrations',
  'Docker & CI/CD'
];

export default function Section2() {
  return (
    <Box py={{ md: 8, sm: 6, xs: 4 }}>
      <Grid container spacing={{ md: 6, sm: 4, xs: 4 }} alignItems="center">
        {/* Left Column: About Bio, Core Capabilities & CTA */}
        <Grid size={{ md: 6, xs: 12 }}>
          <SectionTitle title="About Me" />

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              fontSize: { sm: 16, xs: 15 },
              lineHeight: 1.8,
              mb: 3
            }}
          >
            I am an AI Automation Engineer &amp; Full-Stack Developer currently serving in the
            Office of AI Transformation &amp; Governance at the University of Rawalpindi (UOR). With
            a Computer Science foundation and peer-reviewed Computer Vision research, I design,
            build, and operate end-to-end software—spanning enterprise automation, AI/voice
            applications, full-stack web &amp; desktop products, and production infrastructure.
          </Typography>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap mb={3.5}>
            {CORE_TAGS.map((tag) => (
              <Chip
                key={tag}
                label={tag}
                size="small"
                variant="outlined"
                sx={{ fontWeight: 500 }}
              />
            ))}
          </Stack>

          <Button
            variant="outlined"
            color="primary"
            component={Link}
            to="/projects"
            endIcon={<KeyboardArrowRight />}
            sx={{
              borderRadius: 999,
              px: 2.75,
              fontWeight: 600,
              width: { xs: '100%', sm: 'auto' }
            }}
          >
            Explore Projects
          </Button>
        </Grid>

        {/* Right Column: Fluid, 100% Responsive Dual-Photo Editorial Overlap */}
        <Grid size={{ md: 6, xs: 12 }}>
          <Box
            sx={{
              position: 'relative',
              width: '100%',
              maxWidth: { xs: 360, sm: 440, md: 470 },
              aspectRatio: '10 / 9',
              mx: 'auto',
              mt: { xs: 1, md: 0 }
            }}
          >
            {/* Primary Formal Portrait */}
            <Box
              component="img"
              src="/static/aboutme/Rai-Abdullah-Nawaz.png"
              alt="Abdullah Nawaz"
              sx={{
                position: 'absolute',
                right: 0,
                top: 0,
                width: '67%',
                height: '86%',
                objectFit: 'cover',
                objectPosition: 'top center',
                borderRadius: { sm: 3, xs: 2.5 },
                boxShadow: 4,
                border: '1px solid',
                borderColor: 'divider'
              }}
            />

            {/* Secondary Workspace Portrait */}
            <Box
              component="img"
              src="/static/aboutme/Abdullah-Nawaz.jpeg"
              alt="Abdullah Nawaz at Workspace"
              sx={{
                position: 'absolute',
                left: 0,
                bottom: 0,
                width: '49%',
                height: '58%',
                objectFit: 'cover',
                objectPosition: 'center',
                borderRadius: { sm: 3, xs: 2.5 },
                boxShadow: 6,
                border: { sm: '5px solid', xs: '4px solid' },
                borderColor: 'background.default'
              }}
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
