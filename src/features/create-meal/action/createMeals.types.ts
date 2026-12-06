import type { MealType } from "@/src/pages/meal-page/constants/mealTypes"

export type DbProduct = {
    name: string,
    calories: number,
    protein: number,
    fat: number,
    carbohydrate: number,
    imageUrl: string,
    imageFrontUrl: string,

}

export type DbMealItem = {
    id: string,
    userId: string,
    foodId?: string,
    date: string,
    type: MealType,
    grams: number,
    product: DbProduct,

}