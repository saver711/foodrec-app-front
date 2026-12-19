import { StyleSheet, Text } from "react-native"
import { colors, typography } from "@/shared/ui/theme"
import { usePushToken } from "./use-push-token"

export const PushTokenText = () => {
  const pushToken = usePushToken()

  return (
    <Text selectable style={styles.token}>
      Push token: {pushToken ?? "unavailable"}
    </Text>
  )
}

const styles = StyleSheet.create({
  token: {
    color: colors.textMuted,
    ...typography.caption,
  },
})
