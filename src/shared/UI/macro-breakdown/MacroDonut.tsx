import type { MacroDonutProps } from "./MacroDonut.types"
import MacroDonutEmptyState from "./MacroDonutEmptyState"

export default function MacroDonut ({
    radius,
    strokeWidth,
    circumference,
    calories,
    accumulatedOffset,
    segments,
}: MacroDonutProps) {
    if (calories === 0) return <MacroDonutEmptyState />

    return (
            <div className="relative h-fit w-fit shrink-0">
                <svg
                    width={200}
                    height={200}
                >
                    <circle
                        cx={100}
                        cy={100}
                        r={radius}
                        stroke="#e5e7eb"
                        strokeWidth={strokeWidth}
                        fill="transparent"
                    />

                    {segments.map(s => {
                        const offset = accumulatedOffset
                        accumulatedOffset += s.length

                        return (
                            <circle
                                key={s.key}
                                cx={100}
                                cy={100}
                                r={radius}
                                stroke={s.colorHex}
                                strokeWidth={strokeWidth}
                                fill="transparent"
                                strokeDasharray={`${s.length} ${circumference}`}
                                strokeDashoffset={-offset}
                            />
                        )
                    })}
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold">
                        {calories}
                    </span>

                    <span className="text-gray-500">
                        kcal
                    </span>
                </div>
            </div>
        
    )
}