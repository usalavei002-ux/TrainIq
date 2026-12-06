'use client'

import Image from "next/image";
import {
    CircleChevronLeft,
    CircleChevronRight,
    CircleX,
} from "lucide-react";

import type { PhotoModalProps } from "./PhotoModal.types";


export default function PhotoModal({
    photo,
    onNext,
    onPrev,
    onClose,
    onDelete,
}: PhotoModalProps) {

    if (!photo) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

            <div className="inline-flex flex-col">

                <div className="relative flex items-center justify-center">

                    <button
                        onClick={onClose}
                        className="absolute -right-10 -top-10 z-10 text-white transition-transform duration-500 hover:text-red-500 hover:scale-110"
                    >
                        <CircleX size={32} />
                    </button>

                    <button
                        onClick={() => onPrev()}
                        className="absolute -left-12 top-1/2 -translate-y-1/2 text-white transition-transform hover:text-gray-300 hover:scale-110"
                    >
                        <CircleChevronLeft size={36} />
                    </button>
                    
                    <Image
                        src={photo.url}
                        alt={`User photo ${photo.id}`}
                        width={1200}
                        height={800}
                        className="max-h-[80vh] w-auto object-contain"
                    />



                    <button
                        onClick={() => onNext()}
                        className="absolute -right-12 top-1/2 -translate-y-1/2 text-white transition-transform hover:text-gray-300 hover:scale-110"
                    >
                        <CircleChevronRight size={36} />
                    </button>

                </div>

                <div className="flex items-center justify-between rounded-b-xl bg-white px-5 py-3">

                    <span className="text-sm text-gray-600">
                        {photo.createdAt}
                    </span>

                    <button
                        onClick={() => onDelete(photo.id)}
                        className="rounded-md bg-red-500 px-3 py-1 text-white"
                    >
                        Delete
                    </button>

                </div>

            </div>

        </div>
    );
}