import React from 'react';
import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import WagonsTable from './components/WagonsTable';

export default function App() {
  return (
    <>
      <CssBaseline />
      <Container maxWidth="lg" className="app-container">
        <Typography variant="h5" gutterBottom>
          Wagon Manager — Admin UI
        </Typography>
        <WagonsTable />
      </Container>
    </>
  );
}