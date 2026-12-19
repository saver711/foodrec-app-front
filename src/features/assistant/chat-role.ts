export const ChatRole = {
  USER: "user",
  ASSISTANT: "assistant",
} as const

export type ChatRole = (typeof ChatRole)[keyof typeof ChatRole]
