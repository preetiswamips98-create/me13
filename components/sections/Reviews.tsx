"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, BadgeCheck } from "lucide-react";
import { REVIEWS } from "@/constants/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Reviews() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = scrollerRef.current;
    el?.addEventListener("scroll", updateScrollState, { passive: true });
    return () => el?.removeEventListener("scroll", updateScrollState);
  }, [updateScrollState]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" });
  };

  const avgRating = (REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length).toFixed(1);

  return (
    <section id="reviews" className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Customer Love"
          title="Loved by thousands, every cycle"
          description={`Rated ${avgRating} out of 5 by women across India.`}
        />

        <div className="mt-4 flex justify-center">
          <div className="flex items-center gap-1" aria-label={`Rated ${avgRating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} className="fill-primary-500 text-primary-500" />
            ))}
          </div>
        </div>

        <div className="relative mt-10">
          <div
            ref={scrollerRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4"
          >
            {REVIEWS.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                className="w-[280px] shrink-0 snap-start rounded-xl3 border border-borderc bg-white p-6 shadow-soft sm:w-[320px]"
              >
                <div className="flex items-center gap-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-primary-500 text-primary-500" />
                  ))}
                </div>
                <h3 className="mt-3 text-sm font-bold text-ink">{review.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{review.content}</p>
                <div className="mt-5 flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-800">
                    {review.name.charAt(0)}
                  </span>
                  <div>
                    <p className="flex items-center gap-1 text-xs font-semibold text-ink">
                      {review.name}
                      {review.verified && <BadgeCheck size={13} className="text-primary-600" />}
                    </p>
                    <p className="text-xs text-ink/45">{review.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Previous reviews"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-borderc text-ink/60 transition-colors hover:bg-primary-50 disabled:opacity-30"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Next reviews"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-borderc text-ink/60 transition-colors hover:bg-primary-50 disabled:opacity-30"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
