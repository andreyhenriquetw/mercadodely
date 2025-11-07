import { Category } from "@/types/product";
import { Button } from "@/components/ui/button";
import { Grid3x3, HelpCircle, Package, Wine } from "lucide-react";

interface CategoryFilterProps {
  selected: Category;
  onChange: (category: Category) => void;
}

const categories: { value: Category; label: string; icon: React.ReactNode }[] = [
  { value: "Todos", label: "Todos", icon: <Grid3x3 className="h-5 w-5" /> },
  { value: "Hortifruti", label: "Hortifruti", icon: <Package className="h-5 w-5" /> },
  { value: "Açougue", label: "Açougue", icon: <HelpCircle className="h-5 w-5" /> },
  { value: "Bebidas", label: "Bebidas", icon: <Wine className="h-5 w-5" /> },
];

const CategoryFilter = ({ selected, onChange }: CategoryFilterProps) => {
  return (
    <div className="flex gap-3 px-4 pb-4 overflow-x-auto">
      {categories.map((category) => (
        <Button
          key={category.value}
          variant={selected === category.value ? "default" : "secondary"}
          onClick={() => onChange(category.value)}
          className="flex-shrink-0 flex flex-col items-center gap-1 h-auto py-3 px-4"
        >
          {category.icon}
          <span className="text-xs">{category.label}</span>
        </Button>
      ))}
    </div>
  );
};

export default CategoryFilter;
