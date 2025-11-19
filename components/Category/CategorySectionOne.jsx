import React from 'react';
import { Monitor, Shirt, Home, BookOpen, Bike } from 'lucide-react'

const CategorySectionOne = () => {
    const categories = [
        { name: 'Electronics', icon: Monitor },
        { name: 'Apparel', icon: Shirt },
        { name: 'Home & Garden', icon: Home },
        { name: 'Books', icon: BookOpen },
        { name: 'Sports', icon: Bike },
    ]

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                    Shop by Category
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                    {categories.map((category) => {
                        const Icon = category.icon
                        return (
                            <button
                                key={category.name}
                                className="flex flex-col items-center gap-3 p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
                            >
                                <Icon className="w-8 h-8 text-blue-500 group-hover:scale-110 transition-transform" />
                                <span className="text-sm font-medium text-gray-900">{category.name}</span>
                            </button>
                        )
                    })}
                </div>
            </div>
        </section>
    );
};

export default CategorySectionOne;