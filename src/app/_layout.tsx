import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Stack, ThemeProvider } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import { AssistantLauncher } from "@/features/assistant/components/assistant-launcher"
import { attachAuthInterceptors } from "@/features/auth/attach-auth-interceptors"
import { useSessionStore } from "@/features/auth/session-store"
import { httpClient } from "@/shared/api/http-client"
import { navigationTheme } from "@/shared/ui/theme"

export { ErrorBoundary } from "expo-router"

attachAuthInterceptors(httpClient)

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })

export default function RootLayout() {
  const isSignedIn = useSessionStore((state) => state.session !== null)

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider value={navigationTheme}>
          <Stack>
            <Stack.Protected guard={isSignedIn}>
              <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
              <Stack.Screen name="search" options={{ presentation: "modal", title: "Search" }} />
              <Stack.Screen name="restaurants/[restaurantId]" options={{ title: "Restaurant" }} />
              <Stack.Screen name="meals/[mealId]" options={{ title: "" }} />
            </Stack.Protected>
            <Stack.Protected guard={!isSignedIn}>
              <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            </Stack.Protected>
          </Stack>
          {isSignedIn && <AssistantLauncher />}
        </ThemeProvider>
        <StatusBar style="dark" />
      </QueryClientProvider>
    </GestureHandlerRootView>
  )
}
