import { useState, useMemo } from "react";
import { CartProvider, useCart } from "@/contexts/CartContext";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import ProductGrid from "@/components/ProductGrid";
import BottomNav from "@/components/BottomNav";
import CartView from "@/components/CartView";
import { products } from "@/data/products";
import { Category } from "@/types/product";

const IndexContent = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category>("Todos");
  const [activeTab, setActiveTab] = useState<"products" | "cart">("products");
  const { addToCart, getTotalItems } = useCart();

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "Todos" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {activeTab === "products" && (
        <>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <CategoryFilter selected={selectedCategory} onChange={setSelectedCategory} />
          <ProductGrid products={filteredProducts} onAddToCart={addToCart} />
        </>
      )}
      {activeTab === "cart" && <CartView />}
      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        cartItemCount={getTotalItems()}
      />
    </div>
  );
};

const Index = () => {
  return (
    <CartProvider>
      <IndexContent />
    </CartProvider>
  );
};

export default Index;
