import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid2';
import Stack from '@mui/material/Stack';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';

import Link from '@/components/link/Link';
import SectionTitle from '@/components/section-title';
import Posts from './posts';
import AdditionalDetails from './additional-details';

export default function Overview() {
  return (
    <Box mt={5} mb={6}>
      {/* Full-Width Section Header Row (mirrors Work Experience rhythm) */}
      <Stack
        direction={{ sm: 'row', xs: 'column' }}
        justifyContent="space-between"
        alignItems={{ sm: 'center', xs: 'flex-start' }}
        spacing={2}
        mb={2.5}
      >
        <SectionTitle title="Education & Foundations" />

        <Button
          variant="outlined"
          size="small"
          component={Link}
          to="/publication"
          endIcon={<KeyboardArrowRight />}
          sx={{ borderRadius: 999, px: 2.25, fontWeight: 600 }}
        >
          See Research Work
        </Button>
      </Stack>

      {/* Equal-Height Side-by-Side Cards (7 / 5 proportions) */}
      <Grid container spacing={3} alignItems="stretch">
        <Grid size={{ md: 7, xs: 12 }}>
          <Posts />
        </Grid>

        <Grid size={{ md: 5, xs: 12 }}>
          <AdditionalDetails />
        </Grid>
      </Grid>
    </Box>
  );
}
