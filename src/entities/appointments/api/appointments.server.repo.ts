import { supabaseServer } from "@/src/shared/lib/supabase/supabase-server";
import type { AppointsmentsFromDb, CreateCoachAppointmentProps, RescheduleAppointmentByIdProps } from "./appointments.repo.types";
import { Appointment } from "../types/types";

export async function getAppointmentsById(id: string): Promise<Appointment[] | null>{
    const { data, error } = await supabaseServer
    .from("coach_appointments")
    .select(`
        id,
        start_at,
        end_at,
        duration,
        workout:workouts (
            id,
            title, 
            status
        ),
        athlete:users!couch_appointments_athlete_id_fkey (
            id,
            first_name,
            last_name
        )
    `)
    .eq("coach_id", id)
    .order('start_at', { ascending: true });

    if (error) {
        throw new Error(error.message)
      }
    
    if (!data) return null

    const result: Appointment[]= data.map(app => { 
        return {
            id: app.id,
            title: `${app.athlete.first_name}'s Workout`,
            start: app.start_at,
            end: app.end_at,
            extendedProps: {
                firstName: app.athlete.first_name,
                lastName: app.athlete.last_name,
                duration: app.duration,
                workoutId: app.workout?.id ?? null,
                status: app.workout?.status ?? '',
                workoutTitle: app.workout?.title ?? '',
            }
        }
    })

    return result
}

export async function createCoachAppointment({
    coachId,
    athleteId,
    startAt,
    endAt,
    workoutId,
    workoutDuration,
}: CreateCoachAppointmentProps): Promise<Appointment>{
    console.log('workoutId', workoutId)
    const { data, error } = await supabaseServer
    .from('coach_appointments')
    .insert({
        coach_id: coachId,
        athlete_id: athleteId,
        start_at: startAt,
        end_at: endAt,
        workout_id: workoutId,
        duration: workoutDuration,
    })
    .select(`
        id,
        start_at,
        end_at,
        duration,
        workout:workouts (
            id,
            title, 
            status
        ),
        athlete:users!couch_appointments_athlete_id_fkey (
            id,
            first_name,
            last_name
        )
    `)
    .single()

    if (error) {
        throw new Error(error.message)
      }

    return {
        id: data.id,
        title: `${data.athlete.first_name}'s Workout`,
        start: data.start_at,
        end: data.end_at,
        extendedProps: {
            firstName: data.athlete.first_name,
            lastName: data.athlete.last_name,
            duration: data.duration,
            workoutId: data.workout?.id ?? null,
            status: data.workout?.status ?? '',
            workoutTitle: data.workout?.title ?? '',
        }
    }
}

export async function rescheduleAppointmentById({    
    id,
    start,
    end,
    coachId,
}: RescheduleAppointmentByIdProps

) {
    const { data, error } = await supabaseServer
        .rpc("reschedule_appointment", {
            p_appointment_id: id,
            p_start_at: start,
            p_end_at: end,
            p_workout_date: start,
        })

    if (error) {
        throw new Error(
            `Failed to get athlete profile: ${error.message}`
        );
    }

    return data
}