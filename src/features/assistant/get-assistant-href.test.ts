import { expect, it } from "@jest/globals"
import { AssistantScreen } from "./assistant-screen"
import { getAssistantHref } from "./get-assistant-href"

it.each([
  [AssistantScreen.MEAL, { pathname: "/meals/[mealId]", params: { mealId: "x1" } }],
  [AssistantScreen.RESTAURANT, { pathname: "/restaurants/[restaurantId]", params: { restaurantId: "x1" } }],
  [AssistantScreen.BLOGGER, { pathname: "/bloggers/[bloggerId]", params: { bloggerId: "x1" } }],
  [AssistantScreen.MEALS, "/meals"],
  [AssistantScreen.BLOGGERS, "/bloggers"],
  [AssistantScreen.EXPLORE, "/"],
])("maps the %s screen to its route", (screen, href) => {
  expect(getAssistantHref({ screen, id: "x1" })).toEqual(href)
})
