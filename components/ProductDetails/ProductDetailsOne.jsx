'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { FaStar, FaHeart, FaShareAlt } from 'react-icons/fa';
import RecommendedProducts from '../RecommendedProducts/RecommendedProducts';

const productImages = {
    blue: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&h=800&fit=crop',
    black: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=800&h=800&fit=crop',
    gold: 'https://images.unsplash.com/photo-1612817159623-0e3b7ec1a7b3?w=800&h=800&fit=crop',
    purple: 'https://images.unsplash.com/photo-1611590027211-b954fd027b51?w=800&h=800&fit=crop',
    white: 'https://images.unsplash.com/photo-1612817288484-5ab1e8d8b4e7?w=800&h=800&fit=crop',
};

const ProductDetailsOne = () => {
    const [selectedSize, setSelectedSize] = useState('44mm');
    const [selectedColor, setSelectedColor] = useState('blue');
    const [quantity, setQuantity] = useState(1);
    const [activeThumbnail, setActiveThumbnail] = useState(0);
    const [activeTab, setActiveTab] = useState('description'); // New: Tab state

    const colorOptions = [
        { name: 'Blue', value: 'blue', thumb: productImages.blue },
        { name: 'Black', value: 'black', thumb: productImages.black },
        { name: 'Gold', value: 'gold', thumb: productImages.gold },
        { name: 'Purple', value: 'purple', thumb: productImages.purple },
        { name: 'Silver', value: 'white', thumb: productImages.white },
    ];

    const features = [
        'Water Resistant up to 50M',
        'Advanced GPS & Heart Rate Tracking',
        'Seamless Smartphone Integration',
        '7-Day Battery Life',
    ];

    const renderStars = () => (
        <div className="flex">
            {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="w-5 h-5 text-yellow-400 fill-current" />
            ))}
        </div>
    );
    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-7xl mx-auto">

                {/* Main Product Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    {/* Image Gallery */}
                    <div className="space-y-6">
                        <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
                            <Image
                                src={productImages[selectedColor]}
                                alt="Aether Pro X Smartwatch"
                                width={800}
                                height={800}
                                className="w-full h-auto object-cover aspect-square transition-transform duration-500 hover:scale-105"
                                priority
                            />
                        </div>

                        <div className="flex gap-4 justify-center flex-wrap">
                            {colorOptions.map((option, index) => (
                                <button
                                    key={option.value}
                                    onClick={() => {
                                        setSelectedColor(option.value);
                                        setActiveThumbnail(index);
                                    }}
                                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-4 transition-all ${activeThumbnail === index
                                        ? 'border-blue-600 ring-4 ring-blue-100 scale-110 shadow-2xl'
                                        : 'border-gray-300 hover:border-gray-400'
                                        }`}
                                >
                                    <Image src={option.thumb} alt={option.name} fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="space-y-8">
                        <h1 className="text-4xl font-bold text-gray-900">Aether Pro X Smartwatch</h1>
                        <div className="flex items-center gap-3">
                            {renderStars()}
                            <span className="text-gray-600">(154 Reviews)</span>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="text-4xl font-bold text-blue-600">$399.99</span>
                            <span className="text-2xl text-gray-400 line-through">$499.99</span>
                            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">-20%</span>
                        </div>

                        <div className="flex items-center gap-2 text-green-600 font-medium">
                            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                            In Stock
                        </div>

                        <div className="space-y-3">
                            {features.map((f, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <span className="text-yellow-500 text-xl"><FaStar /></span>
                                    <span className="text-gray-700">{f}</span>
                                </div>
                            ))}
                        </div>

                        {/* Size */}
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Case Size</h3>
                            <div className="flex gap-3">
                                {['40mm', '44mm'].map(s => (
                                    <button
                                        key={s}
                                        onClick={() => setSelectedSize(s)}
                                        className={`px-6 py-3 rounded-lg font-medium transition ${selectedSize === s ? 'bg-blue-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
                                            }`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Color */}
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Color</h3>
                            <div className="flex gap-4">
                                {colorOptions.map(option => (
                                    <button
                                        key={option.value}
                                        onClick={() => {
                                            setSelectedColor(option.value);
                                            setActiveThumbnail(colorOptions.findIndex(c => c.value === option.value));
                                        }}
                                        className={`relative w-12 h-12 rounded-full overflow-hidden border-4 transition-all shadow-lg ${selectedColor === option.value
                                            ? 'border-blue-600 ring-4 ring-blue-200 scale-110'
                                            : 'border-white'
                                            }`}
                                    >
                                        <Image src={option.thumb} alt={option.name} fill className="object-cover" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Quantity</h3>
                            <div className="flex items-center gap-4">
                                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-12 h-12 border-2 rounded-lg hover:bg-gray-100 text-2xl">−</button>
                                <span className="w-20 text-center text-xl font-bold">{quantity}</span>
                                <button onClick={() => setQuantity(q => q + 1)} className="w-12 h-12 border-2 rounded-lg hover:bg-gray-100 text-2xl">+</button>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4">
                            <button className="flex-1 bg-blue-600 text-white py-5 rounded-xl font-bold text-lg hover:bg-blue-700 shadow-lg">
                                Add to Cart
                            </button>
                            <button className="px-8 py-5 border-2 rounded-xl hover:bg-gray-50 flex items-center gap-3">
                                <FaHeart className="w-6 h-6 text-gray-600" /> Wishlist
                            </button>
                            <button className="p-5 border-2 rounded-xl hover:bg-gray-50">
                                <FaShareAlt className="w-6 h-6 text-gray-600" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* NEW: Description & Specifications Tabs */}
                <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                    {/* Tab Buttons */}
                    <div className="flex gap-8 border-b border-gray-200 mb-8">
                        <button
                            onClick={() => setActiveTab('description')}
                            className={`pb-4 px-2 text-lg font-semibold transition-all border-b-4 ${activeTab === 'description'
                                ? 'text-blue-600 border-blue-600'
                                : 'text-gray-500 border-transparent hover:text-gray-700'
                                }`}
                        >
                            Description
                        </button>
                        <button
                            onClick={() => setActiveTab('specifications')}
                            className={`pb-4 px-2 text-lg font-semibold transition-all border-b-4 ${activeTab === 'specifications'
                                ? 'text-blue-600 border-blue-600'
                                : 'text-gray-500 border-transparent hover:text-gray-700'
                                }`}
                        >
                            Specifications
                        </button>
                    </div>

                    {/* Tab Content */}
                    <div className="prose prose-lg max-w-none">
                        {activeTab === 'description' ? (
                            <div className="space-y-6 text-gray-700">
                                <h2 className="text-3xl font-bold text-gray-900">Crafted for the Modern Professional</h2>
                                <p>
                                    Experience the future on your wrist with the <strong>Aether Pro X Smartwatch</strong>. Crafted for the modern professional and fitness enthusiast alike, this exquisite timepiece seamlessly blends cutting-edge technology with timeless design. Its vibrant AMOLED display provides crystal-clear visuals, whether you’re checking notifications, tracking your workout, or navigating your day.
                                </p>
                                <p className="mt-6">
                                    Built with premium materials and engineered for durability, the Aether Pro X is more than just a watch—it’s your personal assistant, health coach, and style statement. Stay connected, stay active, and stay ahead with unparalleled precision and elegance.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-700">
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-4">Display & Design</h3>
                                    <ul className="space-y-2">
                                        <li><strong>Display:</strong> 1.43" AMOLED, 466×466 resolution</li>
                                        <li><strong>Material:</strong> Aerospace-grade aluminum + sapphire crystal</li>
                                        <li><strong>Water Resistance:</strong> 5 ATM (50 meters)</li>
                                        <li><strong>Weight:</strong> 42g (without strap)</li>
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-4">Health & Performance</h3>
                                    <ul className="space-y-2">
                                        <li><strong>Sensors:</strong> Heart Rate, SpO₂, Accelerometer, GPS</li>
                                        <li><strong>Battery Life:</strong> Up to 7 days (typical use)</li>
                                        <li><strong>Charging:</strong> Magnetic wireless charging</li>
                                        <li><strong>Compatibility:</strong> iOS 13+ & Android 8.0+</li>
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div>
                    <RecommendedProducts />
                </div>
            </div>

        </div>
    );
};

export default ProductDetailsOne;