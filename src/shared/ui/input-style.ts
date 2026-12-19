import { colors, radius, spacing, typography } from "./theme"

export const inputStyle = {
  minHeight: 48,
  paddingHorizontal: spacing.md,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: radius.md,
  color: colors.text,
  fontFamily: typography.body.fontFamily,
  fontSize: typography.body.fontSize,
} as const
