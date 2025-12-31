"use client";

import Link from "next/link";
import { useCart } from "@/contexts/CartContext";

export default function Header() {
    const { itemCount } = useCart();

    return (
        <header className="w-full bg-white border-b-0">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Site Title */}
                <Link href="/" className="text-xl font-bold text-black">
                    Ecom-test
                </Link>

                {/* Navigation */}
                <nav className="flex items-center gap-8">
                    <Link href="/cart" className="text-sm text-black hover:opacity-70 transition-opacity">
                        Cart
                    </Link>
                    <Link href="/checkout" className="text-sm text-black hover:opacity-70 transition-opacity">
                        Checkout
                    </Link>
                    <Link href="/my-account" className="text-sm text-black hover:opacity-70 transition-opacity">
                        My account
                    </Link>
                    <Link href="/" className="text-sm text-black hover:opacity-70 transition-opacity">
                        Shop
                    </Link>

                    {/* User Icon */}
                    <button className="text-black hover:opacity-70 transition-opacity">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                    </button>

                    {/* Cart Icon with Count */}
                    <Link href="/cart" className="relative text-black hover:opacity-70 transition-opacity">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="9" cy="21" r="1" />
                            <circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                        {itemCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                {itemCount}
                            </span>
                        )}
                    </Link>
                </nav>
            </div>
        </header>
    );
}
