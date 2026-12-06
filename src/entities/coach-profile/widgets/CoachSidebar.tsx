import { auth } from "@/src/auth"
import { NavItem } from "@/src/widgets/sidebar/NavItem"
import { redirect } from "next/navigation"
import { PROTECTED_ROUTES } from "@/src/shared/constants/routes/routes"
import { UserRound, Handshake, Calendar } from "lucide-react"
import { logOut } from "@/src/features/logout/logout"

export default async function CoachSidebar() {
    const session = await auth()
    if (!session?.user) redirect('/login')
    return (
        <div className="w-64 bg-white/10 backdrop-blur-md border-r border-white/20 text-black border-r h-screen flex flex-col box-border justify-between">
            <div className='flex flex-col'>
                <NavItem href={PROTECTED_ROUTES.coach.profile} icon={<UserRound />}>
                    Profile
                </NavItem>
                <NavItem href={PROTECTED_ROUTES.coach.clients} icon={<Handshake />}>
                    Clients
                </NavItem>
                <NavItem href={PROTECTED_ROUTES.coach.calendar} icon={<Calendar />}>
                    Calendar
                </NavItem>
            </div>

            {session && (
    <div className="m-4 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
        <div className="flex items-center gap-3">
            <img
                src={session.user.image ?? "/default-avatar.png"}
                alt="User"
                className="h-12 w-12 rounded-full object-cover border border-white/20"
            />

            <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-sm">
                    {session.user.name ?? "User"}
                </p>

                <p className="truncate text-xs text-gray-500">
                    {session.user.email}
                </p>
            </div>
        </div>

        <form action={logOut} className="mt-4">
            <button
                type="submit"
                className="w-full rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
                Log out
            </button>
        </form>
    </div>
)}
        </div>
    )
}