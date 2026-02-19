"use client";

import GlassPanel from "@/components/ui/GlassPanel";
import Badge from "@/components/ui/Badge";
import VehicleGrid from "@/components/VehicleGrid";
import ControlBar from "@/components/ControlBar";
import { Category, Vehicle } from "@/data/vehicles";

interface MainContentProps {
  activeCategory: Category;
  vehicles: Vehicle[];
}

export default function MainContent({ activeCategory, vehicles }: MainContentProps) {
  return (
    <div className="flex-1 flex flex-col gap-4 min-w-0 min-h-0">
      {/* Header */}
      <GlassPanel className="p-4 sm:p-6 flex justify-between items-center shrink-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-widest uppercase">
            Car on Demand
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm tracking-wider mt-1">
            {activeCategory}
          </p>
        </div>
        <Badge variant="alert" className="w-7 h-7 sm:w-8 sm:h-8" />
      </GlassPanel>

      {/* Vehicle Grid */}
      <VehicleGrid vehicles={vehicles} />

      {/* Control Bar */}
      <ControlBar />
    </div>
  );
}
