import { createTheme } from "@mui/material/styles";
import config from "../../site.config.js";

const { colors } = config;

const palette = {
  mode: "dark",
  text: {
    heading: colors.primary,
    primary: colors.text,
    secondary: colors.textSecondary,
  },
  primary: {
    main: colors.primary,
  },
  divider: colors.border,
  background: {
    default: colors.background,
    paper: colors.surface,
    paperShade: colors.surface,
    paperDark: colors.surface,
  },
  border: {
    main: colors.border,
    dark: colors.border,
  },
  scrollBar: {
    track: colors.background,
    thumb: colors.border,
    active: colors.textSecondary,
  },
  link: {
    main: colors.link,
  },
};

const fontFamily = `var(--font-body), sans-serif`;
const headingFontFamily = `var(--font-heading), sans-serif`;

const theme = createTheme({
  palette,
  typography: {
    fontFamily,
    h1: { fontWeight: 700, fontSize: "3rem", color: palette.text.heading, fontFamily: headingFontFamily },
    h2: { fontWeight: 700, fontSize: "2.5rem", color: palette.text.heading, fontFamily: headingFontFamily },
    h3: { fontWeight: 600, fontSize: "2rem", color: palette.text.heading, fontFamily: headingFontFamily },
    h4: { fontWeight: 500, fontSize: "1.5rem", color: palette.text.heading, fontFamily: headingFontFamily },
    h5: { fontWeight: 500, fontSize: "1.4rem", color: palette.text.primary, fontFamily: headingFontFamily },
    h6: { fontWeight: 500, fontSize: "1.2rem", color: palette.text.primary, fontFamily: headingFontFamily },
    subtitle1: { fontWeight: 400, fontSize: "1.1rem", color: palette.text.primary },
    subtitle2: { fontWeight: 400, fontSize: "1.1rem", color: palette.text.secondary },
    body1: { fontWeight: 400, fontSize: "1rem", color: palette.text.primary, lineHeight: 1.7 },
    body2: { fontWeight: 400, fontSize: "1rem", color: palette.text.secondary, lineHeight: 1.7 },
    caption: { fontWeight: 400, fontSize: "0.8rem", fontStyle: "italic", color: palette.text.secondary },
    button: { fontWeight: 500 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { fontFamily },
        body: {
          fontFamily,
          backgroundColor: palette.background.default,
          color: palette.text.primary,
          minHeight: "100vh",
          margin: 0,
          padding: 0,
        },
        a: {
          color: palette.link.main,
          textDecoration: "none",
          "&:hover": { textDecoration: "underline" },
        },
        "*::-webkit-scrollbar": { width: "16px", backgroundColor: palette.scrollBar.track },
        "*::-webkit-scrollbar-thumb": {
          borderRadius: "8px",
          backgroundColor: palette.scrollBar.thumb,
          minHeight: "24px",
          border: `3px solid ${palette.scrollBar.track}`,
        },
        "*::-webkit-scrollbar-thumb:hover": { backgroundColor: palette.scrollBar.active },
        "*": {
          scrollbarWidth: "auto",
          scrollbarColor: `${palette.scrollBar.thumb} ${palette.scrollBar.track}`,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 2, "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.1)" } },
      },
      defaultProps: { size: "small" },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 0, border: `1px solid ${palette.border.dark}`, backgroundColor: palette.background.paperDark },
      },
    },
    MuiListItemText: { styleOverrides: { root: { color: palette.text.primary, margin: 0 } } },
    MuiListItemIcon: { styleOverrides: { root: { color: palette.text.primary, minWidth: "auto", fontSize: "0.8rem", paddingRight: 8 } } },
  },
});

export default theme;
