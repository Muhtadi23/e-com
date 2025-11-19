import Image from "next/image";

export default function HeroSection() {
    return (
        <section className="bg-gradient-to-r from-blue-50 to-blue-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    {/* Left Content */}
                    <div className="text-center md:text-left">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                            Discover the Future of Shopping
                        </h1>
                        <p className="text-gray-600 text-lg mb-6 max-w-lg mx-auto md:mx-0">
                            Find the latest in electronics, unbeatable prices, and exceptional quality products.
                        </p>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg">
                            Shop Now
                        </button>
                    </div>

                    {/* Right Image */}
                    <div className="flex justify-center md:justify-end">
                        <div className="relative w-full max-w-md h-64 md:h-80">
                            <Image
                                src="/modern-retail-store-with-electronics-and-clothing.jpg"
                                alt="Modern retail store showcasing electronics and clothing"
                                fill
                                className="rounded-lg object-cover shadow-xl"
                                sizes="(max-width: 768px) 100vw, 50vw"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}