import { useQuery } from "@tanstack/react-query"
import { AxiosResponse } from "axios"
import { Stack, useLocalSearchParams } from "expo-router"
import { Text } from "../../../../components/Themed"
import { Meal } from "../../../../components/meal/models/meal.model"
import { useAxios } from "../../../api/axios-util"
import { ApiError } from "../../../api/models/api-error"
import { ApiResponse } from "../../../api/models/api-response"

export default function MealDetails() {
  const { mealId } = useLocalSearchParams<{ mealId: string }>()
  const request = useAxios()

  // ONE MEAL's meals DETAILS
  const {
    data: mealData,
    error: fetchingLocationsError,
    isLoading: isLoadingLocations,
  } = useQuery<AxiosResponse<ApiResponse<Meal>>, ApiError>({
    queryKey: ["meals", mealId],
    queryFn: () => request.get<ApiResponse<Meal>>(`recommendations/${mealId!}`),
  })

  return (
    <>
      {mealData && (
        <Stack.Screen
          options={{
            title: mealData.data.data.mealName,
          }}
        />
      )}

      {mealData && <Text className="text-white">{mealData.data.data.mealName}</Text>}
    </>
  )
}
