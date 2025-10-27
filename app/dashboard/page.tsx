interface ProductData {
    id: string;
    name: string;
    slug: string;
    price: number;
    category: string;
    inventory: number;
}

// Server Component: Data fetching is SSR due to the cache: 'no-store' option
async function getInventoryData() {
    const res = await fetch(`http://localhost:3000/api/products`, {
        cache: 'no-store',
    });

    if (!res.ok) {
        throw new Error('Failed to fetch dashboard data');
    }

    const data = await res.json();
    return data.data as ProductData[];
}

export default async function InventoryDashboardPage() {
    const products = await getInventoryData();

    const totalProducts = products.length;
    const totalInventoryCount = products.reduce((sum, p) => sum + p.inventory, 0);
    const lowStockThreshold = 10;
    const lowStockItems = products.filter(p => p.inventory < lowStockThreshold);
    const highValueItems = products
        .filter(p => p.price > 500)
        .sort((a, b) => b.price - a.price)
        .slice(0, 3); // Top 3 most expensive

    return (
        <main className="min-h-screen">
            <h1 className="text-4xl font-extrabold mb-4 text-center text-indigo-800">
                Inventory Dashboard (SSR)
            </h1>
            <p className="text-center text-sm text-gray-700 mb-8"> {/* <<-- Applied Body Text Style */}
                *Data is fetched live on every page load (Server-Side Rendering) for real-time accuracy.*
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="p-6 bg-blue-50 border-2 border-blue-400 rounded-lg">
                    <h2 className="text-lg font-semibold text-blue-800">Total Unique Products</h2>
                    <p className="text-4xl font-extrabold text-blue-900">{totalProducts}</p>
                </div>
                <div className="p-6 bg-green-50 border-2 border-green-400 rounded-lg">
                    <h2 className="text-lg font-semibold text-green-800">Total Units in Stock</h2>
                    <p className="text-4xl font-extrabold text-green-900">{totalInventoryCount}</p>
                </div>
                <div className="p-6 bg-red-50 border-2 border-red-400 rounded-lg">
                    <h2 className="text-lg font-semibold text-red-800">Low Stock Items (&lt; {lowStockThreshold})</h2>
                    <p className="text-4xl font-extrabold text-red-900">{lowStockItems.length}</p>
                </div>
            </div>

            <h2 className="text-3xl font-bold mb-4 text-indigo-700">Top High-Value Items</h2>
            <ul className="space-y-3 bg-white p-4 rounded-lg shadow">
                {highValueItems.map(p => (
                    <li key={p.id} className="p-3 border-b flex justify-between">
                        <span className="font-medium">{p.name}</span>
                        <span className="text-xl font-bold text-gray-900">${p.price.toFixed(2)}</span>
                    </li>
                ))}
            </ul>
        </main>
    );
}