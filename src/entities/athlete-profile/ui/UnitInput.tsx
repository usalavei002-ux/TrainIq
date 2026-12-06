import type { UnitInputProps } from "./UnitInput.types"
import {
    InputGroup,
    InputGroupInput,
  } from "@/components/ui/input-group"

export default function UnitInput({
    unit,
    error,
    placeholder,
    id,
    ...props
}: UnitInputProps) {
    return (
        <InputGroup
        className={`border rounded ${
            error
                ? "border-red-500"
                : "border-gray-300"
        }`}
    >
            <InputGroupInput
                {...props}
                className={`
                    flex-1
                    rounded-none
                    border-0
                    shadow-none
                    focus-visible:ring-0
                `}
                placeholder={placeholder}
                id={id}
            />

            <div
                className="
                    flex
                    h-full
                    items-center
                    border-l
                    bg-gray-50
                    px-3
                    text-sm
                    text-gray-500
                "
            >
                {unit}
            </div>
        </InputGroup>
    )
}