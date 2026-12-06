import type { RegistrationData } from "../action/registrationAction.types"
import { hashPassword } from "@/src/shared/lib/crypto/password"

import { registerUser } from "@/src/entities/user/user.repo";

export default async function registrationService(data: RegistrationData) {
    const { confirmPassword, password, ...rest } = data;
    const passwordHash = await hashPassword(password)
    
    const payload = {
        ...rest,
        passwordHash,
    }

    return registerUser(payload)
}