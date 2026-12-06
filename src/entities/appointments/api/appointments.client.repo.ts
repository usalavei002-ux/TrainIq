import { supabaseClient } from "@/src/shared/lib/supabase/supabase-client";

export async function getAppointmentTimeByWorkoutId(
    workoutId: string,
): Promise<Date> {
    const { data, error } = await supabaseClient
        .from('coach_appointments')
        .select('start_at')
        .eq('workout_id', workoutId)
        .single()

    if (error) {
        throw new Error(
            `Failed to get appointment time: ${error.message}`
        );
    }

    return new Date(data.start_at)
}