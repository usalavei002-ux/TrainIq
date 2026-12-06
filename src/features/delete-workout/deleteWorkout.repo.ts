import { supabaseClient } from "@/src/shared/lib/supabase/supabase-client"

export async function deleteWorkoutFromDb(id: string): Promise<void> {
    const { error } = await supabaseClient.rpc('delete_workout', {
      p_id: id,
    })
    if (error) {
      console.error(error)
      throw new Error(error.message)
    }
  }