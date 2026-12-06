import { FeatureProps } from "./FeatureItem.types"

export function FeatureItem({ title, desc, icon }: FeatureProps) {
  return (
    <div className="p-6 border rounded-2xl hover:shadow-md transition">
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{desc}</p>
    </div>
  )
}