export type Category = "Heavy" | "Motorcycle" | "Muscle" | "Sport" | "Truck" | "Budget" | "Performance";

export interface Vehicle {
  id: string;
  name: string;
  locked: boolean;
  iconColor: string;
  category: Category;
}

export const categories: { label: Category; showIcon: boolean }[] = [
  { label: "Heavy", showIcon: true },
  { label: "Motorcycle", showIcon: true },
  { label: "Muscle", showIcon: true },
  { label: "Sport", showIcon: true },
  { label: "Truck", showIcon: true },
  { label: "Budget", showIcon: false },
  { label: "Performance", showIcon: false },
];

export const vehicles: Vehicle[] = [
  { id: "flatbed", name: "Flatbed Truck", locked: false, iconColor: "text-gray-300", category: "Heavy" },
  { id: "garbage", name: "Garbage Truck", locked: false, iconColor: "text-teal-400", category: "Heavy" },
  { id: "wkztv", name: "WKZ-TV Truck", locked: true, iconColor: "text-red-500/50", category: "Heavy" },
  { id: "cement", name: "Cement Truck", locked: true, iconColor: "text-gray-500/50", category: "Heavy" },
  { id: "ambulance", name: "Ambulance", locked: true, iconColor: "text-red-400/50", category: "Heavy" },
  { id: "firetruck", name: "Fire Truck", locked: true, iconColor: "text-red-600/50", category: "Heavy" },
  { id: "sportbike", name: "Sport Bike", locked: false, iconColor: "text-blue-400", category: "Motorcycle" },
  { id: "chopper", name: "Chopper", locked: true, iconColor: "text-orange-400/50", category: "Motorcycle" },
  { id: "muscle1", name: "Stallion", locked: false, iconColor: "text-yellow-400", category: "Muscle" },
  { id: "muscle2", name: "Vigero", locked: true, iconColor: "text-red-400/50", category: "Muscle" },
  { id: "sport1", name: "Comet", locked: false, iconColor: "text-blue-300", category: "Sport" },
  { id: "sport2", name: "Elegy", locked: true, iconColor: "text-purple-400/50", category: "Sport" },
  { id: "truck1", name: "Pickup", locked: false, iconColor: "text-green-400", category: "Truck" },
  { id: "truck2", name: "Bobcat", locked: true, iconColor: "text-yellow-500/50", category: "Truck" },
  { id: "budget1", name: "Blista", locked: false, iconColor: "text-gray-400", category: "Budget" },
  { id: "budget2", name: "Issi", locked: true, iconColor: "text-gray-500/50", category: "Budget" },
  { id: "perf1", name: "Turismo", locked: false, iconColor: "text-red-400", category: "Performance" },
  { id: "perf2", name: "Infernus", locked: true, iconColor: "text-orange-500/50", category: "Performance" },
];
