export default function WorkoutsPageSkeleton() {
    return (
        <div className="flex flex-col rounded-2xl shadow-md w-[720px] animate-pulse">

            <div className="bg-white h-[50px] rounded-t-2xl" />

            <div className="p-6 backdrop-blur-md bg-white/30">

                <div className="rounded-xl px-6 pb-6 text-center space-y-4">
                    <div className="h-7 w-2/3 mx-auto bg-gray-200 rounded" />
                    <div className="h-5 w-1/2 mx-auto bg-gray-200 rounded" />
                </div>

                <div className="bg-white rounded-xl shadow-sm p-1">

                    <div className="flex items-center gap-4 px-2 py-2 mb-3 border-b">
                        <div className="h-9 flex-1 bg-gray-200 rounded-lg" />
                    </div>

                    <div className="h-[320px] overflow-hidden flex flex-col">
                        <div className="grid grid-cols-2 gap-3 p-6">
                            {[1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className="h-32 bg-gray-200 rounded-lg"
                                />
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}