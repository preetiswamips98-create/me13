"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Wallet, Package, Truck, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TRUST_BADGES } from "@/constants/site";

const iconMap = { Wallet, Package, Truck, ShieldCheck };

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-hero-gradient pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-primary-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-56 h-72 w-72 rounded-full bg-secondary-300/50 blur-3xl" />

      <div className="container-custom relative grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-300 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary-800 backdrop-blur"
          >
            Your Caring Pads
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Feel Fresh.
            <br />
            Feel Comfortable.
            <br />
            <span className="text-primary-700">Feel Confident.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-lg text-balance text-base leading-relaxed text-ink/60 sm:text-lg"
          >
            Premium Cotton Sanitary Pads designed for maximum comfort and protection.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a href="#products">
              <Button size="lg">
                Shop Now <ArrowRight size={18} />
              </Button>
            </a>
            <a href="#benefits">
              <Button size="lg" variant="outline">
                Explore Benefits
              </Button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {TRUST_BADGES.map((badge) => {
              const Icon = iconMap[badge.icon];
              return (
                <div key={badge.label} className="flex items-center gap-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white shadow-soft">
                    <Icon size={16} className="text-primary-700" />
                  </span>
                  <span className="text-xs font-medium leading-tight text-ink/60">
                    {badge.label}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <div className="absolute inset-8 rounded-full bg-gradient-to-br from-primary-100 to-secondary-100" />
          <motion.div
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-full w-full"
          >
            <Image
              src="https://images.unsplash.com/photo-1631730359585-5e0b7f78e1c4?q=80&w=1200&auto=format&fit=crop"
              alt="Me13 premium cotton sanitary pad packaging"
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 480px"
              className="rounded-xl3 object-cover shadow-lift"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
