export interface Service {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  duration: string;
  description: string;
  beforeAfterImage: string;
  aftercareTips: string[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: "haircare" | "wigs";
  price: number;
  image: string;
  description: string;
  ingredients?: string;
  howToUse?: string;
  reviews: {
    author: string;
    rating: number;
    comment: string;
    date: string;
  }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: "Haircare Tips" | "Myths" | "Press";
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  serviceName: string;
  date: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}
