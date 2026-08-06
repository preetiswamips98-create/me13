"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Mail, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const newsletterSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
});

type NewsletterForm = z.infer<typeof newsletterSchema>;

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterForm>({ resolver: zodResolver(newsletterSchema) });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmitted(true);
    reset();
  };

  return (
    <section className="bg-white pb-20 sm:pb-28">
      <div className="container-custom">
        <Reveal>
          <div className="mx-auto max-w-2xl rounded-xl3 border border-borderc bg-accent/30 p-8 text-center sm:p-12">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
              <Mail size={20} className="text-primary-700" />
            </span>
            <h3 className="mt-4 text-xl font-bold text-ink sm:text-2xl">Stay in the loop</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-ink/60">
              Get early access to new products, offers and cycle-care tips — straight to your inbox.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-success"
              >
                <CheckCircle2 size={18} />
                You&apos;re subscribed. Welcome to Me13!
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
                noValidate
              >
                <div className="flex-1 text-left">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    placeholder="you@example.com"
                    {...register("email")}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "newsletter-email-error" : undefined}
                    className="w-full rounded-full border border-borderc bg-white px-5 py-3 text-sm text-ink outline-none transition-colors focus:border-primary-500"
                  />
                  {errors.email && (
                    <p id="newsletter-email-error" className="mt-1.5 px-2 text-xs text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <Button type="submit" disabled={isSubmitting} className="shrink-0">
                  {isSubmitting ? "Subscribing..." : "Subscribe"}
                </Button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
