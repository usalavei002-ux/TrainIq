export const macros = [
    {
        key: 'energy-kcal',
        label: 'Calories', 
        colorTailwind: 'bg-blue-500',
        colorHex: '#3b82f6',
        goal: 2000,
    },
    {
        key: 'proteins',
        label: 'Proteins',
        colorTailwind: 'bg-red-500',
        colorHex: '#ef4444',
        goal: 150,
    },
    {
        key: 'fat',
        label: 'Fats',
        colorTailwind: 'bg-green-500',
        colorHex: '#22c55e',
        goal: 70,
    },
    {
        key: 'carbohydrates',
        label: 'Carbs',
        colorTailwind: 'bg-yellow-500',
        colorHex: '#eab308',
        goal: 250,
    },
] as const