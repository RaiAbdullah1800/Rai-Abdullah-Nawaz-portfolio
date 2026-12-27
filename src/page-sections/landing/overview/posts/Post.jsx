import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const CORE_AREAS = [
  'Software Engineering',
  'Algorithms & Data Structures',
  'Computer Vision',
  'Artificial Intelligence'
];

export default function Post() {
  return (
    <Card
      sx={{
        height: '100%',
        p: { xs: 2.5, sm: 3 },
        border: '1px solid',
        borderColor: 'divider',
        borderLeft: '3px solid',
        borderLeftColor: 'primary.main',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}
    >
      <Box>
        <Typography
          variant="caption"
          fontWeight={700}
          color="primary.main"
          sx={{ display: 'block', letterSpacing: '0.03em', textTransform: 'uppercase', mb: 0.5 }}
        >
          Oct 2020 — Jul 2024
        </Typography>

        <Typography variant="h6" fontWeight={700} sx={{ lineHeight: 1.3 }}>
          Bachelor in Computer Science
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25, mb: 1.75 }}>
          University of Gujrat · Gujrat, Pakistan
        </Typography>

        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap mb={1.75}>
          <Chip label="A+ Final Year Project" color="primary" size="small" sx={{ fontWeight: 600 }} />
          <Chip label="Published IJIST 2025" variant="outlined" size="small" sx={{ fontWeight: 500 }} />
        </Stack>

        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
          Built a strong academic foundation in software engineering, algorithms, and Computer
          Vision—graduating with an A+ Final Year Project (Readorama OCR) and contributing to
          peer-reviewed journal research.
        </Typography>
      </Box>

      <Box mt={2.5}>
        <Divider sx={{ mb: 1.75 }} />
        <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" mb={1}>
          Core Focus Areas
        </Typography>
        <Stack direction="row" spacing={0.85} flexWrap="wrap" useFlexGap>
          {CORE_AREAS.map((area) => (
            <Chip
              key={area}
              label={area}
              size="small"
              variant="outlined"
              sx={{ height: 24, fontSize: 11.5, fontWeight: 500 }}
            />
          ))}
        </Stack>
      </Box>
    </Card>
  );
}
