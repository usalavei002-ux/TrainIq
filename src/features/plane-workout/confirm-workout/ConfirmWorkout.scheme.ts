import z from 'zod'

export const ConfirmWorkoutScheme = z.object({
    date: z.string(),
    title: z.string().min(3, 'Title is too short').max(12, 'Title is too long'),
})