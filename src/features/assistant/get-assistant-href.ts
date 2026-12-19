import type { Href } from "expo-router"
import { AssistantScreen } from "./assistant-screen"
import type { AssistantNavigation } from "./assistant-types"

export const getAssistantHref = ({ screen, id }: AssistantNavigation): Href => {
  switch (screen) {
    case AssistantScreen.MEAL:
      return { pathname: "/meals/[mealId]", params: { mealId: id! } }
    case AssistantScreen.RESTAURANT:
      return { pathname: "/restaurants/[restaurantId]", params: { restaurantId: id! } }
    case AssistantScreen.BLOGGER:
      return { pathname: "/bloggers/[bloggerId]", params: { bloggerId: id! } }
    case AssistantScreen.MEALS:
      return "/meals"
    case AssistantScreen.BLOGGERS:
      return "/bloggers"
    case AssistantScreen.EXPLORE:
      return "/"
  }
}
