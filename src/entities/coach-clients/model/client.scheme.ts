import z from "zod"

const DbClientSchema = z.object({
    id: z.string(),
    email: z.string(),
    image_url: z.string().nullable(),
    first_name: z.string(),
    last_name: z.string(),
})

export const DbClientQueryResultSchema = z.object({
    count: z.number(),
    clients: z.array(DbClientSchema),
})