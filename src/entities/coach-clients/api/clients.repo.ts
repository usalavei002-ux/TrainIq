import { supabaseServer } from "@/src/shared/lib/supabase/supabase-server";
import type { ClientQueryResult, GetClientsParams} from "./clients.repo.types";
import { DbClientQueryResultSchema } from "../model/client.scheme";

export async function getClientsByName({search, page, pageSize, coachId}: GetClientsParams): Promise<ClientQueryResult> {

    const { data, error } = await supabaseServer
        .rpc("get_clients", {
            p_coach_id: coachId,
            p_search: search,
            p_page: page,
            p_page_size: pageSize,
        })

    if (error) {
        throw new Error(
            `Failed to get athlete profile: ${error.message}`
        );
    }

    const dbResult = DbClientQueryResultSchema.parse(data)

    return {
        count: dbResult.count,

        clients: dbResult.clients.map(client => ({
            id: client.id,
            firstName: client.first_name,
            lastName: client.last_name,
            imageUrl: client.image_url,
        })),
    }
}

export async function getCoachByClientId(id: string): Promise<string | null> {

    const { data, error } = await supabaseServer
        .from('coach_clients')
        .select('coach_id')
        .eq('athlete_id', id)
        .single()

    if (error) {
        throw new Error(
            `Failed to get athlete profile: ${error.message}`
        );
    }

    if (!data) return null

    return data.coach_id
}



