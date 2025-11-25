// app/checkout/page.jsx   (or components/Checkout.jsx)

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FaCreditCard, FaPaypal, FaTruck } from 'react-icons/fa';

export default function CheckoutOne() {
    const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
    const [deliveryOption, setDeliveryOption] = useState('standard');
    const [paymentMethod, setPaymentMethod] = useState('card');

    const orderItems = [
        { name: "Vintage Bluetooth Speaker", price: 179.99, qty: 1, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&h=200&fit=crop" },
        { name: "Ergonomic Office Chair", price: 1249.99, qty: 1, image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop" },
        { name: "Smart Coffee Mug", price: 89.00, qty: 2, image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc6?w=200&h=200&fit=crop" },
        { name: "Wireless Charging Pad", price: 39.99, qty: 1, image: "https://images.unsplash.com/photo-1586816011511-7d989a3c5b8c?w=200&h=200&fit=crop" },
    ];

    const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = deliveryOption === 'standard' ? 9.99 : deliveryOption === 'express' ? 19.00 : 0;
    const total = subtotal + shipping;

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold text-gray-900 mb-10 text-center">Checkout</h1>

                <div className="grid lg:grid-cols-3 gap-10">
                    {/* Left: Forms */}
                    <div className="lg:col-span-2 space-y-10">

                        {/* Billing Address */}
                        <div className="bg-white rounded-2xl shadow-sm p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Billing Address</h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                <input type="text" placeholder="Full Name" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                <input type="text" placeholder="Address Line 1" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                <input type="text" placeholder="Address Line 2 (Optional)" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2" />
                                <input type="text" placeholder="City" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                <select className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option>California</option>
                                    <option>New York</option>
                                </select>
                                <input type="text" placeholder="Zip Code" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                <select className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option>United States</option>
                                </select>
                            </div>
                        </div>

                        {/* Shipping Address */}
                        <div className="bg-white rounded-2xl shadow-sm p-8">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-gray-900">Shipping Address</h2>
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={billingSameAsShipping}
                                        onChange={(e) => setBillingSameAsShipping(e.target.checked)}
                                        className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                    />
                                    <span className="text-gray-700">Same as billing address</span>
                                </label>
                            </div>

                            {!billingSameAsShipping && (
                                <div className="grid md:grid-cols-2 gap-6">
                                    <input type="text" placeholder="Full Name" className="w-full px-5 py-4 border border-gray-300 rounded-xl" />
                                    <input type="text" placeholder="Address Line 1" className="w-full px-5 py-4 border border-gray-300 rounded-xl" />
                                    <input type="text" placeholder="Address Line 2 (Optional)" className="w-full px-5 py-4 border border-gray-300 rounded-xl md:col-span-2" />
                                    <input type="text" placeholder="City" className="w-full px-5 py-4 border border-gray-300 rounded-xl" />
                                    <select className="w-full px-5 py-4 border border-gray-300 rounded-xl">
                                        <option>New York</option>
                                    </select>
                                    <input type="text" placeholder="Zip Code" className="w-full px-5 py-4 border border-gray-300 rounded-xl" />
                                    <select className="w-full px-5 py-4 border border-gray-300 rounded-xl">
                                        <option>United States</option>
                                    </select>
                                </div>
                            )}
                        </div>

                        {/* Delivery Options */}
                        <div className="bg-white rounded-2xl shadow-sm p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                                <FaTruck className="text-blue-600" /> Delivery Options
                            </h2>
                            <div className="space-y-4">
                                {[
                                    { id: 'standard', label: 'Standard Delivery (3–5 business days)', price: 9.99 },
                                    { id: 'express', label: 'Express Delivery (1–2 business days)', price: 19.00 },
                                    { id: 'pickup', label: 'Store Pickup (Available today)', price: 0 },
                                ].map((option) => (
                                    <label key={option.id} className="flex items-center justify-between p-5 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition">
                                        <div className="flex items-center gap-4">
                                            <input
                                                type="radio"
                                                name="delivery"
                                                value={option.id}
                                                checked={deliveryOption === option.id}
                                                onChange={(e) => setDeliveryOption(e.target.value)}
                                                className="w-5 h-5 text-blue-600"
                                            />
                                            <span className="font-medium text-gray-800">{option.label}</span>
                                        </div>
                                        <span className="text-lg font-semibold text-gray-900">
                                            {option.price === 0 ? 'Free' : `$${option.price.toFixed(2)}`}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-white rounded-2xl shadow-sm p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Method</h2>
                            <div className="space-y-6">

                                {/* Credit Card */}
                                <label className="block">
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="card"
                                        checked={paymentMethod === 'card'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="sr-only"
                                    />
                                    <div className={`p-6 border-2 rounded-xl cursor-pointer transition ${paymentMethod === 'card' ? 'border-blue-600 bg-blue-50' : 'border-gray-200'}`}>
                                        <div className="flex items-center gap-4">
                                            <FaCreditCard className="text-2xl text-blue-600" />
                                            <span className="font-semibold">Credit/Debit Card</span>
                                        </div>
                                        {paymentMethod === 'card' && (
                                            <div className="mt-6 grid md:grid-cols-2 gap-6">
                                                <input type="text" placeholder="Card Number" className="px-5 py-4 border border-gray-300 rounded-xl" />
                                                <input type="text" placeholder="Expiry Date (MM/YY)" className="px-5 py-4 border border-gray-300 rounded-xl" />
                                                <input type="text" placeholder="CVC" className="px-5 py-4 border border-gray-300 rounded-xl md:col-span-2" />
                                            </div>
                                        )}
                                    </div>
                                </label>

                                {/* PayPal */}
                                <label className="flex items-center justify-between p-6 border-2 border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <input type="radio" name="payment" value="paypal" onChange={(e) => setPaymentMethod(e.target.value)} className="w-5 h-5 text-blue-600" />
                                        <FaPaypal className="text-3xl text-blue-700" />
                                        <span className="font-semibold">PayPal</span>
                                    </div>
                                </label>

                                {/* Cash on Delivery */}
                                <label className="flex items-center justify-between p-6 border-2 border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <input type="radio" name="payment" value="cod" onChange={(e) => setPaymentMethod(e.target.value)} className="w-5 h-5 text-blue-600" />
                                        <span className="font-semibold">Cash on Delivery (COD)</span>
                                    </div>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Right: Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-sm p-8 sticky top-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

                            <div className="space-y-6 max-h-96 overflow-y-auto pr-2">
                                {orderItems.map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 flex-shrink-0">
                                            <Image src={item.image} alt={item.name} width={64} height={64} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-900 text-sm line-clamp-2">{item.name}</h4>
                                            <p className="text-sm text-gray-600">Qty: {item.qty}</p>
                                            <p className="font-semibold text-blue-600">${(item.price * item.qty).toFixed(2)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <hr className="my-8 border-gray-200" />

                            <div className="space-y-4 text-lg">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Shipping</span>
                                    <span>${shipping.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-2xl font-bold text-gray-900 pt-4 border-t border-gray-200">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <button className="w-full mt-10 bg-blue-600 text-white py-5 rounded-xl font-bold text-xl hover:bg-blue-700 transition shadow-lg">
                                Place Order
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}