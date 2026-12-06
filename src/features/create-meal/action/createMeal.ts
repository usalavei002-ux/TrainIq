"use server"

import { createMeal } from "@/src/entities/meal/model/meal.repo"
import { DbMealItem } from "./createMeals.types"
import { MealsFromDb } from "@/src/entities/meal/types"
import { format } from 'date-fns'
import { createMealScheme } from "./createMeal.scheme"

export default async function addMeal(data: unknown, userId: string): Promise<MealsFromDb>{

    const parsed = createMealScheme.parse(data)

    if (!parsed.selectedFood) throw new Error('Not Selected Food')

    const meal: DbMealItem = {
        id: crypto.randomUUID(),
        userId: crypto.randomUUID(),
        date: format(parsed.date, 'yyyy-MM-dd'),
        type: parsed.type,
        grams: parsed.grams,
        product: {
            name: parsed.selectedFood.product_name,
            calories: parsed.selectedFood.nutriments["energy-kcal"],
            protein: parsed.selectedFood.nutriments.proteins,
            fat: parsed.selectedFood.nutriments.fat,
            carbohydrate: parsed.selectedFood.nutriments.carbohydrates,
            imageUrl: parsed.selectedFood.image_url,
            imageFrontUrl: parsed.selectedFood.image_front_thumb_url,
        }
    }

    return await createMeal(meal, userId)

    // const result = async () => {
    //     try {
    //         await createMeal(meal)
    //     } catch (e) {
    //         console.log(e)
    //     }
    // }
    
    // return result
}  