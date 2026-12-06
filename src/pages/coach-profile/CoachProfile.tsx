import { UserRoles } from "@/src/entities/user/model/user.roles"
import ToggleRoleSwitcher from "@/src/features/switch-role/UI/ToggleRoleSwitcher"
import CoachProfileHeader from "@/src/widgets/coach-profile/ui/CoachProfileHeader"
import CoachData from "./ui/CoachData"
import { getClientsByName } from "@/src/entities/coach-clients/api/clients.repo";
import getCurrentUser from "@/src/entities/user/api/getCurrentUser";
import ClientsSection from "./client-section/ClientsSection";
import ClientSectionEmptyState from "./client-section/ClientSectionEmptyState";
import { getCoachProfileById } from "@/src/entities/coach-profile/api/coach-profile.repo";
import { notFound } from "next/navigation";
import { getUserById } from "@/src/entities/user/user.repo";
import type { UserForProfile } from "@/src/entities/user/model/user.types";
import { Building2, MapPinHouse, Phone, Mail} from "lucide-react";
import Image from "next/image";


type CoachProfileProps = {
    currentRole: UserRoles,
    gym: {
        title: string,
        description: string,
        adress: string,
        phone: string,
        email: string,
        url: string,
    },
}

export default async function CoachProfile({currentRole, gym}: CoachProfileProps) {
    const session = await getCurrentUser()

    const [user, profile, clientsResult] = await Promise.all([
        getUserById(session.id),
        getCoachProfileById(session.id),
        getClientsByName({
            search: '',
            coachId: session.id,
            page: 1,
            pageSize: 6,
        }),
    ])

    if (!session || !profile || !user) return (
        notFound()
    )

    const userForProfile: UserForProfile = {
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        imageUrl: user.imageUrl,
    }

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

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden m-6">
                <CoachProfileHeader 
                    experience={profile.experience} 
                    user={userForProfile}
                />
                <CoachData education={profile.education} specializations={profile.specialization} bio={profile.bio}/>
            </div>

            <div className="flex">
                {/* <div className="m-6 overflow-hidden rounded-xl shadow-lg flex-1">
                    {clientsResult && clientsResult.count > 0 ? (  
                        <ClientsSection
                            clients={clientsResult.clients}
                            count={clientsResult.count}
                            coachId={session.id}
                        />
                    ) : (
                        <ClientSectionEmptyState />
                    )}
                </div> */}

                <div className="m-6 overflow-hidden rounded-xl shadow-lg flex-1">
                    <div className="flex items-center gap-3 bg-gradient-to-r from-indigo-200 via-purple-100 to-pink-100 px-4 py-3">
                        <Building2 />
                        <span className="font-semibold">Gym</span>
                    </div>
                    <div className="flex bg-white h-full gap-3 p-2">
                        <Image 
                            src={gym.url}
                            alt="GymPhoto"
                            height={40}
                            width={40}
                            className="flex-2"
                        />
                        
                        <div className="flex flex-col gap-3 flex-3">
                            <span className="font-bold text-2xl">{gym.title}</span>
                            <span className="italic text-gray-400">{gym.description}</span>
                            <span className="flex gap-3"><Mail />{gym.email}</span>
                            <span className="flex gap-3"><Phone />{gym.phone}</span>
                            <span className="flex gap-3"><MapPinHouse />{gym.adress}</span>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}