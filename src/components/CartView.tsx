import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import CheckoutDialog from "./CheckoutDialog";

const CartView = () => {
  const { cart, updateQuantity, removeFromCart, getTotalPrice } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <p className="text-muted-foreground text-lg mb-2">Seu carrinho está vazio</p>
        <p className="text-muted-foreground text-sm">Adicione produtos para começar</p>
      </div>
    );
  }

  return (
    <div className="pb-32 px-4">
      <div className="space-y-4 mt-4">
        {cart.map((item) => (
          <Card key={item.id} className="p-4">
            <div className="flex gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-medium text-foreground">{item.name}</h3>
                <p className="text-primary font-bold">R$ {item.price.toFixed(2)}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="h-8 w-8"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center font-medium">{item.quantity}</span>
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="h-8 w-8"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="destructive"
                    onClick={() => removeFromCart(item.id)}
                    className="h-8 w-8 ml-auto"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="fixed bottom-16 left-0 right-0 bg-card border-t border-border p-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-medium">Total:</span>
          <span className="text-2xl font-bold text-primary">
            R$ {getTotalPrice().toFixed(2)}
          </span>
        </div>
        <Button onClick={() => setShowCheckout(true)} className="w-full" size="lg">
          Finalizar Pedido
        </Button>
      </div>

      <CheckoutDialog open={showCheckout} onOpenChange={setShowCheckout} />
    </div>
  );
};

export default CartView;
