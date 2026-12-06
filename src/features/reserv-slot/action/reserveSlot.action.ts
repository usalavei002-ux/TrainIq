'use server'

import { createReservedSlot } from "@/src/entities/reserved-slots/api/reserverSlots.repo";
import { ReservedSlotUI } from "@/src/entities/reserved-slots/types";
import getCurrentUser from "@/src/entities/user/api/getCurrentUser";

export default async function reservSlotAction({start, end}: ReservedSlotUI) {

    const user = await getCurrentUser()

    const slot = await createReservedSlot({
        coachId: user.id,
        start,
        end,
    })

    return slot
}