import { Skeleton } from "@/src/widgets/skeleton"

export default function DailyOverviewSkeleton() {
    return (
        <div className="bg-white rounded-xl shadow-lg">
            <div className="flex justify-between p-3">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-5 w-20" />
            </div>

            <div className="flex p-3 border m-3">
                {[...Array(4)].map((_, i) => (
                    <div
                        key={i}
                        className="flex-1 flex flex-col items-center"
                    >
                        <Skeleton className="w-20 h-20 rounded-full" />
                        <Skeleton className="w-16 h-4 mt-2" />
                    </div>
                ))}
            </div>

            <div className="p-3">
                <Skeleton className="h-64 w-full rounded-xl" />
            </div>
        </div>
    )
}