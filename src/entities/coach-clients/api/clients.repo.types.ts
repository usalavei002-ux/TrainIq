export type CoachClient = {
    id: string
    firstName: string
    lastName: string
    imageUrl: string | null
}


export type ClientQueryResult = {
    clients: CoachClient[],
    count: number,
}

export type GetClientsParams = {
    search: string,
    coachId: string
    page: number
    pageSize: number
}
