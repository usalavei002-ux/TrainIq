import DropdownList from "@/src/pages/meal-page/modal/DropdownList"
import type { SearchFoodUiProps } from "./SearchFoodUi.types"

export default function SearchFoodUi({
    inputValue,
    setInputValue,
    setQuery,
    products,
    setSelectedFood,
    setProducts,
    isLoading,
}: SearchFoodUiProps) {
    return (
        <div>
            <input
                value={inputValue}
                onChange={(e) => {
                    setInputValue(e.target.value)
                    setQuery(e.target.value)
                }}
                placeholder="Enter the product name"
            />
        
            {products.length > 0 && 
                <DropdownList 
                    products={products} 
                    setSelectedFood={setSelectedFood} 
                    setProducts={setProducts} 
                    setInputValue={setInputValue}
                />}
            {isLoading && <div className="p-2 text-gray-500">Loading...</div>}
        </div>
    )
}