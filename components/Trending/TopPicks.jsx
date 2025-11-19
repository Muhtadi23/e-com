import ProductCardOne from "../ProductCard/ProductCardOne"


export default function TopPicksSectionOne() {
    const products = [
        {
            id: 1,
            image: '/smartwatch-with-black-band.jpg',
            name: 'Smartwatch Pro X',
            rating: 5,
            reviews: 128,
            price: 199.99,
            originalPrice: 249.99,
        },
        {
            id: 2,
            image: '/black-noise-cancelling-headphones.jpg',
            name: 'Noise-Cancelling Headphones',
            rating: 4,
            reviews: 89,
            price: 149.99,
            originalPrice: 199.99,
        },
        {
            id: 3,
            image: '/minimalist-desk-lamp-with-metal-base.jpg',
            name: 'Minimalist Desk Lamp',
            rating: 5,
            reviews: 245,
            price: 79.50,
        },
        {
            id: 4,
            image: '/portable-wireless-bluetooth-speaker-gold.jpg',
            name: 'Portable Bluetooth Speaker',
            rating: 5,
            reviews: 312,
            price: 89.99,
        },
        {
            id: 5,
            image: '/professional-coffee-maker-machine.jpg',
            name: 'Premium Coffee Maker',
            rating: 5,
            reviews: 156,
            price: 249.99,
        },
        {
            id: 6,
            image: '/ergonomic-black-office-chair.jpg',
            name: 'Ergonomic Office Chair',
            rating: 4,
            reviews: 203,
            price: 349.99,
        },
        {
            id: 7,
            image: '/stylish-brown-leather-backpack.jpg',
            name: 'Stylish Leather Backpack',
            rating: 5,
            reviews: 178,
            price: 129.99,
        },
        {
            id: 8,
            image: '/modern-white-ceramic-dishware-set.jpg',
            name: 'Modern Dinnerware Set',
            rating: 5,
            reviews: 94,
            price: 89.99,
        },
    ]

    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                    Our Top Picks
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
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
