import type { CardProps } from "./Card.types"

export function Card({ title, desc }: CardProps) {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="h-40 bg-gray-200 rounded mb-4" />
      <h3 className="font-semibold">{title}</h3>
      <p className="text-gray-600 text-sm">{desc}</p>
    </div>
  )
}