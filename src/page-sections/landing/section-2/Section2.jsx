import Grid from '@mui/material/Grid2';
import Button from '@mui/material/Button'; // MUI ICON COMPONENT

import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight'; // CUSTOM COMPONENTS

import ProgressItem from './ProgressItem';
import { Paragraph } from '@/components/typography';
import SectionTitle from '@/components/section-title'; // STYLED COMPONENT
import { Link } from 'react-router-dom';

import { ImageWrapper, ProgressWrapper } from './styles';
export default function Section2() {
  return <div className="py-10">
      <Grid container spacing={3} alignItems="center">
        <Grid size={{
        xl: 6,
        lg: 6,
        xs: 12
      }}>
          <SectionTitle title="Who am I?" />

          <Paragraph fontSize={16} color="text.secondary" pr={{ md: 7, xs: 0 }} sx={{ lineHeight: 1.75 }}>
            I am an AI Automation Engineer &amp; Full-Stack Developer currently serving in the Office of AI Transformation &amp; Governance at the University of Rawalpindi (UOR). After graduating in Computer Science (UOG) and publishing peer-reviewed Computer Vision research, I built production AI web platforms at SmartZone Leaders before stepping into solo end-to-end ownership of enterprise systems at UOR—bridging legacy Oracle ERPs, containerized LMS platforms, real-time telephony, and GitOps infrastructure.
          </Paragraph>

          <ProgressWrapper>
            <ProgressItem title="AI & Process Automation" value={90} />
            <ProgressItem title="Full-Stack & Backend APIs" value={90} />
            <ProgressItem title="DevOps & GitOps (CI/CD)" value={85} />
          </ProgressWrapper>

          <ProgressWrapper>
            <ProgressItem title="AI / LLM & Voice Systems" value={85} />
            <ProgressItem title="Machine Learning & CV" value={75} />
          </ProgressWrapper>
          <Button variant="outlined" color="primary" component={Link} to="/projects">
            For More Visit Projects Section <KeyboardArrowRight />
          </Button>
        </Grid>

        <Grid size={{
        xl: 6,
        lg: 6,
        xs: 12
      }}>
          <ImageWrapper>
            <img src="/static/aboutme/Abdullah-Nawaz.jpeg" alt="about" width="40%" />
            <img src="/static/aboutme/Rai-Abdullah-Nawaz.png" alt="about" width="50%" />
          </ImageWrapper>
        </Grid>
      </Grid>
    </div>;
}