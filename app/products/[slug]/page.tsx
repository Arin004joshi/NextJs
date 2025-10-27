import { notFound } from 'next/navigation';

interface ProductDetail {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  inventory: number;
  lastUpdated: string; // Keep as string for display
}

async function getProduct(slug: string): Promise<ProductDetail | null> {
  const res = await fetch(`http://localhost:3000/api/products?slug=${slug}`, {
    // *** KEY FOR ISR: Revalidate every 60 seconds ***
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    return null;
  }

  const data = await res.json();
  // The API returns an array, so take the first element
  return data.data?.[0] || null;
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug);

  if (!product) {
    notFound(); // Next.js built-in function to show a 404
  }

  const lastUpdatedDate = new Date(product.lastUpdated).toLocaleDateString();

  return (
    <main className="container mx-auto p-8 max-w-4xl bg-white shadow-lg rounded-lg">
      <h1 className="text-4xl font-extrabold mb-2">{product.name}</h1>
      <p className="text-3xl text-indigo-600 mb-6 font-semibold">${product.price.toFixed(2)}</p>

      <div className="space-y-4 text-gray-700">
        <p className="text-lg leading-relaxed">{product.description}</p>

        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <span className="font-semibold capitalize">Category: {product.category}</span>
          <span className={`text-lg font-bold ${product.inventory < 10 ? 'text-red-600' : 'text-green-600'}`}>
            Stock: {product.inventory}
          </span>
        </div>

        <p className="text-sm text-gray-500">Last Checked: {lastUpdatedDate}</p>
      </div>

      <button
        className="mt-8 w-full py-4 text-xl bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-colors"
      >
        Add to Cart
      </button>
    </main>
  );
}