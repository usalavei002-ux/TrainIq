import { supabaseServer } from "@/src/shared/lib/supabase/supabase-server";
import { CreateReservedSlotProps, getCoachSlotsByDateProps } from "./reservedSlots.repo.types";
import { ReservedSlotDB } from "../types";
import { startOfDay, addDays } from "date-fns"
import { CoachClientSlot } from "../../coach-clients/types";

export async function createReservedSlot({coachId, start, end}: CreateReservedSlotProps) {
    const { data, error } = await supabaseServer
    .from('reserved_slots')
    .insert({
        coach_id: coachId,
        start,
        end,
    })
    .select('id')
    .single()

    if (error) {
        throw new Error(error.message)
      }

    if (!data) return null

    const reservedSlotDB: ReservedSlotDB = {
        id: data.id,
        start,
        end,
    }

    return reservedSlotDB
}

export async function getReservedSlotsById(id: string) {
    const { data, error } = await supabaseServer
    .from('reserved_slots')
    .select('id, start, end')
    .eq('coach_id', id)

    if (error) {
        throw new Error(error.message)
    }
      
    const reservedSlotsDB: ReservedSlotDB[] = data.map(slot => {
        return {
            id: slot.id,
            start: new Date(slot.start),
            end: new Date(slot.end), 
        }
    })

    return reservedSlotsDB
}

export async function getCoachSlotsByDate({date, coachId}: getCoachSlotsByDateProps): Promise<CoachClientSlot[]> {

    const dayStart = startOfDay(date)
    const dayEnd = startOfDay(addDays(date, 1))

    const { data, error } = await supabaseServer
        .from('reserved_slots')
        .select('id, start, end')
        .eq('coach_id', coachId)
        .gte('start', dayStart.toISOString())
        .lt('start', dayEnd.toISOString())

    if (error) {
        throw new Error(error.message)
    }

    return data
}

export async function slotIsAvailable({
    start,
    end,
    coachId,
}: {
    start: Date
    end: Date
    coachId: string
}) {
    console.log(start,end,coachId)
    const { data, error } = await supabaseServer
        .from('reserved_slots')
        .select('id')
        .eq('coach_id', coachId)
        .lt('start', end.toISOString())
        .gt('end', start.toISOString())

    if (error) {
        throw new Error(error.message)
    }

    return data.length === 0
}