import { X } from "lucide-react";

export default function LockOverlay() {
  return (
    <div className="absolute inset-0 flex items-center justify-center z-10">
      <div className="w-16 h-16 rounded-full bg-black/80 border-4 border-red-500/80 flex items-center justify-center">
        <X className="w-8 h-8 text-red-500" strokeWidth={3} />
      </div>
    </div>
  );
}
