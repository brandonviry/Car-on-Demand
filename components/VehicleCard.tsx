"use client";

import { cn } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import LockOverlay from "@/components/ui/LockOverlay";
import VehicleIcon from "@/components/ui/VehicleIcon";
import { Vehicle } from "@/data/vehicles";

interface VehicleCardProps {
  vehicle: Vehicle;
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <div
      className={cn(
        "vehicle-card rounded-lg p-3 sm:p-4 flex flex-col relative group cursor-pointer",
        vehicle.locked && "locked"
      )}
    >
      <div className="flex justify-between items-start mb-2">
        <h3
          className={cn(
            "font-semibold text-base sm:text-lg leading-tight",
            vehicle.locked ? "text-white/60" : "text-white"
          )}
        >
          {vehicle.name}
        </h3>
        {!vehicle.locked && <Badge variant="info" />}
      </div>

      <div className="flex-1 flex items-center justify-center bg-black/40 rounded-lg overflow-hidden min-h-[100px] sm:min-h-[120px] relative">
        <VehicleIcon vehicleId={vehicle.id} colorClass={vehicle.iconColor} />
        {vehicle.locked && <LockOverlay />}
      </div>

      {!vehicle.locked && (
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/30 rounded-lg pointer-events-none transition-all" />
      )}
    </div>
  );
}
