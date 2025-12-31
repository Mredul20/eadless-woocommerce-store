"use client";

import { useCart } from "@/contexts/CartContext";
import { useState } from "react";

interface AddToCartButtonProps {
    product: {
        id: number;
        name: string;
        price: string;
        slug: string;
        images?: Array<{ src: string }>;
    };
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
    const { addItem } = useCart();
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            name: product.name,
            price: parseFloat(product.price),
            image: product.images?.[0]?.src,
            slug: product.slug,
        }, quantity);
    };

    const incrementQuantity = () => setQuantity(q => q + 1);
    const decrementQuantity = () => setQuantity(q => Math.max(1, q - 1));

    return (
        <div className="flex items-center gap-4 mb-8">
            {/* Quantity Selector */}
            <div className="flex items-center border border-gray-300">
                <button
                    onClick={decrementQuantity}
                    className="px-4 py-2 hover:bg-gray-50"
                >
                    -
                </button>
                <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    min="1"
                    className="w-16 text-center border-x border-gray-300 py-2"
                />
                <button
                    onClick={incrementQuantity}
                    className="px-4 py-2 hover:bg-gray-50"
                >
                    +
                </button>
            </div>

            {/* Add to Cart Button - Rectangular with slight rounding */}
            <button
                onClick={handleAddToCart}
                className="flex-1 bg-black text-white text-sm font-medium py-3 px-8 rounded hover:opacity-90 transition-opacity"
            >
                Add to cart
            </button>
        </div>
    );
}
