'use client'

import TrendingDealCard from "./TrendingDealsCard"

export default function TrendingDealsSectionTwo() {
    const deals = [
        {
            id: 1,
            image: '/smart-home-bundle-display.jpg',
            name: 'Smart Home Bundle',
            price: 399.00,
            originalPrice: 599.00,
            timeLeft: '2 days 14 hours',
            badge: 'Sale',
        },
        {
            id: 2,
            image: '/fitness-tracker-watch-beach.jpg',
            name: 'Fitness Tracker Sale',
            price: 189.99,
            originalPrice: 299.99,
            timeLeft: '1 day 8 hours',
            badge: 'Sale',
        },
        {
            id: 3,
            image: '/gaming-neon-lights-monitor.jpg',
            name: 'Gaming Monitor Discount',
            price: 1199.00,
            originalPrice: 1499.00,
            timeLeft: '3 days 5 hours',
            badge: 'Sale',
        },
    ]

    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-center text-foreground mb-12">
                    Trending Deals
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {deals.map((deal) => (
                        <TrendingDealCard
                            key={deal.id}
                            image={deal.image}
                            name={deal.name}
                            price={deal.price}
                            originalPrice={deal.originalPrice}
                            timeLeft={deal.timeLeft}
                            badge={deal.badge}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
