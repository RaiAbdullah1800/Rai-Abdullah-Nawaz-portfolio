import Grid from '@mui/material/Grid2'; // CUSTOM COMPONENT

import FancyText from '@/components/fancy-text'; // STYLED COMPONENT

import { StyledRoot } from './styles';
export default function Section1() {
  return (
    <StyledRoot>
      <Grid container spacing={3}>
        <Grid
          size={{
            lg: 7,
            md: 7,
            xs: 12
          }}
        >
          <h1 className="title">
            <FancyText className="fancy-text">AI Automation</FancyText> &amp; <br />
            <FancyText className="fancy-text">Full-Stack</FancyText> Systems.
          </h1>
        </Grid>

        <Grid
          size={{
            lg: 5,
            md: 5,
            xs: 12
          }}
        >
          <p className="description">
            Explore production systems I have engineered end-to-end—spanning enterprise LMS &amp;
            legacy Oracle ERP automation, real-time telephony dialers, voice AI platforms, and
            full-stack web &amp; desktop products. Click any project to inspect its architecture,
            modules, and live links.
          </p>
        </Grid>
      </Grid>
    </StyledRoot>
  );
}
