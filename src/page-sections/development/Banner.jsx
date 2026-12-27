import styled from '@mui/material/styles/styled';
const StyledImage = styled('img')(({
  theme
}) => ({
  marginTop: '-10rem',
  width: '100%',
  borderRadius: 20,
  position: 'relative',
  border: '3px solid transparent',
  background: 'linear-gradient(white, white) padding-box, linear-gradient(180deg, #8D766A 0%, #BEAC94 60%, #E3DCCB 100%) border-box',
  [theme.breakpoints.down('md')]: {
    marginTop: '-10rem'
  },
  [theme.breakpoints.down('sm')]: {
    marginTop: '-7rem'
  }
}));
export default function Banner() {
  return <StyledImage alt="hero" src="/static/aboutme/my_Banner_page.png" />;
}