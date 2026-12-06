import { getPhotosByUserId } from "./photo.repo";
import { createPhotoUrl } from "./photo.storage";


export async function getUserPhotos(userId: string) {
    const photos = await getPhotosByUserId(userId);

    return Promise.all(
        photos.map(async(photo) => ({
            id: photo.id,
            url: await createPhotoUrl(photo.storage_path),
            createdAt: photo.created_at,
        }))
    );
}