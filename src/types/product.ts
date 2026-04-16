export interface Product {
  id: string;
  name: string;
  price: number;
  discountPrice?: number;
  image: string;
  images?: string[];
  category: 'ladies' | 'gents';
  subcategory: string;
  rating: number;
  reviews: number;
  sizes?: string[];
  colors?: string[];
  description: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  isOnSale?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
}
