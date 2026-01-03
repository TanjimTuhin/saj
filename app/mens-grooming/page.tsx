import ProductCard from "../components/ProductCard";
import { products, categories } from "../lib/data";

export default function MensGroomingPage() {
  const mensProducts = products.filter(p => p.category === "mens-grooming");
  const categoryInfo = categories.find(c => c.slug === "mens-grooming");

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center gap-6 mb-12 bg-gray-100 p-8 rounded-2xl">
        <div className="flex-1">
            <h1 className="text-4xl font-bold font-serif text-gray-900 mb-4">Mens Grooming</h1>
            <p className="text-gray-600 mb-6">Designed for him. Face wash, beard care, shaving essentials, and fragrances.</p>
            <div className="flex gap-3 flex-wrap">
                {["Face", "Beard", "Body", "Fragrance"].map(sub => (
                    <span key={sub} className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm border border-gray-100">
                        {sub}
                    </span>
                ))}
            </div>
        </div>
        <div className="w-full md:w-1/3 aspect-video relative rounded-xl overflow-hidden shadow-md">
            <img 
                src={categoryInfo?.image} 
                alt="Men's Grooming" 
                className="object-cover w-full h-full"
            />
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {mensProducts.map((product) => (
          <div key={product.id}>
             <ProductCard 
                image={product.image}
                brand={product.brand}
                title={product.title}
                rating={product.rating}
                reviewCount={product.reviews}
                price={product.price}
                originalPrice={product.originalPrice}
                badge={product.badge}
             />
          </div>
        ))}
      </div>
    </div>
  );
}
