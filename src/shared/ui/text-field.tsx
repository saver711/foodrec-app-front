import { StyleSheet, Text, TextInput, type TextInputProps, View } from "react-native"
import { inputStyle } from "./input-style"
import { colors, spacing, typography } from "./theme"

type TextFieldProps = TextInputProps & {
  label: string
}

export const TextField = ({ label, style, ...textInputProps }: TextFieldProps) => (
  <View style={styles.field}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      accessibilityLabel={label}
      placeholderTextColor={colors.textMuted}
      style={[styles.input, style]}
      {...textInputProps}
    />
  </View>
)

const styles = StyleSheet.create({
  field: {
    gap: spacing.xs,
  },
  label: {
    color: colors.text,
    ...typography.fieldLabel,
  },
  input: inputStyle,
})
