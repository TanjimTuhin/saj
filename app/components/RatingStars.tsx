import { Star } from "lucide-react";

interface RatingStarsProps {
    rating: number;
    size?: number; // size class w-X h-X
}

export default function RatingStars({ rating, size = 4 }: RatingStarsProps) {
    return (
        <div className="flex text-yellow-400 gap-0.5">
            {[...Array(5)].map((_, i) => (
                <Star
                    key={i}
                    className={`w-${size} h-${size} ${i < Math.floor(rating) ? "fill-current" : "text-gray-200"}`}
                />
            ))}
        </div>
    );
}
