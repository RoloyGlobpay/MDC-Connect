import './App.css';
import { Box, Container, Typography } from '@mui/material';
import BannerPrincipal from './images/BannerPrincipal.png';
import ExpertList from './ExpertList';


function App() {
  return (
     <>
      <Container className='principal' sx={{mt: 4, mb: 2}}>
        <Box sx={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
          }}>
          <img src={BannerPrincipal} 
          alt="MDC Logo" 
          style={{ width: '1100px', height: '260px', display:'block' }} 
          content='center' /> 
        <Typography variant="h3" 
        sx={{
              position: 'absolute',
              color: 'white',
              fontWeight: 'bold',
              textShadow: '2px 2px 8px rgba(0,0,0,0.7)',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              width: '100%',
            }}
            >
          MDC Connect - Expert Finder
        </Typography>
        </Box>
      </Container>
      <Container maxWidth="md" style={{ marginTop: '2rem' }}>
        <ExpertList />
      </Container>
    </>
  );
}

export default App;
