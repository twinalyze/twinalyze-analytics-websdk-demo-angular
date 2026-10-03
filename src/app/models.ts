export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  description: string;
  price: number;
  rating: number;
  badge: string;
  icon: string;
  accent: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface StoreUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  lastLoginAt?: string;
}
