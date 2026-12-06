import Image from "next/image"
import { DropListParams } from "./DropdownList.types"


export default function DropdownList ({ products, setSelectedFood, setProducts, setInputValue}: DropListParams) {
    return (
        <div className="mt-3 space-y-2">
        {products.map((product) => (
            <div
                key={product.code}
                className="border p-2 rounded hover:bg-gray-100 cursor-pointer"
                onClick={() => {
                    setSelectedFood(product)
                    setProducts([])
                    setInputValue(product.product_name)
                }}
            >

<div className="flex items-center gap-3 w-full p-2">

    <Image
        src={product.image_front_thumb_url}
        alt={product.product_name}
        width={32}
        height={32}
        className="w-16 h-16 rounded object-cover"
    />

    <div className="flex flex-col flex-1 gap-4">

        <h3 className="font-semibold text-sm text-center truncate">
            {product.product_name}
        </h3>

        <div className="flex justify-around text-xs text-gray-500 mt-1">
            <span>{Math.round(product.nutriments["energy-kcal"])} kcal</span>
            <span>{Math.round(product.nutriments?.proteins * 10) / 10} proteins</span>
            <span>{Math.round(product.nutriments?.fat * 10) / 10} fats</span>
            <span>{Math.round(product.nutriments?.carbohydrates * 10) / 10} carbohydrates</span>
        </div>

    </div>

</div>
            </div>
        ))}
    </div>
    )
}