import { toast } from "sonner"

export function showUndoToast({
  header,
  description,
  actionLabel,
  onUndo,
}: ShowUndoToastProps) {
  return toast(header, {
    description,
    toasterId: 'undo',
    action: {
      label: actionLabel,
      onClick: onUndo,
    },
  })
}