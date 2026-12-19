import { useQuery } from "@tanstack/react-query"
import { AxiosResponse } from "axios"
import { Link } from "expo-router"
import { Button, Linking, StyleSheet } from "react-native"
import { Blogger } from "../../../../components/blogger/models/blogger.model"
import { useAxios } from "../../../api/axios-util"
import { ApiError } from "../../../api/models/api-error"
import { ApiResponse } from "../../../api/models/api-response"

export default function BloggersScreen() {
  const request = useAxios()
  const openYoutube = () =>
    Linking.openURL("vnd.youtube://watch?v=Puy-SOeFVkE&")
  const openFace = () =>
    Linking.openURL("https://web.facebook.com/ONtv/videos/1414899762764957")

  const {
    data: bloggersData,
    error: fetchingLocationsError,
    isLoading: isLoadingLocations,
  } = useQuery<AxiosResponse<ApiResponse<Blogger[]>>, ApiError>({
    queryKey: ["bloggers"],
    queryFn: () =>
      request.get<ApiResponse<Blogger[]>>("bloggers", {
        params: { sortBy: "recommendations", sortOrder: "desc", perPage: 25 },
      }),
  })

  return (
    <>
      <Button title="openYoutube" onPress={openYoutube} />
      <Button title="openYoutube" onPress={openYoutube} />
      <Button title="openFace" onPress={openFace} />
      <Button title="openFace" onPress={openFace} />

      {bloggersData &&
        bloggersData.data.data.map((blogger) => (
          <Link key={blogger._id} className="text-white" href={`/bloggers/${blogger._id}`}>
            {blogger.name}
          </Link>
        ))}
    </>
  )
}

const styles = StyleSheet.create({})
