"use client";

import { Review } from "../lib/data";
import RatingStars from "./RatingStars";
import { CheckCircle2 } from "lucide-react";

interface ReviewListProps {
    reviews: Review[];
}

export default function ReviewList({ reviews }: ReviewListProps) {
    return (
        <div className="space-y-6">
            {reviews.map((review) => (
                <div key={review.id} className="border-b last:border-b-0 pb-6 last:pb-0">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <p className="font-semibold text-sm flex items-center gap-1">
                                {review.user}
                                {review.verified && <CheckCircle2 className="w-3 h-3 text-green-500" />}
                            </p>
                            <div className="mt-1">
                                <RatingStars rating={review.rating} size={3} />
                            </div>
                        </div>
                        <span className="text-xs text-gray-500">{review.date}</span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                </div>
            ))}
        </div>
    );
}
