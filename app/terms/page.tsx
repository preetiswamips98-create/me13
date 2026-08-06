import type { Metadata } from "next";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms and conditions governing your use of ${SITE.name}.`,
};

export default function TermsPage() {
  return (
    <div className="container-custom py-32">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">Terms &amp; Conditions</h1>
        <p className="mt-3 text-sm text-ink/50">Last updated: January 2026</p>

        <div className="prose prose-sm mt-10 max-w-none space-y-6 text-sm leading-relaxed text-ink/70">
          <p>
            By browsing or ordering from {SITE.name}, you agree to the following terms. Please read
            them carefully.
          </p>
          <h2 className="text-lg font-bold text-ink">Orders</h2>
          <p>
            Orders are placed via WhatsApp and confirmed once payment or Cash on Delivery details are
            verified by our team. Prices are subject to change without prior notice.
          </p>
          <h2 className="text-lg font-bold text-ink">Shipping &amp; Delivery</h2>
          <p>
            We aim to dispatch all orders within 24 hours. Delivery timelines vary by location and are
            estimated between 2-5 business days.
          </p>
          <h2 className="text-lg font-bold text-ink">Returns</h2>
          <p>
            Due to the hygienic nature of our products, unopened packs may be returned within 7 days of
            delivery. Opened packs are not eligible for return.
          </p>
          <h2 className="text-lg font-bold text-ink">Contact</h2>
          <p>
            Questions about these terms can be directed to{" "}
            <a href={`mailto:${SITE.email}`} className="text-primary-700 underline">
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
