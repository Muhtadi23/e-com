'use client'

import React, { useMemo, useState } from "react";
import { FaStar, FaRegStar, FaShoppingCart, FaChevronDown, FaTimes } from "react-icons/fa";

const page = () => {
    const allProducts = [
        { id: 1, name: "Stylish Product 1", price: 50, rating: 4.5, reviews: 81, category: "Electronics", color: "Black", isNew: false },
        { id: 2, name: "Stylish Product 2", price: 65, rating: 4.8, reviews: 73, category: "Accessories", color: "Red", isNew: false },
        { id: 3, name: "Stylish Product 3", price: 80, rating: 4.9, reviews: 106, category: "Home", color: "White", isNew: false },
        { id: 4, name: "Stylish Product 4", price: 95, rating: 4.7, reviews: 64, category: "Fashion", color: "Blue", isNew: false },
        { id: 5, name: "Stylish Product 5", price: 110, rating: 4.6, reviews: 25, category: "Electronics", color: "Silver", isNew: false },
        { id: 6, name: "Stylish Product 6", price: 125, rating: 4.4, reviews: 19, category: "Home", color: "Black", isNew: false },
        { id: 7, name: "Stylish Product 7", price: 140, rating: 4.7, reviews: 22, category: "Fashion", color: "Gold", isNew: false },
        { id: 8, name: "Stylish Product 8", price: 155, rating: 4.8, reviews: 75, category: "Accessories", color: "White", isNew: false },
        { id: 9, name: "Stylish Product 9", price: 170, rating: 4.9, reviews: 99, category: "Electronics", color: "Black", isNew: false },
        { id: 10, name: "Stylish Product 10", price: 185, rating: 4.5, reviews: 31, category: "Home", color: "Gray", isNew: true },
        { id: 11, name: "Stylish Product 11", price: 200, rating: 4.8, reviews: 73, category: "Fashion", color: "Red", isNew: true },
        { id: 12, name: "Stylish Product 12", price: 215, rating: 4.6, reviews: 83, category: "Accessories", color: "Blue", isNew: false },
    ];

    // === Filters State ===
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [priceRange, setPriceRange] = useState([0, 300]);
    const [selectedColors, setSelectedColors] = useState([]);
    const [minRating, setMinRating] = useState(0);
    const [sortBy, setSortBy] = useState("latest");

    const categories = ["Electronics", "Fashion", "Home", "Accessories"];
    const colors = ["Black", "White", "Red", "Blue", "Silver", "Gold", "Gray"];

    // === Toggle Functions ===
    const toggleCategory = (cat) => {
        setSelectedCategories(prev =>
            prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
        );
    };

    const toggleColor = (color) => {
        setSelectedColors(prev =>
            prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
        );
    };

    // === Filtered & Sorted Products ===
    const filteredProducts = useMemo(() => {
        let filtered = allProducts;

        // Category
        if (selectedCategories.length > 0) {
            filtered = filtered.filter(p => selectedCategories.includes(p.category));
        }

        // Price
        filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

        // Color
        if (selectedColors.length > 0) {
            filtered = filtered.filter(p => selectedColors.includes(p.color));
        }

        // Rating
        if (minRating > 0) {
            filtered = filtered.filter(p => p.rating >= minRating);
        }

        // Sorting
        const sorted = [...filtered];
        switch (sortBy) {
            case "latest":
                return sorted.sort((a, b) => b.id - a.id);
            case "price-low":
                return sorted.sort((a, b) => a.price - b.price);
            case "price-high":
                return sorted.sort((a, b) => b.price - a.price);
            case "rating":
                return sorted.sort((a, b) => b.rating - a.rating);
            default:
                return sorted;
        }
    }, [selectedCategories, priceRange, selectedColors, minRating, sortBy]);

    // === Clear All Filters ===
    const clearFilters = () => {
        setSelectedCategories([]);
        setPriceRange([0, 300]);
        setSelectedColors([]);
        setMinRating(0);
        setSortBy("latest");
    };

    const renderStars = (rating, interactive = false, onClick = null) => {
        return Array.from({ length: 5 }, (_, i) => {
            const starValue = i + 1;
            const isFilled = interactive ? starValue <= minRating : rating >= starValue;
            const isHalf = interactive ? false : rating > i && rating < starValue;

            return (
                <button
                    key={i}
                    onClick={() => interactive && onClick(starValue)}
                    className={interactive ? "cursor-pointer" : ""}
                >
                    {isHalf ? (
                        <div className="relative">
                            <FaRegStar className="w-5 h-5 text-gray-300" />
                            <div className="absolute inset-0 overflow-hidden w-1/2">
                                <FaStar className="w-5 h-5 text-yellow-400" />
                            </div>
                        </div>
                    ) : isFilled ? (
                        <FaStar className="w-5 h-5 text-yellow-400" />
                    ) : (
                        <FaRegStar className="w-5 h-5 text-gray-300" />
                    )}
                </button>
            );
        });
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Filters Sidebar */}
                    <aside className="lg:w-64">
                        <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-semibold">Filters</h2>
                                <button onClick={clearFilters} className="text-sm text-blue-600 hover:underline">
                                    Clear All
                                </button>
                            </div>

                            {/* Category */}
                            <div className="mb-8">
                                <h3 className="font-medium text-gray-900 mb-3">Category</h3>
                                <div className="space-y-2">
                                    {categories.map(cat => (
                                        <label key={cat} className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={selectedCategories.includes(cat)}
                                                onChange={() => toggleCategory(cat)}
                                                className="w-4 h-4 text-blue-600 rounded border-gray-300"
                                            />
                                            <span className="ml-3 text-sm text-gray-700">{cat}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Price Range */}
                            <div className="mb-8">
                                <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
                                <input
                                    type="range"
                                    min="0"
                                    max="300"
                                    value={priceRange[1]}
                                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                />
                                <div className="flex justify-between text-sm text-gray-600 mt-2">
                                    <span>${priceRange[0]}</span>
                                    <span>${priceRange[1]}</span>
                                </div>
                            </div>

                            {/* Color */}
                            <div className="mb-8">
                                <h3 className="font-medium text-gray-900 mb-3">Color</h3>
                                <div className="grid grid-cols-4 gap-3">
                                    {colors.map(color => (
                                        <button
                                            key={color}
                                            onClick={() => toggleColor(color)}
                                            className={`w-10 h-10 rounded-full border-2 transition-all ${selectedColors.includes(color)
                                                ? "border-blue-600 ring-4 ring-blue-200"
                                                : "border-gray-300"
                                                }`}
                                            style={{ backgroundColor: color.toLowerCase() }}
                                            aria-label={color}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Customer Rating */}
                            <div className="mb-8">
                                <h3 className="font-medium text-gray-900 mb-3">Minimum Rating</h3>
                                <div className="flex gap-1">
                                    {[4, 3, 2, 1].map(val => (
                                        <button
                                            key={val}
                                            onClick={() => setMinRating(minRating === val ? 0 : val)}
                                            className="flex items-center gap-1 hover:bg-gray-100 px-2 py-1 rounded"
                                        >
                                            {renderStars(val, true, () => setMinRating(minRating === val ? 0 : val))}
                                            <span className="text-sm text-gray-600">& up</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Sort By */}
                            <div>
                                <h3 className="font-medium text-gray-900 mb-3">Sort By</h3>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="latest">Latest</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="rating">Highest Rated</option>
                                </select>
                            </div>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <main className="flex-1">
                        <div className="mb-4 text-sm text-gray-600">
                            Showing {filteredProducts.length} of {allProducts.length} products
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredProducts.map((product) => (
                                <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden group hover:shadow-lg transition">
                                    <div className="relative aspect-square bg-gray-100">
                                        <div className="w-full h-full bg-gray-200 border-2 border-dashed border-gray-300" />
                                        {product.isNew && (
                                            <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                                                New Arrival
                                            </span>
                                        )}
                                        <button className="absolute inset-x-0 bottom-4 flex justify-center opacity-0 group-hover:opacity-100 transition translate-y-4 group-hover:translate-y-0">
                                            <div className="bg-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2">
                                                <FaShoppingCart className="w-5 h-5" />
                                                <span>Add to Cart</span>
                                            </div>
                                        </button>
                                    </div>

                                    <div className="p-4">
                                        <h3 className="text-sm font-medium text-gray-900 mb-1">{product.name}</h3>
                                        <p className="text-xl font-bold text-gray-900 mb-2">${product.price.toFixed(2)}</p>
                                        <div className="flex items-center gap-1">
                                            {renderStars(product.rating)}
                                            <span className="text-sm text-gray-500 ml-2">({product.reviews})</span>
                                        </div>
                                        <button className="mt-4 w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                                            <FaShoppingCart /> Add to Cart
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default page;