import type { ComponentProps } from "react"

export type UnitInputProps = ComponentProps<"input"> & {
    unit: string
    placeholder?: string
    error?: boolean,
    id: string,
}