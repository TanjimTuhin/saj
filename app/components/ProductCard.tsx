import { Star } from "lucide-react";
import Image from "next/image";

interface ProductCardProps {
  image: string;
  brand: string;
  title: string;
  rating: number;
  reviewCount: number;
  price: number;
  originalPrice?: number;
  badge?: "SALE" | "NEW" | string;
}

export default function ProductCard({ image, brand, title, rating, reviewCount, price, originalPrice, badge }: ProductCardProps) {
  return (
    <div className="bg-white group relative border border-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
      {/* Badge */}
      {badge && (
        <span className="absolute top-2 left-2 z-10 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm">
          {badge}
        </span>
      )}

      {/* Image */}
      <div className="aspect-[4/5] relative bg-gray-50">
        <Image 
            src={image} 
            alt={title} 
            fill 
            className="object-cover group-hover:scale-105 transition-transform duration-500" 
            sizes="(max-width: 768px) 50vw, 20vw"
        />
      </div>

      {/* Details */}
      <div className="p-3 flex-grow flex flex-col">
        <div className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">{brand}</div>
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 min-h-[40px] mb-1 leading-tight">
          {title}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2 mt-auto">
            <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < Math.floor(rating) ? "fill-current" : "text-gray-200"}`} />
                ))}
            </div>
            <span className="text-xs text-gray-400">({reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
            <span className="text-primary font-bold text-base">৳{price}</span>
            {originalPrice && (
                <span className="text-gray-400 text-xs line-through">৳{originalPrice}</span>
            )}
        </div>
      </div>

      {/* Add to Bag Button */}
      <button className="w-full bg-white text-primary border-t border-primary/20 py-2.5 text-sm font-semibold hover:bg-primary hover:text-white transition-colors uppercase tracking-wide">
        Add to Bag
      </button>
    </div>
  );
}
