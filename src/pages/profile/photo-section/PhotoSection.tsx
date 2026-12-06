import { Camera } from "lucide-react"
import PhotoGallery from "@/src/entities/photos/ui/PhotoGallery"

export default async function PhotoSection() {
    return (
        <div className="m-6 overflow-hidden rounded-xl shadow-lg">
            <div className="flex items-center gap-3 bg-gradient-to-r from-indigo-200 via-purple-100 to-pink-100 px-4 py-3">
                <Camera />
                <span className="font-semibold">Photos</span>
            </div>

            <div className="bg-white p-3">
                <div className="mx-auto w-full max-w-[90rem]">
                    <PhotoGallery />
                </div>
            </div>
        </div>
    );
}