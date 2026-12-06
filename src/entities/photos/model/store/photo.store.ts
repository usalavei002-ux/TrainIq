import { create } from 'zustand'
import type { PhotoStore } from './photo.store.types'

export const usePhotoStore = create<PhotoStore>((set) => ({
    photos: [],

    addPhoto: (photo) => 
        set((state) => ({
            photos: [photo, ...state.photos]
        })),

    removePhoto: (photoId) => 
        set((state) => ({
            photos: state.photos.filter((photo) => photo.id !== photoId)
        })),

    replacePhoto: (photo) =>
        set((state) => ({
            photos: state.photos.map((p) =>
                p.id === photo.id ? photo : p
            ),
        })),

    restorePhoto: (photo, index) =>
        set((state) => {
            const photos = [...state.photos];
    
            photos.splice(index, 0, photo);
    
            return {
                photos,
            };
        }),
}))