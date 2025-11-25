// components/Cart/CartOne.jsx

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa'; // Fixed imports
import Link from 'next/link';

export default function CartOne() {
    const [items, setItems] = useState([
        {
            id: 1,
            name: "Dynamic Air Max Sneaker",
            price: 120.00,
            qty: 1,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop"
        },
        {
            id: 2,
            name: "SmartPulse Fitness Watch",
            price: 249.99,
            qty: 2,
            image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop"
        },
        {
            id: 3,
            name: "AcousticBeat Pro Headphones",
            price: 199.50,
            qty: 1,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop"
        },
    ]);

    const updateQuantity = (id, delta) => {
        setItems(prev => prev.map(item =>
            item.id === id
                ? { ...item, qty: Math.max(1, item.qty + delta) }
                : item
        ));
    };

    const removeItem = (id) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = 15.00;
    const total = subtotal + shipping;

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold text-gray-900 mb-10">Your Shopping Cart</h1>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {items.map((item) => (
                            <div key={item.id} className="bg-white rounded-2xl shadow-sm p-6 flex items-center gap-6 hover:shadow-md transition-shadow">
                                <div className="w-28 h-28 flex-shrink-0 rounded-xl overflow-hidden border border-gray-100">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        width={112}
                                        height={112}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                                    <p className="text-xl font-bold text-blue-600 mt-1">${item.price.toFixed(2)}</p>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex items-center border border-gray-300 rounded-lg">
                                        <button
                                            onClick={() => updateQuantity(item.id, -1)}
                                            className="p-2 hover:bg-gray-100 transition rounded-l-lg"
                                        >
                                            <FaMinus className="w-4 h-4" />
                                        </button>
                                        <span className="w-12 text-center font-medium">{item.qty}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, +1)}
                                            className="p-2 hover:bg-gray-100 transition rounded-r-lg"
                                        >
                                            <FaPlus className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 transition"
                                    >
                                        <FaTrash className="w-4 h-4" />
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-sm p-8 sticky top-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

                            <div className="space-y-4 text-lg">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="font-semibold">${shipping.toFixed(2)}</span>
                                </div>
                                <hr className="border-gray-200" />
                                <div className="flex justify-between text-xl font-bold">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>

                            {/* Coupon Input */}
                            <div className="mt-8 flex gap-3">
                                <input
                                    type="text"
                                    placeholder="Coupon Code"
                                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition">
                                    Apply
                                </button>
                            </div>

                            {/* Action Buttons with proper Link */}
                            <Link href="/checkout" className="block w-full mt-6">
                                <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg">
                                    Proceed to Checkout
                                </button>
                            </Link>

                            <Link href="/products" className="block w-full mt-4">
                                <button className="w-full text-gray-600 font-medium py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition">
                                    Continue Shopping
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}