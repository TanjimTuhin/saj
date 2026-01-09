"use client";

import { useState } from "react";
import { Star } from "lucide-react";

interface ReviewFormProps {
    onSubmit: (rating: number, comment: string) => void;
}

export default function ReviewForm({ onSubmit }: ReviewFormProps) {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (rating === 0) return;
        onSubmit(rating, comment);
        setComment("");
        setRating(0);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg space-y-4">
            <h4 className="font-bold text-sm">Write a Review</h4>

            {/* Rating Input */}
            <div>
                <label className="block text-xs font-semibold uppercase text-gray-500 mb-1">Rating</label>
                <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            className="focus:outline-none transition-transform hover:scale-110"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                        >
                            <Star
                                className={`w-6 h-6 ${star <= (hoverRating || rating)
                                        ? "fill-yellow-400 text-yellow-400"
                                        : "text-gray-300"
                                    }`}
                            />
                        </button>
                    ))}
                </div>
            </div>

            {/* Comment Input */}
            <div>
                <label className="block text-xs font-semibold uppercase text-gray-500 mb-1">Review</label>
                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary min-h-[100px]"
                    placeholder="Share your experience..."
                    required
                />
            </div>

            <button
                type="submit"
                className="bg-black text-white px-6 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
            >
                Submit Review
            </button>
        </form>
    );
}
