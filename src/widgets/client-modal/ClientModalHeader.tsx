import UserAvatarFallback from "@/src/entities/user/ui/UserAvatarFallback"

import Image from "next/image"

import { Button } from "@/components/ui/button"
import { CalendarDays, Dumbbell, Mail, Phone } from "lucide-react"

type ClientModalHeader = {
    firstName: string | null
    lastName: string | null
    email: string | null
    imageUrl: string | null
}

export default function ClientModalHeader({
    user,
}: {
    user: ClientModalHeader
}) {
    return (
        <div className="mx-6 mt-6 grid grid-cols-[auto_1fr_1fr_auto] items-center gap-6 rounded-xl bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 p-4 shadow-xl">

            {/* Avatar */}
            <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 ring-4 ring-white shadow-md">
                {user.imageUrl ? (
                    <Image
                        src={user.imageUrl}
                        alt="Client photo"
                        width={64}
                        height={64}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <UserAvatarFallback />
                )}
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-1.5">
                <span className="text-lg font-semibold text-gray-800">
                    {user.firstName} {user.lastName}
                </span>

                <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Mail size={15} />
                    <span>{user.email}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Phone size={15} />
                    <span>Phone not provided</span>
                </div>
            </div>

            {/* Profile summary */}
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                    <Dumbbell size={16} className="text-gray-400" />
                    <span className="text-xs font-medium uppercase tracking-wide text-gray-400">
                        Goal
                    </span>
                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                        Muscle gain
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <CalendarDays size={16} className="text-gray-400" />
                    <span className="text-xs font-medium uppercase tracking-wide text-gray-400">
                        Focus
                    </span>
                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                        Strength
                    </span>
                </div>
            </div>

            {/* Action */}
            <div className="flex justify-end">
                <Button className="cursor-pointer gap-2">
                    <Dumbbell size={17} />
                    Plan workout
                </Button>
            </div>
        </div>
    )
}

