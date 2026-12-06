import { MealType } from "@/src/pages/meal-page/constants/mealTypes"
import { MealsFromDb } from "@/src/entities/meal/types/types"
import type { LucideIcon } from "lucide-react"

export type MealModalProps = {
    userId: string,
    selectedMealType: MealType,
    setSelectedMealType: React.Dispatch<React.SetStateAction<MealType | null>>,
    selectedDate: Date,
    setMealItem: React.Dispatch<React.SetStateAction<MealsFromDb[]>>
    meal: MealsFromDb | null,
    onClose: () => void
}

export type MealForModal = {
    type: MealType,
    title: string,
    Icon: LucideIcon,
}