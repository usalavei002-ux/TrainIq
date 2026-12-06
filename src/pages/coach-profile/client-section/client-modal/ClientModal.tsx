"use client"

import { useClientModalContext } from "@/src/features/client-modal/model/ClientModalContext"
import ClientModalContent from "./ui/ClientModalContent"

export default function ClientModal() {

    const {
        client,
        isOpen,
    } = useClientModalContext()

    if (!isOpen || !client) {
        return null
    }
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
            <div className="flex flex-col gap-6 relative h-[480px] w-[1200px] rounded-xl bg-gray-300">
                <ClientModalContent />
            </div>
        </div>


    )
}