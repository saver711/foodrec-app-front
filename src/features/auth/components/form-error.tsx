import { StyleSheet, Text } from "react-native"
import type { ApiError } from "@/shared/api/api-types"
import { getErrorMessage } from "@/shared/api/get-error-message"
import { colors, typography } from "@/shared/ui/theme"

export const FormError = ({ error }: { error: ApiError | null }) =>
  error && <Text style={styles.error}>{getErrorMessage(error)}</Text>

const styles = StyleSheet.create({
  error: {
    color: colors.error,
    ...typography.caption,
  },
})
