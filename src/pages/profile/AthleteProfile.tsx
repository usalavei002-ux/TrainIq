import ToggleRoleSwitcher from "../../features/switch-role/UI/ToggleRoleSwitcher"
import ProfileHeader from "./profile-header/ProfileHeader"
import PhotoSection from "./photo-section/PhotoSection"
import AchivmentSection from "./achivments/AchivmentsSection"
import { UserRoles } from "@/src/entities/user/model/user.roles"


export default function AthleteProfile({currentRole}:{currentRole: UserRoles}) {

    return (
        <div className="min-h-screen page-bg flex flex-col">
            <div className="flex flex-col gap-1 p-6 w-full max-w-5xl">
                <div className='flex flex-row gap-7'>
                    <h1 className="text-2xl font-semibold">Profile</h1>
                    <ToggleRoleSwitcher currentRole={currentRole}/>
                </div>
                <p className="text-sm text-gray-500">
                    Manage your personal information and track your progress
                </p>
            </div>

            <ProfileHeader />

            <PhotoSection />

            <AchivmentSection />

            {/* <div className=" flex bg-white rounded-xl shadow-lg m-6">
                <div className="flex flex-row gap-3 p-4">
                    <Clock /> 
                    <span className="font-semibold">Recent activity</span>
                </div>
            </div> */}
        </div>
    )
}