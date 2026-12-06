// export default async function searchProducts(query:string) {
//     const response = await fetch (
//         `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${query}&search_simple=1&action=process&json=1`
//     )

//     if (!response.ok) {
//         throw new Error("Failed to fetch products")
//     }

//     const data = await response.json()

//     return data.products || []
// }

export default async function searchProducts(query: string, options?: {signal?: AbortSignal}) {
    const response = await fetch(
        `/api/search-products?q=${query}`, {signal: options?.signal}
    )

    const data = await response.json()

    return data.products || []
}