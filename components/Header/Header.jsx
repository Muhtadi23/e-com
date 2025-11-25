'use client'

import { ShoppingCart, User, Search } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                            <span className="text-white font-bold text-lg">C</span>
                        </div>
                        <span className="font-bold text-gray-900">CommerceConnect</span>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        <Link href="/products" className="text-gray-600 hover:text-gray-900">Products</Link>
                        <Link href="#" className="text-gray-600 hover:text-gray-900">About us</Link>
                        <Link href="#" className="text-gray-600 hover:text-gray-900">Contact us</Link>
                        <Link href="#" className="text-gray-600 hover:text-gray-900">FAQ</Link>
                    </nav>

                    {/* Search Bar */}
                    <div className="hidden lg:flex items-center bg-gray-100 rounded-lg px-3 py-2 w-48">
                        <Search className="w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="bg-transparent ml-2 w-full outline-none text-sm"
                        />
                    </div>

                    {/* Right Icons */}
                    <div className="flex items-center gap-4">
                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                            <User className="w-5 h-5 text-gray-600" />
                        </button>
                        <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-lg">
                            <ShoppingCart className="w-5 h-5 text-gray-600" />
                            <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                0
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    )
}
