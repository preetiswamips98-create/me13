import Link from "next/link";
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { NAV_LINKS, SITE } from "@/constants/site";

export function Footer() {
  return (
    <footer className="border-t border-borderc bg-white" id="contact">
      <div className="container-custom section-padding !py-14 sm:!py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500 text-sm font-extrabold text-ink">
                13
              </span>
              <span className="text-lg font-extrabold tracking-tight text-ink">Me13</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink/60">
              {SITE.description}
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { icon: Instagram, href: SITE.social.instagram, label: "Instagram" },
                { icon: Facebook, href: SITE.social.facebook, label: "Facebook" },
                { icon: Twitter, href: SITE.social.twitter, label: "Twitter" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-borderc text-ink/70 transition-colors hover:border-primary-500 hover:text-ink"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">Quick Links</h3>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink/60 hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">Legal</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/privacy-policy" className="text-sm text-ink/60 hover:text-ink">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-ink/60 hover:text-ink">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-ink/60">
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0 text-primary-700" />
                <a href={`mailto:${SITE.email}`} className="hover:text-ink">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-primary-700" />
                <span>{SITE.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="shrink-0 text-primary-700" />
                <span>{SITE.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-borderc pt-8 sm:flex-row">
          <p className="text-xs text-ink/50">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="text-xs text-ink/50">Made with care, for every day of the month.</p>
        </div>
      </div>
    </footer>
  );
}
