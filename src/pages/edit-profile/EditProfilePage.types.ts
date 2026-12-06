import { AthleteProfile } from "@/src/entities/athlete-profile/athlete-profile.types"
import { UserForProfile } from "@/src/entities/user/model/user.types"

export type EditProfilePageProps = {
    avatar: string | null | undefined,
    user: UserForProfile,
    profile: AthleteProfile
}