"use client";

import { useMemo, useState } from "react";
import { PRODUCTS } from "@/constants/products";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const FILTERS = [
  { label: "All", value: "all" },
  { label: "XL Cotton", value: "xl" },
  { label: "Regular", value: "regular" },
  { label: "Overnight", value: "overnight" },
  { label: "Combo", value: "combo" },
] as const;

export function Products() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["value"]>("all");

  const filtered = useMemo(
    () => (filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="products" className="section-padding bg-accent/40">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Our Products"
          title="Premium pads for every day of your cycle"
          description="From everyday comfort to overnight protection — find the perfect fit for your flow."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter products">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              role="tab"
              aria-selected={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                filter === f.value
                  ? "bg-ink text-white"
                  : "bg-white text-ink/60 hover:bg-primary-50"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
