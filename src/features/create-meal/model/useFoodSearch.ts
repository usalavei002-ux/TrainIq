"use client"

import { useState, useEffect} from "react";
import searchProducts from "../api/searchProducts";
import filterFood from "./lib/filterFood";
import { CleanFood } from "./lib";

export default function useFoodSearch() {
    const [query, setQuery] = useState('')
    const [inputValue, setInputValue] = useState('')
    const [products, setProducts] = useState<CleanFood[] | []>([])
    const [isLoading, setIsLoading] = useState(false)
    

    useEffect(() => {
        const trimmed = query.trim()

        const controller = new AbortController()

        if (trimmed.length < 3) {
            setProducts([])
            return
        }

        const timer = setTimeout(async () => {
            setIsLoading(true)
            try {
                const result = await searchProducts(trimmed, {signal: controller.signal})
                const cleanResult = filterFood(result)
                setProducts(cleanResult)
            } catch (err) {
                if (err instanceof Error && err.name !== 'AbortError') {
                    console.error(err)
                }
            } finally {
                setIsLoading(false)
            }
        }, 500)

        return () => {
            clearTimeout(timer)
            controller.abort()
        }

    }, [query])

    return {
        query,
        setQuery,
        products,
        isLoading,
        setProducts,
        inputValue,
        setInputValue,
    }
}

//useMemo vs useCallback