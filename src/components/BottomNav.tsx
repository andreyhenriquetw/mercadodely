import { Store, ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface BottomNavProps {
  activeTab: "products" | "cart";
  onTabChange: (tab: "products" | "cart") => void;
  cartItemCount: number;
}

const BottomNav = ({ activeTab, onTabChange, cartItemCount }: BottomNavProps) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
      <div className="flex">
        <button
          onClick={() => onTabChange("products")}
          className={`flex-1 flex flex-col items-center justify-center py-3 ${
            activeTab === "products" ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <Store className="h-6 w-6 mb-1" />
          <span className="text-xs font-medium">Produtos</span>
        </button>
        <button
          onClick={() => onTabChange("cart")}
          className={`flex-1 flex flex-col items-center justify-center py-3 relative ${
            activeTab === "cart" ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <div className="relative">
            <ShoppingCart className="h-6 w-6 mb-1" />
            {cartItemCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs"
              >
                {cartItemCount}
              </Badge>
            )}
          </div>
          <span className="text-xs font-medium">Carrinho</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
