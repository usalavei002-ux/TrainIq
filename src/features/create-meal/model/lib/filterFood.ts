import { CleanFood } from "./isCleanFood"
import type { RawFoodFromApi } from "./filterFood.types"



import isCleanFood from "./isCleanFood"

export default function filterFood(food: RawFoodFromApi[]): CleanFood[] {
    return food.filter(isCleanFood)
}