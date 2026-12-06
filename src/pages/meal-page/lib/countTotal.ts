import { MealsFromDb } from "@/src/entities/meal/types"
import type { TotalMacros } from "./countTotal.types"

export default function countTotal(meals: MealsFromDb[]): TotalMacros {
    return meals.reduce(
        (acc, item) => {
            acc["energy-kcal"] += item.snap_calories * (item.grams/100),
            acc.proteins += item.snap_proteins* (item.grams/100),
            acc.fat += item.snap_fats * (item.grams/100),
            acc.carbohydrates += item.snap_carbohydrates * (item.grams/100)

            return acc
        },
        {
            ['energy-kcal']: 0,
            proteins: 0,
            fat: 0,
            carbohydrates: 0
        }
    )
}