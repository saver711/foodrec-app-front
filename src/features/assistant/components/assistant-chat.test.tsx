import { expect, it, jest } from "@jest/globals"
import { render, screen, userEvent } from "@testing-library/react-native"
import { createQueryWrapper } from "@/shared/testing/create-query-wrapper"
import { mockApi } from "@/shared/testing/mock-api"
import { AssistantChat } from "./assistant-chat"

const renderChat = (onNavigate = jest.fn()) =>
  render(<AssistantChat onNavigate={onNavigate} />, { wrapper: createQueryWrapper() })

const sendMessage = async (text: string) => {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText("Message"), text)
  await user.press(screen.getByRole("button", { name: "Send" }))
}

it("sends the whole conversation and shows each reply", async () => {
  const adapter = mockApi((request) => {
    const turn = JSON.parse(request.data).messages.length
    return { data: { message: "", data: { reply: `Reply ${turn}`, navigateTo: null } } }
  })
  await renderChat()

  await sendMessage("Find koshari")
  expect(await screen.findByText("Reply 1")).toBeOnTheScreen()
  await sendMessage("Any desserts?")
  expect(await screen.findByText("Reply 3")).toBeOnTheScreen()

  expect(JSON.parse(adapter.mock.calls[1][0].data)).toEqual({
    messages: [
      { role: "user", content: "Find koshari" },
      { role: "assistant", content: "Reply 1" },
      { role: "user", content: "Any desserts?" },
    ],
  })
})

it("hands the screen the assistant asks for to onNavigate", async () => {
  mockApi(() => ({ data: { message: "", data: { reply: "Opening it", navigateTo: { screen: "meal", id: "m1" } } } }))
  const onNavigate = jest.fn()
  await renderChat(onNavigate)

  await sendMessage("Open koshari")

  expect(await screen.findByText("Opening it")).toBeOnTheScreen()
  expect(onNavigate).toHaveBeenCalledWith({ screen: "meal", id: "m1" })
})

it("shows the API's error message when the assistant fails", async () => {
  mockApi(() => ({ status: 502, data: { message: "The assistant is unavailable right now" } }))
  await renderChat()

  await sendMessage("Hi")

  expect(await screen.findByText("The assistant is unavailable right now")).toBeOnTheScreen()
})

it("doesn't send an empty message", async () => {
  const adapter = mockApi(() => ({ data: {} }))
  await renderChat()

  await sendMessage("   ")

  expect(screen.getByText(/Ask me to find meals/)).toBeOnTheScreen()
  expect(adapter).not.toHaveBeenCalled()
})

it("doesn't send again while a reply is on its way", async () => {
  const adapter = mockApi(() => new Promise(() => {}))
  await renderChat()

  await sendMessage("Find koshari")
  expect(await screen.findByLabelText("Loading")).toBeOnTheScreen()
  await sendMessage("Find burgers")

  expect(adapter).toHaveBeenCalledTimes(1)
})
