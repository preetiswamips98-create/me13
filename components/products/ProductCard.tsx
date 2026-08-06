"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import type { Product } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/products/QuantitySelector";
import { createWhatsAppOrder } from "@/lib/whatsapp";
import { formatINR } from "@/lib/utils";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [quantity, setQuantity] = useState(1);

  const handleBuyNow = () => {
    const url = createWhatsAppOrder({
      productName: `${product.name} (${product.packSize})`,
      price: product.price,
      packSize: product.packSize,
      quantity,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -6 }}
      className="group flex h-full flex-col overflow-hidden rounded-xl3 border border-borderc bg-white shadow-soft transition-shadow hover:shadow-lift"
    >
      <div className="relative aspect-square overflow-hidden bg-primary-50">
        {product.badge && (
          <Badge className="absolute left-4 top-4 z-10" variant={product.badge === "Most Popular" ? "secondary" : "primary"}>
            {product.badge}
          </Badge>
        )}
        <Image
          src={product.image}
          alt={`${product.name} — ${product.packSize}`}
          fill
          sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 380px"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-ink">{product.name}</h3>
            <p className="text-sm text-ink/50">{product.packSize}</p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-primary-50 px-2 py-1 text-xs font-semibold text-primary-800">
            <Star size={12} fill="currentColor" />
            {product.rating}
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink/60">{product.description}</p>

        <ul className="mt-4 grid grid-cols-2 gap-x-2 gap-y-1.5">
          {product.features.slice(0, 4).map((feature) => (
            <li key={feature} className="flex items-center gap-1.5 text-xs text-ink/60">
              <Check size={12} className="shrink-0 text-primary-600" />
              <span className="truncate">{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-baseline gap-2">
          <span className="text-2xl font-extrabold text-ink">{formatINR(product.price)}</span>
          {product.mrp && (
            <span className="text-sm text-ink/40 line-through">{formatINR(product.mrp)}</span>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <QuantitySelector quantity={quantity} onChange={setQuantity} />
          <Button size="sm" onClick={handleBuyNow} className="flex-1">
            Buy Now
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
