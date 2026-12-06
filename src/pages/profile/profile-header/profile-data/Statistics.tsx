'use client'

import { usePhotoStore } from "@/src/entities/photos/model/store/photo.store"

export default function Statistics() {

    const photoCount = usePhotoStore((state) => state.photos.length)
    return (
        <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="bg-gray-50 rounded-xl p-4">
                <span className="text-2xl font-bold">
                    24
                </span>
                <p className="text-sm text-gray-500">
                    Workouts
                </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
                <span className="text-2xl font-bold">
                    {photoCount}
                </span>
                <p className="text-sm text-gray-500">
                    Photos
                </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
                <span className="text-2xl font-bold">
                    5
                </span>
                <p className="text-sm text-gray-500">
                    Achievements
                </p>
            </div>
        </div>
    )
}