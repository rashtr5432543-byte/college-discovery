interface StarRatingProps {
  rating: number;
  size?: "sm" | "md" | "lg";
  showNumber?: boolean;
}

const sizeClasses: Record<string, string> = {
  sm: "text-sm",
  md: "text-lg",
  lg: "text-2xl",
};

export default function StarRating({ rating, size = "md", showNumber = false }: StarRatingProps) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${sizeClasses[size]}`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.min(Math.max(rating - i + 1, 0), 1);
        const percent = fill * 100;
        return (
          <span
            key={i}
            className="leading-none"
            style={{
              background: `linear-gradient(90deg, #facc15 ${percent}%, #d1d5db ${percent}%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ★
          </span>
        );
      })}
      {showNumber && <span className="ms-1.5 text-gray-600 font-medium">{rating.toFixed(1)}</span>}
    </span>
  );
}
