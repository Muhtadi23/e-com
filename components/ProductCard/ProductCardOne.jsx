import { Star, ShoppingCart } from 'lucide-react';
import Image from 'next/image';

export default function ProductCardOne({
    image,
    name,
    rating,
    reviews,
    price,
    originalPrice,
    badge,
}) {
    return (
        <div className="bg-white rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
            {/* Image Container */}
            <div className="relative overflow-hidden bg-gray-50 aspect-square">
                <Image
                    src={image ||"placeholder.svg"}
                    alt={name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    placeholder="blur"
                    blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNkOWQ5ZDkiLz48cmVjdCB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIGZpbGw9IiNlZWVlZWUiLz48L3BhdHRlcm4+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg=="
                />
                {badge && (
                    <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
                        {badge}
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-4 space-y-2">
                <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 leading-tight">
                    {name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1.5">
                    <div className="flex">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`w-4 h-4 ${i < Math.floor(rating)
                                        ? 'fill-yellow-400 text-yellow-400'
                                        : 'text-gray-300'
                                    }`}
                            />
                        ))}
                    </div>
                    <span className="text-xs text-gray-500">({reviews})</span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold text-gray-900">
                        ${price.toFixed(2)}
                    </span>
                    {originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                            ${originalPrice.toFixed(2)}
                        </span>
                    )}
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium h-9 rounded-md flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer">
                        <ShoppingCart className="w-4 h-4" />
                        Add to Cart
                    </button>
                    <button className="flex-1 border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm font-medium h-9 rounded-md transition-colors cursor-pointer">
                        View
                    </button>
                </div>
            </div>
        </div>
    );
}