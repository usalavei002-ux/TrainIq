'use server'

import { auth } from "@/src/auth"
import { getVerificationCode, deleteUserVerificationCodes, confirmEmailChange } from "@/src/entities/email-verification/email-verification.repo"
import bcrypt from "bcryptjs"
import { verifyCodeScheme } from "../scheme/verifyCode.scheme"
import type { ActionResult, VerifyCodeParams } from "./action.types"
import { redirect } from "next/navigation"
import { unstable_update } from "@/src/auth";

export default async function verifyCodeAction({email, code}: VerifyCodeParams): Promise<ActionResult> {
    const session = await auth()
    
    if(!session?.user) return {
        success: false,
        error: 'Unauthorized'
    }



    const result = verifyCodeScheme.safeParse({
        email: email.trim().toLowerCase(),
        code,
    })

    if (!result.success) return {
        success: false,
        error: result.error.issues[0].message,
    }

    const activeCode = await getVerificationCode(session.user.id, result.data.email)

    if (!activeCode) return {
        success: false,
        error: 'Invalid verification code',
    }

    if ( Date.now() > new Date(activeCode.expires_at).getTime()) {
        await deleteUserVerificationCodes(session.user.id);
        return {
            success: false,
            error: "Verification code has expired",
        }
    }

    const isValid = await bcrypt.compare(
        result.data.code,
        activeCode.code_hash
    )

    if (!isValid) {
        return {
            success: false,
            error: 'Invalid verification code',
        }
    }

    try {
        await confirmEmailChange(
            session.user.id,
            result.data.email,
        )
    } catch (error) {
        return {
            success: false,
            error: "Ooops. Something went wrong",
        }
    }


    redirect('/athlete')
}