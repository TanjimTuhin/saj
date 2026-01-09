"use client";

import { Star, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { Product } from "../lib/data";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import ProductModal from "./ProductModal";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div
        className="bg-white group relative border border-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full cursor-pointer"
        onClick={() => setShowModal(true)}
      >
        {/* Badge */}
        {product.badge && (
          <span className="absolute top-2 left-2 z-10 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm">
            {product.badge}
          </span>
        )}

        {/* Image */}
        <div className="aspect-[4/5] relative bg-gray-50">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 50vw, 20vw"
          />
        </div>

        {/* Details */}
        <div className="p-3 flex-grow flex flex-col">
          <div className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">{product.brand}</div>
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 min-h-[40px] mb-1 leading-tight">
            {product.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2 mt-auto">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? "fill-current" : "text-gray-200"}`} />
              ))}
            </div>
            <span className="text-xs text-gray-400">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-primary font-bold text-base">৳{product.price}</span>
            {product.originalPrice && (
              <span className="text-gray-400 text-xs line-through">৳{product.originalPrice}</span>
            )}
          </div>
        </div>

        {/* Add to Bag Button */}
        <button
          onClick={(e) => {
            e.stopPropagation(); // Prevent modal opening
            addToCart(product);
          }}
          className="w-full bg-white text-primary border-t border-primary/20 py-2.5 text-sm font-semibold hover:bg-primary hover:text-white transition-colors uppercase tracking-wide flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" /> Add to Bag
        </button>
      </div>

      <ProductModal
        product={product}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
}
