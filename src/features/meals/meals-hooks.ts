import { keepPreviousData, useQuery } from "@tanstack/react-query"
import type { MealFilters } from "./meal-types"
import { fetchMeal, fetchMeals } from "./meals-api"

export const useMeals = (filters: MealFilters) =>
  useQuery({ queryKey: ["meals", "list", filters], queryFn: () => fetchMeals(filters), placeholderData: keepPreviousData })

export const useMeal = (mealId: string) =>
  useQuery({ queryKey: ["meals", "detail", mealId], queryFn: () => fetchMeal(mealId) })
