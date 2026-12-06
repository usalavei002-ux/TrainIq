import { EggFried, Sandwich, Soup, Beef, Donut } from "lucide-react"
import { MealForModal } from "../modal/MealModal.types"

export const MEAL_TYPE_VALUES = [
    'breakfest',
    'second_breackfest',
    'lunch',
    'dinner',
    'snacks',
  ] as const
  
export type MealType = typeof MEAL_TYPE_VALUES[number]

export const mealTypes: MealForModal[] = [
    {
        type: 'breakfest',
        title: 'Breackfest',
        Icon: EggFried,
    },

    {
        type: 'second_breackfest',
        title: 'Second Breakfest',
        Icon: Sandwich,
    },

    {
        type: 'lunch',
        title: 'Lunch',
        Icon: Soup,
    },

    {
        type: 'dinner',
        title: 'Dinner',
        Icon: Beef,
    },

    {
        type: 'snacks',
        title: 'Snacks',
        Icon: Donut,
    },
] as const
