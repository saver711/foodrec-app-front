import { Blogger } from "../../blogger/models/blogger.model"

export type Meal = {
  _id: string
  quote: string
  rating?: number
  date: string
  url: string
  mealName: string
  mealDescription: string
  mealImages: string[]
  restaurant: string
  categories: string[]
  blogger: string
  locationsCriteria: string
  locations: string[]
}

export type MealWithBlogger = Omit<Meal, "blogger"> & {
  blogger: Blogger
}
