import type { MacroRingProps } from "./MacroRing.types"

export default function MacroRing({label, value, goal, color }: MacroRingProps) {
    
    const radius = 40
    const strokeWidth = 8

    const circumference = 2 * Math.PI * radius
    
    const percentage = Math.min((value / goal) * 100, 100)



    const offset = circumference - (percentage / 100) * circumference

    return (
        <div className="flex flex-col items-center gap-2">
            <div className="relative w-[100px] h-[100px]">
                <svg 
                    width={100}
                    height={100}
                    className="rotate-[-90deg]"
                >
                    <circle 
                        cx={50}
                        cy={50}
                        r={radius}
                        stroke="#e5e7eb"
                        strokeWidth={strokeWidth}
                        fill="transparent"
                    />

                    <circle 
                    className="transition=[stroke-ashoffset] duration-1000 ease-out"
                        cx={50}
                        cy={50}
                        r={radius}
                        stroke={color}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        
                    />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-lg font-bold">
                        {Math.round(percentage)}%
                    </span>

                    <span className="text-xs text-gray-500"> 
                    {Math.round(value)} / {goal}
                    </span>
                </div>
            </div>

            <p className="font-medium">
                {label}
            </p>
        </div>
    )
}

//svg