import type { FormSectionProps } from "./FormSection.types"

export default function FormSection({
    children, title
}: FormSectionProps) {
    return (
        <div className="mx-2 p-2 mt-10 border rounded-xl">
            <h2 className="mb-2 font-semibold">{title}</h2>
            {children}
        </div>
    )
}