import { z } from "zod";

const numberField = z.preprocess(
    (value) => {
        if (value === "") return undefined;

        const num = Number(value);
        return Number.isNaN(num) ? undefined : num;
    },
    z
        .number({ error: "Введите число" })
        .positive("Введите положительное число")
);

export const WorkoutSchema = z.object({
    exercise: z
        .string()
        .min(1, "Введите название упражнения"),

    blocks: z.array(
        z.object({
        weight: numberField,
        reps: numberField,
        sets: numberField,
        })
    ),
})

export type WorkoutFormInput =
    z.input<typeof WorkoutSchema>

export type WorkoutFormData =
    z.output<typeof WorkoutSchema>