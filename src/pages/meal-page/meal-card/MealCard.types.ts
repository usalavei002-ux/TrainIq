import { MealType } from "../constants/mealTypes";
import type { LucideIcon } from "lucide-react"
import { MealsFromDb } from '@/src/entities/meal/types/types'

export type MealCardProps = {
    title: string
    Icon: LucideIcon
    setSelectedMealType: React.Dispatch<React.SetStateAction<MealType | null>>
    type: MealType
    mealItems: MealsFromDb[]
    onEditMeal: (meal: MealsFromDb) => void,
    setMealItems: React.Dispatch<React.SetStateAction<MealsFromDb[]>>
}