import { OctagonAlert, OctagonX, CheckCircle } from "lucide-react"

export const typeStyleConfig = {
    warning: {
        icon: OctagonX,
        color: "red",
    },
    attention: {
        icon: OctagonAlert,
        color: "yellow",
    },
    success: {
        icon: CheckCircle,
        color: "green",
    }
}