import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { z } from "zod";
import { Store, Bike, CreditCard, Smartphone, Banknote, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const deliverySchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório").max(100),
  phone: z.string().trim().min(10, "Telefone inválido").max(15),
  address: z.string().trim().min(1, "Endereço é obrigatório").max(200),
  number: z.string().trim().min(1, "Número é obrigatório").max(10),
  neighborhood: z.string().trim().min(1, "Bairro é obrigatório").max(100),
  cep: z.string().trim().min(8, "CEP inválido").max(9),
});

interface CheckoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CheckoutDialog = ({ open, onOpenChange }: CheckoutDialogProps) => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [deliveryType, setDeliveryType] = useState<"pickup" | "delivery">("pickup");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "pix" | "cash">("pix");
  const [changeFor, setChangeFor] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [number, setNumber] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [cep, setCep] = useState("");

  const handleContinueStep1 = () => {
    if (deliveryType === "delivery") {
      setStep(2);
    } else {
      setStep(3);
    }
  };

  const handleContinueStep2 = () => {
    try {
      deliverySchema.parse({ name, phone, address, number, neighborhood, cep });
      setStep(3);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast.error(error.errors[0].message);
      }
    }
  };

  const handleFinish = () => {
    // Generate WhatsApp message
    let message = "*Novo Pedido - Supermercado*\n\n";
    message += "*Produtos:*\n";
    cart.forEach((item) => {
      message += `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2)}\n`;
    });
    message += `\n*Total: R$ ${getTotalPrice().toFixed(2)}*\n\n`;
    
    message += `*Tipo: ${deliveryType === "pickup" ? "Retirada na loja" : "Entrega"}*\n`;
    
    if (deliveryType === "delivery") {
      message += `\n*Dados do Cliente:*\n`;
      message += `Nome: ${name}\n`;
      message += `Telefone: ${phone}\n`;
      message += `Endereço: ${address}, ${number}\n`;
      message += `Bairro: ${neighborhood}\n`;
      message += `CEP: ${cep}\n`;
    }
    
    message += `\n*Pagamento: ${
      paymentMethod === "card" ? "Cartão" : paymentMethod === "pix" ? "Pix" : "Dinheiro"
    }*`;
    
    if (paymentMethod === "cash" && changeFor) {
      message += `\nTroco para: R$ ${changeFor}`;
    }

    const whatsappUrl = `https://wa.me/5593999034526?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
    
    clearCart();
    onOpenChange(false);
    setStep(1);
    toast.success("Pedido enviado! Aguarde o contato da loja.");
  };

  const totalSteps = deliveryType === "delivery" ? 4 : 3;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center">
            Finalizar Pedido
            <span className="ml-2 text-xs font-normal text-primary bg-primary/10 px-2 py-1 rounded-full">
              {step}/{totalSteps}
            </span>
          </DialogTitle>
        </DialogHeader>

        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-center">Como você quer receber?</h3>
            <div className="space-y-3">
              <button
                onClick={() => setDeliveryType("pickup")}
                className={cn(
                  "w-full p-4 rounded-lg border-2 transition-all text-left relative",
                  deliveryType === "pickup"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "p-2 rounded-lg",
                    deliveryType === "pickup" ? "bg-primary/10 text-primary" : "bg-muted"
                  )}>
                    <Store className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">Retirar na Loja</div>
                    <div className="text-sm text-muted-foreground">
                      Retire seu pedido diretamente no supermercado
                    </div>
                  </div>
                  {deliveryType === "pickup" && (
                    <Check className="h-5 w-5 text-primary absolute top-4 right-4" />
                  )}
                </div>
              </button>

              <button
                onClick={() => setDeliveryType("delivery")}
                className={cn(
                  "w-full p-4 rounded-lg border-2 transition-all text-left relative",
                  deliveryType === "delivery"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "p-2 rounded-lg",
                    deliveryType === "delivery" ? "bg-primary/10 text-primary" : "bg-muted"
                  )}>
                    <Bike className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">Entrega em Casa</div>
                    <div className="text-sm text-muted-foreground">
                      Receba seu pedido no conforto da sua casa
                    </div>
                  </div>
                  {deliveryType === "delivery" && (
                    <Check className="h-5 w-5 text-primary absolute top-4 right-4" />
                  )}
                </div>
              </button>
            </div>

            <Button onClick={handleContinueStep1} className="w-full">
              Continuar
            </Button>
          </div>
        )}

        {step === 2 && deliveryType === "delivery" && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-center">Dados para Entrega</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Nome Completo *</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Digite seu nome completo"
                  maxLength={100}
                />
              </div>
              <div>
                <Label htmlFor="phone">Telefone *</Label>
                <Input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(00) 00000-0000"
                  maxLength={15}
                />
              </div>
              <div>
                <Label htmlFor="address">Endereço *</Label>
                <Input
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Rua, Avenida..."
                  maxLength={200}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="number">Número *</Label>
                  <Input
                    id="number"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    placeholder="123"
                    maxLength={10}
                  />
                </div>
                <div>
                  <Label htmlFor="neighborhood">Bairro *</Label>
                  <Input
                    id="neighborhood"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                    placeholder="Nome do bairro"
                    maxLength={100}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="cep">CEP *</Label>
                <Input
                  id="cep"
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  placeholder="00000-000"
                  maxLength={9}
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={() => setStep(1)} variant="outline" className="flex-1">
                Voltar
              </Button>
              <Button onClick={handleContinueStep2} className="flex-1">
                Continuar
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-center">Forma de Pagamento</h3>
            <div className="space-y-3">
              <button
                onClick={() => setPaymentMethod("card")}
                className={cn(
                  "w-full p-4 rounded-lg border-2 transition-all text-left relative",
                  paymentMethod === "card"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "p-2 rounded-lg",
                    paymentMethod === "card" ? "bg-primary/10 text-primary" : "bg-muted"
                  )}>
                    <CreditCard className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">Cartão</div>
                    <div className="text-sm text-muted-foreground">
                      Débito ou Crédito
                    </div>
                  </div>
                  {paymentMethod === "card" && (
                    <Check className="h-5 w-5 text-primary absolute top-4 right-4" />
                  )}
                </div>
              </button>

              <button
                onClick={() => setPaymentMethod("pix")}
                className={cn(
                  "w-full p-4 rounded-lg border-2 transition-all text-left relative",
                  paymentMethod === "pix"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "p-2 rounded-lg",
                    paymentMethod === "pix" ? "bg-primary/10 text-primary" : "bg-muted"
                  )}>
                    <Smartphone className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">PIX</div>
                    <div className="text-sm text-muted-foreground">
                      Pagamento instantâneo
                    </div>
                  </div>
                  {paymentMethod === "pix" && (
                    <Check className="h-5 w-5 text-primary absolute top-4 right-4" />
                  )}
                </div>
              </button>

              <button
                onClick={() => setPaymentMethod("cash")}
                className={cn(
                  "w-full p-4 rounded-lg border-2 transition-all text-left relative",
                  paymentMethod === "cash"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "p-2 rounded-lg",
                    paymentMethod === "cash" ? "bg-primary/10 text-primary" : "bg-muted"
                  )}>
                    <Banknote className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">Dinheiro</div>
                    <div className="text-sm text-muted-foreground">
                      Pagamento em espécie
                    </div>
                  </div>
                  {paymentMethod === "cash" && (
                    <Check className="h-5 w-5 text-primary absolute top-4 right-4" />
                  )}
                </div>
              </button>
            </div>

            {paymentMethod === "cash" && (
              <div>
                <Label htmlFor="change">Troco para quanto? (opcional)</Label>
                <Input
                  id="change"
                  type="number"
                  step="0.01"
                  value={changeFor}
                  onChange={(e) => setChangeFor(e.target.value)}
                  placeholder="0.00"
                />
              </div>
            )}

            <div className="flex gap-2">
              <Button 
                onClick={() => setStep(deliveryType === "delivery" ? 2 : 1)} 
                variant="outline" 
                className="flex-1"
              >
                Voltar
              </Button>
              <Button onClick={() => setStep(deliveryType === "delivery" ? 4 : 4)} className="flex-1">
                Continuar
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-center">Resumo do Pedido</h3>
            <div className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-semibold mb-3">Produtos</h4>
                <div className="space-y-2 text-sm">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span>
                        {item.quantity}x {item.name}
                      </span>
                      <span className="font-medium">R$ {(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="border-t border-border pt-2 mt-2 flex justify-between font-bold text-base">
                    <span>Total:</span>
                    <span className="text-primary">R$ {getTotalPrice().toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Tipo:</p>
                  <p className="font-medium">
                    {deliveryType === "pickup" ? "Retirada na loja" : "Entrega em casa"}
                  </p>
                </div>
                {deliveryType === "delivery" && (
                  <>
                    <div>
                      <p className="text-muted-foreground">Nome:</p>
                      <p className="font-medium">{name}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Telefone:</p>
                      <p className="font-medium">{phone}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Endereço:</p>
                      <p className="font-medium">{address}, {number}</p>
                      <p className="font-medium">{neighborhood} - CEP: {cep}</p>
                    </div>
                  </>
                )}
                <div>
                  <p className="text-muted-foreground">Pagamento:</p>
                  <p className="font-medium">
                    {paymentMethod === "card" ? "Cartão" : paymentMethod === "pix" ? "PIX" : "Dinheiro"}
                  </p>
                  {paymentMethod === "cash" && changeFor && (
                    <p className="text-sm text-muted-foreground">Troco para: R$ {changeFor}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={() => setStep(3)} variant="outline" className="flex-1">
                Voltar
              </Button>
              <Button onClick={handleFinish} className="flex-1">
                Enviar Pedido
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CheckoutDialog;
