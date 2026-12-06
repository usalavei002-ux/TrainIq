import z from 'zod'
import { MEAL_TYPE_VALUES } from '@/src/pages/meal-page/constants/mealTypes'

export const createMealScheme = z.object({
    selectedFood: z.object({
        product_name: z.string(),
        code: z.string(),
        image_front_thumb_url: z.url(),
        image_url: z.url(),
      
        nutriments: z.object({
          "energy-kcal": z.number(),
          proteins: z.number(),
          fat: z.number(),
          carbohydrates: z.number(),
        }),
    }),
    type: z.enum(MEAL_TYPE_VALUES),
    date: z.date(),
    grams: z.coerce.number().min(1, { message: 'The weight of the product must be more than 0 g'}).max(2000, { message: 'The weight of the product cannot exceed 2000 g'}),
    notes: z.string().optional()
})