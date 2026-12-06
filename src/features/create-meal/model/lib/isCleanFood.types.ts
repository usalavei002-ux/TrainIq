export type CleanFood = {
    product_name: string ,
    code: string,
    image_front_thumb_url: string,
    image_url: string,
    nutriments: {
        ['energy-kcal']: number,
        proteins: number,
        fat: number,
        carbohydrates: number,
    }
}