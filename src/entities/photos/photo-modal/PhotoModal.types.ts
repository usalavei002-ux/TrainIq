import type { Photo } from "../model/photo.types"

export type PhotoModalProps = {
    photo: Photo | null,
    onNext: () => void,
    onPrev: () => void,
    onDelete: (photoId: string) => void,
    onClose: () => void,
    isDeleting: boolean,
}