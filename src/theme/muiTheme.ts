import { createTheme } from "@mui/material/styles";

export const brand = {
  navy: "#0B1F3A",
  cyan: "#22D3C5",
  blue: "#2563EB",
  slate: "#5B6B82",
  cream: "#FFF3D6",
  border: "#E2E8F0",
  text: "#0F1E33",
  gradient: "linear-gradient(135deg, #22D3C5 0%, #2563EB 100%)",
} as const;

export const muiTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: brand.navy,
      light: "#1B365D",
      dark: "#071528",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: brand.cyan,
      contrastText: brand.navy,
    },
    info: {
      main: brand.blue,
    },
    text: {
      primary: brand.text,
      secondary: brand.slate,
    },
    divider: brand.border,
    background: {
      default: "#F4F7FB",
      paper: "#FFFFFF",
    },
  },
  shape: {
    borderRadius: 10,
  },
  typography: {
    fontFamily: '"Inter", system-ui, "Segoe UI", Roboto, sans-serif',
    button: {
      textTransform: "none",
      fontWeight: 600,
      letterSpacing: 0,
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 10,
          paddingInline: 18,
          transition:
            "background-color .2s ease, box-shadow .2s ease, transform .2s ease",
        },
      },
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            "&:hover": {
              backgroundColor: "#1B365D",
              boxShadow: "0 8px 20px -8px rgba(11, 31, 58, .5)",
            },
          },
        },
        {
          props: { variant: "outlined", color: "primary" },
          style: {
            borderColor: "rgba(11, 31, 58, .25)",
            "&:hover": {
              borderColor: brand.navy,
              backgroundColor: "rgba(37, 99, 235, .06)",
            },
          },
        },
      ],
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
        elevation1: {
          boxShadow: "0 1px 2px rgba(11, 31, 58, .06)",
          border: `1px solid ${brand.border}`,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: "#FFFFFF",
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#94A3B8",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: brand.blue,
            borderWidth: 2,
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          "&.Mui-focused": {
            color: brand.blue,
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: brand.border,
        },
        head: {
          fontWeight: 600,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },
  },
});
