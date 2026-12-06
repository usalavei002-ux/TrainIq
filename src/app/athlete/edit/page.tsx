import { auth } from "@/src/auth"
import { redirect } from "next/navigation"
import { getUserById } from "@/src/entities/user/user.repo"
import { getProfileByUserId } from "@/src/entities/athlete-profile/athlete-profile.repo"
import EditProfilePage from '@/src/pages/edit-profile/EditProfilePage'
import { notFound } from "next/navigation"


export default async function EditAthleteProfile() {
    const session = await auth()
    if (!session?.user) redirect('/login')

    const user = await getUserById(session.user.id)
    const profile = await getProfileByUserId(session.user.id)

    if (!user || !profile) {
        notFound()
      }

    return <EditProfilePage  avatar={session.user.image} user={user} profile={profile}/> 

    
}