import { supabaseServer } from "@/src/shared/lib/supabase/supabase-server"
import { AthleteProfile } from "./athlete-profile.types";

export async function getProfileByUserId(id: string): Promise<AthleteProfile | null> {
    const { data, error } = await supabaseServer
        .from('athlete_profiles')
        .select('created_at, height, weight, goal, activity_level, body_type, experience, bio, birth_day, body_fat, dominant_hand, primary_focus, gender, workout_frequency, phone_number')
        .eq('user_id', id)
        .maybeSingle();

    if (error) {
        throw new Error(
            `Failed to get athlete profile: ${error.message}`
        );
    }
    if ( !data ) return null

    const { created_at, activity_level, body_type, birth_day, body_fat, dominant_hand, primary_focus, workout_frequency, phone_number, ...rest } = data

    const profile: AthleteProfile = {
        createdAt: created_at,
        activityLevel: activity_level,
        bodyType: body_type,
        birthDay: new Date(birth_day),
        bodyFat: body_fat,
        dominantHand: dominant_hand,
        focus: primary_focus,
        workoutFrequency: workout_frequency,
        phone: phone_number,
            ...rest
    }

    return profile
}

export async function updateAthleteProfile(changedData: any ) {
    const { data, error } = await supabaseServer.rpc('update_athlete_profile', changedData)

    if (error) {
        console.error(error)
        throw new Error(error.message)
      }
  
      return data
}
