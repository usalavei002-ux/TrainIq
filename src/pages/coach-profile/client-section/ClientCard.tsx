'use client'

import Image from "next/image"
import UserAvatarFallback from "@/src/entities/user/ui/UserAvatarFallback"
import { ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useClientModalContext } from "@/src/features/client-modal/model/ClientModalContext"
import Link from "next/link"

type ClientCardProps = {
    imageUrl: string | null,
    firstName: string,
    lastName: string,
    id: string
}



export default function ClientCard({imageUrl, firstName, lastName, id}: ClientCardProps) {
    return (
        <div 
        className="
        grid grid-cols-[40px_1fr_auto] items-center gap-3
        h-[50px]
        rounded-xl
        border border-indigo-100
        bg-gradient-to-r from-indigo-200 via-purple-100 to-pink-100
        shadow-sm
        transition-all duration-500

        has-[button:hover]:from-pink-200
        has-[button:hover]:via-purple-100
        has-[button:hover]:to-indigo-200
        has-[button:hover]:border-purple-200
        has-[button:hover]:shadow-md
    "
        >
            <div className="flex h-[40px] w-[40px] items-center">
                {imageUrl ? (
                    <Image
                        src={imageUrl}
                        alt="UserPhoto"
                        width={30}
                        height={30}
                        className="rounded-full object-cover"
                    />
                ) : (
                    <div className="size-[30px]">
                        <UserAvatarFallback />
                    </div>
                )}
            </div>

            <div className="items-center">
                <p className="font-medium">
                    {firstName} {lastName}
                </p>
            </div>


            <Link href={`/coach/clients/${id}`}>
                <Button
                    variant="ghost"
                    size="icon"
                    className="
                        size-9
                        justify-self-center
                        cursor-pointer
                        opacity-60
                        transition-all
                        hover:bg-white/60
                        hover:text-indigo-600
                        hover:opacity-100
                    "
                >
                    <ExternalLink className="size-4" />
                </Button>
            </Link>
            

        </div> 
    )
}