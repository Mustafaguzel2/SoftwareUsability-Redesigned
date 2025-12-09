export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  category: string;
  subCategory: string;
  brand: string;
  images: string[];
  description: string;
  specifications: Record<string, string>;
  inStock: boolean;
  stockQuantity: number;
  minQuantity: number;
  rating: number;
  reviews: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  tcKimlikNo?: string;
  address?: Address;
}

export interface Address {
  street: string;
  city: string;
  district: string;
  postalCode: string;
  country: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  subCategories: SubCategory[];
}

export interface SubCategory {
  id: string;
  name: string;
  slug: string;
}

