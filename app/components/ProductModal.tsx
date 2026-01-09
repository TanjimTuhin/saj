"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, Minus, Plus, Heart, Share2 } from "lucide-react";
import { Product, Review } from "../lib/data";
import { useCart } from "../context/CartContext";
import RatingStars from "./RatingStars";
import ReviewList from "./ReviewList";
import ReviewForm from "./ReviewForm";

interface ProductModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();
    const [localReviews, setLocalReviews] = useState<Review[]>([]);

    useEffect(() => {
        if (product) {
            setQuantity(1);
            setLocalReviews(product.reviewsList || []);
        }
    }, [product]);

    if (!isOpen || !product) return null;

    const handleAddToCart = () => {
        addToCart(product, quantity);
        onClose();
    };

    const handleReviewSubmit = (rating: number, comment: string) => {
        const newReview: Review = {
            id: Date.now().toString(),
            user: "You",
            rating,
            comment,
            date: "Just now",
            verified: true
        };
        setLocalReviews([newReview, ...localReviews]);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto z-10 relative shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-20 p-2 bg-white/80 rounded-full hover:bg-gray-100 transition-colors"
                >
                    <X className="w-5 h-5 text-gray-500" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2">

                    {/* 1. Image Section (Top on Mobile, Left Top on Desktop) */}
                    <div className="relative bg-gray-50 aspect-square md:aspect-[4/5] w-full shrink-0 md:col-start-1 md:row-start-1 md:border-r border-gray-100">
                        <Image
                            src={product.image}
                            alt={product.title}
                            fill
                            className="object-cover"
                        />
                        {product.badge && (
                            <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-sm">
                                {product.badge}
                            </span>
                        )}
                    </div>

                    {/* 2. Details Section (Middle on Mobile, Right on Desktop) */}
                    <div className="p-6 md:p-8 lg:p-10 flex flex-col md:col-start-2 md:row-start-1 md:row-span-2 h-fit md:sticky md:top-0">
                        {/* Header */}
                        <div className="mb-6">
                            <span className="text-sm text-gray-500 uppercase tracking-widest font-medium mb-2 block">{product.brand}</span>
                            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-gray-900 mb-3 leading-tight">{product.title}</h2>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <RatingStars rating={product.rating} />
                                    <span className="text-sm font-medium text-gray-700">
                                        {product.rating}
                                    </span>
                                </div>
                                {product.verified && (
                                    <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">Verified Product</span>
                                )}
                            </div>
                        </div>

                        {/* Price */}
                        <div className="flex items-baseline gap-3 mb-8 pb-8 border-b border-gray-100">
                            <span className="text-4xl font-bold text-primary">৳{product.price}</span>
                            {product.originalPrice && (
                                <span className="text-xl text-gray-400 line-through">৳{product.originalPrice}</span>
                            )}
                            {product.originalPrice && (
                                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                                </span>
                            )}
                        </div>

                        {/* Description */}
                        <div className="mb-8">
                            <h4 className="font-bold text-sm mb-3 text-gray-900">Description</h4>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {product.description || "Experience authentic beauty with this premium product. Carefully formulated to deliver the best results for your skin and style. Made with high-quality ingredients ensuring safety and effectiveness."}
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="space-y-6 mt-auto">
                            <div>
                                <h4 className="font-bold text-sm mb-3 text-gray-900">Quantity</h4>
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center border border-gray-200 rounded-lg h-12 w-32 bg-gray-50">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="w-10 h-full flex items-center justify-center hover:bg-gray-100 text-gray-600 rounded-l-lg transition-colors"
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="flex-1 text-center font-bold text-gray-900">{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(quantity + 1)}
                                            className="w-10 h-full flex items-center justify-center hover:bg-gray-100 text-gray-600 rounded-r-lg transition-colors"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <button className="h-12 w-12 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-400 hover:text-red-500 transition-colors">
                                        <Heart className="w-5 h-5" />
                                    </button>
                                    <button className="h-12 w-12 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors">
                                        <Share2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 pt-4">
                                <button
                                    onClick={handleAddToCart}
                                    className="h-14 bg-white border-2 border-black text-black font-bold rounded-xl hover:bg-black hover:text-white transition-all uppercase tracking-wide text-sm"
                                >
                                    Add to Bag
                                </button>
                                <button className="h-14 bg-primary text-white font-bold rounded-xl hover:opacity-90 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-primary/30 uppercase tracking-wide text-sm">
                                    Buy Now
                                </button>
                            </div>

                            <p className="text-center text-xs text-gray-400 mt-4">
                                Secure checkout • {product.brand || "Authentic"} Guarantee
                            </p>
                        </div>
                    </div>

                    {/* 3. Reviews Section (Bottom on Mobile, Scrollable below image on Desktop) */}
                    <div className="p-6 md:p-8 bg-gray-50/30 border-t md:border-t-0 md:border-r border-gray-100 md:col-start-1 md:row-start-2">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-playfair font-bold text-xl">Customer Reviews</h3>
                            <span className="text-xs text-gray-500">{localReviews.length} Reviews</span>
                        </div>

                        <div className="bg-white rounded-xl p-5 mb-8 border border-gray-100 shadow-sm">
                            <ReviewForm onSubmit={handleReviewSubmit} />
                        </div>

                        <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                            {localReviews.length > 0 ? (
                                <ReviewList reviews={localReviews} />
                            ) : (
                                <p className="text-gray-500 text-center py-4 text-sm">No reviews yet. Be the first to review!</p>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
