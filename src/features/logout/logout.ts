'use server'
import { signOut } from "@/src/auth"

export async function logOut() {
    await signOut({ redirectTo: '/login' })
}
