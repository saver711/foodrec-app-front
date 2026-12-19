import { Link } from "expo-router"
import { Image, StyleSheet, View } from "react-native"
import { ListRow, ListRowSubtitle, ListRowTitle } from "@/shared/ui/list-row"
import { colors, radius, spacing } from "@/shared/ui/theme"
import type { Meal } from "../meal-types"

type MealListItemProps = {
  meal: Pick<Meal, "_id" | "mealName" | "mealImages" | "blogger" | "restaurant">
}

export const MealListItem = ({ meal }: MealListItemProps) => (
  <Link href={{ pathname: "/meals/[mealId]", params: { mealId: meal._id } }} asChild>
    <ListRow>
      <Image source={{ uri: meal.mealImages[0] }} style={styles.image} />
      <View style={styles.texts}>
        <ListRowTitle>{meal.mealName}</ListRowTitle>
        <ListRowSubtitle>
          {meal.restaurant.name} · by {meal.blogger.name}
        </ListRowSubtitle>
      </View>
    </ListRow>
  </Link>
)

const styles = StyleSheet.create({
  image: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  texts: {
    flex: 1,
    gap: spacing.xs,
  },
})
