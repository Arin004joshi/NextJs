import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Product, { IProduct } from '@/models/Product';

export async function GET(request: NextRequest) {
    try {
        await dbConnect();

        const products: IProduct[] = await Product.find({});

        const productList = products.map(product => ({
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
