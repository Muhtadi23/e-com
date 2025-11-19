import ProductCardOne from '../ProductCard/ProductCardOne'

export default function TrendingDealsSection() {
    const products = [
        {
            id: 1,
            image: '/black-gaming-console-controller.jpg',
            name: 'Next-Gen Gaming Console',
            rating: 5,
            reviews: 567,
            price: 379.99,
            originalPrice: 499.99,
            badge: 'Sale',
        },
        {
            id: 2,
            image: '/compact-black-digital-camera.jpg',
            name: 'Compact Digital Camera',
            rating: 4,
            reviews: 198,
            price: 399.99,
            originalPrice: 599.99,
            badge: 'Sale',
        },
        {
            id: 3,
            image: '/robotic-vacuum-cleaner.jpg',
            name: 'Robotic Vacuum Cleaner',
            rating: 5,
            reviews: 423,
            price: 349.99,
            originalPrice: 499.99,
            badge: 'Sale',
        },
        {
            id: 4,
            image: '/elegant-ceramic-candle-holder-set.jpg',
            name: 'Elegant Ceramic Candle Set',
            rating: 5,
            reviews: 234,
            price: 29.99,
            originalPrice: 49.99,
            badge: 'Sale',
        },
    ]

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                    Trending Deals
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <ProductCardOne
                            key={product.id}
                            image={product.image}
                            name={product.name}
                            rating={product.rating}
                            reviews={product.reviews}
                            price={product.price}
                            originalPrice={product.originalPrice}
                            badge={product.badge}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
