import { useQuery } from "@tanstack/react-query"
import { AxiosResponse } from "axios"
import { useNavigation } from "expo-router"
import { useState } from "react"
import { Dimensions, FlatList, Image } from "react-native"
import { Region } from "react-native-maps"
import { Button, Searchbar } from "react-native-paper"
import { Text, View } from "../components/Themed"
import {
  LocationWithRestaurant,
  SavedLocation,
} from "../components/locations/models/locations.model"
import { useAxios } from "./api/axios-util"
import { ApiError } from "./api/models/api-error"
import { ApiResponse } from "./api/models/api-response"
import { useCurrentRegionStore } from "./store/current-region.store"
import { useSavedLocationsStore } from "./store/recent-locations.store"

export default function ModalScreen() {
  const navigation = useNavigation()
  const [searchQuery, setSearchQuery] = useState("")
  const {
    locations: savedLocations,
    removeLocation,
    addLocation,
  } = useSavedLocationsStore()
  const { changeRegion } = useCurrentRegionStore()
  const onChangeSearch = (query: string) => {
    setSearchQuery(query)
  }

  const request = useAxios()

  const {
    data: locationsData,
    error: fetchingLocationsError,
    isLoading: isLoadingLocations,
    refetch: search,
  } = useQuery<AxiosResponse<ApiResponse<LocationWithRestaurant[]>>, ApiError>({
    queryKey: ["locations", "search"],
    queryFn: () =>
      request.get<ApiResponse<LocationWithRestaurant[]>>("locations", {
        params: {
          name: searchQuery,
          populate: "restaurant",
          perPage: 25,
        },
      }),
    enabled: false,
  })

  const renderSavedLocationLink = (location: SavedLocation) => {
    const region: Region = {
      latitude: location.lat,
      longitude: location.long,
      latitudeDelta: 0.04,
      longitudeDelta: 0.05,
    }

    const navigate = () => {
      changeRegion(region)
      navigation.goBack()
    }
    return (
      <View className="text-white">
        <Button onPress={navigate}>{location.name}</Button>
        <Button onPress={() => removeLocation(location.id)}>X</Button>
      </View>
    )
  }
  const renderLocationLink = (location: LocationWithRestaurant) => {
    const [long, lat] = location.coordinates.coordinates
    const region: Region = {
      latitude: lat,
      longitude: long,
      latitudeDelta: 0.04,
      longitudeDelta: 0.05,
    }

    const navigate = () => {
      changeRegion(region)
      navigation.goBack()
      const toBeSavedLocation: Omit<SavedLocation, "id"> = {
        locationId: location._id,
        address: location.address,
        lat,
        long,
        name: location.name,
      }
      addLocation(toBeSavedLocation)
    }
    return (
      <View className="text-white">
        <Button onPress={navigate}>
          {location.restaurant?.logo && (
            <Image
              source={{
                uri: location.restaurant.logo,
                width: 70,
                height: 50,
              }}
            />
          )}
          {location.name}
        </Button>
      </View>
    )
  }

  return (
    <View className="flex-1 bg-white">
      <Searchbar
        style={{ width: Dimensions.get("window").width - 10 }}
        className=" bg-white border-black border-2"
        placeholder="Search"
        onChangeText={onChangeSearch}
        value={searchQuery}
        onSubmitEditing={() => search()}
      />

      {!locationsData && (
        <>
          <Text>Recent:</Text>
          <FlatList
            data={savedLocations}
            renderItem={(location) => renderSavedLocationLink(location.item)}
            keyExtractor={(location) => location.id.toString()}
          />
        </>
      )}

      {locationsData && (
        <>
          <Text>Search Results:</Text>
          <FlatList
            data={locationsData.data.data}
            renderItem={(location) => renderLocationLink(location.item)}
            keyExtractor={(location) => location._id}
          />
        </>
      )}
    </View>
  )
}
