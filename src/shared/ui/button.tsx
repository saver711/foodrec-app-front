import { ActivityIndicator, Pressable, type PressableProps, StyleSheet, Text } from "react-native"
import { colors, radius, spacing, typography } from "./theme"

type ButtonProps = PressableProps & {
  title: string
  isLoading?: boolean
}

export const Button = ({ title, isLoading = false, disabled, style, ...pressableProps }: ButtonProps) => (
  <Pressable
    accessibilityRole="button"
    disabled={disabled || isLoading}
    style={(state) => [
      styles.button,
      (state.pressed || disabled) && styles.dimmed,
      typeof style === "function" ? style(state) : style,
    ]}
    {...pressableProps}
  >
    {isLoading ? <ActivityIndicator color={colors.onPrimary} /> : <Text style={styles.title}>{title}</Text>}
  </Pressable>
)

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  dimmed: {
    opacity: 0.6,
  },
  title: {
    color: colors.onPrimary,
    ...typography.label,
  },
})
