'use client';

import { useEffect, useState } from 'react';

interface Product {
    id: string;
    name: string;
    inventory: number;
    price: number;
    slug: string;
}

export default function AdminPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Data fetching triggered only after the component mounts in the browser
    useEffect(() => {
        // Mock authentication: API should check for a secret key
        const mockAuthHeaders = { 'X-Admin-Key': 'hardcoded-secret' };

        fetch('/api/products', { headers: mockAuthHeaders })
            .then(res => {
                if (!res.ok) {
                    throw new Error('Failed to fetch admin data or Unauthorized (Mock Auth Failed).');
                }
                return res.json();
            })
            .then(data => {
                setProducts(data.data);
            })
            .catch(err => {
                setError(err.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    // Placeholder for a simple form action
    const handleEdit = (slug: string) => {
        alert(`Editing product: ${slug}. In a real app, this would open a modal/form and call a POST/PUT API route.`);
    }

    if (loading) return <main className="container mx-auto p-10 text-center text-lg">Loading Admin Panel...</main>;
    if (error) return <main className="container mx-auto p-10 text-center text-red-600">Authentication/Data Error: {error}</main>;

    return (
        <main className="container mx-auto p-6 max-w-6xl">
            <h1 className="text-4xl font-extrabold mb-8 text-center text-purple-700">
                Admin Panel (CSR)
            </h1>
            <p className="text-center text-sm text-gray-700 mb-8">
                *Data fetched client-side after initial page load for interactive management.*
            </p>

            <div className="bg-white p-6 rounded-lg shadow-xl">
                <h2 className="text-2xl font-semibold mb-4">Product Inventory Overview</h2>

                <div className="space-y-3">
                    {products.map(product => (
                        <div key={product.id} className="p-4 border rounded-lg flex justify-between items-center hover:bg-gray-50 transition-colors">
                            <div>
                                <p className="font-medium text-lg">{product.name}</p>
                                <p className="text-sm text-gray-600">
                                    Stock: <span className={`font-bold ${product.inventory < 10 ? 'text-red-500' : 'text-green-500'}`}>{product.inventory}</span> |
                                    Price: ${product.price.toFixed(2)}
                                </p>
                            </div>
                            <button
                                onClick={() => handleEdit(product.slug)}
                                className="bg-indigo-600 text-white py-2 px-4 rounded-md text-sm hover:bg-indigo-700 transition-colors"
                            >
                                Edit Stock/Price
                            </button>
                        </div>
                    ))}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                    <h3 className="text-xl font-semibold mb-2">New Product Management (Mock)</h3>
                    <p className="text-gray-500">
                        This area would contain the forms necessary for POST/PUT API calls, completing the full CRUD cycle.
                    </p>
                </div>
            </div>
        </main>
    );
}