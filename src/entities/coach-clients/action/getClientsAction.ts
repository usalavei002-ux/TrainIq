'use server'

import getCurrentUser from "../../user/api/getCurrentUser"
import { getClientsByName } from "../api/clients.repo"
import type { ClientQueryResult } from "../api/clients.repo.types"

export default async function getClientsAction(search: string, page: number): Promise<ClientQueryResult> {
    const user = await getCurrentUser()

    const clients = await getClientsByName({
        search: search,
        coachId: user.id,
        page,
        pageSize: 12,
    })

    return clients

}