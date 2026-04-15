import { createTheme } from '@mui/material/styles';

// Material UI Theme Configuration
export const muiTheme = createTheme({
  palette: {
    primary: {
      main: '#4f46e5', // Indigo-600
    },
    secondary: {
      main: '#3b82f6', // Blue-500
    },
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
  },
});

// Ant Design Theme Token Configuration
export const antdTheme = {
  token: {
    colorPrimary: '#4f46e5',
    borderRadius: 6,
  },
};
