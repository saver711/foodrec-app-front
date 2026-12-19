import { Stack } from "expo-router"
import { Linking, StyleSheet, Text, View } from "react-native"
import { Button } from "@/shared/ui/button"
import { QueryBoundary } from "@/shared/ui/query-boundary"
import { colors, spacing, typography } from "@/shared/ui/theme"
import { useBlogger } from "../bloggers-hooks"
import { BloggerAvatar } from "./blogger-avatar"

export const BloggerProfile = ({ bloggerId }: { bloggerId: string }) => (
  <QueryBoundary query={useBlogger(bloggerId)}>
    {(blogger) => (
      <View style={styles.profile}>
        <Stack.Screen options={{ title: blogger.name }} />
        <BloggerAvatar imageUrl={blogger.image} size={96} />
        <Text style={styles.bio}>{blogger.bio}</Text>
        {blogger.socialLinks.map((socialLink) => (
          <Button key={socialLink.url} title={socialLink.platform} onPress={() => Linking.openURL(socialLink.url)} />
        ))}
      </View>
    )}
  </QueryBoundary>
)

const styles = StyleSheet.create({
  profile: {
    gap: spacing.md,
    padding: spacing.lg,
  },
  bio: {
    color: colors.text,
    ...typography.body,
    textAlign: "center",
  },
})
