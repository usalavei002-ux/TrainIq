import z from "zod"

export const changeEmailScheme = z.object({
    oldEmail: z
        .email({ message: "Enter valid email address" })
        .transform((v) => v.trim().toLowerCase()),
    newEmail: z
        .email({ message: "Enter valid email address" })
        .transform((v) => v.trim().toLowerCase()),
    code: z
        .string()
        .optional(),
})