import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid2';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';

import { H2, H6, Paragraph } from '@/components/typography';

const LIST_1 = [
  {
    id: 1,
    title: 'Enterprise Process Automation',
    description:
      'Automate institutional workflows end-to-end—covering ODL xAPI attendance engines, IAM/SSO lifecycle governance, compliance hubs, and automated PDF reporting.'
  },
  {
    id: 2,
    title: 'LLM, RAG & Voice AI Agents',
    description:
      'Build real-time voice companions and RAG document assistants using OpenAI, Hume AI, ElevenLabs, Deepgram, LangChain, and Azure Document Intelligence.'
  },
  {
    id: 3,
    title: 'Legacy ERP & API Bridges',
    description:
      'Design decoupled, self-healing synchronization pipelines connecting legacy monolithic Oracle 10g/11g ERPs with modern containerized web stacks.'
  }
];

const LIST_2 = [
  {
    id: 1,
    title: 'Computer Vision & OCR Pipelines',
    description:
      'Engineer video text extraction and document intelligence workflows with OpenCV, YOLO, Tesseract, FFmpeg, and peer-reviewed detection/recognition models.'
  },
  {
    id: 2,
    title: 'Real-Time Telephony & WebSockets',
    description:
      'Develop concurrent Asterisk ARI/PJSIP outbound campaign systems with DTMF capture, DID rotation, circuit breakers, and sub-second WebSocket telemetry.'
  },
  {
    id: 3,
    title: 'GitOps CI/CD & Production Ops',
    description:
      'Operate isolated Staging and Production Linux VMs with self-hosted GitHub Actions CD, automated DB migrations, SSL renewal, backups, and PII-sanitized rehydration.'
  }
];

export default function Section4() {
  return (
    <Container maxWidth="lg" sx={{ mt: { sm: 12, xs: 6 } }}>
      <Grid container spacing={2}>
        {/* LEFT SIDE: Heading and Description */}
        <Grid size={{ lg: 5, xs: 12 }}>
          <Box maxWidth={450} position="sticky" top={0} pt={4}>
            <H2 fontSize={36}>AI, Automation &amp; Production Systems</H2>
            <Paragraph mt={2} fontSize={17} color="text.secondary" sx={{ lineHeight: 1.75 }}>
              Beyond standard web apps, I specialize in engineering reliable AI and automation
              systems that operate in live production—bridging legacy enterprise databases,
              real-time voice/telephony, Computer Vision, and automated GitOps infrastructure.
            </Paragraph>
          </Box>
        </Grid>

        {/* RIGHT SIDE: Feature Cards */}
        <Grid container spacing={4} size={{ lg: 7, xs: 12 }}>
          <Grid size={{ lg: 6, xs: 12 }}>
            <Stack
              mt={{ lg: 12, xs: 6 }}
              spacing={{ md: 4, xs: 3 }}
              direction={{ lg: 'column', md: 'row', xs: 'column' }}
            >
              {LIST_1.map((item) => (
                <FeatureCard {...item} key={item.id} />
              ))}
            </Stack>
          </Grid>

          <Grid size={{ lg: 6, xs: 12 }}>
            <Stack
              spacing={{ md: 4, xs: 3 }}
              direction={{ lg: 'column', md: 'row', xs: 'column' }}
            >
              {LIST_2.map((item) => (
                <FeatureCard {...item} key={item.id} />
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
}

function FeatureCard({ title, description }) {
  return (
    <Card
      sx={{
        textAlign: 'center',
        padding: {
          xl: 5,
          lg: 4,
          md: 4,
          xs: 5
        },
        border: '1px solid',
        borderColor: 'divider'
      }}
    >
      <H6 fontSize={18}>{title}</H6>
      <Paragraph fontSize={15} color="text.secondary" mt={1.5} sx={{ lineHeight: 1.65 }}>
        {description}
      </Paragraph>
    </Card>
  );
}
