import { Skeleton } from "@/src/widgets/skeleton" 

export default function AthleteProfileSkeleton() {
    return (
        <div className="min-h-screen page-bg flex flex-col animate-pulse">

            {/* Page header */}
            <div className="flex flex-col gap-2 p-6 w-full max-w-5xl">
                <div className="flex flex-row items-center gap-7">
                    <Skeleton className="h-8 w-28" />
                    <Skeleton className="h-9 w-32 rounded-full" />
                </div>

                <Skeleton className="h-4 w-80" />
            </div>


            {/* Profile card */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden m-6">

                {/* Hero */}
                <div className="h-58 bg-gray-100 flex flex-row">

                    {/* Avatar */}
                    <div className="flex-1 px-10 py-5 flex items-center">
                        <Skeleton className="w-48 h-48 rounded-full" />
                    </div>

                    {/* User info */}
                    <div className="flex-2 flex flex-col justify-center gap-3">
                        <Skeleton className="h-9 w-56" />
                        <Skeleton className="h-4 w-36" />
                        <Skeleton className="h-4 w-52" />
                        <Skeleton className="h-3 w-32 mt-1" />
                    </div>

                    {/* Actions / statistics */}
                    <div className="flex-2 flex flex-col justify-center gap-4 px-10">
                        <Skeleton className="h-10 w-32 self-end rounded-md" />

                        <div className="flex gap-4">
                            <Skeleton className="h-16 w-24 rounded-xl" />
                            <Skeleton className="h-16 w-24 rounded-xl" />
                            <Skeleton className="h-16 w-24 rounded-xl" />
                        </div>
                    </div>
                </div>


                {/* Profile overview */}
                <div className="px-8 py-6">
                    <div className="grid grid-cols-[1fr_1fr_1.2fr] gap-8">

                        {/* Physical */}
                        <div className="rounded-xl border border-gray-100 bg-gray-50 px-5 py-4">
                            <Skeleton className="h-3 w-16" />

                            <div className="mt-6 flex items-center justify-around">
                                <div className="flex flex-col gap-2">
                                    <Skeleton className="h-6 w-12" />
                                    <Skeleton className="h-3 w-10" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <Skeleton className="h-6 w-12" />
                                    <Skeleton className="h-3 w-10" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <Skeleton className="h-6 w-12" />
                                    <Skeleton className="h-3 w-12" />
                                </div>
                            </div>
                        </div>


                        {/* Training */}
                        <div className="rounded-xl border border-gray-100 bg-gray-50 px-5 py-4">
                            <Skeleton className="h-3 w-16 mb-4" />

                            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                                {Array.from({ length: 4 }).map((_, index) => (
                                    <div
                                        key={index}
                                        className="flex flex-col gap-1.5"
                                    >
                                        <Skeleton className="h-3 w-16" />
                                        <Skeleton className="h-4 w-24" />
                                    </div>
                                ))}
                            </div>
                        </div>


                        {/* About */}
                        <div className="rounded-xl border border-gray-100 bg-gray-50 px-5 py-4">
                            <Skeleton className="h-3 w-12 mb-4" />

                            <div className="space-y-2">
                                <Skeleton className="h-3 w-full" />
                                <Skeleton className="h-3 w-[90%]" />
                                <Skeleton className="h-3 w-[75%]" />
                                <Skeleton className="h-3 w-[60%]" />
                            </div>
                        </div>

                    </div>
                </div>
            </div>


            {/* Photos */}
            <div className="flex flex-col bg-white rounded-xl shadow-lg m-6 p-4">

                <div className="flex gap-3 p-4 items-center">
                    <Skeleton className="h-5 w-5 rounded" />
                    <Skeleton className="h-5 w-16" />
                </div>

                <div className="w-full max-w-[90rem] mx-auto">
                    <div className="flex gap-4 overflow-hidden px-4 pb-4">

                        {Array.from({ length: 5 }).map((_, index) => (
                            <Skeleton
                                key={index}
                                className="h-40 w-40 shrink-0 rounded-xl"
                            />
                        ))}

                    </div>
                </div>
            </div>


            {/* Personal bests / achievements */}
            <div className="flex flex-row m-6 gap-5">

                <div className="flex flex-1 bg-white rounded-xl shadow-lg p-4 gap-3 items-center">
                    <Skeleton className="h-6 w-6 rounded" />
                    <Skeleton className="h-5 w-32" />
                </div>

                <div className="flex flex-1 bg-white rounded-xl shadow-lg p-4 gap-3 items-center">
                    <Skeleton className="h-6 w-6 rounded" />
                    <Skeleton className="h-5 w-28" />
                </div>

            </div>

        </div>
    )
}