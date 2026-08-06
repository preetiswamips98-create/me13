import type { Metadata } from "next";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses and protects your personal information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container-custom py-32">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-ink/50">Last updated: January 2026</p>

        <div className="prose prose-sm mt-10 max-w-none space-y-6 text-sm leading-relaxed text-ink/70">
          <p>
            At {SITE.name}, we respect your privacy and are committed to protecting the personal
            information you share with us. This policy explains what information we collect, how we
            use it, and the choices you have.
          </p>
          <h2 className="text-lg font-bold text-ink">Information We Collect</h2>
          <p>
            When you place an order via WhatsApp or subscribe to our newsletter, we may collect your
            name, phone number, email address and delivery address to process your request.
          </p>
          <h2 className="text-lg font-bold text-ink">How We Use Your Information</h2>
          <p>
            We use your information solely to fulfil orders, provide customer support, and — with your
            consent — share updates about new products and offers.
          </p>
          <h2 className="text-lg font-bold text-ink">Data Security</h2>
          <p>
            We take reasonable technical and organisational measures to protect your data from
            unauthorised access, alteration or disclosure.
          </p>
          <h2 className="text-lg font-bold text-ink">Contact Us</h2>
          <p>
            For any privacy-related questions, reach out to us at{" "}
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
