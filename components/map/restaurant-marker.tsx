import { Dispatch, SetStateAction } from "react"
import { StyleSheet } from "react-native"
import { Marker } from "react-native-maps"
import { Text, View } from "../Themed"
import { LocationWithRestaurant } from "../locations/models/locations.model"

type RestaurantMarkerProps = {
  location: LocationWithRestaurant
  setActiveRestaurantLocation: Dispatch<SetStateAction<LocationWithRestaurant | null>>
  openRestaurantModal: () => void
}
export const RestaurantMarker = ({
  location,
  setActiveRestaurantLocation,
  openRestaurantModal
}: RestaurantMarkerProps) => {
  // FETCH RESTAURANT

  const fetchRestaurant = () => {
    setActiveRestaurantLocation(location)
    openRestaurantModal()
  }
  return (
    <Marker
      onPress={fetchRestaurant}
      coordinate={{
        latitude: location.coordinates.coordinates[1],
        longitude: location.coordinates.coordinates[0],
      }}
    >
      <View className="flex gap-1 items-center justify-center bg-transparent">
        <View style={styles.dot} />
        <Text>{location.restaurant?.name}</Text>
      </View>
    </Marker>
  )
}

const styles = StyleSheet.create({
  dot: {
    backgroundColor: "red",
    width: 15,
    height: 15,
    borderRadius: 15,
  },
})
