import { WorkoutsHistoryPage } from "@/src/pages/workout-history";
import { auth } from "@/src/auth";

export default async function WorkoutsHistory() {
    const session = await auth()

    if (!session?.user) return null

    return (
        <WorkoutsHistoryPage userId={session.user.id}/>
    )
}  