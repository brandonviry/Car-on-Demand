"use client";

import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface CategoryButtonProps {
  label: string;
  active?: boolean;
  showIcon?: boolean;
  onClick?: () => void;
}

export default function CategoryButton({
  label,
  active = false,
  showIcon = false,
  onClick,
}: CategoryButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "category-btn w-full text-left py-3 px-4 font-semibold tracking-wide flex items-center gap-2 transition-colors",
        active ? "active text-white" : "text-white/70 hover:text-white"
      )}
    >
      {showIcon && (
        <Info className="w-4 h-4 shrink-0 opacity-50" />
      )}
      {label}
    </button>
  );
}
