import type { MacrosProps } from './MacrosInfoCard.types'

export default function MacrosInfoCard ({value, color, label}: MacrosProps) {
    return (
        <div className="flex flex-col w-full gap-2">
            <div className="m-auto">
                {Math.round(value * 10) / 10} {label}
            </div>
            <div className={` mx-5 h-2 rounded ${color}`}></div>
        </div>
    )
}