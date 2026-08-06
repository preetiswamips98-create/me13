import type { NavLink } from "@/types";

export const SITE = {
  name: "Me13",
  tagline: "Your Caring Pads",
  description:
    "Me13 crafts premium cotton sanitary pads designed for maximum comfort, protection and confidence — every single day of the month.",
  url: "https://me13.in",
  whatsappNumber: "918209417066",
  email: "hello@me13.in",
  phone: "+918209417066",
  address: "India",
  social: {
    instagram: "https://instagram.com/me13.in",
    facebook: "https://facebook.com/me13.in",
    twitter: "https://twitter.com/me13_in",
  },
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "#products" },
  { label: "Benefits", href: "#benefits" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const TRUST_BADGES = [
  { label: "Cash on Delivery", icon: "Wallet" },
  { label: "Premium Packaging", icon: "Package" },
  { label: "Fast Delivery", icon: "Truck" },
  { label: "Secure Purchase", icon: "ShieldCheck" },
] as const;
