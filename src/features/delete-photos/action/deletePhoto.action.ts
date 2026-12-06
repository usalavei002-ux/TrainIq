'use server'

import { getPhotoById, deletePhotoById } from "@/src/entities/photos/model/photo.repo"
import { deletePhotoFromStorage } from "@/src/entities/photos/model/photo.storage"

export default async function deletePhotoAction(id: string) {
    const photo = await getPhotoById(id)

    if (!photo) {
        throw new Error("Photo not found")
    }

    await deletePhotoFromStorage(photo.storagePath)
    await deletePhotoById(id)
}