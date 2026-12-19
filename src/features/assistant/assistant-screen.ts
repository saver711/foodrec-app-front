export const AssistantScreen = {
  MEAL: "meal",
  RESTAURANT: "restaurant",
  BLOGGER: "blogger",
  MEALS: "meals",
  BLOGGERS: "bloggers",
  EXPLORE: "explore",
} as const

export type AssistantScreen = (typeof AssistantScreen)[keyof typeof AssistantScreen]
