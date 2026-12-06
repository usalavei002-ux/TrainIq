'use client'

import PhotoModal from "../photo-modal/PhotoModal"
import uploadPhotoAction from "@/src/features/upload-photos/action/upload-photos.action"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import AddPhotoCard from "./AddPhotoCard"
import { useState } from "react"
import deletePhotoAction from "@/src/features/delete-photos/action/deletePhoto.action"
import { usePhotoStore } from "../model/store/photo.store"
import { Skeleton } from "@/src/widgets/skeleton"
  
export default function PhotoGallery() {

    const photos = usePhotoStore(
        state => state.photos
    )

    const addPhoto = usePhotoStore(
        state => state.addPhoto
    )

    const setPhotos = usePhotoStore(
        state => state.setPhotos
    )

    const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null)
    const [isDeleting, setIsDeleting] = useState<boolean>(false)
    const [loadedPhoto, setLoadedPhoto] = useState<Record<string, boolean>>({})

    
    const selectedPhoto = photos.find((photo) => photo.id === selectedPhotoId)
    
    const handleUploadPhoto = async (file: File) => {
        try {
            const newPhoto = await uploadPhotoAction(file);
            addPhoto(newPhoto);

        } catch (error) {
            console.error(error)
        }
    }

    const handleDeletePhoto = async (photoId: string) => {
        const deletedIndex = photos.findIndex(
            (photo) => photo.id === photoId
        );
    
        if (deletedIndex === -1) return;
    
        try {
            setIsDeleting(true);
    
            await deletePhotoAction(photoId);
    
            const remainingPhotos = photos.filter(
                (photo) => photo.id !== photoId
            );
    
            setPhotos(remainingPhotos)
    
            if (remainingPhotos.length === 0) {
                setSelectedPhotoId(null);
                return;
            }
    
            if (deletedIndex < remainingPhotos.length) {
                setSelectedPhotoId(
                    remainingPhotos[deletedIndex].id
                );
                return;
            }
    
            setSelectedPhotoId(
                remainingPhotos[remainingPhotos.length - 1].id
            );
    
        } catch (error) {
            console.error(error);
        } finally {
            setIsDeleting(false);
        }
    };

    const handleNextPhoto = () => {
        if (selectedPhotoId === null || photos.length === 0) {
            return;
        }
    
        const currentIndex = photos.findIndex(
            (photo) => photo.id === selectedPhotoId
        );
    
        if (currentIndex === -1) return;
    
        const nextIndex =
            currentIndex === photos.length - 1
                ? 0
                : currentIndex + 1;
    
        setSelectedPhotoId(photos[nextIndex].id);
    };

    const handlePreviousPhoto = () => {
        if (selectedPhotoId === null || photos.length === 0) {
            return;
        }
    
        const currentIndex = photos.findIndex(
            (photo) => photo.id === selectedPhotoId
        );
    
        if (currentIndex === -1) return;
    
        const previousIndex =
            currentIndex === 0
                ? photos.length - 1
                : currentIndex - 1;
    
        setSelectedPhotoId(photos[previousIndex].id);
    };

    return (
        <Carousel
            opts={{
                align: "start",
            }}
            className="w-full"
        >
            <CarouselContent>
                {photos.map((photo) => (
                    <CarouselItem
                        key={photo.id}
                        className="!basis-52"
                    >
                        <Card
                            className="aspect-square overflow-hidden p-0"
                            onClick={() => setSelectedPhotoId(photo.id)}
                        >
                            <div className="relative h-full w-full">
                                <Image
                                    src={photo.url}
                                    alt={`User photo ${photo.id}`}
                                    fill
                                    className="object-cover"
                                    onLoad={() => {
                                        setLoadedPhoto((current) => ({
                                            ...current,
                                            [photo.id]: true,
                                        }));
                                    }}
                                />

                                {!loadedPhoto[photo.id] && (
                                    <Skeleton className="absolute inset-0 z-10 h-full w-full rounded-none" />
                                )}
                            </div>
                        </Card>
                    </CarouselItem>
                ))}

                <CarouselItem className="!basis-52">
                    <AddPhotoCard onUpload={handleUploadPhoto} />
                </CarouselItem>
            </CarouselContent>
  
            <CarouselPrevious />
            <CarouselNext />
            <PhotoModal
                photo={selectedPhoto ?? null}
                onClose={() => setSelectedPhotoId(null)}
                onDelete={handleDeletePhoto}
                onNext={handleNextPhoto}
                onPrev={handlePreviousPhoto}
                isDeleting={isDeleting}
            />
        </Carousel>
    )
  }