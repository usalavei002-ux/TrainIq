import { auth } from "@/src/auth";
import EatingPage from "@/src/pages/meal-page/ui/EatingPage";

export default async function NutritionPage() {
    const session = await auth()
    if (!session?.user) return null

    return (
        <EatingPage userId={session?.user.id}/>
    )
}