import { ActivityIndicator, StyleSheet, Text, View } from "react-native"
import { colors, spacing, typography } from "./theme"

export const LoadingView = () => (
  <View style={styles.centered}>
    <ActivityIndicator accessibilityLabel="Loading" color={colors.primary} size="large" />
  </View>
)

export const MessageView = ({ message }: { message: string }) => (
  <View style={styles.centered}>
    <Text style={styles.message}>{message}</Text>
  </View>
)

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
  },
  message: {
    color: colors.textMuted,
    ...typography.body,
    textAlign: "center",
  },
})
