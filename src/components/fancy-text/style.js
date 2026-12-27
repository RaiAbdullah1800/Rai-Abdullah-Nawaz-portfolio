import styled from '@mui/material/styles/styled';
export const StyledFancyText = styled('span')(() => ({
  background: 'linear-gradient(90deg, #FFFDF9 15%, #F3E3C3 85%)',
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent'
}));