export type RawFoodFromApi = {
    product_name: string | '',
    code?: string,
    image_front_thumb_url?: string,
    image_url?: string,
    nutriments?: {
        ['energy-kcal']?: number | undefined,
        proteins?: number | undefined,
        fat?: number | undefined,
        carbohydrates?: number | undefined,
    }
}