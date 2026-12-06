export type SocialType =
    | "instagram"
    | "telegram"
    | "facebook"
    | "tiktok"
    | "vk"

export type SocialLink = {
    type: SocialType,
    url: string,
}