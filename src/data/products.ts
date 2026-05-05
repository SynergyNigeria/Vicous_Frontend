export type Category = "T-shirt" | "Polo" | "Jeans" | "Short" | "Shoes";

export interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  image: string;
  badge?: string;
  description: string;
}

export const categories: { name: Category; icon: string }[] = [
  { name: "T-shirt", icon: "👕" },
  { name: "Polo", icon: "🧥" },
  { name: "Jeans", icon: "👖" },
  { name: "Short", icon: "🩳" },
  { name: "Shoes", icon: "👟" },
];

export const products: Product[] = [
  {
    id: 1,
    name: "Casablanca Logo Tee",
    category: "T-shirt",
    price: 15000,
    image: "/images/hero/tshirt.jpg",
    badge: "New Arrival",
    description: "Premium cotton Casablanca-inspired graphic tee. Bold statement piece for the fashion-forward.",
  },
  {
    id: 2,
    name: "Luxury Polo Classic",
    category: "Polo",
    price: 18000,
    image: "/images/categories/polo.jpg",
    badge: "Bestseller",
    description: "Refined luxury polo with contrast collar detail. Elevate your everyday look.",
  },
  {
    id: 3,
    name: "Dragon Embroidered Shorts",
    category: "Short",
    price: 14000,
    image: "/images/categories/short.jpg",
    badge: "Trending",
    description: "Bold dragon embroidery on premium denim shorts. Street-ready luxury.",
  },
  {
    id: 4,
    name: "Varsity Jersey Polo",
    category: "Polo",
    price: 17500,
    image: "/images/hero/polo.jpg",
    description: "Sporty varsity-style polo with signature V-neck. Casual luxury redefined.",
  },
  {
    id: 5,
    name: "Premium Slim Jeans",
    category: "Jeans",
    price: 22000,
    image: "/images/categories/jeans.jpg",
    badge: "New Arrival",
    description: "Sleek slim-fit jeans with subtle detailing. Versatile luxury denim.",
  },
  {
    id: 6,
    name: "Oversized Black Tee",
    category: "T-shirt",
    price: 12000,
    image: "/images/categories/tshirt.jpg",
    description: "Minimalist oversized black tee. The foundation of every luxury wardrobe.",
  },
  {
    id: 7,
    name: "Designer Cargo Short",
    category: "Short",
    price: 16000,
    image: "/images/categories/short.jpg",
    badge: "Trending",
    description: "Utility-meets-luxury cargo shorts. Functional and fashion-forward.",
  },
  {
    id: 8,
    name: "Luxury Sneakers",
    category: "Shoes",
    price: 35000,
    image: "/images/categories/shoes.jpg",
    badge: "Hot",
    description: "Premium designer-inspired sneakers. Walk in luxury every single day.",
  },
];
