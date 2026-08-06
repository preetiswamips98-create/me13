"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { createWhatsAppGeneralInquiry } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={createWhatsAppGeneralInquiry("Product Availability")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Me13 on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      className="fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-success text-white shadow-lift"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success/50" />
      <MessageCircle size={26} className="relative" fill="white" />
    </motion.a>
  );
}
