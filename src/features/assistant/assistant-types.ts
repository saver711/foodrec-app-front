import type { AssistantScreen } from "./assistant-screen"
import type { ChatRole } from "./chat-role"

export type ChatMessage = {
  role: ChatRole
  content: string
}

export type AssistantNavigation = {
  screen: AssistantScreen
  id?: string
}

export type AssistantReply = {
  reply: string
  navigateTo: AssistantNavigation | null
}
