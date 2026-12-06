import { Skeleton } from "@/src/widgets/skeleton"

export default function WeekPeackerSkeleton() {
    return (
        <div className="bg-white rounded-xl shadow-lg p-3">
            <div className="flex justify-between items-center">
                <Skeleton className="h-5 w-52" />
            </div>

            <div className="flex gap-2">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-8 w-24" />
            </div>

            <div className="flex gap-2 mt-3">
                {[...Array(7)].map((_, i) => (
                    <Skeleton
                        key={i}
                        className="flex-1 h-20 rounded-xl"
                    />
                ))}
            </div>

        </div>
    )
}