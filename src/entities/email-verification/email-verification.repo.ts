import { supabaseServer } from "@/src/shared/lib/supabase/supabase-server";
import type { CreateEmailVerificationCode } from "./email-verification.repo.types";


export async function createEmailVerificationCode(
    data: CreateEmailVerificationCode
) {

    const { error } = await supabaseServer
        .from('email_verification_codes')
        .insert({
            user_id: data.userId,
            user_email: data.email,
            code_hash: data.codeHash,
            expires_at: data.expiresAt,
        });


    if (error) {
        throw new Error(error.message);
    }
}

export async function deleteUserVerificationCodes(
    userId: string
) {

    const { error } = await supabaseServer
        .from('email_verification_codes')
        .delete()
        .eq('user_id', userId);


    if (error) {
        throw new Error(error.message);
    }
}

export async function getLatestCodeCreatedAt(userId:string){
    const {data,error}= await supabaseServer
        .from('email_verification_codes')
        .select('created_at')
        .eq('user_id', userId)
        .order('created_at',{ascending:false})
        .limit(1)
        .maybeSingle()

    if(error) throw new Error(error.message)

    return data?.created_at ?? null
}

export async function getVerificationCode(
    userId:string,
    email:string
){
    const {data,error}= await supabaseServer
        .from('email_verification_codes')
        .select(`
            id,
            code_hash,
            expires_at
        `)
        .eq('user_id', userId)
        .eq('user_email', email)
        .maybeSingle()

    if(error) throw new Error(error.message)

    return data
}

export async function confirmEmailChange(
    userId: string,
    newEmail: string
) {

    const { error } = await supabaseServer.rpc(
        "confirm_email_change",
        {
            p_user_id: userId,
            p_new_email: newEmail,
        }
    )

    if (error) {
        throw new Error(error.message)
    }
}

