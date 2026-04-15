import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { ConfigProvider } from 'antd';
import { muiTheme, antdTheme } from './theme';
import router from './routes';
import FloatingChat from './components/chat/FloatingChat';

function App() {
  return (
    <ConfigProvider theme={antdTheme}>
      <ThemeProvider theme={muiTheme}>
        {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
        <CssBaseline />
        {/* <RouterProvider router={router} /> */}
        {/* Floating Chat at the absolute root */}
        <FloatingChat />
      </ThemeProvider>
    </ConfigProvider>
  );
}

export default App;
