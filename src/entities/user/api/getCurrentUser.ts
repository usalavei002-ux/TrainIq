import { auth } from "@/src/auth";
import { redirect } from "next/navigation";

export default async function getCurrentUser() {
    const session = await auth()
    if (!session?.user) redirect('/login')
    
    return session.user
}