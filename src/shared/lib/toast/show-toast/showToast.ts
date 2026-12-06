import { toast } from "sonner"
import type { ShowToastProps } from "./showToast.types"

export default function showToast({
    type,
    header,
    description,
}: ShowToastProps) {
    return toast[type](header, {
        description,
        toasterId: "notification",
    })
}