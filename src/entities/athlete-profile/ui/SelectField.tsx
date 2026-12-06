import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

export type SelectInputProps = {
    items: 
        {
            label: string,
            value:string,
        }[],
    value: string,
    onValueChange: (value: string | null) => void,
    placeholder?: string,
    label: string,
    error?: boolean,
    id: string,
}

export default function SelectField({
    items,
    value,
    onValueChange,
    placeholder,
    id,
}: SelectInputProps) {
    return (

        <Select
            id={id}
            items={items}
            value={value}
            onValueChange={onValueChange}
        >
            <SelectTrigger className="w-full border-0 shadow-none">
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>

            <SelectContent>
                <SelectGroup>
                    <SelectLabel>{placeholder}</SelectLabel>

                    {items.map((i) => (
                        <SelectItem
                            key={i.value}
                            value={i.value}
                        >
                            {i.label}
                        </SelectItem>
                    ))}

                </SelectGroup>
            </SelectContent>
        </Select>

    )
}