'use server'
import { signIn } from '@/src/auth'
import { type SocialLoginProviders } from './socialLogin.types'



export async function socialLogin(provider: SocialLoginProviders) { 
    await signIn(provider, {
        redirectTo: '/app',
    })
}