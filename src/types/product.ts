export type Category = "Todos" | "Hortifruti" | "Açougue" | "Bebidas" | "Limpeza";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}
