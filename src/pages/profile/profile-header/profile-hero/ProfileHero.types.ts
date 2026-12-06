import { UserForProfile } from "@/src/entities/user/model/user.types"

export type ProfileHeaderProps = {
    user: UserForProfile,
    phone: string,
    createdAt: string,
}