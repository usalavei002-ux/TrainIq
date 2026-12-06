import { Button } from "@/components/ui/button"
import { ChevronLeftCircle} from "lucide-react"
import Link from "next/link"
import EditProfileForm from "@/src/features/edit-profile/ui/EditProfileForm"
import type { EditProfilePageProps } from "@/src/pages/edit-profile/EditProfilePage.types"
import Image from "next/image"

export default function EditProfilePage({avatar, user, profile}: EditProfilePageProps) {
    return (
        <div className="min-h-screen page-bg flex items-center justify-center">
            <div className="w-full bg-white shadow-lg p-6 mx-6">
                <div className="flex justify-between">
                    <div className="flex items-center gap-5">
                        <Link href="/athlete">
                            <ChevronLeftCircle className="size-8" />
                        </Link>

                        <div>
                            <h1 className="text-2xl font-semibold">
                                Edit Profile
                            </h1>

                            <p className="text-muted-foreground">
                                Update your personal information and preferences
                            </p>
                        </div>
                    </div>

                    <Button 
                        type="submit"
                        form="edit-profile-form"
                        variant="outline"
                        className='my-auto bg-gradient-to-r from-indigo-200 via-purple-100 to-pink-100 cursor-pointer'
                    >
                        Save Changes
                    </Button>
                </div>
                <div className="flex flex-row gap-1 mt-5">
                    <div className="flex flex-col gap-3 flex-1 border rounded-sm p-3 bg-gradient-to-b from-indigo-100/50 via-purple-100/10 to-pink-100/50">
                        {avatar && 
                            (
                                <div className="relative w-64 h-64 rounded-full border-4 border-white shadow-xl overflow-hidden mx-auto">
                                    <Image
                                        src={avatar}
                                        alt="avatar"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            )
                        }
                        <div className="flex gap-2 mx-auto">
                        <span className="font-bold">{user.firstName}</span>
                        <span className="font-bold">{user.lastName}</span>
                        </div>
                        
                        <span className="mx-auto">{user.email}</span>

                        <div className="flex flex-col gap-2 justify-center">
                            <Button
                                variant="outline"
                                className="
                                    cursor-pointer
                                "
                            >
                                Change Photo
                            </Button>
                            <Link href="/athlete/change-email">
                                <Button variant="outline" className='w-full cursor-pointer'>
                                        Change Email
                                </Button>
                            </Link>
                            <Button
                                variant="outline"
                                className="
                                    cursor-pointer
                                    hover:border-red-500
                                    hover:bg-red-50
                                    hover:text-red-600
                                    transition-colors
                                "
                            >
                                Delete Profile
                            </Button>
                        </div>
                    </div>
                        {/* form */}
                <div className="flex-3">
                    <EditProfileForm user={user} profile={profile}/>
                </div>
                </div>

                


            </div>
        </div>
    )
}