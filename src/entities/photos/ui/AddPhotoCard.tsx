"use client";

import { Card } from "@/components/ui/card";
import { Plus } from "lucide-react";

type AddPhotoCardProps = {
    onUpload: (file: File) => void;
};

export default function AddPhotoCard({
    onUpload,
}: AddPhotoCardProps) {
    return (
        <Card className="aspect-square overflow-hidden p-0">
            <label className="flex h-full w-full cursor-pointer items-center justify-center">
                <Plus size={40} />

                <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                        const file = e.target.files?.[0];

                        if (!file) return;

                        onUpload(file);
                    }}
                />
            </label>
        </Card>
    );
}