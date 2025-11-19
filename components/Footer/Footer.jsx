import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                                <span className="text-white font-bold">C</span>
                            </div>
                            <span className="font-bold">CommerceConnect</span>
                        </Link>
                        <p className="text-gray-400 text-sm mb-4">
                            Your one-stop destination for everything you need, delivered with excellence.
                        </p>
                        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm">
                            Download App
                        </button>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">Shop All</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">Best Sellers</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">New Arrivals</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">Track Orders</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="font-semibold mb-4">Categories</h3>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">Electronics</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">Fashion</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">Home & Garden</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">Sports</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">Books</Link></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="font-semibold mb-4">Customer Service</h3>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">Contact Us</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">Shipping Info</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">Returns & Refunds</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">Size Guide</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-white text-sm">support@commerceconnect.com</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 py-8">
                    {/* Social Icons and Copyright */}
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-400 text-sm">
                            © 2025 CommerceConnect. All rights reserved.
                        </p>

                        <div className="flex gap-4">
                            <Link href="#" className="text-gray-400 hover:text-white">
                                <Facebook className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-white">
                                <Twitter className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-white">
                                <Instagram className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-white">
                                <Linkedin className="w-5 h-5" />
                            </Link>
                        </div>

                        <div className="flex gap-4 text-sm">
                            <Link href="#" className="text-gray-400 hover:text-white">Privacy Policy</Link>
                            <Link href="#" className="text-gray-400 hover:text-white">Terms & Conditions</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
