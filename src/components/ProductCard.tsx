"use client";

import { useCart } from "@/contexts/CartContext";
import Image from "next/image";
import Link from "next/link";

interface Product {
    id: number;
    name: string;
    slug: string;
    price: string;
    regular_price?: string;
    on_sale: boolean;
    images?: Array<{ src: string; alt?: string }>;
}

export default function ProductCard({ product }: { product: Product }) {
    const { addItem } = useCart();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        addItem({
            id: product.id,
            name: product.name,
            price: parseFloat(product.price),
            image: product.images?.[0]?.src,
            slug: product.slug,
        });
    };

    return (
        <Link href={`/products/${product.slug}`} className="group block">
            {/* Product Image */}
            <div className="aspect-square relative overflow-hidden bg-gray-50 mb-4">
                {product.images?.[0] ? (
                    <Image
                        src={product.images[0].src}
                        alt={product.images[0].alt || product.name}
                        fill
                        className="object-cover group-hover:opacity-90 transition-opacity"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">No image</div>
                )}
                {/* Sale Badge - Rectangular with border */}
                {product.on_sale && (
                    <span className="absolute top-3 right-3 bg-white border border-black text-black text-xs font-medium px-3 py-1">
                        Sale!
                    </span>
                )}
            </div>

            {/* Product Title */}
            <h3 className="text-base font-bold text-black mb-2">{product.name}</h3>

            {/* Price */}
            <div className="flex items-center gap-2 mb-3">
                {product.on_sale && product.regular_price && (
                    <span className="text-sm text-gray-500 line-through">৳{product.regular_price}</span>
                )}
                <span className="text-base font-bold text-black">৳{product.price}</span>
            </div>

            {/* Add to Cart Button - Pill shaped */}
            <button
                onClick={handleAddToCart}
                className="w-full bg-black text-white text-sm font-medium py-2.5 rounded-full hover:opacity-90 transition-opacity"
            >
                Add to cart
            </button>
        </Link>
    );
}
