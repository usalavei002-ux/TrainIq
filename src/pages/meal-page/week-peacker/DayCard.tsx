import { format } from 'date-fns'
import { DayCardProps } from './DayCard.types'

export default function DayCard({date, selectedDate, onSelect}: DayCardProps) {
    const isSelected = format(date, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd")
    return (
        <div
            className={`
                flex flex-col flex-1 border cursor-pointer
                ${isSelected ? "bg-purple-100" : ""}
            `}
            onClick={() => onSelect(date)}
        >
            <div className="flex justify-center">
                {format(date, "EEE")}
            </div>

            <div className="flex justify-center">
                {format(date, "d")}
            </div>
        </div>

    )
}