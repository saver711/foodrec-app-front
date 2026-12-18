import { Stack } from "expo-router"
import { StyleSheet, View } from "react-native"
import { MessageView } from "@/shared/ui/status-views"
import { TextLink } from "@/shared/ui/text-link"
import { spacing } from "@/shared/ui/theme"

export default function NotFoundScreen() {
  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: "Oops!" }} />
      <MessageView message="This screen doesn't exist." />
      <TextLink href="/">Go to the home screen</TextLink>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingBottom: spacing.xl,
  },
})
