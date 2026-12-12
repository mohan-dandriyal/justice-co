import { Star } from "lucide-react";

export function StarRating({ rating, label }: { rating: number; label: string }) {
  return (
    <span className="star-rating" role="img" aria-label={`${rating} ${label}`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={20}
          strokeWidth={1.5}
          className={index < rating ? "is-filled" : ""}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}
