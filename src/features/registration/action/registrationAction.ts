'use server'

import { registrationScheme, type RegisterActionResult } from "./registrationAction.types";
import z from "zod";
import {getUserByEmail} from "@/src/entities/user/user.repo";
import registrationService from "../model/registrationService";
import { redirect } from 'next/navigation'
import { signIn } from "@/src/auth";

export default async function registrationActon(registrationData: z.infer<typeof registrationScheme>): Promise<RegisterActionResult> {
    const parsed = registrationScheme.safeParse(registrationData)

    if (!parsed.success) {
        return {
            success: false,
            type: 'root',
            message: 'Invalid data',
        }
    }

    const existingUser = await getUserByEmail(parsed.data.email)
    if (existingUser) {
        return {
            success: false,
            type: 'field',
            field: 'email',
            message: 'User already exist',
        }
    }

    try {
        await registrationService(parsed.data)
        
    } catch (e) {
        console.log(e)
        return {
            success: false,
            type: "root",
            message: "Registration failed"
        };
    } 
    await signIn("credentials", {
        email: parsed.data.email,
        password: parsed.data.password,
        redirectTo: "/app",
      })
      return {success: true}
    ///где должен происходить редирект?



}