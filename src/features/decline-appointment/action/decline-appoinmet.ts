'use server'

import { deleteAppointmentRequestById } from "@/src/entities/appointments-requests/model/appointments-requests.repo"

export default async function declineAppointmentAction(requestId: string) {
    await deleteAppointmentRequestById(requestId)
}