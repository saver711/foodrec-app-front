import { useLocalSearchParams } from "expo-router"
import { MealsList } from "@/features/meals/components/meals-list"
import { RestaurantSummary } from "@/features/restaurants/components/restaurant-summary"

export default function RestaurantDetailsRoute() {
  const { restaurantId } = useLocalSearchParams<{ restaurantId: string }>()
  return <MealsList filters={{ restaurantId }} ListHeaderComponent={<RestaurantSummary restaurantId={restaurantId} />} />
}
