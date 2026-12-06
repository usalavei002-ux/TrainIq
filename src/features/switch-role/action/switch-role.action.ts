'use server'

import { UserRoles } from "@/src/entities/user/model/user.roles";
import { auth } from "@/src/auth";
import { getUserById } from "@/src/entities/user/user.repo";
import { unstable_update } from "@/src/auth";
import { redirect } from "next/navigation";


export default async function switchRoleAction(targetRole: UserRoles) {
    const session = await auth()

    if (!session?.user ) return {
        type: 'error',
        message: 'Not authorized'
    }

    const user = await getUserById(session.user.id)

    if (!user) return {
        type: 'error',
        message: 'User not found'
    }

    if (!user.roles.includes(targetRole)) return {
        type: 'error',
        message: "Role is unavailable"
    }

    if (session.user.activeRole === targetRole) return {
        type: 'error',
        message: "Role is already active",
    }

    await unstable_update({
        user: {
            activeRole: targetRole,
        }

    })

    redirect(`/${targetRole}/profile`)


}