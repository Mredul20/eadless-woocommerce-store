import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full bg-white border-t-0 py-12">
            <div className="max-w-7xl mx-auto px-6 flex items-start justify-between">
                {/* Site Title */}
                <div>
                    <Link href="/" className="text-xl font-bold text-black">
                        Ecom-test
                    </Link>
                </div>

                {/* Footer Links */}
                <div className="flex gap-16">
                    {/* Column 1 */}
                    <div className="flex flex-col gap-3">
                        <Link href="/about" className="text-sm text-black hover:opacity-70 transition-opacity">
                            About
                        </Link>
                        <Link href="/faqs" className="text-sm text-black hover:opacity-70 transition-opacity">
                            FAQs
                        </Link>
                        <Link href="/contact" className="text-sm text-black hover:opacity-70 transition-opacity">
                            Contact
                        </Link>
                    </div>

                    {/* Column 2 */}
                    <div className="flex flex-col gap-3">
                        <Link href="/" className="text-sm text-black hover:opacity-70 transition-opacity">
                            Shop
                        </Link>
                        <Link href="/my-account" className="text-sm text-black hover:opacity-70 transition-opacity">
                            My Account
                        </Link>
                        <Link href="/cart" className="text-sm text-black hover:opacity-70 transition-opacity">
                            Cart
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
