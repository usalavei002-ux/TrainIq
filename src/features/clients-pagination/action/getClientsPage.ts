'use server'

import { getClientsByName } from "@/src/entities/coach-clients/api/clients.repo"

type GetClientsPageParams = {
    coachId: string
    page: number
    search?: string
}

export async function getClientsPage(
    {
        coachId,
        page,
        search
    }: GetClientsPageParams
) {
    return getClientsByName({
        search: search ?? '',
        coachId,
        page,
        pageSize: 6,
    })
}