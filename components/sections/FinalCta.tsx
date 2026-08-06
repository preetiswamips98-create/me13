"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { createWhatsAppGeneralInquiry } from "@/lib/whatsapp";

export function FinalCta() {
  return (
    <section className="section-padding !py-20 sm:!py-24">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-xl3 bg-cta-gradient px-8 py-16 text-center sm:px-16 sm:py-20"
        >
          <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-white/20 blur-2xl" />

          <h2 className="relative text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Experience Better Comfort Every Month
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-balance text-ink/70">
            Join thousands of women who trust Me13 for premium, affordable and rash-free protection.
          </p>
          <div className="relative mt-8 flex justify-center">
            <a href={createWhatsAppGeneralInquiry("Placing a New Order")} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-ink text-white hover:bg-ink/90">
                <MessageCircle size={18} />
                Order on WhatsApp
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
