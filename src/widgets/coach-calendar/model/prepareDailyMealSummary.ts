import type { MealType } from "@/src/pages/meal-page/constants/mealTypes"
import type { MealsFromDb } from "@/src/entities/meal/types"

type ClientMealCardData = {
    type: MealType
    calories: number
}

export function prepareDailyMealSummary(
    mealsByType: Map<MealType, MealsFromDb[]>
) {
    const mealsWithCalories: ClientMealCardData[] = []
    let totalCalories = 0

    for (const [type, meals] of mealsByType) {
        const calories = meals.reduce(
            (total, meal) =>
                total + meal.snap_calories * (meal.grams / 100),
            0
        )

        totalCalories += calories

        mealsWithCalories.push({
            type,
            calories,
        })

    }

    const mealData = mealsWithCalories.map((meal) => ({
        ...meal,
        percentage:
            totalCalories > 0
                ? (meal.calories / totalCalories) * 100
                : 0,
    }))
    
    return {
        mealData,
        totalCalories: Math.round(totalCalories),
    }
}