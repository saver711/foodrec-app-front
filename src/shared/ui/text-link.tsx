import { Link, type LinkProps } from "expo-router"
import { StyleSheet } from "react-native"
import { colors, typography } from "./theme"

export const TextLink = ({ style, ...linkProps }: LinkProps) => <Link style={[styles.link, style]} {...linkProps} />

const styles = StyleSheet.create({
  link: {
    color: colors.primary,
    ...typography.label,
    textAlign: "center",
  },
})
