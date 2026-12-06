import { TrainCardProps } from "./TrainCard.types";

export function TrainCard({ training, exercise}: TrainCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5">
      <div className="space-y-4">
        
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">
            {exercise}
          </h2>

          <span className="px-3 py-1 text-sm rounded-full bg-purple-100 text-purple-600">
            {training.length} blocks
          </span>
        </div>

        <div className="h-px bg-gray-200" />

        <div className="space-y-2 text-gray-600 gap-2">
          {training.map((b, i) => (
            <div key={i} className="flex justify-between text-sm">
                <p>Sets: {b.sets}</p> 
                <p>Reps: {b.reps}</p>
              <p className="text-gray-500">
                Weight: {b.weight} kg
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}