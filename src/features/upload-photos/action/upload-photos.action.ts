"use server"

import { auth } from "@/src/auth"
import { uploadPhotoToStorage, createPhotoUrl } from "@/src/entities/photos/model/photo.storage"
import { createPhoto } from "@/src/entities/photos/model/photo.repo"

export default async function uploadPhotoAction(file: File) {
    const session = await auth()

    if (!session?.user) {
        throw new Error("Unauthorized")
    }

    if (!file.type.startsWith("image/")) {
        throw new Error("File must be an image")
    }

    if (file.size > 5 * 1024 * 1024) {
        throw new Error("File too large")
    }

    const userId = session.user.id

    const storagePath = await uploadPhotoToStorage({
        userId,
        file,
    })

    const photo = await createPhoto({
        userId,
        storagePath,
    })

    const url = await createPhotoUrl(storagePath)

    return {
        id: photo.id,
        url,
        createdAt: photo.createdAt,
    }
}