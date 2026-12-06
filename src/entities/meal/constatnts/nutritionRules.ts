type Type = 'warning' | 'attention' | 'success'
import { TotalMacros } from "../../../pages/meal-page/lib/countTotal"

type NutritionRules = {
    condition: (stats: TotalMacros) => boolean,
    insight: {
        id: string,
        type: Type,
        message: string,
    }
}

export const nutritionRules: NutritionRules[] = [
    {
        condition: (stats) => stats.proteins < 100,
        insight: {
            id: 'low-protein',
            type: 'attention',
            message: 'Protein intake is low today', 
        }
    },
    {
        condition: (stats) => stats.fat > 100,
        insight: {
            id: 'high-fat',
            type: 'attention',
            message: 'Fat intake is high today'
        }
    },
    {
        condition: (stats) => stats.fat < 50,
        insight: {
            id: 'low-fat',
            type: 'warning',
            message: 'Fat intake is too low today'
        }
    },
    {
        condition: (stats) => stats["energy-kcal"] < 1500,
        insight: {
            id: 'low-calories',
            type: 'warning',
            message: 'Deficit is too hard'
        }
    },
    {
        condition: (stats) => stats['energy-kcal'] > 3000,
        insight: {
            id: 'high-calories',
            type: 'attention',
            message: 'Calories intake is high today'
        }
    },
    {
        condition: (stats) => stats.proteins > 200,
        insight: {
            id: 'high-protein',
            type: 'attention',
            message: 'Protein intake is high today'
        }
    },
    {
        condition: (stats) => stats.carbohydrates < 100,
        insight: {
            id: 'low-carbohydrates',
            type: 'attention',
            message: 'Carbs intake is low today'
        }
    }
]