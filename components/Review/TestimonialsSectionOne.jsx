import { Star } from 'lucide-react';
import Image from 'next/image';

// Optional: Import local placeholder if needed
// import placeholder from '@/public/placeholder.svg';

const testimonials = [
    {
        id: 1,
        name: 'Sarah Johnson',
        role: 'Tech Enthusiast',
        image: '/professional-woman-portrait.png',
        text: 'CommerceConnect has completely transformed how I shop online. Their product selection is amazing and checkout is a breeze.',
        rating: 5,
    },
    {
        id: 2,
        name: 'Michael Chen',
        role: 'Furniture Worker',
        image: '/professional-man-portrait.png',
        text: 'I found exactly what I needed for my home office. Fast shipping and excellent customer service!',
        rating: 5,
    },
    {
        id: 3,
        name: 'Emma Williams',
        role: 'Fashion Blogger',
        image: '/professional-woman-portrait.png',
        text: 'The quality of products is superb and the prices are very competitive. Highly recommended!',
        rating: 5,
    },
    {
        id: 4,
        name: 'James Martinez',
        role: 'Small Business Owner',
        image: '/professional-man-portrait.png',
        text: 'A fantastic shopping experience from start to finish. The website is intuitive and products are delivered quickly.',
        rating: 5,
    },
    {
        id: 5,
        name: 'Lisa Anderson',
        role: 'Home Owner',
        image: '/professional-woman-portrait.png',
        text: 'Love the variety and the regular deals! CommerceConnect is now my go-to shopping destination.',
        rating: 5,
    },
];

export default function TestimonialsSectionOne() {
    return (
        <section className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        What Our Customers Say
                    </h2>
                    <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
                        Real stories from real people who love shopping with us.
                    </p>
                </div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 group"
                        >
                            {/* Rating Stars */}
                            <div className="flex gap-0.5 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-4 h-4 md:w-5 md:h-5 transition-colors ${i < testimonial.rating
                                                ? 'fill-yellow-400 text-yellow-400'
                                                : 'fill-gray-200 text-gray-200'
                                            }`}
                                    />
                                ))}
                            </div>

                            {/* Testimonial Text */}
                            <blockquote className="text-gray-700 text-sm md:text-base leading-relaxed mb-5 line-clamp-3">
                                "{testimonial.text}"
                            </blockquote>

                            {/* Author Info */}
                            <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                                <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-white ring-offset-2 group-hover:ring-blue-100 transition-all">
                                    <Image
                                        src={testimonial.image || '/placeholder.svg'}
                                        alt={`${testimonial.name}'s profile picture`}
                                        fill
                                        className="object-cover"
                                        sizes="48px"
                                    // Optional: Add blur placeholder if image is local
                                    // placeholder="blur"
                                    // blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/OhPZwAJgQNY+lQAAFi7AAAAAElFTkSuQmCC"
                                    />
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900 text-sm">
                                        {testimonial.name}
                                    </p>
                                    <p className="text-xs text-gray-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Optional: Trust Indicators */}
                <div className="mt-12 text-center">
                    <p className="text-sm text-gray-500">
                        Over <span className="font-bold text-gray-700">10,000+</span> happy customers and counting
                    </p>
                </div>
            </div>
        </section>
    );
}