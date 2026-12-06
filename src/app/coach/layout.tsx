import { auth } from "@/src/auth";
import { redirect } from "next/navigation";
import CoachSidebar from "@/src/entities/coach-profile/widgets/CoachSidebar";

export default async function CoachDashboardLayout({children} : {children: React.ReactNode}) {
    const session = await auth()
    if (!session?.user) redirect('/login')

    return (
        <div className="flex min-h-scree page-bg box-border">
            <CoachSidebar />

            <main className="flex-1">{children}</main>
        </div>
    )
}