"use client";

import GlassPanel from "@/components/ui/GlassPanel";
import CategoryButton from "@/components/ui/CategoryButton";
import { categories, Category } from "@/data/vehicles";

interface CategoryListProps {
  activeCategory: Category;
  onSelect: (category: Category) => void;
}

export default function CategoryList({ activeCategory, onSelect }: CategoryListProps) {
  return (
    <GlassPanel className="p-2 flex-1 flex flex-col gap-1 overflow-y-auto">
      {categories.map((cat) => (
        <CategoryButton
          key={cat.label}
          label={cat.label}
          active={activeCategory === cat.label}
          showIcon={cat.showIcon}
          onClick={() => onSelect(cat.label)}
        />
      ))}
    </GlassPanel>
  );
}
