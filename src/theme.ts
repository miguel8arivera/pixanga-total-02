import { createTheme } from '@mui/material/styles'

// Palette taken from a floodlit pitch: mown grass stripes, chalk lines, referee card.
export const pitch = {
  night: '#0B2415', // grass under floodlights
  touchline: '#123D22',
  stripeDark: '#1B5E30', // mown stripe A
  stripeLight: '#24763B', // mown stripe B
  chalk: '#F2F5EC', // painted lines
  paper: '#E4EBD8', // dry grass, section background
  yellowCard: '#F4C430', // single accent
}

// Fixed header height per breakpoint; anchored sections offset their scroll by the same amount.
export const headerHeight = { xs: 72, md: 96 }

const display = '"Big Shoulders Display Variable", "Arial Narrow", sans-serif'
const body = '"Hanken Grotesk Variable", "Helvetica Neue", Arial, sans-serif'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: pitch.stripeDark, contrastText: pitch.chalk },
    secondary: { main: pitch.yellowCard, contrastText: pitch.night },
    background: { default: pitch.paper, paper: pitch.chalk },
    text: { primary: pitch.night, secondary: '#3B5443' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: body,
    h1: { fontFamily: display, fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.01em' },
    h2: { fontFamily: display, fontWeight: 800, lineHeight: 0.95, letterSpacing: '0.005em' },
    h3: { fontFamily: display, fontWeight: 700, lineHeight: 1 },
    h6: { fontFamily: display, fontWeight: 700, fontSize: '1.6rem', lineHeight: 1.05 },
    button: { fontWeight: 700, textTransform: 'none', letterSpacing: '0.01em' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        '@media (prefers-reduced-motion: reduce)': { html: { scrollBehavior: 'auto' } },
        'section[id]': {
          scrollMarginTop: headerHeight.xs,
          '@media (min-width:900px)': { scrollMarginTop: headerHeight.md },
        },
      },
    },
  },
})
