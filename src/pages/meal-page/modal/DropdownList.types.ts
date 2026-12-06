import { CleanFood } from "@/src/features/create-meal/model/lib";

export type DropListParams = {
    products: CleanFood[],
    setSelectedFood: React.Dispatch<React.SetStateAction<CleanFood | null>>,
    setProducts: React.Dispatch<React.SetStateAction<CleanFood[] | []>>,
    setInputValue: React.Dispatch<React.SetStateAction<string>>,
}