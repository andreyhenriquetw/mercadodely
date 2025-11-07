import { Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onAdd: () => void;
}

const ProductCard = ({ product, onAdd }: ProductCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-square bg-muted flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-medium text-foreground mb-1">{product.name}</h3>
        <p className="text-xl font-bold text-primary mb-3">
          R$ {product.price.toFixed(2)}
        </p>
        <Button onClick={onAdd} className="w-full" size="sm">
          <Plus className="h-4 w-4 mr-1" />
          Adicionar
        </Button>
      </div>
    </Card>
  );
};

export default ProductCard;
