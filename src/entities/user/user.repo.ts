import { supabaseServer } from "@/src/shared/lib/supabase/supabase-server"
import type { UserCreateData, CreateOAuthUser, UserForProfile } from "./model/user.types"
import type { UserForSidebar } from "./user.repo.types"
import { cache } from "react"


export const getUserByEmail = cache(async (email: string) => {
    const { data, error } = await supabaseServer
        .from('users')
        .select('id, email, first_name, last_name, image_url, password_hash, roles')
        .eq('email', email)
        .maybeSingle()

    if (error) {
        throw new Error(error.message)
    }

    if (!data) return null

    const {first_name, last_name, password_hash, image_url, ...rest} = data

    const user = {
        ...rest,
        firstName: first_name,
        lastName: last_name,
        passwordHash: password_hash,
        imageUrl: image_url,
    }

    return user
})

export const getUserForSidebar = cache( async (email: string): Promise<UserForSidebar | null> => {
    const { data, error} = await supabaseServer
        .from('users')
        .select('first_name, last_name, email, image_url')
        .eq('email', email)
        .maybeSingle()

    if (error) {
        throw new Error(error.message)
    }
    
    if (!data) return null

    const user = {
        email,
        imageUrl: data.image_url,
        firstName: data.first_name,
        lastName: data.last_name
    }

    return user
})

export const getUserById = cache(async (id: string) => {
    const { data, error } = await supabaseServer
        .from('users')
        .select('email, first_name, last_name, image_url, roles')
        .eq('id', id)
        .maybeSingle()

    if (error) {
        throw new Error(error.message)
    }
    if (!data) return null


    return {
        firstName: data.first_name,
        lastName: data.last_name,
        imageUrl: data.image_url,
        email: data.email,
        roles: data.roles,
    }
})

export async function registerUser(registrationData: UserCreateData) {
    const { firstName, lastName, passwordHash, ...rest } = registrationData
    const { error } = await supabaseServer
    .from('users')
    .insert({
        ...rest,
        first_name: firstName,
        last_name: lastName,
        password_hash: passwordHash,
        image_url: null,
    }) 

    if (error) {
        throw error
    }
}

export async function createOAuthUser(data: CreateOAuthUser) {
    const { firstName, lastName, passwordHash, imageUrl, ...rest} = data
    const { error } = await supabaseServer
    .from('users')
    .insert({
        ...rest,
        first_name: firstName,
        last_name: lastName,
        password_hash: passwordHash,
        image_url: imageUrl,
    })

    if (error) {
        throw error
    }
}





