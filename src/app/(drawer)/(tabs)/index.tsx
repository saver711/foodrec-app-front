import { MealListItem } from "@/features/meals/components/meal-list-item"
import { RestaurantsMapScreen } from "@/features/restaurants/screens/restaurants-map-screen"

export default function ExploreRoute() {
  return <RestaurantsMapScreen renderMeal={(meal) => <MealListItem meal={meal} />} />
}
