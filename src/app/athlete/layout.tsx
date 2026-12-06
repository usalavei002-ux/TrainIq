import { AthleteSidebar } from "@/src/widgets/sidebar/AthleteSidebar"
import { auth } from "@/src/auth"
import { redirect } from "next/navigation"
import { getUserForSidebar } from "@/src/entities/user/user.repo"



export default async function AthleteDashboardLayout({ children }: { children: React.ReactNode }) {
    const session = await auth()
    if (!session?.user.email) redirect('/login')

    const user = await getUserForSidebar(session.user.email)
    if (!user) redirect('/login')
 
    return (
        <div className="flex min-h-scree page-bg box-border">
            <AthleteSidebar user={user}/>

            <main className="flex-1">{children}</main>
        </div>
    )
}