// app/products/[id]/page.jsx
import allProducts from '@/lib/products';
import Image from 'next/image';
import { notFound } from 'next/navigation';
// import allProducts from '@/data/products';
import { FaStar, FaShoppingCart, FaHeart } from 'react-icons/fa';

export async function generateStaticParams() {
    return allProducts.map((product) => ({
        id: product.id.toString(),
    }));
}

export default function ProductDetail({ params }) {
    const product = allProducts.find(p => p.id === Number(params.id));

    if (!product) {
        notFound();
    }

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <FaStar key={i} className={`w-5 h-5 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`} />
        ));
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12">

                    {/* Image */}
                    <div className="relative aspect-square bg-white rounded-3xl overflow-hidden shadow-lg">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    {/* Details */}
                    <div className="space-y-8">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-900">{product.name}</h1>
                            <div className="flex items-center gap-4 mt-4">
                                <div className="flex">{renderStars(product.rating)}</div>
                                <span className="text-gray-600">({product.reviews} reviews)</span>
                            </div>
                        </div>

                        <div className="text-5xl font-bold text-gray-900">
                            ${product.price.toFixed(2)}
                        </div>

                        <div className="space-y-4">
                            <p className="text-gray-700">
                                Category: <span className="font-medium">{product.category}</span>
                            </p>
                            <p className="text-gray-700">
                                Color: <span className="font-medium capitalize">{product.color}</span>
                            </p>
                            {product.isNew && (
                                <span className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                                    New Arrival
                                </span>
                            )}
                        </div>

                        <div className="flex gap-4 pt-6">
                            <button className="flex-1 bg-blue-600 text-white py-5 rounded-xl font-bold text-lg hover:bg-blue-700 transition flex items-center justify-center gap-3 shadow-lg">
                                <FaShoppingCart className="w-6 h-6" />
                                Add to Cart
                            </button>
                            <button className="p-5 border border-gray-300 rounded-xl hover:bg-gray-50 transition">
                                <FaHeart className="w-6 h-6 text-gray-600" />
                            </button>
                        </div>

                        <div className="pt-8 border-t border-gray-200 text-gray-600 space-y-3">
                            <p>Free shipping on orders over $50</p>
                            <p>30-day returns guaranteed</p>
                            <p>Secure payment • Fast delivery</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}