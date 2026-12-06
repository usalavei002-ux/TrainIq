import { loginScheme } from "./credential.scheme";
import { getUserByEmail } from "@/src/entities/user/user.repo";
import { verifyPassword } from "@/src/shared/lib/crypto/password";

export default async function authorizeWithCredentials(credentials: unknown) {
    const parsed = loginScheme.safeParse(credentials)
    console.log('1', credentials)
    if (!parsed.success) return null

    const user = await getUserByEmail(parsed.data.email)
    if (!user) return null

    if (!user.passwordHash) return null

    const isValid = await verifyPassword(parsed.data.password, user.passwordHash)
    console.log(parsed.data.password)
    if (!isValid) return null

    return {
        id: user.id,
        email: user.email,
        name: `${user.firstName} ${user.lastName}`.trim(),
        image: user.imageUrl,
        activeRole: user.roles[0],
    }
}