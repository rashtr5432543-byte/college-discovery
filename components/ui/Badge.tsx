import type { CollegeType } from "@/types";

interface BadgeProps {
  type: CollegeType;
  className?: string;
}

const badgeColors: Record<CollegeType, string> = {
  IIT: "bg-red-600",
  NIT: "bg-blue-600",
  IIIT: "bg-purple-600",
  PRIVATE: "bg-green-600",
  DEEMED: "bg-orange-600",
};

export default function Badge({ type, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center text-white rounded-full px-2 py-1 text-xs font-bold ${badgeColors[type]} ${className}`}
    >
      {type}
    </span>
  );
}
