import { createTheme } from '@mui/material/styles';

export const muiTheme = createTheme({
  palette: {
    primary: { main: '#76282d', dark: '#4d0e12', contrastText: '#fff8f1' },
    background: { default: '#f4f3ef', paper: '#fffdf8' },
    text: { primary: '#231815', secondary: '#625954' },
    divider: '#d8d1c9',
    success: { main: '#385642' }
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
    h5: { fontWeight: 750, letterSpacing: '-0.035em' },
    button: { fontWeight: 750, textTransform: 'none' }
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { minHeight: 40, borderRadius: 8, paddingInline: 14 }
      }
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 650 } }
    }
  }
});
