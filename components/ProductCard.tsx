import Link from 'next/link';

interface Product {
    id: string;
    name: string;
    slug: string;
    price: number;
    inventory: number;
}

export default function ProductCard({ product }: { product: Product }) {
    return (
        // Use shadow and rounded-xl for a professional, elevated look
        <Link href={`/products/${product.slug}`} className="block rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-white group border border-gray-200">

            <div className="p-5">
                <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-indigo-600 transition-colors">
                    {product.name}
                </h3>

                {/* Highlight the price */}
                <p className="text-2xl font-extrabold text-gray-800 mb-3">${product.price.toFixed(2)}</p>

                {/* Use Status Colors */}
                <p className={`text-sm font-medium ${product.inventory < 10 ? 'text-red-600' : 'text-green-600'}`}>
                    In Stock: {product.inventory}
                </p>
            </div>
        </Link>
    );
}