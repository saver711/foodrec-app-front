import type { ApiResponse } from "@/shared/api/api-types"
import { httpClient } from "@/shared/api/http-client"
import type { Meal, MealFilters } from "./meal-types"

export const fetchMeals = async ({ bloggerId, restaurantId, mealName }: MealFilters) => {
  const response = await httpClient.get<ApiResponse<Meal[]>>("recommendations", {
    params: {
      perPage: 25,
      populate: "blogger,restaurant",
      bloggersIds: bloggerId,
      restaurantsIds: restaurantId,
      mealName,
    },
  })
  return response.data.data
}

export const fetchMeal = async (mealId: string) => {
  const response = await httpClient.get<ApiResponse<Meal>>(`recommendations/${mealId}`, {
    params: { populate: "blogger,restaurant" },
  })
  return response.data.data
}
