import { Info, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "info" | "alert";
  className?: string;
}

export default function Badge({ variant = "info", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "w-5 h-5 rounded-full flex items-center justify-center",
        variant === "info" && "bg-blue-500/20 border border-blue-400 text-blue-300",
        variant === "alert" && "bg-blue-500/20 border border-blue-400 text-blue-300 animate-pulse-slow",
        className
      )}
    >
      {variant === "info"
        ? <Info className="w-3 h-3" />
        : <AlertCircle className="w-3 h-3" />
      }
    </span>
  );
}
