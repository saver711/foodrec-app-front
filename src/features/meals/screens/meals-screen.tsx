import { Tabs } from "expo-router/js-tabs"
import { useSearchTerm } from "@/shared/hooks/use-search-term"
import { MealsList } from "../components/meals-list"

export default function MealsScreen() {
  const { searchTerm, onChangeText } = useSearchTerm()

  return (
    <>
      <Tabs.Screen options={{ headerSearchBarOptions: { placeholder: "Search meals", onChangeText } }} />
      <MealsList filters={{ mealName: searchTerm }} />
    </>
  )
}
