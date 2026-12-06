import { UseFieldArrayReturn, UseFormReturn } from "react-hook-form"
import { WorkoutFormInput } from "./WorkoutForm.scheme"

export type WorkoutFormProps = {
    form: UseFormReturn<WorkoutFormInput>
    fieldArray: UseFieldArrayReturn<
    WorkoutFormInput,
    "blocks"
  >
    onSubmit: (data: WorkoutFormInput) => void
}