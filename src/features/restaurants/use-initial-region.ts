import * as Location from "expo-location";
import { useEffect, useState } from "react";
import type { Region } from "react-native-maps";
import { CAIRO_REGION, NEIGHBORHOOD_ZOOM } from "./map-constants";

const getUserRegion = async (): Promise<Region> => {
  const { granted } = await Location.requestForegroundPermissionsAsync();
  if (!granted) return CAIRO_REGION;
  const { coords } = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });
  return {
    latitude: coords.latitude,
    longitude: coords.longitude,
    ...NEIGHBORHOOD_ZOOM,
  };
};

export const useInitialRegion = () => {
  const [initialRegion, setInitialRegion] = useState<Region | null>(null);

  useEffect(() => {
    getUserRegion().then(setInitialRegion, () =>
      setInitialRegion(CAIRO_REGION),
    );
  }, []);

  return initialRegion;
};
