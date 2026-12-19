import { Pressable, type PressableProps, StyleSheet, Text, type TextProps } from "react-native"
import { colors, spacing, typography } from "./theme"

export const ListRow = ({ style, ...pressableProps }: PressableProps) => (
  <Pressable style={(state) => [styles.row, typeof style === "function" ? style(state) : style]} {...pressableProps} />
)

export const ListRowTitle = ({ style, ...textProps }: TextProps) => <Text style={[styles.title, style]} {...textProps} />

export const ListRowSubtitle = ({ style, ...textProps }: TextProps) => (
  <Text style={[styles.subtitle, style]} {...textProps} />
)

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    color: colors.text,
    ...typography.cardTitle,
  },
  subtitle: {
    color: colors.textMuted,
    ...typography.body,
  },
})
