import Image from "next/image";

export default function NoClientSelected() {
    return (
        <div className="h-full w-full flex gap-6">
            <div className="flex flex-col flex-1 gap-2 bg-white rounded-xl p-4 items-center">
                <Image 
                    src='/static/client-selection-empty-state.svg'
                    alt="No Selected Client"
                    width={280}
                    height={280}
                />

                <span>No Selected client</span>
                <span>Your client's workouts will be displayed here</span>
            </div>

            <div className="flex flex-col flex-1 gap-2 bg-white rounded-xl p-4 items-center">
            <Image 
                    src='/static/client-selection-empty-state.svg'
                    alt="No Selected Client"
                    width={280}
                    height={280}
                />
            <span>No Selected client</span>
            <span>Your client's meals will be displayed here</span>
            </div>
        </div>
    )
}