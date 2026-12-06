import z from "zod"

export const loginScheme = z.object({
    email: z
      .email({ message: "Enter valid email address" })
      .transform((v) => v.trim().toLowerCase()),
  
    password: z
      .string()
      .min(1, { message: "Enter your password" }),
  
      rememberMe: z.boolean()
  })
  
  export type CredentialData = z.infer<typeof loginScheme>