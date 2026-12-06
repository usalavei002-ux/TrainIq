import type { MiniCardProps } from "./MiniCard.types"

export function MiniCard({ text }: MiniCardProps) {
    return (
        <div className="border rounded-xl p-4 bg-white shadow-sm">
            <p className="text-sm">{text}</p>
        </div>
  )
}