import { MealType } from "../../../pages/meal-page/constants/mealTypes"

export type MealsFromDb = {
    id: string,
    user_id: string,
    date: Date,
    type: MealType,
    grams: number,
    food_name: string,
    snap_calories: number,
    snap_proteins: number,
    snap_fats: number,
    snap_carbohydrates: number,
    image_url: string,
    image_front_url: string,
    notes?: string,
}