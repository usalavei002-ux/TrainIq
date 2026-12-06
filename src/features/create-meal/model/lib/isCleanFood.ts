import { RawFoodFromApi } from "./filterFood.types"
import { CleanFood } from "./isCleanFood.types"


export default function isCleanFood(item: RawFoodFromApi): item is CleanFood {
    if (!item.product_name?.trim()) return false
    if (!item.code) return false
    if (!item.image_front_thumb_url) return false
    if (!item.image_url) return false

    const n = item.nutriments

    return (
        typeof n?.["energy-kcal"] === 'number' &&
        !Number.isNaN(n?.["energy-kcal"]) &&
        typeof n?.proteins === 'number' &&
        !Number.isNaN(n.proteins) &&
        typeof n?.fat=== 'number' &&
        !Number.isNaN(n.fat) &&
        typeof n?.carbohydrates === 'number' &&
        !Number.isNaN(n.carbohydrates) 
    )
}