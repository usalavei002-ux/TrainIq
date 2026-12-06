import ChangeEmailPage from "@/src/pages/change-email/ChangeEmailPage";
import { auth } from "@/src/auth";
import { redirect } from "next/navigation";
import { getUserById } from "@/src/entities/user/user.repo";
import { notFound } from "next/navigation"

export default async function ChangeEmail() {

    const session = await auth()
    if (!session?.user) redirect('/login')

    const user = await getUserById(session.user.id)
    if (!user) {
        notFound()
      }

    return <ChangeEmailPage email={user.email}/>
}