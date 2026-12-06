import type { DataCardProps } from "./DataCard.types"

export default function DataCard({title, children}: DataCardProps) {
    return (
        <div className="rounded-xl border border-gray-100 bg-gradient-to-r from-indigo-100 via-purple-50 to-pink-50 px-5 py-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                {title}
            </p>

            {children}
        </div>
    )
}