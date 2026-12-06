import { auth } from "@/src/auth";
import { redirect } from "next/navigation";

export default async function App() {
    const session = await auth();

    if (!session) {
        redirect("/login");
    }

    switch (session.user.activeRole) {
        case "coach":
            redirect("/coach/profile");

        case "athlete":
            redirect("/athlete/profile");

        default:
            redirect("/login");
    }
}