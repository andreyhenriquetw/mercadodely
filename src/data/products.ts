import { Product } from "@/types/product";
import bananaPrata from "@/assets/banana-prata.jpg";
import macaGala from "@/assets/maca-gala.jpg";
import tomate from "@/assets/tomate.jpg";
import carne from "@/assets/carne.jpg";
import cocaCola from "@/assets/coca-cola.jpg";
import leite from "@/assets/leite.jpg";

export const products: Product[] = [
  {
    id: "1",
    name: "Banana Prata",
    price: 4.99,
    category: "Hortifruti",
    image: bananaPrata,
  },
  {
    id: "2",
    name: "Maçã Gala",
    price: 6.99,
    category: "Hortifruti",
    image: macaGala,
  },
  {
    id: "3",
    name: "Tomate",
    price: 5.49,
    category: "Hortifruti",
    image: tomate,
  },
  {
    id: "4",
    name: "Picanha Bovina",
    price: 89.90,
    category: "Açougue",
    image: carne,
  },
  {
    id: "5",
    name: "Coca-Cola 2L",
    price: 8.99,
    category: "Bebidas",
    image: cocaCola,
  },
  {
    id: "6",
    name: "Leite Integral 1L",
    price: 5.49,
    category: "Bebidas",
    image: leite,
  },
];
