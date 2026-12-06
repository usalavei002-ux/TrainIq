import { InsightCardProps } from "./InsightCard.types"

export default function InsightCard ({Icon, color, message}: InsightCardProps) {
    return (
        <div className="flex border-1 border-gray-200 h-12 w-full items-center rounded-xl gap-3 px-2">
            <Icon color={color}/>
            {message}
        </div>
    )
}