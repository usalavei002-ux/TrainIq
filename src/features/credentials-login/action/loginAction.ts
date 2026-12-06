"use server"

import { signIn } from "@/src/auth"
import { AuthError } from "next-auth"

export async function loginAction(data: {
  email: string
  password: string
  rememberMe: boolean
}) {
  try {
    await signIn("credentials", {
      email: data.email,
      password: data.password,
      rememberMe: data.rememberMe,
      redirectTo: "/app",
    })

  } catch (error) {
    if (error instanceof AuthError) {
      return {
        error: "Invalid email or password",
      }
    }

    throw error
  }
}