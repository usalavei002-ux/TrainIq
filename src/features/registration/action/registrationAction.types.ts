import z from "zod"
import { USER_ROLES } from "@/src/entities/user/model/user.roles"

export const registrationScheme = z.object({
    firstName: z
        .string()
        .min(1, { message: 'Enter your first name' })
        .max(15, {message: 'Looks like your first name is a bit too long'}),
    lastName: z
        .string()
        .min(1, {message: 'Enter your last name'})
        .max(15, {message: 'Looks like your last name is a bit too long'}),
    email:  z
        .email({ message: "Enter valid email address" })
        .transform((v) => v.trim().toLowerCase()),
    password: z
        .string()
        .min(12, {  message: 'Password is to short'}),
    confirmPassword: z
        .string()
        .min(12, {message: 'Password is to short'}),
    role: z.enum(USER_ROLES),
})
.refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
})

export type RegistrationData = z.infer<typeof registrationScheme>

export type RegisterActionResult =
    | { success: true }
    | {
          success: false
          type: 'field'
          field: 'email' | 'firstName' | 'lastName' | 'password' | 'confirmPassword' | 'role'
          message: string
      }
    | {
          success: false
          type: 'root'
          message: string
      }