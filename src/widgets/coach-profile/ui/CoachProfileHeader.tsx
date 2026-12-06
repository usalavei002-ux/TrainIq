import Image from "next/image"
import UserAvatarFallback from "@/src/entities/user/ui/UserAvatarFallback"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import CoachStatiscic from "@/src/pages/coach-profile/ui/CoachStatistic"
import SocialLinks from "@/src/pages/coach-profile/ui/SocialLinks"
import { mockCoachProfile } from "@/src/entities/coach-profile/mock/mock-coachprofile"
import type { UserForProfile } from "@/src/entities/user/model/user.types";
import { Pencil } from "lucide-react"

type CoachProfileProps = {
    experience: string,
    user: UserForProfile,
}

export default async function CoachProfileHeader({experience, user}: CoachProfileProps) {

    const socialLinks = mockCoachProfile.socialLinks
    return (
        <div className="grid grid-cols-[192px_1fr_auto] gap-8 h-58 bg-gradient-to-r from-indigo-200 via-purple-100 to-pink-100 px-10 py-5">
            <div className="flex items-center" >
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

            <div className="flex flex-1 flex-col flex-2 gap-3 my-auto" >
                <span className="text-3xl font-bold">
                    {user.firstName} {user.lastName}
                </span>

                <span className="text-gray-500">
                    {user.email}
                </span>

                <span className="text-gray-500">
                    Experience: {experience} years
                </span>
            
                <div className="mt-1">
                    <SocialLinks socialLinks={socialLinks}/>
                </div>

            </div>

            <div className="flex-2 my-auto flex flex-col gap-2" >
                <Link
                    href="/athlete/edit"
                    className="self-end"
                >
                    <Button variant="outline" className='cursor-pointer'>
                        <Pencil />
                        Edit Profile
                    </Button>
                </Link>

                <CoachStatiscic />
                
            </div>
        </div>
    )
}
