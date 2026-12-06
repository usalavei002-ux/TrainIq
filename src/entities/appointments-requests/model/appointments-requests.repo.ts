import { supabaseServer } from "@/src/shared/lib/supabase/supabase-server";
import { CreateRequestProps } from "../types/appointments-request,repo-types";
import { WorkoutForCalendar } from "../../workout/types/db";
import type { AppointmentRequest, Request } from "../types/appointments-request,repo-types";

export async function createRequest({
    coachId,
    athleteId,
    date,
    duration
}: CreateRequestProps): Promise<WorkoutForCalendar> {
    const { data, error } = await supabaseServer
        .from('appointments_requests')
        .insert({
            coach_id: coachId,
            athlete_id: athleteId,
            date,
            duration,
        })
        .select()
        .single()

    if (error) {
        throw new Error(error.message);
    }

    const createdRequest: WorkoutForCalendar = {
        id: data.id,
        date: data.date,
        status: 'requested',
    }

    return createdRequest
}

export async function getRequestsByCoachId(coachId: string): Promise<Request[]> {
    const { data, error } = await supabaseServer
        .from('appointments_requests')
        .select(`
            id,
            athlete_id,
            date,
            duration,
            athlete:users!appointments_requests_athlete_id_fkey (
                first_name,
                last_name
            )
        `)
        .eq('coach_id', coachId)

    if (error) {
        throw new Error(error.message);
    }

    const requests: Request[] = data.map((r) => ({
        id: r.id,
        athleteId: r.athlete_id,
        athleteFirstname: r.athlete.first_name,
        athleteLastname: r.athlete.last_name,
        date: new Date(r.date),
        duration: r.duration,
    }))

    console.log('from DB', requests[0])

    return requests
}

export async function getAppointmentRequestById(appointmentId: string): Promise<AppointmentRequest> {
    const { data, error } = await supabaseServer
        .from('appointments_requests')
        .select(`
            id,
            athlete_id,
            coach_id,
            date,
            duration,
            athlete:users!appointments_requests_athlete_id_fkey (
                first_name,
                last_name
            )
        `)
        .eq('id', appointmentId)
        .maybeSingle()

        if (error) {
            throw new Error(
                `Failed to get athlete profile: ${error.message}`
            );
        }

        const result: AppointmentRequest = {
            id: data?.id,
            date: data?.date,
            coachId: data?.coach_id,
            duration: data?.duration,
            athleteId: data?.athlete_id,
        }

        return result
}

export async function deleteAppointmentRequestById(requestId: string) {
    const { error } = await supabaseServer
        .from('appointments_requests')
        .delete()
        .eq('id', requestId)

    if (error) {
        throw new Error(
            `Failed to get athlete profile: ${error.message}`
        );
    }

    return
}