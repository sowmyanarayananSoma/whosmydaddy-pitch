import * as React from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { createTheme } from '@mui/material/styles';
import { CacheProvider } from '@emotion/react';
import createEmotionCache from '../utils/createEmotionCache';

const clientSideEmotionCache = createEmotionCache();

const theme = createTheme({
  palette: {
    mode: 'light',
    background: {
      default: '#FFFCF5',
      paper: '#FFFFFF',
    },
    primary: { main: '#D63C2F' },   // bold red
    secondary: { main: '#F5A623' }, // warm amber/yellow
    text: {
      primary: '#1A1612',
      secondary: '#6B5E52',
    },
  },
  typography: {
    fontFamily: '"Inter", sans-serif',
    h1: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 600 },
    h2: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 600 },
    h3: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 500 },
    h4: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 500 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        '::selection': { background: '#FFD93D88', color: '#1A1612' },
      },
    },
  },
});

export default function MyApp({ Component, pageProps, emotionCache = clientSideEmotionCache }) {
  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </CacheProvider>
  );
}
