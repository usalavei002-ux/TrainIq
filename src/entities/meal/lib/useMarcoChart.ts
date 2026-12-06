import { macros } from "../constatnts/macros"
import { nutritionRules } from "../constatnts/nutritionRules"
import type { TotalMacros } from "@/src/pages/meal-page/lib/countTotal.types"
import type { MacroSegment } from "../constatnts/macros.types"

export function useMacroChart(macrosValue: TotalMacros) {

    const radius = 70
    const strokeWidth = 10
    const circumference = 2 * Math.PI * radius

    const { proteins, fat, carbohydrates } = macrosValue

    const calories = macrosValue["energy-kcal"]

    const macrosTotal =
        proteins +
        fat +
        carbohydrates

    const filteredMacros = macros.filter(
        macro => macro.key !== "energy-kcal"
    )

    const segments: MacroSegment[] = macrosTotal > 0
    ? filteredMacros.map(m => {
          const value = macrosValue[m.key]
          const percent = value / macrosTotal

          return {
              ...m,
              length: circumference * percent,
              value,
              percent,
          }
      })
    : []

    let accumulatedOffset = 0

    const insights = nutritionRules
        .filter(rule => rule.condition(macrosValue))
        .map(rule => rule.insight)

    return {
        radius,
        strokeWidth,
        circumference,
        calories,
        macrosTotal,
        segments,
        insights,
        accumulatedOffset,
    }
}