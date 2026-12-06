export type ProductFromDb = {
    id: string,
    user_id: string,
    date: Date,
    type: string,
    grams: number,
    food: {
        id: string,
        name: string,
        calories: number,
        protein: number,
        fat: number,
        carbohydrates: number,
    }
}