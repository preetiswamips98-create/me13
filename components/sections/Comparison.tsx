"use client";

import { Check, X } from "lucide-react";
import { motion } from "framer-motion";
import { COMPARISON_ROWS } from "@/constants/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Comparison() {
  return (
    <section className="section-padding bg-accent/40">
      <div className="container-custom">
        <SectionHeading
          eyebrow="The Difference"
          title="See why Me13 stands apart"
          description="A side-by-side look at what makes Me13 the smarter choice for everyday comfort."
        />

        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-2xl overflow-hidden rounded-xl3 border border-borderc bg-white shadow-soft">
            <div className="grid grid-cols-3 border-b border-borderc bg-hero-gradient px-4 py-4 sm:px-8">
              <span className="text-sm font-semibold text-ink/60">Feature</span>
              <span className="text-center text-sm font-bold text-primary-800">Me13</span>
              <span className="text-center text-sm font-semibold text-ink/60">Others</span>
            </div>
            {COMPARISON_ROWS.map((row, index) => (
              <motion.div
                key={row.feature}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="grid grid-cols-3 items-center px-4 py-4 odd:bg-white even:bg-accent/20 sm:px-8"
              >
                <span className="text-sm text-ink/70">{row.feature}</span>
                <span className="flex justify-center">
                  {row.me13 ? (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-500 text-ink">
                      <Check size={14} />
                    </span>
                  ) : (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/5 text-ink/30">
                      <X size={14} />
                    </span>
                  )}
                </span>
                <span className="flex justify-center">
                  {row.others ? (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/5 text-ink/40">
                      <Check size={14} />
                    </span>
                  ) : (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/5 text-ink/30">
                      <X size={14} />
                    </span>
                  )}
                </span>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
