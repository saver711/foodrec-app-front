import { expect, it, jest } from "@jest/globals"
import BottomSheet from "@gorhom/bottom-sheet"
import { userEvent } from "@testing-library/react-native"
import { renderRouter, screen } from "expo-router/testing-library"
import { Text } from "react-native"
import { createQueryWrapper } from "@/shared/testing/create-query-wrapper"
import { mockApi } from "@/shared/testing/mock-api"
import { AssistantLauncher } from "./assistant-launcher"

const renderLauncher = () =>
  renderRouter(
    { index: () => <AssistantLauncher />, bloggers: () => <Text>Bloggers screen</Text> },
    { wrapper: createQueryWrapper() },
  )

it("opens the chat sheet from the floating button", async () => {
  const expand = jest.spyOn(BottomSheet.prototype, "expand")
  const user = userEvent.setup()
  await renderLauncher()

  await user.press(screen.getByRole("button", { name: "Open assistant" }))

  expect(expand).toHaveBeenCalled()
})

it("closes the sheet and opens the screen the assistant navigates to", async () => {
  mockApi(() => ({ data: { message: "", data: { reply: "Here you go", navigateTo: { screen: "bloggers" } } } }))
  const close = jest.spyOn(BottomSheet.prototype, "close")
  const user = userEvent.setup()
  await renderLauncher()

  await user.type(screen.getByLabelText("Message"), "Show bloggers")
  await user.press(screen.getByRole("button", { name: "Send" }))

  expect(await screen.findByText("Bloggers screen")).toBeOnTheScreen()
  expect(close).toHaveBeenCalled()
})
