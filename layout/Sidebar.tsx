"use client";

import PlayerInfo from "@/components/PlayerInfo";
import CategoryList from "@/components/CategoryList";
import { Category } from "@/data/vehicles";

interface SidebarProps {
  balance: number;
  activeCategory: Category;
  onCategorySelect: (category: Category) => void;
}

export default function Sidebar({ balance, activeCategory, onCategorySelect }: SidebarProps) {
  return (
    <aside className="flex flex-col gap-4 w-full h-full">
      <PlayerInfo balance={balance} />
      <CategoryList activeCategory={activeCategory} onSelect={onCategorySelect} />
    </aside>
  );
}
