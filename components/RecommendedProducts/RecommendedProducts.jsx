// components/RecommendedProducts.jsx
import Image from 'next/image';
import { FaArrowRight } from 'react-icons/fa';

const recommendedProducts = [
    {
        id: 1,
        name: "Aether Sport Band",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=600&fit=crop",
    },
    {
        id: 2,
        name: "Aether Leather Strap",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=600&fit=crop",
    },
    {
        id: 3,
        name: "Aether Charging Dock",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1587831990711-23d8de2b7142?w=600&h=600&fit=crop",
    },
    {
        id: 4,
        name: "Aether Pro Lite",
        price: 299.99,
        image: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=600&h=600&fit=crop",
    },
    {
        id: 5,
        name: "Aether Adventure Edition",
        price: 449.99,
        image: "https://images.unsplash.com/photo-1503327433568-5e9c13c9f9d9?w=600&h=600&fit=crop",
    },
    {
        id: 6,
        name: "Aether Classic",
        price: 349.99,
        image: "https://images.unsplash.com/photo-1523177578-4d7e3c837b57?w=600&h=600&fit=crop",
    },
];

export default function RecommendedProducts() {
    return (
        <section className="py-16 bg-white rounded-2xl my-12 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                    Recommended Products
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">

                    {recommendedProducts.map((product) => (
                        <div
                            key={product.id}
                            className="group cursor-pointer flex flex-col h-full" // h-full = equal height
                        >
                            {/* Fixed-ratio image */}
                            <div className="mb-5 overflow-hidden rounded-xl border border-gray-100 hover:border-gray-300 transition-all duration-300">
                                <div className="relative w-full aspect-[4/3]">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                    />
                                </div>
                            </div>

                            {/* Text + Button area - grows equally */}
                            <div className="flex-1 flex flex-col justify-between text-left">
                                <div className="space-y-1">
                                    <h3 className="text-sm font-medium text-gray-900 line-clamp-2 leading-tight">
                                        {product.name}
                                    </h3>
                                    <p className="text-lg font-semibold text-blue-600">
                                        ${product.price.toFixed(2)}
                                    </p>
                                </div>

                                {/* Button stays at the bottom, NOT full width */}
                                <div className="mt-4">
                                    <button className="text-xs font-medium text-gray-600 border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50 hover:border-gray-400 transition-all">
                                        View Product
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}