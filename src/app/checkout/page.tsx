"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/contexts/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function CheckoutPage() {
    const { items, clearCart } = useCart();
    const [isRedirecting, setIsRedirecting] = useState(false);

    useEffect(() => {
        // If cart is empty, don't redirect
        if (items.length === 0) {
            return;
        }

        // Auto-redirect after a short delay to show the message
        const timer = setTimeout(() => {
            handleCheckout();
        }, 1500);

        return () => clearTimeout(timer);
    }, [items]);

    const handleCheckout = () => {
        setIsRedirecting(true);

        // Build the WooCommerce checkout URL with cart items
        const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://ecom-test.local";

        // WooCommerce allows adding items to cart via URL parameters
        // Format: ?add-to-cart=PRODUCT_ID&quantity=QTY
        const cartParams = items.map((item, index) => {
            if (index === 0) {
                return `add-to-cart=${item.id}&quantity=${item.quantity}`;
            }
            return `add-to-cart=${item.id}&quantity=${item.quantity}`;
        }).join('&');

        // Redirect to WooCommerce checkout
        const checkoutUrl = `${baseUrl}/checkout/?${cartParams}`;

        // Clear the Next.js cart since we're handing off to WooCommerce
        clearCart();

        // Redirect to WooCommerce checkout
        window.location.href = checkoutUrl;
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-white font-sans">
                <Header />
                <main className="max-w-7xl mx-auto px-6 py-12">
                    <h1 className="text-3xl font-bold mb-8">Checkout</h1>
                    <div className="text-center py-24">
                        <p className="text-gray-500 mb-6">Your cart is empty. Please add items before checking out.</p>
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
                <div className="max-w-2xl mx-auto text-center py-24">
                    <div className="mb-8">
                        {isRedirecting ? (
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
                        ) : (
                            <svg className="inline-block w-16 h-16 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        )}
                    </div>

                    <h1 className="text-3xl font-bold mb-4">Redirecting to Checkout</h1>
                    <p className="text-gray-600 mb-8">
                        Please wait while we redirect you to the secure checkout page...
                    </p>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
                        <h2 className="font-semibold mb-4">Your Order Summary</h2>
                        <div className="space-y-2 text-sm">
                            {items.map((item) => (
                                <div key={item.id} className="flex justify-between">
                                    <span>{item.name} × {item.quantity}</span>
                                    <span>৳{(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                            <div className="border-t border-gray-300 pt-2 mt-2 font-bold flex justify-between">
                                <span>Total</span>
                                <span>৳{items.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                    {!isRedirecting && (
                        <button
                            onClick={handleCheckout}
                            className="bg-black text-white px-8 py-3 rounded hover:opacity-90 transition-opacity"
                        >
                            Continue to Checkout
                        </button>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}
