import z from "zod"

export const verifyCodeScheme = z.object({
    email: z
        .email({ message: "Please provide correct email" })
        .min(1, {message: 'Email is require'}),
    code: z
        .string()
        .length(6, {message: 'Please provide correct code'})
})