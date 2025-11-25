// app/product/[id]/page.jsx   or   components/ProductDetail.jsx

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FaStar, FaShoppingCart, FaHeart, FaTruck, FaShieldAlt, FaStore, FaLock } from 'react-icons/fa';

export default function ProductDetailThree() {
    const [selectedColor, setSelectedColor] = useState('black');
    const [selectedSize, setSelectedSize] = useState('Small');
    const [quantity, setQuantity] = useState(1);
    const [mainImage, setMainImage] = useState(0);

    const thumbnails = [
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=800&fit=crop",
        "https://images.unsplash.com/photo-1616594039963-ae4f7e6a0a72?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1596162968507-e696c053b6e8?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1586023492120-7d8d7d3d2f0d?w=400&h=400&fit=crop",
    ];

    const colors = [
        { name: 'Black', value: 'black', bg: 'bg-black' },
        { name: 'Gray', value: 'gray', bg: 'bg-gray-500' },
        { name: 'Blue', value: 'blue', bg: 'bg-blue-600' },
    ];

    const sizes = ['Small', 'Medium', 'Large', 'X-Large'];

    return (
        <div className="min-h-screen bg-white py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12">

                    {/* Left: Image Gallery */}
                    <div className="space-y-6">
                        {/* Main Image */}
                        <div className="relative aspect-square bg-gray-50 rounded-3xl overflow-hidden shadow-lg border border-gray-100">
                            <Image
                                src={thumbnails[mainImage]}
                                alt="Ergonomic Office Chair"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>

                        {/* Thumbnails */}
                        <div className="flex gap-4 justify-center">
                            {thumbnails.map((src, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setMainImage(idx)}
                                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-4 transition-all ${mainImage === idx
                                            ? 'border-blue-600 ring-4 ring-blue-100 shadow-xl scale-110'
                                            : 'border-gray-200 hover:border-gray-400'
                                        }`}
                                >
                                    <Image src={src} alt={`View ${idx + 1}`} fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right: Product Info */}
                    <div className="space-y-8">
                        <div>
                            <span className="text-sm text-gray-500 font-medium">ModernLiving</span>
                            <h1 className="text-4xl font-bold text-gray-900 mt-2">
                                Ergonomic Office Chair with Adjustable Lumbar Support
                            </h1>

                            {/* Rating */}
                            <div className="flex items-center gap-3 mt-4">
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                                    ))}
                                </div>
                                <span className="text-gray-600">(128 Reviews)</span>
                            </div>

                            {/* Price */}
                            <div className="flex items-center gap-4 mt-6">
                                <span className="text-5xl font-bold text-gray-900">$279.99</span>
                                <span className="text-3xl text-gray-400 line-through">$349.99</span>
                                <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                                    20% OFF
                                </span>
                            </div>

                            {/* Stock */}
                            <div className="flex items-center gap-2 mt-6 text-green-600 font-medium">
                                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                In Stock
                            </div>
                        </div>

                        {/* Color */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Color: <span className="capitalize">{selectedColor}</span></h3>
                            <div className="flex gap-4">
                                {colors.map((color) => (
                                    <button
                                        key={color.value}
                                        onClick={() => setSelectedColor(color.value)}
                                        className={`w-12 h-12 rounded-full ${color.bg} border-4 transition-all ${selectedColor === color.value
                                                ? 'border-blue-600 ring-4 ring-blue-200 scale-110 shadow-xl'
                                                : 'border-gray-300 hover:border-gray-500'
                                            }`}
                                        aria-label={color.name}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Size */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Size: {selectedSize}</h3>
                            <select
                                value={selectedSize}
                                onChange={(e) => setSelectedSize(e.target.value)}
                                className="w-full px-6 py-4 border border-gray-300 rounded-xl text-lg font-medium focus:outline-none focus:ring-4 focus:ring-blue-100"
                            >
                                {sizes.map(size => (
                                    <option key={size} value={size}>{size}</option>
                                ))}
                            </select>
                        </div>

                        {/* Quantity */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quantity:</h3>
                            <div className="flex items-center gap-4 w-fit">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="w-12 h-12 border border-gray-300 rounded-lg hover:bg-gray-100 text-xl font-bold"
                                >−</button>
                                <span className="w-20 text-center text-xl font-bold">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-12 h-12 border border-gray-300 rounded-lg hover:bg-gray-100 text-xl font-bold"
                                >+</button>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-6">
                            <button className="flex-1 bg-blue-600 text-white py-5 rounded-xl font-bold text-lg hover:bg-blue-700 transition flex items-center justify-center gap-3 shadow-lg">
                                <FaShoppingCart className="w-6 h-6" />
                                Add to Cart
                            </button>
                            <button className="flex-1 bg-orange-500 text-white py-5 rounded-xl font-bold text-lg hover:bg-orange-600 transition shadow-lg">
                                Buy Now
                            </button>
                        </div>

                        {/* Wishlist */}
                        <button className="w-full border border-gray-300 rounded-xl py-4 flex items-center justify-center gap-3 text-gray-700 hover:bg-gray-50 transition">
                            <FaHeart className="w-5 h-5 text-gray-500" />
                            Add to Wishlist
                        </button>

                        {/* Info */}
                        <div className="space-y-4 pt-8 border-t border-gray-200">
                            {[
                                { icon: FaTruck, text: "Free Shipping on orders over $50" },
                                { icon: FaShieldAlt, text: "Estimated Delivery: 3-5 Business Days" },
                                { icon: FaStore, text: "In-store pickup available at selected locations" },
                                { icon: FaLock, text: "Secure payment methods accepted" },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-gray-600">
                                    <item.icon className="w-6 h-6 text-blue-600" />
                                    <span>{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}