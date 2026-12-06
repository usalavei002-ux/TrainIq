import { CoachClient } from "@/src/entities/coach-clients/api/clients.repo.types"

export type ClientSectionProps = {
    coachId: string,
    count: number, 
    clients: CoachClient[],
}