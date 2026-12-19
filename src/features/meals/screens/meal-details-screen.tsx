import { Stack } from "expo-router"
import { FlatList, Image, Linking, ScrollView, StyleSheet, Text } from "react-native"
import { Button } from "@/shared/ui/button"
import { QueryBoundary } from "@/shared/ui/query-boundary"
import { colors, radius, spacing, typography } from "@/shared/ui/theme"
import { useMeal } from "../meals-hooks"

export const MealDetailsScreen = ({ mealId }: { mealId: string }) => (
  <QueryBoundary query={useMeal(mealId)}>
    {(meal) => (
      <ScrollView contentContainerStyle={styles.content}>
        <Stack.Screen options={{ title: meal.mealName }} />
        <FlatList
          horizontal
          data={meal.mealImages}
          keyExtractor={(imageUrl) => imageUrl}
          renderItem={({ item }) => <Image source={{ uri: item }} style={styles.image} />}
          contentContainerStyle={styles.images}
          showsHorizontalScrollIndicator={false}
        />
        <Text style={styles.name}>{meal.mealName}</Text>
        <Text style={styles.muted}>
          {meal.restaurant.name} · recommended by {meal.blogger.name}
        </Text>
        {meal.rating !== null && <Text style={styles.body}>Rating: {meal.rating}</Text>}
        <Text style={styles.quote}>“{meal.quote}”</Text>
        {meal.mealDescription && <Text style={styles.body}>{meal.mealDescription}</Text>}
        <Button title="Watch the review" onPress={() => Linking.openURL(meal.url)} />
      </ScrollView>
    )}
  </QueryBoundary>
)

const styles = StyleSheet.create({
  content: {
    gap: spacing.md,
    padding: spacing.lg,
  },
  images: {
    gap: spacing.sm,
  },
  image: {
    width: 240,
    height: 160,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  name: {
    color: colors.text,
    ...typography.title,
  },
  muted: {
    color: colors.textMuted,
    ...typography.caption,
  },
  body: {
    color: colors.text,
    ...typography.body,
  },
  quote: {
    color: colors.text,
    ...typography.body,
    fontStyle: "italic",
  },
})
