"use client";

import Image from "next/image";
import { Leaf, HeartHandshake, ShieldCheck, IndianRupee } from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem, AnimatedCounter } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PILLARS = [
  {
    icon: Leaf,
    title: "Premium Materials",
    description: "Sourced cotton, tested for softness, breathability and skin safety.",
  },
  {
    icon: HeartHandshake,
    title: "Women's Health First",
    description: "Every product is built around comfort, safety and long-term wellbeing.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Hygiene",
    description: "Manufactured in quality-controlled facilities that meet strict hygiene standards.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Care",
    description: "Premium quality shouldn't come with a premium price tag — for anyone, anywhere.",
  },
];

const STATS = [
  { value: 50000, suffix: "+", label: "Pads Delivered" },
  { value: 12000, suffix: "+", label: "Happy Customers" },
  { value: 4, suffix: ".8/5", label: "Average Rating" },
  { value: 25, suffix: "+", label: "Cities Served" },
];

export function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal direction="right">
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-xl3 shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=1000&auto=format&fit=crop"
                alt="Me13 cotton pads laid out with natural cotton material"
                fill
                sizes="(max-width: 1024px) 90vw, 480px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Mission"
              title="Comfort and confidence, made for every woman"
              description="Me13 was founded on a simple belief — that comfort during your period shouldn't be a luxury. We craft premium cotton pads that protect your skin, your health and your confidence, at a price everyone can afford."
              className="mb-8"
            />

            <StaggerContainer className="grid gap-5 sm:grid-cols-2">
              {PILLARS.map((pillar) => (
                <StaggerItem key={pillar.title}>
                  <div className="rounded-xl2 border border-borderc bg-white p-5 transition-shadow hover:shadow-card">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100">
                      <pillar.icon size={18} className="text-primary-700" />
                    </span>
                    <h3 className="mt-4 text-sm font-semibold text-ink">{pillar.title}</h3>
                    <p className="mt-1.5 text-sm text-ink/60">{pillar.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-20 grid grid-cols-2 gap-6 rounded-xl3 bg-hero-gradient p-8 sm:grid-cols-4 sm:p-12">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-extrabold text-ink sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs font-medium text-ink/60 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
