export default function calculateNutrients(macros: number, grams: number) {
    const result = (macros * grams) / 100
    return Math.round(result * 10) / 10
}