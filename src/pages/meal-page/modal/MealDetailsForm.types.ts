import type { MealDetailsFormData } from "./MealsDetailsForm";


export type MealDetailsFormProps = {
    addMealHandler: (data: MealDetailsFormData) => void
    defaultValues?: {
      grams: string | number
      notes?: string
    },
    isEditMode: boolean,
  }