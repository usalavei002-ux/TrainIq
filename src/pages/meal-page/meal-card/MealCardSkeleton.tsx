import { Skeleton } from "@/src/widgets/skeleton"

export default function MealCardSkeleton() {
    return (
        <div>
            <div className="bg-white rounded-t-xl shadow-lg p-3">
                <div className="grid grid-cols-[48px_1fr_80px_80px_80px_80px_100px] items-center gap-2">

                    <Skeleton className="w-6 h-6 rounded-full" />

                    <Skeleton className="h-5 w-32" />

                    {[...Array(4)].map((_, i) => (
                        <div
                            key={i}
                            className="flex flex-col items-center"
                        >
                            <Skeleton className="h-5 w-10" />
                            <Skeleton className="h-3 w-12 mt-1" />
                        </div>
                    ))}

                    <Skeleton className="h-8 w-20 justify-self-end" />
                </div>
            </div>

            <div className="border rounded-b-2xl p-4">
                {[...Array(2)].map((_, row) => (
                    <div
                        key={row}
                        className="grid grid-cols-[48px_1fr_80px_80px_80px_80px_100px] items-center gap-2 py-3 border-b last:border-b-0"
                    >
                        <Skeleton className="w-12 h-12" />

                        <div>
                            <Skeleton className="h-4 w-40 mb-2" />
                            <Skeleton className="h-3 w-20" />
                        </div>

                        {[...Array(4)].map((_, stat) => (
                            <Skeleton
                                key={stat}
                                className="h-4 w-10 mx-auto"
                            />
                        ))}

                        <div className="flex justify-center gap-2">
                            <Skeleton className="w-5 h-5" />
                            <Skeleton className="w-5 h-5" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}