import type { Photo } from "../photo.types"

export type PhotoStore = {
    photos: Photo[],
    addPhoto: (photo: Photo) => void,
    removePhoto: (photoId: string) => void,
    replacePhoto: (photo: Photo) => void,
    restorePhoto: (photo: Photo, index: number) => void,
}