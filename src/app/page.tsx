import { getProducts } from "@/lib/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-24">
            <p className="text-gray-500">No products found.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
