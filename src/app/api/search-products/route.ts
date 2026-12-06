import { NextResponse } from "next/server"

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url)
        const query = searchParams.get("q")

        if (!query) {
            return NextResponse.json({ products: [] })
        }

        const response = await fetch(
            `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${query}&search_simple=1&action=process&json=1&fields=code,product_name,nutriments,image_front_thumb_url,image_url`
        )

        if (!response.ok) {
            return NextResponse.json({ products: [] })
        }

        const data = await response.json()

        return NextResponse.json({
            products: data.products ?? []
        })

    } catch (e) {
        return NextResponse.json(
            { products: [], error: "Server error" },
            { status: 500 }
        )
    }
}