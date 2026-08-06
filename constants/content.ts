import type { ComparisonRow, FaqItem, Review } from "@/types";

export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Ananya S.",
    location: "Bengaluru",
    rating: 5,
    title: "Finally, no more rashes",
    content:
      "I switched to Me13 three months ago and my skin has never felt better. The cotton layer genuinely feels different from anything I've used before.",
    verified: true,
  },
  {
    id: "r2",
    name: "Priya R.",
    location: "Delhi",
    rating: 5,
    title: "Overnight pads are a lifesaver",
    content:
      "I used to wake up worried about leaks. With the Me13 overnight pads, I sleep through the night without a single concern.",
    verified: true,
  },
  {
    id: "r3",
    name: "Meera K.",
    location: "Mumbai",
    rating: 4,
    title: "Great quality, fair price",
    content:
      "Soft, absorbent and doesn't feel plasticky at all. The combo pack is perfect for trying out every variant.",
    verified: true,
  },
  {
    id: "r4",
    name: "Sneha T.",
    location: "Pune",
    rating: 5,
    title: "Ordering on WhatsApp was so easy",
    content:
      "Loved how simple it was to place my order directly on WhatsApp. Delivery was quick and the packaging felt premium.",
    verified: true,
  },
  {
    id: "r5",
    name: "Kavya N.",
    location: "Hyderabad",
    rating: 5,
    title: "My skin thanks me",
    content:
      "I have sensitive skin and always got irritation with other brands. Zero rashes since switching to Me13's cotton pads.",
    verified: true,
  },
  {
    id: "r6",
    name: "Ritika M.",
    location: "Chandigarh",
    rating: 4,
    title: "Comfortable all day long",
    content:
      "I barely notice I'm wearing one. Great for long work days when I don't have time to think about changing frequently.",
    verified: true,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "f1",
    question: "Is Me13 rash free?",
    answer:
      "Yes. Every Me13 pad uses a 100% cotton top layer that is breathable and dermatologically gentle, so it's designed to keep your skin free from rashes and irritation, even with all-day use.",
  },
  {
    id: "f2",
    question: "Can I use Me13 pads overnight?",
    answer:
      "Absolutely. Our dedicated Overnight Pads are XXL sized with extra absorbency and wider back coverage, built specifically for up to 12 hours of worry-free protection while you sleep.",
  },
  {
    id: "f3",
    question: "How many pads are included in each pack?",
    answer:
      "Pack sizes vary — our XL Cotton Pads come in 7, 10 or 15-pad packs, Overnight Pads come 8 to a pack, Regular Pads come 10 to a pack, and the Combo Pack includes a mix of all three variants.",
  },
  {
    id: "f4",
    question: "How do I place an order?",
    answer:
      "Simply choose your product, select a quantity, and tap Buy Now. You'll be redirected to WhatsApp with your order details pre-filled — our team will confirm payment and delivery details with you directly.",
  },
  {
    id: "f5",
    question: "How long does delivery take?",
    answer:
      "Most orders are dispatched within 24 hours and delivered within 2-5 business days depending on your location. We also offer Cash on Delivery across serviceable pin codes.",
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  { feature: "100% Premium Cotton", me13: true, others: false },
  { feature: "Advanced Leak Protection", me13: true, others: true },
  { feature: "All-Day Comfort Fit", me13: true, others: false },
  { feature: "Affordable Pricing", me13: true, others: false },
  { feature: "Dermatologically Gentle", me13: true, others: false },
  { feature: "High Absorbency Core", me13: true, others: true },
];

export const BENEFITS = [
  { title: "Premium Cotton", description: "Soft, breathable cotton against your skin, every time.", icon: "Leaf" },
  { title: "Ultra Soft", description: "A cloud-like feel designed for all-day comfort.", icon: "Feather" },
  { title: "Leak Protection", description: "Engineered core that locks in fluid, not fear.", icon: "ShieldCheck" },
  { title: "Odor Control", description: "Stay fresh and confident, hour after hour.", icon: "Sparkles" },
  { title: "Rash Free", description: "Dermatologically gentle, even on sensitive skin.", icon: "HeartHandshake" },
  { title: "Highly Absorbent", description: "Rapid-absorb technology for total peace of mind.", icon: "Droplets" },
  { title: "Skin Friendly", description: "No harsh chemicals, no synthetic irritation.", icon: "Smile" },
  { title: "Affordable", description: "Premium care that never overcharges you.", icon: "IndianRupee" },
] as const;
