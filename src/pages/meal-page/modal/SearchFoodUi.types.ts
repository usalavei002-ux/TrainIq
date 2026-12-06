import type { CleanFood } from "@/src/features/create-meal/model/lib";

export type SearchFoodUiProps = {
    inputValue: string,
    setInputValue: React.Dispatch<React.SetStateAction<string>>,
    setQuery: React.Dispatch<React.SetStateAction<string>>,
    products: CleanFood[] | [],
    setSelectedFood: React.Dispatch<React.SetStateAction<CleanFood | null>>,
    setProducts: React.Dispatch<React.SetStateAction<CleanFood[] | []>>,
    isLoading: boolean,
}