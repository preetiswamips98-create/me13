export interface Product {
  id: string;
  slug: string;
  name: string;
  category: "regular" | "xl" | "overnight" | "combo";
  packSize: string;
  price: number;
  mrp?: number;
  image: string;
  description: string;
  features: string[];
  badge?: string;
  rating: number;
  reviewCount: number;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  title: string;
  content: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ComparisonRow {
  feature: string;
  me13: boolean;
  others: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface WhatsAppOrderPayload {
  productName: string;
  price: number;
  packSize: string;
  quantity: number;
}
