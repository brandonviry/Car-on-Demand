"use client";

import GlassPanel from "@/components/ui/GlassPanel";
import VehicleCard from "@/components/VehicleCard";
import { Vehicle } from "@/data/vehicles";

interface VehicleGridProps {
  vehicles: Vehicle[];
}

export default function VehicleGrid({ vehicles }: VehicleGridProps) {
  return (
    <GlassPanel className="flex-1 p-4 sm:p-6 grid-pattern overflow-y-auto">
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {vehicles.map((vehicle) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} />
        ))}
      </div>
    </GlassPanel>
  );
}
