"use client";

import { useState } from "react";
import { Car } from "lucide-react";
import Sidebar from "@/layout/Sidebar";
import MainContent from "@/layout/MainContent";
import CategoryList from "@/components/CategoryList";
import GlassPanel from "@/components/ui/GlassPanel";
import { Category, vehicles } from "@/data/vehicles";

function SidebarMobile({
  balance,
  activeCategory,
  onCategorySelect,
}: {
  balance: number;
  activeCategory: Category;
  onCategorySelect: (c: Category) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <GlassPanel className="p-3 flex flex-row items-center gap-3">
        <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center border-2 border-white/20 relative shrink-0">
          <Car className="w-5 h-5 text-white" />
        </div>
        <div className="text-white text-lg font-bold tracking-wider">
          ${balance.toLocaleString()}
        </div>
      </GlassPanel>
      <GlassPanel className="p-2">
        <CategoryList activeCategory={activeCategory} onSelect={onCategorySelect} />
      </GlassPanel>
    </div>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("Heavy");

  const filteredVehicles = vehicles.filter((v) => v.category === activeCategory);

  return (
    <main
      className="min-h-screen w-full flex items-center justify-center p-3 sm:p-4 md:p-6 lg:p-8"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=1920&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        fontFamily: "var(--font-rajdhani), sans-serif",
      }}
    >
      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-3 sm:gap-4 md:h-[90vh]">

        {/* Sidebar */}
        <div className="md:w-56 lg:w-64 shrink-0 md:flex md:flex-col md:h-full md:gap-4">
          <div className="hidden sm:flex sm:flex-col sm:h-full sm:gap-4">
            <Sidebar
              balance={1137}
              activeCategory={activeCategory}
              onCategorySelect={setActiveCategory}
            />
          </div>
          <div className="sm:hidden">
            <SidebarMobile
              balance={1137}
              activeCategory={activeCategory}
              onCategorySelect={setActiveCategory}
            />
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col gap-3 sm:gap-4 min-w-0 md:h-full md:overflow-hidden">
          <MainContent
            activeCategory={activeCategory}
            vehicles={filteredVehicles}
          />
        </div>
      </div>
    </main>
  );
}
