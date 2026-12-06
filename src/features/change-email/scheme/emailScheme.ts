import z from "zod"

export const emailScheme = z.email({ message: "Please provide correct email" })