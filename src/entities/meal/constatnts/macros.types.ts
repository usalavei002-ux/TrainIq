import { macros } from "./macros"

export type MacroSegment = (typeof macros)[number] & {
    length: number
    value: number
    percent: number
}