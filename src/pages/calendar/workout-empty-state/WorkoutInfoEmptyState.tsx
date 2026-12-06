import { ModalTypes } from "../Calendar"
import { WORKOUTINFO_EMPTYSTATE } from "./WorkoutInfoEmptyState.constants"

export default function WorkoutInfoEmptyState({
    setIsOpen,
}: {
    setIsOpen: React.Dispatch<React.SetStateAction<ModalTypes>>
}) {
    return (
        <div className="flex w-full flex-col gap-4">
            <p className="text-gray-500">
                {WORKOUTINFO_EMPTYSTATE.no_workout}
            </p>

            <div className="flex w-full flex-col gap-3">
                <button
                    type="button"
                    className="flex w-full flex-col gap-1 rounded-xl border p-4 text-left transition hover:border-blue-500 hover:bg-blue-50 cursor-pointer"
                    onClick={() => setIsOpen('self')}
                >
                    <span className="font-medium">
                        Train by myself
                    </span>
                    <span className="text-sm text-gray-500">
                        Complete the workout independently
                    </span>
                </button>

                <button
                    type="button"
                    className="flex w-full flex-col gap-1 rounded-xl border p-4 text-left transition hover:border-blue-500 hover:bg-blue-50 cursor-pointer"
                    onClick={() => setIsOpen('coach')}
                >
                    <span className="font-medium">
                        Train with coach
                    </span>
                    <span className="text-sm text-gray-500">
                        Book a session with your coach
                    </span>
                </button>
            </div>
        </div>
    )
}
