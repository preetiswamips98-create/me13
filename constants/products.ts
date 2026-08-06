import type { Product } from "@/types";

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "premium-cotton-pads-7xl",
    name: "Premium Cotton Pads",
    category: "xl",
    packSize: "7 Pads XL",
    price: 70,
    mrp: 99,
    image:
      "https://images.unsplash.com/photo-1631730359585-5e0b7f78e1c4?q=80&w=1200&auto=format&fit=crop",
    description:
      "A starter pack of our best-selling XL cotton pads — soft, breathable and built for all-day comfort.",
    features: ["100% Cotton Top Layer", "XL Coverage", "Leak-Lock Core", "Rash Free"],
    badge: "Bestseller",
    rating: 4.8,
    reviewCount: 412,
  },
  {
    id: "p2",
    slug: "premium-cotton-pads-10xl",
    name: "Premium Cotton Pads",
    category: "xl",
    packSize: "10 Pads XL",
    price: 95,
    mrp: 135,
    image:
      "https://images.unsplash.com/photo-1584367369853-8b966cf0d9c4?q=80&w=1200&auto=format&fit=crop",
    description:
      "Our most-loved value pack — a full 10-pad supply of ultra-soft cotton pads for everyday protection.",
    features: ["100% Cotton Top Layer", "XL Coverage", "Leak-Lock Core", "Odor Control"],
    badge: "Value Pack",
    rating: 4.9,
    reviewCount: 587,
  },
  {
    id: "p3",
    slug: "premium-cotton-pads-15xl",
    name: "Premium Cotton Pads",
    category: "xl",
    packSize: "15 Pads XL",
    price: 130,
    mrp: 199,
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=1200&auto=format&fit=crop",
    description:
      "The monthly essentials pack. Fifteen XL cotton pads for uninterrupted comfort, day after day.",
    features: ["100% Cotton Top Layer", "XL Coverage", "Leak-Lock Core", "Best Value"],
    rating: 4.9,
    reviewCount: 298,
  },
  {
    id: "p4",
    slug: "overnight-pads",
    name: "Overnight Pads",
    category: "overnight",
    packSize: "8 Pads XXL",
    price: 110,
    mrp: 150,
    image:
      "https://images.unsplash.com/photo-1583947581924-a061b1a94ac5?q=80&w=1200&auto=format&fit=crop",
    description:
      "Extra-long, extra-absorbent pads engineered for worry-free protection through the night.",
    features: ["XXL 320mm Length", "12-Hour Protection", "Wide Back Coverage", "Ultra Soft"],
    badge: "New",
    rating: 4.7,
    reviewCount: 176,
  },
  {
    id: "p5",
    slug: "regular-pads",
    name: "Regular Pads",
    category: "regular",
    packSize: "10 Pads Regular",
    price: 65,
    mrp: 89,
    image:
      "https://images.unsplash.com/photo-1585232351009-aa87416fca90?q=80&w=1200&auto=format&fit=crop",
    description:
      "Lightweight, everyday protection for lighter flow days — soft cotton comfort you can always rely on.",
    features: ["100% Cotton Top Layer", "Lightweight Fit", "Breathable", "Skin Friendly"],
    rating: 4.6,
    reviewCount: 231,
  },
  {
    id: "p6",
    slug: "combo-pack",
    name: "Combo Pack",
    category: "combo",
    packSize: "Regular + XL + Overnight",
    price: 249,
    mrp: 349,
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop",
    description:
      "One pack for every day of your cycle — a curated mix of Regular, XL and Overnight pads.",
    features: ["3-in-1 Variety", "Complete Cycle Coverage", "Best for First-Time Buyers", "Save 20%"],
    badge: "Most Popular",
    rating: 5.0,
    reviewCount: 349,
  },
];

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug);
}
