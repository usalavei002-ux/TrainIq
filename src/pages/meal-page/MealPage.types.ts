import type { MealsFromDb } from "@/src/entities/meal/types"
import type { MealType } from "@/src/pages/meal-page/constants/mealTypes"


export type MealPageProps = {
    userId:string,
    currentWeekDate: Date,
    setCurrentWeekDate: React.Dispatch<React.SetStateAction<Date>>,
    selectedDate: Date,
    setSelectedDate: React.Dispatch<React.SetStateAction<Date>>,
    today: Date,
    mealItems: MealsFromDb[] | [],
    setSelectedMealType: React.Dispatch<React.SetStateAction<MealType | null>>
    selectedMealType: MealType | null,
    handleEditMeal: (meal: MealsFromDb) => void,
    setMealItems: React.Dispatch<React.SetStateAction<MealsFromDb[]>>,
    closeModal: () => void,
    editingMeal: MealsFromDb | null,
    refreshing: boolean,
}