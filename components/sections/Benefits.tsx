"use client";

import {
  Leaf,
  Feather,
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  Droplets,
  Smile,
  IndianRupee,
} from "lucide-react";
import { BENEFITS } from "@/constants/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/Reveal";

const iconMap = {
  Leaf,
  Feather,
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  Droplets,
  Smile,
  IndianRupee,
};

export function Benefits() {
  return (
    <section id="benefits" className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Why Choose Me13"
          title="Care, engineered into every layer"
          description="Every Me13 pad is designed around one goal — keeping you comfortable, protected and confident."
        />

        <StaggerContainer className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {BENEFITS.map((benefit) => {
            const Icon = iconMap[benefit.icon as keyof typeof iconMap];
            return (
              <StaggerItem key={benefit.title}>
                <div className="group h-full rounded-xl2 border border-borderc bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-card">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-100 transition-transform duration-300 group-hover:scale-110">
                    <Icon size={20} className="text-primary-700" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-ink">{benefit.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/55">{benefit.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
