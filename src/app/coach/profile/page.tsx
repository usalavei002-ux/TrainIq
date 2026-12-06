import CoachProfile from "@/src/pages/coach-profile/CoachProfile"
import { GymMock, mockCoachProfile } from "@/src/entities/coach-profile/mock/mock-coachprofile"
import CoachStoreInitializer from "@/src/entities/coach-profile/lib/CoachStoreInitializer"

export default async function CoachPage() {

    const stats = mockCoachProfile.stats
    const gym = GymMock

    return (
        <>
            <CoachStoreInitializer stats={stats}/>
            <CoachProfile currentRole='coach' gym={gym}/>
        </>

    )
}