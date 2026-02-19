import {
  Truck,
  Trash2,
  Tv2,
  Container,
  Ambulance,
  Flame,
  Bike,
  Wind,
  Car,
  Zap,
  Gauge,
  DollarSign,
  Trophy,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface VehicleIconProps {
  vehicleId: string;
  colorClass: string;
}

const iconMap: Record<string, React.ElementType> = {
  flatbed:   Truck,
  garbage:   Trash2,
  wkztv:     Tv2,
  cement:    Container,
  ambulance: Ambulance,
  firetruck: Flame,
  sportbike: Bike,
  chopper:   Wind,
  muscle1:   Car,
  muscle2:   Car,
  sport1:    Zap,
  sport2:    Zap,
  truck1:    Truck,
  truck2:    Truck,
  budget1:   DollarSign,
  budget2:   DollarSign,
  perf1:     Gauge,
  perf2:     Trophy,
};

export default function VehicleIcon({ vehicleId, colorClass }: VehicleIconProps) {
  const Icon = iconMap[vehicleId] ?? Car;
  return (
    <Icon className={cn("w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32", colorClass)} strokeWidth={1} />
  );
}
