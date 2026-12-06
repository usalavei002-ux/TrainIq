import type { OAuthUserData, CreateOAuthUser } from "../model/user.types";
import { getUserByEmail } from "../user.repo";
import { createOAuthUser } from "../user.repo";
import { parseOAuthName } from "./parseOAuthName";

export async function registerOAuthUser(oAuthUser: OAuthUserData) {
    try {
        if (!oAuthUser.email) throw new Error('OAuth provider did not return email')

        const existingUser = await getUserByEmail(oAuthUser.email)
        if (existingUser) return 

        const { firstName, lastName } = parseOAuthName(oAuthUser.name)
        
        if (!existingUser) {
            const userForDb: CreateOAuthUser = {
                email: oAuthUser.email,
                firstName: firstName,
                lastName: lastName,
                roles: ["athlete"],
                passwordHash: null,
                imageUrl: oAuthUser.imageUrl,
            }

            await createOAuthUser(userForDb)
        }

        return true
    } catch(e) {
        console.log(e)
    }
}