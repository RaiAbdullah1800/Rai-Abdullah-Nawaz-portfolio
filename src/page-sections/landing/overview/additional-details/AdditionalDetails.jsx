import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import useTheme from '@mui/material/styles/useTheme';
import { H6 } from '@/components/typography';
import Education from '@/icons/Education';
import BriefcaseOutlined from '@/icons/BriefcaseOutlined';

export default function AdditionalDetails() {
  const theme = useTheme();

  const roles = [
    {
      title: 'Teaching Assistant, AI Lab',
      period: 'Nov 2023 – Mar 2024',
      subtitle: 'Supervised by Dr. Zahid Iqbal · University of Gujrat',
      Icon: Education,
      color: theme.palette.info.main
    },
    {
      title: 'Lab Assistant, Programming Fundamentals',
      period: 'Nov 2022 – Mar 2023',
      subtitle: 'Supervised by Adeel Ahmed · University of Gujrat',
      Icon: Education,
      color: theme.palette.warning.main
    },
    {
      title: 'MERN Stack Developer',
      period: '2023 – 2024',
      subtitle: 'BIC Business Incubation Center · University of Gujrat',
      Icon: BriefcaseOutlined,
      color: theme.palette.error.main
    }
  ];

  return (
    <Card
      sx={{
        height: '100%',
        p: { xs: 2.5, sm: 3 },
        border: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start'
      }}
    >
      <H6 fontSize={16} mb={2}>
        University Roles &amp; Teaching
      </H6>

      <Stack spacing={1.75}>
        {roles.map((item, idx) => {
          const IconComponent = item.Icon;
          return (
            <Box key={item.title}>
              <Stack direction="row" spacing={1.5} alignItems="flex-start">
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: 1.5,
                    bgcolor: alpha(item.color, 0.14),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    mt: 0.25
                  }}
                >
                  <IconComponent sx={{ fontSize: 18, color: item.color }} />
                </Box>

                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ lineHeight: 1.35 }}>
                    {item.title}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="primary.main"
                    fontWeight={600}
                    sx={{ display: 'block', my: 0.15 }}
                  >
                    {item.period}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.45 }}>
                    {item.subtitle}
                  </Typography>
                </Box>
              </Stack>

              {idx < roles.length - 1 && <Divider sx={{ mt: 1.75 }} />}
            </Box>
          );
        })}
      </Stack>
    </Card>
  );
}
