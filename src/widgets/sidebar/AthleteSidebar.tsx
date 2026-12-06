import { UserRound, CalendarClock, BicepsFlexed, ListCheck, CalculatorIcon, Utensils } from 'lucide-react'
import { PROTECTED_ROUTES } from '@/src/shared/constants/routes/routes'
import { NavItem } from './NavItem'
import { logOut } from "@/src/features/logout/logout";
import type { UserForSidebar } from '@/src/entities/user/user.repo.types';
import UserAvatarFallback from "@/src/entities/user/ui/UserAvatarFallback"
import Image from 'next/image';

export async function AthleteSidebar({user}: {user: UserForSidebar}) {
    return (
        <div className="w-64 bg-white/10 backdrop-blur-md border-r border-white/20 text-black border-r h-screen flex flex-col box-border justify-between">
            <div className='flex flex-col'>
            <nav>
                <NavItem href={PROTECTED_ROUTES.user.profile} icon={<UserRound />}>
                    Profile
                </NavItem>
                <NavItem href={PROTECTED_ROUTES.user.calendar} icon={<CalendarClock />}>
                    Calendar
                </NavItem>
                <NavItem href={PROTECTED_ROUTES.user.workouts} icon={<ListCheck />}>
                    Workouts
                </NavItem>
                <NavItem href={PROTECTED_ROUTES.user.calculate} icon={<CalculatorIcon />}>
                    Calculate
                </NavItem>
                <NavItem href={PROTECTED_ROUTES.user.eating} icon={<Utensils />}>
                    Eating
                </NavItem>
            </nav>
            </div>

    <div className="m-4 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
        <div className="flex items-center gap-3">
            <div>
                {user.imageUrl ? (
                    <Image
                        src={user.imageUrl}
                        alt="User"
                        className="h-12 w-12 rounded-full object-cover border border-white/20"
                    />
                ) : (
                    <UserAvatarFallback />
                )}
            </div>



            <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-sm">
                    {user.firstName ?? "User's first name"}
                </p>
                <p className="truncate font-medium text-sm">
                    {user.lastName ?? "User's last name"}
                </p>

                <p className="truncate text-xs text-gray-500">
                    {user.email}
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
        </div>
    )
}