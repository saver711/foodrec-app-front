import { expect, it } from "@jest/globals"
import { renderRouter, screen } from "expo-router/testing-library"
import { Text } from "react-native"
import { useSessionStore } from "@/features/auth/session-store"
import DrawerLayout from "@/app/(drawer)/_layout"

it("shows the tabs inside the drawer", async () => {
  useSessionStore.setState({ session: { user: { name: "Mona" }, accessToken: "access", refreshToken: "refresh" } })

  await renderRouter({ "(drawer)/_layout": DrawerLayout, "(drawer)/(tabs)/index": () => <Text>Explore map</Text> })

  expect(await screen.findByText("Explore map")).toBeOnTheScreen()
})
