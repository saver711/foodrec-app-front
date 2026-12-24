export type Meal = {
  _id: string
  mealName: string
  mealDescription?: string
  mealImages: string[]
  quote: string
  rating: number | null
  url: string
  blogger: { name: string }
  restaurant: { name: string }
}

export type MealFilters = {
  bloggerId?: string
  restaurantId?: string
  mealName?: string
}
