import { createTheme, alpha } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    glass: {
      background: string;
      border: string;
      shadow: string;
    };
    gradient: {
      primary: string;
      secondary: string;
      success: string;
      warning: string;
      error: string;
      purple: string;
    };
  }
  interface PaletteOptions {
    glass?: {
      background?: string;
      border?: string;
      shadow?: string;
    };
    gradient?: {
      primary?: string;
      secondary?: string;
      success?: string;
      warning?: string;
      error?: string;
      purple?: string;
    };
  }
}

export const getTheme = (mode: 'light' | 'dark') => createTheme({
  palette: {
    mode,
    primary: {
      main: '#6C63FF',
      light: '#9B8FFF',
      dark: '#4B44CC',
    },
    secondary: {
      main: '#00D4FF',
      light: '#66E8FF',
      dark: '#0099BB',
    },
    success: {
      main: '#00E5A0',
      light: '#66FFCC',
      dark: '#00A870',
    },
    warning: {
      main: '#FFB830',
      light: '#FFD080',
      dark: '#CC8800',
    },
    error: {
      main: '#FF4D6D',
      light: '#FF8099',
      dark: '#CC2244',
    },
    background: {
      default: mode === 'dark' ? '#0A0B1E' : '#F0F2FF',
      paper: mode === 'dark' ? '#12142A' : '#FFFFFF',
    },
    text: {
      primary: mode === 'dark' ? '#E8EAFF' : '#1A1B3E',
      secondary: mode === 'dark' ? '#8B8FBB' : '#5A5E8A',
    },
    divider: mode === 'dark' ? 'rgba(108,99,255,0.15)' : 'rgba(108,99,255,0.12)',
    glass: {
      background: mode === 'dark' ? 'rgba(18,20,42,0.7)' : 'rgba(255,255,255,0.65)',
      border: mode === 'dark' ? 'rgba(108,99,255,0.2)' : 'rgba(108,99,255,0.15)',
      shadow: mode === 'dark' ? '0 8px 32px rgba(0,0,0,0.4)' : '0 8px 32px rgba(108,99,255,0.1)',
    },
    gradient: {
      primary: 'linear-gradient(135deg, #6C63FF 0%, #00D4FF 100%)',
      secondary: 'linear-gradient(135deg, #FF6B9D 0%, #FFB830 100%)',
      success: 'linear-gradient(135deg, #00E5A0 0%, #00D4FF 100%)',
      warning: 'linear-gradient(135deg, #FFB830 0%, #FF6B9D 100%)',
      error: 'linear-gradient(135deg, #FF4D6D 0%, #FF8C42 100%)',
      purple: 'linear-gradient(135deg, #9B59B6 0%, #6C63FF 100%)',
    },
  },
  typography: {
    fontFamily: '"Space Grotesk", "Inter", sans-serif',
    h1: { fontWeight: 800, letterSpacing: '-0.02em' },
    h2: { fontWeight: 700, letterSpacing: '-0.01em' },
    h3: { fontWeight: 700, letterSpacing: '-0.01em' },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    body1: { fontFamily: '"Inter", sans-serif', fontWeight: 400 },
    body2: { fontFamily: '"Inter", sans-serif', fontWeight: 400 },
    button: { fontWeight: 600, letterSpacing: '0.02em', textTransform: 'none' },
    caption: { fontFamily: '"Inter", sans-serif' },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*': {
          scrollbarWidth: 'thin',
          scrollbarColor: mode === 'dark' ? '#6C63FF40 transparent' : '#6C63FF30 transparent',
        },
        '*::-webkit-scrollbar': { width: '6px', height: '6px' },
        '*::-webkit-scrollbar-track': { background: 'transparent' },
        '*::-webkit-scrollbar-thumb': {
          background: mode === 'dark' ? '#6C63FF50' : '#6C63FF30',
          borderRadius: '10px',
        },
        'html, body': {
          background: mode === 'dark' ? '#0A0B1E' : '#F0F2FF',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: mode === 'dark' ? 'rgba(18,20,42,0.8)' : 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(20px)',
          border: `1px solid ${mode === 'dark' ? 'rgba(108,99,255,0.2)' : 'rgba(108,99,255,0.15)'}`,
          boxShadow: mode === 'dark' ? '0 8px 32px rgba(0,0,0,0.3)' : '0 4px 24px rgba(108,99,255,0.08)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: mode === 'dark' ? '0 16px 48px rgba(108,99,255,0.2)' : '0 8px 32px rgba(108,99,255,0.15)',
            border: `1px solid ${mode === 'dark' ? 'rgba(108,99,255,0.4)' : 'rgba(108,99,255,0.3)'}`,
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '10px 24px',
          fontWeight: 600,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': { transform: 'translateY(-1px)' },
        },
        contained: {
          background: 'linear-gradient(135deg, #6C63FF 0%, #00D4FF 100%)',
          boxShadow: '0 4px 20px rgba(108,99,255,0.4)',
          '&:hover': {
            background: 'linear-gradient(135deg, #5B53EE 0%, #00BEE6 100%)',
            boxShadow: '0 8px 32px rgba(108,99,255,0.5)',
          },
        },
        outlined: {
          borderColor: mode === 'dark' ? 'rgba(108,99,255,0.5)' : 'rgba(108,99,255,0.3)',
          '&:hover': {
            borderColor: '#6C63FF',
            background: 'rgba(108,99,255,0.08)',
          },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: mode === 'dark' ? 'rgba(10,11,30,0.95)' : 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(30px)',
          borderRight: `1px solid ${mode === 'dark' ? 'rgba(108,99,255,0.2)' : 'rgba(108,99,255,0.12)'}`,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: mode === 'dark' ? 'rgba(10,11,30,0.9)' : 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(20px)',
          borderBottom: `1px solid ${mode === 'dark' ? 'rgba(108,99,255,0.15)' : 'rgba(108,99,255,0.1)'}`,
          boxShadow: 'none',
          color: mode === 'dark' ? '#E8EAFF' : '#1A1B3E',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 600,
          fontFamily: '"Inter", sans-serif',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            background: mode === 'dark' ? 'rgba(108,99,255,0.05)' : 'rgba(108,99,255,0.03)',
            '& fieldset': {
              borderColor: mode === 'dark' ? 'rgba(108,99,255,0.2)' : 'rgba(108,99,255,0.15)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(108,99,255,0.5)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#6C63FF',
            },
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          margin: '2px 8px',
          transition: 'all 0.2s ease',
          '&.Mui-selected': {
            background: 'linear-gradient(135deg, rgba(108,99,255,0.2) 0%, rgba(0,212,255,0.1) 100%)',
            borderLeft: '3px solid #6C63FF',
            '&:hover': {
              background: 'linear-gradient(135deg, rgba(108,99,255,0.25) 0%, rgba(0,212,255,0.15) 100%)',
            },
          },
        },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          fontFamily: '"Space Grotesk", sans-serif',
          fontWeight: 700,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          background: mode === 'dark' ? 'rgba(18,20,42,0.95)' : 'rgba(26,27,62,0.95)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(108,99,255,0.3)',
          borderRadius: 8,
          fontSize: '0.75rem',
          fontFamily: '"Inter", sans-serif',
        },
      },
    },
    MuiBadge: {
      styleOverrides: {
        badge: {
          fontWeight: 700,
          fontFamily: '"Inter", sans-serif',
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          height: 6,
        },
      },
    },
    MuiSkeleton: {
      styleOverrides: {
        root: {
          background: mode === 'dark' ? 'rgba(108,99,255,0.1)' : 'rgba(108,99,255,0.06)',
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        root: {
          width: 52,
          height: 30,
          padding: 0,
        },
        switchBase: {
          padding: 4,
          '&.Mui-checked': {
            transform: 'translateX(22px)',
            '& + .MuiSwitch-track': {
              background: 'linear-gradient(135deg, #6C63FF 0%, #00D4FF 100%)',
              opacity: 1,
            },
          },
        },
        thumb: {
          width: 22,
          height: 22,
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        },
        track: {
          borderRadius: 15,
          background: mode === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)',
          opacity: 1,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: `1px solid ${mode === 'dark' ? 'rgba(108,99,255,0.1)' : 'rgba(108,99,255,0.08)'}`,
          fontFamily: '"Inter", sans-serif',
        },
        head: {
          fontWeight: 700,
          fontFamily: '"Space Grotesk", sans-serif',
          background: mode === 'dark' ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.04)',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontFamily: '"Space Grotesk", sans-serif',
          fontWeight: 600,
          textTransform: 'none',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: 'all 0.2s ease',
          '&:hover': {
            background: mode === 'dark' ? 'rgba(108,99,255,0.15)' : 'rgba(108,99,255,0.08)',
            transform: 'scale(1.1)',
          },
        },
      },
    },
  },
});
