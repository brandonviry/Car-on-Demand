import { Car, Plus } from "lucide-react";
import GlassPanel from "@/components/ui/GlassPanel";

interface PlayerInfoProps {
  balance: number;
}

export default function PlayerInfo({ balance }: PlayerInfoProps) {
  return (
    <GlassPanel className="p-5 sm:p-6 flex flex-col items-center gap-3">
      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-black rounded-full flex items-center justify-center border-2 border-white/20 relative">
        <Car className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
        <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full flex items-center justify-center">
          <Plus className="w-3 h-3 text-black" strokeWidth={3} />
        </div>
      </div>
      <div className="text-white text-xl sm:text-2xl font-bold tracking-wider">
        ${balance.toLocaleString()}
      </div>
      <div className="text-white/50 text-xs">//</div>
    </GlassPanel>
  );
}
