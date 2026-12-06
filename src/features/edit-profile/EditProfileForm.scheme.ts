import { BODY_TYPES, GOAL } from "@/src/entities/athlete-profile/athlete-profile.types"
import z from "zod"

export const editProfileScheme = z.object({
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
    phone: z
        .string()
        .min(5, { message: 'Enter your valid phone number' }),
    birthDay: z 
        .string(),
    gender: z  
        .string()
        .min(1, { message: 'Select gender' }),
    height: z
        .string()
        .min(2, { message: 'Enter your height' }),
    weight: z
        .string()
        .min(2, { message: 'Enter your weight' }),
    bodyFat: z
        .string()
        .min(1, { message: 'Enter your body fat' }),
    bodyType: z
        .enum(BODY_TYPES, {error: "Select body type"}),
    dominantHand: z
        .string()
        .min(1, { message: 'Select your dominant hand' }),
    experience: z
        .string()
        .min(1, { message: 'Select your experience' }),
    activity: z
        .string()
        .min(1, { message: 'Select your activity level' }),
    goal: z
        .enum(GOAL, {error: "Select your goal"}),
    focus: z
        .string()
        .min(1, { message: 'Select your primary focus' }),
    trainings: z
        .string()
        .min(1, { message: 'Select your primary focus' }),
    bio: z
        .string()
        .max(100, { message: 'Bio is too long' })
        .optional()
    
})