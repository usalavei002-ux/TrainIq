import ProfileHero from "./profile-hero/ProfileHero";
import ProfileData from "./profile-data/ProfileData";
import getCurrentUser from "@/src/entities/user/api/getCurrentUser";
import { getUserById } from "@/src/entities/user/user.repo";
import { notFound } from "next/navigation"
import { getProfileByUserId } from "@/src/entities/athlete-profile/athlete-profile.repo";

export default async function ProfileHeader() {

    const sessionUser = await getCurrentUser() 

    const [user, profile] = await Promise.all([
        getUserById(sessionUser.id),
        getProfileByUserId(sessionUser.id)
    ])
    
    if (!user || !profile) {
        notFound()
      }


    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden m-6">
            <ProfileHero user={user} phone={profile.phone} createdAt={profile.createdAt}/>
            <ProfileData profile={profile}/>
        </div>
    )
}