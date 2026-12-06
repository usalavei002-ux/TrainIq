export type ToastType = 'success' | 'error' | 'info'

export type ShowToastProps = {
    type: ToastType,
    header: string,
    description: string,
}