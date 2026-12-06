import Link from "next/link"
import Image from "next/image"
import UserAvatarFallback from "@/src/entities/user/ui/UserAvatarFallback"
import { Button } from "@/components/ui/button"
import Statistics from "../profile-data/Statistics"
import { format } from "date-fns"
import type { ProfileHeaderProps } from "./ProfileHero.types"
import { Pencil } from "lucide-react"

export default function ProfileHero({ user, phone, createdAt}: ProfileHeaderProps) {
    return (
        <div className="flex flex-row h-58 bg-gradient-to-r from-indigo-200 via-purple-100 to-pink-100">
            <div className="flex-1 px-10 py-5" >
                    {user.imageUrl ? (
                        <div className="relative w-48 h-48 rounded-full border-4 border-white shadow-xl overflow-hidden">
                            <Image
                                src={user.imageUrl}
                                alt="avatar"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    ) : (
                        <div className="w-48 h-48">
                            <UserAvatarFallback />
                        </div>
                    )}
            </div>

            <div className="flex flex-col flex-2 gap-2 my-auto" >
                <h2 className="text-3xl font-bold">
                    {user.firstName} {user.lastName}
                </h2>
                
                <p>{phone}</p>

                <p className="text-gray-500">
                    {user.email}
                </p>

                <p className="text-sm text-gray-400 mt-2">
                    Member since {format(
                        new Date(createdAt),
                        "dd.MM.yyyy"
                    )}
                </p>
            </div>

            <div className="flex-2 my-auto flex flex-col gap-2 px-10" >
                <Link
                    href="/athlete/edit"
                    className="self-end"
                >
                    <Button variant="outline" className='cursor-pointer'>
                        <Pencil /> 
                        <p>Edit Profile</p>
                    </Button>
                </Link>

                <Statistics />
            </div>
    </div>
    )
}