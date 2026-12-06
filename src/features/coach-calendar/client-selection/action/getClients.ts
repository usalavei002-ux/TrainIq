'use server'

import { getClientsByName } from "@/src/entities/coach-clients/api/clients.repo";
import type { ClientQueryResult } from "@/src/entities/coach-clients/api/clients.repo.types";

export default async function getClients (id: string): Promise<ClientQueryResult> {
    const clients = await getClientsByName({
        search: '',
        coachId: id,
        page: 1,
        pageSize: 12,
    })

    return clients
}