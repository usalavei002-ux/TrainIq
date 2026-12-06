import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import Facebook from 'next-auth/providers/facebook'
import Credentials from 'next-auth/providers/credentials'
import authorizeWithCredentials from './features/credentials-login/model/credentials.service'
import { registerOAuthUser } from './entities/user/lib/registerOAuthUser.service'
import { getUserByEmail } from './entities/user/user.repo'
import type { JWT } from "next-auth/jwt";

export const { handlers, signIn, signOut, auth, unstable_update} = NextAuth({
    
    secret: process.env.AUTH_SECRET,

    session: {
        strategy: 'jwt',
    },

    providers: [
        Credentials({
            credentials: {
                email: {},
                password: {},
                rememberMe: {},
            },
            async authorize(credentials) {

                return authorizeWithCredentials({
                  email: credentials?.email,
                  password: credentials?.password, 
                  rememberMe: credentials?.rememberMe === "true",
                })
            
              },
        }),
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),

        Facebook({
            clientId: process.env.FACEBOOK_APP_ID!,
            clientSecret: process.env.FACEBOOK_APP_SECRET!,
          }),
    ],

    callbacks: {
        
        async signIn({ user, account }) {
            if(!user.email) return false

            if(account?.provider !== 'credentials') {
                await registerOAuthUser({
                    email: user.email,
                    name: user.name || null,
                    imageUrl: user.image || null,
                })
            }

            return true
        },

        async jwt({ user, token, trigger, session }) {
            if (user?.email) {
                const userData = await getUserByEmail(user.email)
        
                if (userData) {
                    token.id = userData.id
                    token.activeRole = userData.roles[0]
                }
            }

            if (trigger === "update" && session?.user?.activeRole) {
                token.activeRole = session.user.activeRole
            }
        
            return token
        },

        async session({ session, token }) {
            const jwt: JWT = token;

            session.user.id = jwt.id
            session.user.activeRole = jwt.activeRole
        
            return session
        }
}})