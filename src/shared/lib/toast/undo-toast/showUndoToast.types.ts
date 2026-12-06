type ShowUndoToastProps = {
    header: string
    description: string
    actionLabel: string
    onUndo: () => void | Promise<void>
  }