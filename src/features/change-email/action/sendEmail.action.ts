'use server'

import { emailScheme } from "../scheme/emailScheme"
import { auth } from "@/src/auth"
import { getUserByEmail } from "@/src/entities/user/user.repo"
import { generateVerificationCode } from "../lib/generateVerificationCode"
import { getLatestCodeCreatedAt, deleteUserVerificationCodes, createEmailVerificationCode } from "@/src/entities/email-verification/email-verification.repo"
import bcrypt from "bcryptjs";
import { Resend } from 'resend';
import VerifyEmail from "../ui/VerifyEmail"
import type { ActionResult } from "./action.types"

export default async function sendVerificationCodeAction(email: string): Promise<ActionResult> {
    const session = await auth()

    if (!session?.user) {
        return {
            success: false,
            error: "Unauthorized"
        }
    }

    const result = emailScheme.safeParse(email.trim().toLocaleLowerCase())

    if (!result.success) {
        return {
            success: false,
            error: "Invalid email"
        }
    }

    const user = await getUserByEmail(result.data)

    if (user && user.id !==session.user.id) {
        return {
            success: false,
            error: "Email already in use"
        }
    }

    if (result.data === session.user.email) {
        return {
            success: false,
            error: "This is already your current email."
        }
    }

    const lastCode = await getLatestCodeCreatedAt(
        session.user.id
    );


    if(lastCode){

        const diff =
            Date.now() -
            new Date(lastCode.created_at).getTime();


        if(diff < 60_000){
            return {
                success:false,
                error:"Please wait before requesting another code"
            }
        }
    }

    await deleteUserVerificationCodes(
        session.user.id
    );

    const code = generateVerificationCode()

    const codeHash = await bcrypt.hash(
        code,
        10
    );

    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
        from: "Fitness App <onboarding@resend.dev>",
        to: result.data,
        subject: "Verify your email",
        react: VerifyEmail({
            verificationCode: code
        })
    });

    await createEmailVerificationCode({
        userId: session.user.id,
        email: result.data,
        codeHash,
        expiresAt:new Date(
            Date.now() + 10 * 60 * 1000
        )
    });

    return {
        success: true
    }
}