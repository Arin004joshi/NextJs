import ProductCard from '@/components/ProductCard';

interface ProductData {
  id: string;
  name: string;
  slug: string;
  price: number;
  category: string;
  inventory: number;
}

// Server Component: Fetches data. Default behavior in App Router is Static Rendering (SSG).
async function getProducts() {
  const res = await fetch(`http://localhost:3000/api/products`);
  // Note: No cache: 'no-store' or revalidate needed for default SSG behavior.

  if (!res.ok) {
    // This will error the build/render, which is desired for missing SSG data
    throw new Error('Failed to fetch products for Home Page');
  }

  const data = await res.json();
  return data.data as ProductData[];
}

export default async function HomePage() {
  const products = await getProducts();

  return (
    <main className="container mx-auto p-6">
      <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-900">
        Product Catalog (SSG)
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <p className="mt-8 text-center text-gray-700 text-sm">
        Data fetched at build time (SSG). Price/Stock updates require a new deployment or revalidation.
      </p>
    </main>
  );
}