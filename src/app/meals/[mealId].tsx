import { useLocalSearchParams } from "expo-router"
import { MealDetailsScreen } from "@/features/meals/screens/meal-details-screen"

export default function MealDetailsRoute() {
  const { mealId } = useLocalSearchParams<{ mealId: string }>()
  return <MealDetailsScreen mealId={mealId} />
}
