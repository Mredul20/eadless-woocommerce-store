import { getProductBySlug } from "@/lib/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AddToCartButton from "@/components/AddToCartButton";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const product = await getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-white font-sans">
            <Header />

            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Breadcrumbs */}
                <nav className="text-sm text-gray-500 mb-8">
                    <Link href="/" className="hover:text-black">Home</Link>
                    <span className="mx-2">/</span>
                    {product.categories?.[0] && (
                        <>
                            <span>{product.categories[0].name}</span>
                            <span className="mx-2">/</span>
                        </>
                    )}
                    <span className="text-black">{product.name}</span>
                </nav>

                {/* Product Content - Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Left Column - Product Image */}
                    <div className="relative aspect-square overflow-hidden bg-gray-50">
                        {product.images?.[0] ? (
                            <Image
                                src={product.images[0].src}
                                alt={product.images[0].alt || product.name}
                                fill
                                className="object-cover"
                                priority
                            />
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-400">No image</div>
                        )}

                        {/* Circular Olive Green Sale Badge */}
                        {product.on_sale && (
                            <span className="absolute top-4 left-4 bg-[#848D15] text-white text-xs font-bold uppercase w-12 h-12 rounded-full flex items-center justify-center">
                                Sale!
                            </span>
                        )}
                    </div>

                    {/* Right Column - Product Info */}
                    <div className="flex flex-col">
                        {/* Product Title */}
                        <h1 className="text-4xl md:text-5xl font-bold text-black mb-6 leading-tight">{product.name}</h1>

                        {/* Price */}
                        <div className="flex items-center gap-3 mb-6">
                            {product.on_sale && product.regular_price && (
                                <span className="text-xl text-gray-500 line-through">৳{product.regular_price}</span>
                            )}
                            <span className="text-2xl font-bold text-black">৳{product.price}</span>
                        </div>

                        {/* Short Description */}
                        {product.short_description && (
                            <div
                                className="text-base leading-relaxed text-black mb-8"
                                dangerouslySetInnerHTML={{ __html: product.short_description }}
                            />
                        )}

                        {/* Quantity and Add to Cart */}
                        <AddToCartButton product={product} />

                        {/* Product Meta */}
                        <div className="space-y-2 text-sm text-gray-600 mb-8">
                            {product.sku && (
                                <p><span className="font-semibold">SKU:</span> {product.sku}</p>
                            )}
                            {product.categories?.length > 0 && (
                                <p>
                                    <span className="font-semibold">Categories:</span>{' '}
                                    {product.categories.map((c: any) => c.name).join(', ')}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Tabs Section - Description and Reviews */}
                <div className="mt-16 border-t border-gray-200">
                    <div className="flex gap-8 border-b border-gray-200">
                        <button className="py-4 px-2 font-semibold text-black border-b-2 border-black">
                            Description
                        </button>
                        <button className="py-4 px-2 text-gray-500 hover:text-black">
                            Reviews (0)
                        </button>
                    </div>

                    {/* Description Content */}
                    <div className="py-8">
                        {product.description && (
                            <div
                                className="prose max-w-none text-black [&_table]:border [&_table]:border-gray-200 [&_td]:border [&_td]:border-gray-200 [&_td]:p-3 [&_th]:border [&_th]:border-gray-200 [&_th]:p-3 [&_th]:bg-gray-50"
                                dangerouslySetInnerHTML={{ __html: product.description }}
                            />
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
