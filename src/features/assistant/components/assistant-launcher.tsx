import Ionicons from "@expo/vector-icons/Ionicons"
import BottomSheet from "@gorhom/bottom-sheet"
import { useRouter } from "expo-router"
import { useRef } from "react"
import { Pressable, StyleSheet } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { colors, floatingButtonSize, radius, spacing } from "@/shared/ui/theme"
import type { AssistantNavigation } from "../assistant-types"
import { getAssistantHref } from "../get-assistant-href"
import { AssistantChat } from "./assistant-chat"

// React Navigation's bottom tab bar is 49 tall above the bottom safe-area inset, and the button has to clear it.
const TAB_BAR_HEIGHT = 49

export const AssistantLauncher = () => {
  const sheetRef = useRef<BottomSheet>(null)
  const { bottom } = useSafeAreaInsets()
  const router = useRouter()

  const openScreen = (navigation: AssistantNavigation) => {
    sheetRef.current?.close()
    router.navigate(getAssistantHref(navigation))
  }

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open assistant"
        onPress={() => sheetRef.current?.expand()}
        style={[styles.button, { bottom: bottom + TAB_BAR_HEIGHT + spacing.lg }]}
      >
        <Ionicons name="sparkles" size={24} color={colors.onPrimary} />
      </Pressable>
      <BottomSheet ref={sheetRef} index={-1} snapPoints={["75%"]} enablePanDownToClose keyboardBehavior="extend">
        <AssistantChat onNavigate={openScreen} />
      </BottomSheet>
    </>
  )
}

const styles = StyleSheet.create({
  button: {
    position: "absolute",
    right: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    width: floatingButtonSize,
    height: floatingButtonSize,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    elevation: 4,
    shadowColor: colors.text,
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
})
