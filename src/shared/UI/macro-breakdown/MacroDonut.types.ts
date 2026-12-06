import type { MacroSegment } from "@/src/entities/meal/constatnts/macros.types"

export type MacroDonutProps = {
    radius: number, 
    strokeWidth: number,
    circumference: number, 
    calories: number,
    accumulatedOffset: number,
    segments: MacroSegment[],
}