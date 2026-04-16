"use client";

import { ThemeProvider, CssBaseline } from "@mui/material";
import EmotionCache from "./EmotionCache";
import theme from "@/lib/theme";

export default function ThemeRegistry({ children }) {
  return (
    <EmotionCache options={{ key: "mui" }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </EmotionCache>
  );
}
