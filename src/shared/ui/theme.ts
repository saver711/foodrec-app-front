import { DefaultTheme, type Theme } from "expo-router"

export const colors = {
  primary: "#d91249",
  onPrimary: "#ffffff",
  text: "#222222",
  textMuted: "#6a6a6a",
  border: "#dddddd",
  surface: "#f1f1f1",
  background: "#ffffff",
  error: "#d92d20",
} as const

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const

export const radius = {
  md: 10,
  lg: 20,
  full: 999,
} as const

export const floatingButtonSize = 56

// When this differs from the "fontFamily" of the expo-font plugin's android entry in app.json, Android renders the system font.
const fontFamily = "Raleway"

export const typography = {
  title: { fontFamily, fontSize: 20, lineHeight: 24, fontWeight: "600", letterSpacing: -0.18 },
  cardTitle: { fontFamily, fontSize: 15, lineHeight: 19, fontWeight: "500" },
  body: { fontFamily, fontSize: 14, lineHeight: 20, fontWeight: "400" },
  label: { fontFamily, fontSize: 14, lineHeight: 20, fontWeight: "500" },
  fieldLabel: { fontFamily, fontSize: 12, lineHeight: 16, fontWeight: "500" },
  caption: { fontFamily, fontSize: 12, lineHeight: 16, fontWeight: "400" },
} as const

export const navigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.background,
    text: colors.text,
    border: colors.border,
  },
  fonts: {
    regular: { fontFamily, fontWeight: "400" },
    medium: { fontFamily, fontWeight: "500" },
    bold: { fontFamily, fontWeight: "600" },
    heavy: { fontFamily, fontWeight: "600" },
  },
}
