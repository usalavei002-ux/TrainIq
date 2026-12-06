'use client'

import { Field } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Search } from "lucide-react"
import useInfinityScroll from "@/src/features/clients-pagination/lib/useInfinityScroll"

interface ClientSearchInputProps  {
    search: string,
    setSearch: React.Dispatch<React.SetStateAction<string>>
}
export default function ClientSearchInput({search, setSearch}: ClientSearchInputProps) {

    // const {search, handleSearch} = useInfinityScroll()
    return (
        <Field>
            <InputGroup className="border rounded px-1 py-2 gap-2">
                <InputGroupAddon>
                    <Search />
                </InputGroupAddon>
                <InputGroupInput 
                    id="search"
                    value={search}
                    placeholder="Search clients by name..."
                    onChange={(e) => {setSearch(e.target.value)}}
                />
            </InputGroup>
        </Field>
    )
}