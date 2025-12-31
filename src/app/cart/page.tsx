"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
    const { items, removeItem, updateQuantity, subtotal } = useCart();

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-white font-sans">
                <Header />
                <main className="max-w-7xl mx-auto px-6 py-12">
                    <h1 className="text-3xl font-bold mb-8">Cart</h1>
                    <div className="text-center py-24">
                        <p className="text-gray-500 mb-6">Your cart is currently empty.</p>
                        <Link
                            href="/"
                            className="inline-block bg-black text-white px-8 py-3 rounded hover:opacity-90 transition-opacity"
                        >
                            Return to shop
                        </Link>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white font-sans">
            <Header />

            <main className="max-w-7xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold mb-8">Cart</h1>

                {/* Cart Table */}
                <div className="border border-gray-200 mb-8">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="text-left py-4 px-6 font-semibold text-sm">Product</th>
                                <th className="text-left py-4 px-6 font-semibold text-sm">Price</th>
                                <th className="text-left py-4 px-6 font-semibold text-sm">Quantity</th>
                                <th className="text-left py-4 px-6 font-semibold text-sm">Subtotal</th>
                                <th className="py-4 px-6"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item) => (
                                <tr key={item.id} className="border-b border-gray-200">
                                    <td className="py-6 px-6">
                                        <div className="flex items-center gap-4">
                                            {item.image && (
                                                <div className="relative w-20 h-20 bg-gray-50">
                                                    <Image
                                                        src={item.image}
                                                        alt={item.name}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                            )}
                                            <Link
                                                href={`/products/${item.slug}`}
                                                className="font-medium text-black hover:opacity-70"
                                            >
                                                {item.name}
                                            </Link>
                                        </div>
                                    </td>
                                    <td className="py-6 px-6">
                                        <span className="text-gray-700">৳{item.price.toFixed(2)}</span>
                                    </td>
                                    <td className="py-6 px-6">
                                        <div className="flex items-center border border-gray-300 w-fit">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="px-3 py-1 hover:bg-gray-50"
                                            >
                                                -
                                            </button>
                                            <input
                                                type="number"
                                                value={item.quantity}
                                                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                                                min="1"
                                                className="w-16 text-center border-x border-gray-300 py-1"
                                            />
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="px-3 py-1 hover:bg-gray-50"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </td>
                                    <td className="py-6 px-6">
                                        <span className="font-semibold text-black">৳{(item.price * item.quantity).toFixed(2)}</span>
                                    </td>
                                    <td className="py-6 px-6 text-right">
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="text-gray-400 hover:text-black"
                                        >
                                            ×
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Cart Actions */}
                <div className="flex justify-between items-start">
                    <Link
                        href="/"
                        className="text-sm text-black hover:opacity-70 transition-opacity"
                    >
                        ← Continue shopping
                    </Link>

                    {/* Cart Totals */}
                    <div className="w-full max-w-md border border-gray-200 p-6">
                        <h2 className="text-xl font-bold mb-6">Cart totals</h2>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between py-3 border-b border-gray-200">
                                <span className="font-semibold">Subtotal</span>
                                <span>৳{subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between py-3 border-b border-gray-200">
                                <span className="font-semibold">Total</span>
                                <span className="text-xl font-bold">৳{subtotal.toFixed(2)}</span>
                            </div>
                        </div>

                        <Link
                            href="/checkout"
                            className="block w-full bg-black text-white text-center py-3 rounded hover:opacity-90 transition-opacity"
                        >
                            Proceed to checkout
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
