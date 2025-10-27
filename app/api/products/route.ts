import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db.ts';
import Product from '@/models/Product.ts';
import { IProduct } from '@/models/Product.ts';

export async function GET(request: NextRequest) {
    try {
        await dbConnect();

        const { searchParams } = new URL(request.url);
        const slug = searchParams.get('slug'); // Get the slug parameter

        // Build the query object
        const query: { slug?: string } = {};
        if (slug) {
            query.slug = slug;
        }

        // Fetch products based on the query (all or by slug)
        const products: IProduct[] = await Product.find(query);

        // Map function to serialize data and use Mongoose _id as a string 'id'
        const productList = products.map(product => ({
            id: product._id, // Convert ObjectId to string for client-side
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