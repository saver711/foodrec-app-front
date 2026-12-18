import { useQuery } from "@tanstack/react-query"
import { AxiosResponse } from "axios"
import { Link } from "expo-router"
import { Button, Linking, StyleSheet } from "react-native"
import { Meal } from "../../../../components/meal/models/meal.model"
import { useAxios } from "../../../api/axios-util"
import { ApiError } from "../../../api/models/api-error"
import { ApiResponse } from "../../../api/models/api-response"

export default function BloggersScreen() {
  const request = useAxios()
  const openYoutube = () =>
    Linking.openURL("vnd.youtube://watch?v=3XSYpFGpY1U")
  const openFace = () =>
    Linking.openURL("https://web.facebook.com/ONtv/videos/1414899762764957")

  const {
    data: mealsData,
    error: fetchingLocationsError,
    isLoading: isLoadingLocations,
  } = useQuery<AxiosResponse<ApiResponse<Meal[]>>, ApiError>({
    queryKey: ["meals"],
    queryFn: () => request.get<ApiResponse<Meal[]>>("recommendations", {
        params: { perPage: 25 },
      }),
  })

  return (
    <>
      <Button title="openYoutube" onPress={openYoutube} />
      <Button title="openYoutube" onPress={openYoutube} />
      <Button title="openFace" onPress={openFace} />
      <Button title="openFace" onPress={openFace} />

      {mealsData &&
        mealsData.data.data.map((meal) => (
          <Link key={meal._id} className="text-white" href={`/meals/${meal._id}`}>
            {meal.mealName}
          </Link>
        ))}
    </>
  )
}

const styles = StyleSheet.create({})
