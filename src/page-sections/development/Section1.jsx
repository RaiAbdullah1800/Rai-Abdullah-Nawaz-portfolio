import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid2';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import DnsRoundedIcon from '@mui/icons-material/DnsRounded';
import SectionTitle from '@/components/section-title';
// CUSTOM COMPONENTS
import { H2, H6, Paragraph } from '@/components/typography';

const LIST_1 = [
  {
    id: 1,
    image: '/static/landing/icons/react.png',
    title: 'React.js & TypeScript',
    description:
      'Build responsive, component-driven web and Electron desktop interfaces using React, TypeScript, Material-UI, and modern state management.'
  },
  {
    id: 2,
    image: '/static/landing/icons/js.png',
    title: 'Node.js & Express.js',
    description:
      'Develop modular RESTful APIs with Express.js, JWT authentication, role-based access control, and media-processing pipelines.'
  },
  {
    id: 3,
    image: '/static/landing/icons/mongodb.png',
    title: 'MongoDB',
    description:
      'Design flexible document schemas and scalable NoSQL storage for OCR pipelines, user management, and web applications.'
  }
];

const LIST_2 = [
  {
    id: 1,
    image: '/static/landing/icons/fastapi.png',
    title: 'Python & FastAPI',
    description:
      'Engineer high-throughput async backends, WebSocket telemetry streams, AI orchestration services, and legacy ERP automation engines.'
  },
  {
    id: 2,
    image: '/static/landing/icons/databasesecurity.png',
    title: 'PostgreSQL, Oracle & Redis',
    description:
      'Operate relational data systems with SQLAlchemy/Alembic, bridge legacy Oracle 10g/11g ERPs, and accelerate workloads with Redis caching and Celery queues.'
  },
  {
    id: 3,
    icon: DnsRoundedIcon,
    title: 'Docker & Linux GitOps',
    description:
      'Containerize production stacks with Docker Compose & Nginx, administer Staging/Production Linux VMs, and automate zero-SSH GitHub Actions releases.'
  }
];

export default function Section1() {
  return (
    <Container maxWidth="lg" sx={{ mt: { sm: 12, xs: 6 } }}>
      <SectionTitle centered title="Main Tools I’ve Worked with" />
      <Grid container spacing={2}>
        <Grid size={{ lg: 5, xs: 12 }}>
          <Box maxWidth={450} position="sticky" top={0} pt={4}>
            <H2 fontSize={36}>Full-Stack &amp; Infrastructure</H2>

            <Paragraph mt={2} fontSize={17} color="text.secondary" sx={{ lineHeight: 1.75 }}>
              I build end-to-end production software—from responsive React/TypeScript frontends and
              high-throughput Python/FastAPI backends to relational databases, legacy ERP bridges,
              and containerized Linux VM deployments.
            </Paragraph>
          </Box>
        </Grid>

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

function FeatureCard({ image, icon: IconComponent, title, description }) {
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
      {image ? (
        <img src={image} alt={title} width="64px" height="auto" style={{ marginBottom: 12 }} />
      ) : (
        IconComponent && (
          <Box
            sx={{
              width: 64,
              height: 64,
              mx: 'auto',
              mb: 1.5,
              borderRadius: 2.5,
              bgcolor: 'action.hover',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <IconComponent sx={{ fontSize: 34, color: 'primary.main' }} />
          </Box>
        )
      )}
      <H6 fontSize={18}>{title}</H6>
      <Paragraph fontSize={15} color="text.secondary" mt={1.5} sx={{ lineHeight: 1.65 }}>
        {description}
      </Paragraph>
    </Card>
  );
}
