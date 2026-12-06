import { supabaseServer } from "@/src/shared/lib/supabase/supabase-server";
import type { CoachProfile } from "../types/types";

export async function getCoachProfileById(id: string): Promise<CoachProfile> {
    const { data, error} = await supabaseServer
    .from('coach_profiles')
    .select('created_at, experience, education, specialization, bio')
    .eq('user_id', id)
    .maybeSingle()

    if (error) {
        throw new Error(
            `Failed to get athlete profile: ${error.message}`
        );
    }

    return {
        createdAt: data?.created_at ?? '',
        experience: data?.experience ?? '',
        education: data?.education ?? [''],
        specialization: data?.specialization ?? [''],
        bio: data?.bio ?? '',
    }
}