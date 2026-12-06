import { supabaseClient } from "@/src/shared/lib/supabase/supabase-client"
import { DbMealItem } from "@/src/features/create-meal/action/createMeals.types"
import { MealsFromDb } from "@/src/entities/meal/types"
import { format } from "date-fns"

export async function createMeal(meal: DbMealItem, userId: string): Promise<MealsFromDb> {

    const payload = {
        p_meal_item_id: crypto.randomUUID(),
        p_user_id: userId,
        p_date: meal.date,
        p_type: meal.type,
        p_grams: meal.grams,
        p_food_name: meal.product.name,
        p_snap_calories: meal.product.calories,
        p_snap_proteins: meal.product.protein,
        p_snap_fats: meal.product.fat,
        p_snap_carbohydrates: meal.product.carbohydrate,
        p_food: {
            name: meal.product.name,
            calories: meal.product.calories,
            protein: meal.product.protein,
            fats: meal.product.fat,
            carbohydrates: meal.product.carbohydrate,
            image_url: meal.product.imageUrl,
            image_front_url: meal.product.imageFrontUrl,
        }
    }
  
    const { data, error } = await supabaseClient.rpc('create_meal', payload)
  
    if (error) {
      console.error(error)
      throw new Error(error.message)
    }

    return data
  }

  export async function getMealByDate(
    userId: string,
    date: Date
  ): Promise<MealsFromDb[] | null> {
  
    const { data, error } = await supabaseClient
      .from('meals_with_foods')
      .select('*')
      .eq('date', format(date, 'yyyy-MM-dd'))
      .eq('user_id', userId)
  
    if (error) {
      throw new Error(error.message)
    }
  
    if (!data) return null
  
    return data
  }

  export async function deleteMeal(id: string) {
    const { data, error } = await supabaseClient
    .from('meal_items')
    .delete()
    .eq('id', id)
    .select()

    if (error) {
      throw new Error (error.message)
    }

    return data
  }

  // ращобраться с DTO. неймиг полей
  //hydration 