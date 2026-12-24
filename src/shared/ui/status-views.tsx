import Ionicons from "@expo/vector-icons/Ionicons"
import type { ComponentProps } from "react"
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

type EmptyStateProps = {
  icon: ComponentProps<typeof Ionicons>["name"]
  title: string
  message: string
}

export const EmptyState = ({ icon, title, message }: EmptyStateProps) => (
  <View style={styles.centered}>
    <Ionicons name={icon} size={48} color={colors.textMuted} />
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.message}>{message}</Text>
  </View>
)

export const NoSearchResults = ({ searchTerm }: { searchTerm: string }) => (
  <EmptyState
    icon="search-outline"
    title={`No results for "${searchTerm}"`}
    message="Check the spelling or try another name."
  />
)

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    padding: spacing.xl,
  },
  title: {
    color: colors.text,
    ...typography.title,
    textAlign: "center",
  },
  message: {
    color: colors.textMuted,
    ...typography.body,
    textAlign: "center",
  },
})
