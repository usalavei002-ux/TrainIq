'use client'

import { useState } from "react"
import type { useClientSearchProps } from "./useClientSearch.types" 
import { useDebouncedCallback } from "../../search-clients/model/useDebauncedValue"

export default function useClientSearch({
    onSearch
}: useClientSearchProps) {
    const [search, setSearch] = useState<string>('') 

    const debouncedOnSearch = useDebouncedCallback(onSearch, 500)

    const handleSearch = (value: string) => {
        setSearch(value)
        debouncedOnSearch(value)
    }

    return {
        search,
        handleSearch,
    }
}