import type { MealsFromDb } from "../types"
import type { MealType } from "@/src/pages/meal-page/constants/mealTypes"

export default function groupMealsByType(
    meals: MealsFromDb[]
): Map<MealType, MealsFromDb[]> {
    const mealsByType = new Map<MealType, MealsFromDb[]>()

    for (const meal of meals) {
        const existing = mealsByType.get(meal.type)

        if (existing) {
            existing.push(meal)
        } else {
            mealsByType.set(meal.type, [meal])
        }
    }

    return mealsByType
}