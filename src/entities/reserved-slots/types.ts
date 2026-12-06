export type ReservedSlotDB = {
    id: string,
    start: Date,
    end: Date,
}

export type ReservedSlotUI = Omit<ReservedSlotDB, 'id'>