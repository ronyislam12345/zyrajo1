export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  images: string[]; // Changed to array for gallery
  tag?: string;
  description: string;
  sizes: string[];
  colors: string[];
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export type Category = 'ALL' | 'MEN' | 'WOMEN' | 'KIDS' | 'SPORTS';