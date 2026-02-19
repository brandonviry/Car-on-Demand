import { Crosshair, CircleDot } from "lucide-react";
import GlassPanel from "@/components/ui/GlassPanel";

export default function ControlBar() {
  return (
    <GlassPanel className="p-3 sm:p-4 flex justify-center items-center gap-6 sm:gap-12">
      {/* Navigate */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white/30 flex items-center justify-center shrink-0">
          <Crosshair className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </div>
        <span className="text-white font-semibold tracking-widest text-xs sm:text-sm uppercase">
          Navigate
        </span>
      </div>

      {/* Back */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="px-2 sm:px-3 py-1 rounded border-2 border-blue-400/50 bg-blue-900/30 text-blue-300 font-bold text-xs sm:text-sm shrink-0">
          ESC
        </div>
        <span className="text-white font-semibold tracking-widest text-xs sm:text-sm uppercase">
          Back
        </span>
      </div>

      {/* Select */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white/30 flex items-center justify-center shrink-0">
          <CircleDot className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </div>
        <span className="text-white font-semibold tracking-widest text-xs sm:text-sm uppercase">
          Select
        </span>
      </div>
    </GlassPanel>
  );
}
