import type { LucideIcon } from "lucide-react"

export type ClientMealCardProps = {
    percentage: number, 
    calories: number,
    type: string,
    icon: LucideIcon
}

export default function ClientMealCard({
    percentage,
    calories,
    type, 
    icon: Icon,
}: ClientMealCardProps) {
    return (

            <div className="flex flex-row rounded-xl border border-border/50bg-muted/20 px-3 py-2 w-full gap-4">

                    {/* Icon */}
                    <div
                        className="
                            flex size-8 shrink-0
                            items-center justify-center
                            rounded-lg
                            bg-background/70
                            border border-border/40
                        "
                    >
                        <Icon className="size-3.5 text-muted-foreground" />
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1 px-1">
                        <div className="flex gap-4 items-center justify-between gap-1">
                            <div className="w-full">
                                <span className="truncate text-[16px] font-medium capitalize">
                                    {type.replaceAll("_", " ")}
                                </span>
                                {/* Progress */}
                                <div className="mt-1.5 flex items-center gap-1.5 ">
                                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                                        <div
                                            className="
                                                h-full
                                                rounded-full
                                                bg-foreground/70
                                                transition-all
                                            "
                                            style={{
                                                width: `${percentage}%`,
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col">
                                <span className="flex flex-col shrink-0 text-[12px] font-medium">
                                    {Math.floor(calories)}
                                </span>
                                <span className="w-7 text-right text-[12px] text-muted-foreground">
                                    ({Math.round(percentage)}%)
                                </span>
                            </div>                   

                        </div>


                    </div>

            </div>

    )
}

// <div
// className="
//     flex flex-row
//     rounded-xl
//     border border-border/50
//     bg-muted/20
//     px-3 py-2.5
//     w-full
//     gap-4
// "
// >

    {/* Icon */}
    // <div
    //     className="
    //         flex size-8 shrink-0
    //         items-center justify-center
    //         rounded-lg
    //         bg-background/70
    //         border border-border/40
    //     "
    // >
    //     <Icon className="size-3.5 text-muted-foreground" />
    // </div>

    {/* Content */}
    // <div className="min-w-0 flex-1">
    //     <div className="flex items-center justify-between gap-1">
    //         <span className="truncate text-xs font-medium capitalize">
    //             {type.replaceAll("_", " ")}
    //         </span>

    //         <span className="shrink-0 text-xs font-medium">
    //             {Math.floor(calories)}
    //             <span className="ml-0.5 text-[10px] font-normal text-muted-foreground">
    //                 kcal
    //             </span>
    //         </span>
    //     </div>

        {/* Progress */}
//         <div className="mt-1.5 flex items-center gap-1.5">
//             <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
//                 <div
//                     className="
//                         h-full
//                         rounded-full
//                         bg-foreground/70
//                         transition-all
//                     "
//                     style={{
//                         width: `${percentage}%`,
//                     }}
//                 />
//             </div>

//             <span className="w-7 text-right text-[9px] text-muted-foreground">
//                 {Math.round(percentage)}%
//             </span>
//         </div>
//     </div>

// </div>