import { cn } from "@/lib/utils";

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
}

export default function GlassPanel({ children, className }: GlassPanelProps) {
  return (
    <div className={cn("glass-panel rounded-lg", className)}>
      {children}
    </div>
  );
}
