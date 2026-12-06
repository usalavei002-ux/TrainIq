'use server'

import { supabaseClient } from "@/src/shared/lib/supabase/supabase-client"

export default async function updateWorkoutStatus(id: string | undefined, status: string) {
    const {error} = await supabaseClient
        .from('workouts')
        .update({status: `${status}`})
        .eq('id', id)

    if (error) {
        throw new Error(error.message)
    }
}