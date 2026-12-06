import { UserForProfile } from "@/src/entities/user/model/user.types"
import { AthleteProfile } from "@/src/entities/athlete-profile/athlete-profile.types"


export type ProfileHeaderProps = {
    user: UserForProfile,
    profile: AthleteProfile,
}