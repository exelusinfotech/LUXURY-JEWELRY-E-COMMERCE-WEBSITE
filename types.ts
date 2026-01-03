export enum Category {
  RINGS = 'Rings',
  NECKLACES = 'Necklaces',
  EARRINGS = 'Earrings',
  BRACELETS = 'Bracelets',
  BRIDAL = 'Bridal',
  CUSTOM = 'Custom'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  description: string;
  images: string[];
  specs: {
    metal: string;
    purity: string;
    weight: string;
    stones?: string;
  };
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered';
  items: CartItem[];
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}