import Image from 'next/image'

export default function CategorySectionTwo() {
  const categories = [
    {
      name: 'Electronics',
      image: '/electronics-headphones.jpg'
    },
    {
      name: 'Home & Garden',
      image: '/home-furniture-decor.jpg'
    },
    {
      name: 'Apparel',
      image: '/diverse-clothing-fashion.png'
    },
    {
      name: 'Books & Media',
      image: '/books-library.jpg'
    },
    {
      name: 'Beauty & Personal Care',
      image: '/beauty-skincare-products.jpg'
    },
    {
      name: 'Sports & Outdoors',
      image: '/assorted-sports-gear.png'
    },
    {
      name: 'Toys & Games',
      image: '/colorful-toys-and-games.png'
    },
    {
      name: 'Automobiles',
      image: '/car-automobile.jpg'
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-foreground mb-12">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <button
              key={category.name}
              className="relative group overflow-hidden rounded-lg aspect-square cursor-pointer"
            >
              <Image
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
              {/* Category name */}
              <span className="absolute bottom-4 left-4 text-white font-semibold text-sm">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
