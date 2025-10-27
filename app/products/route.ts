import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Product, { IProduct } from '@/models/Product';

export async function GET(request: NextRequest) {
    try {
        await dbConnect();

        const { searchParams } = new URL(request.url);
        const slug = searchParams.get('slug');

        const query: { slug?: string } = {};
        if (slug) {
            query.slug = slug;
        }

        const products: IProduct[] = await Product.find(query);

        const productList = products.map(product => ({
            // Note: Mongoose _id needs to be converted to string here
            id: product._id,
            name: product.name,
            slug: product.slug,
            description: product.description,
            price: product.price,
            category: product.category,
            inventory: product.inventory,
            lastUpdated: product.lastUpdated,
        }));

        return NextResponse.json({ success: true, data: productList }, { status: 200 });
    } catch (error) {
        console.error('API Error fetching products:', error);
        return NextResponse.json({ success: false, message: 'Failed to fetch products.' }, { status: 500 });
    }
}