import Link from "next/link";
import { Leaf } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { services } from "@/data/mock";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h2.5l.5-3H14V9z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 5 12 5 12 5s-6 0-7.7.3A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9C6 19 12 19 12 19s6 0 7.7-.3a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const serviceLinks = services.slice(0, 7);

  return (
    <footer className="relative overflow-hidden bg-forest-950 text-white">
      <div className="noise-overlay" />
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-olive-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="container-luxury relative section-pad pb-12">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-gold-400">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="font-display text-3xl">Bindaas Garden</span>
            </Link>
            <p className="mt-5 max-w-sm text-white/65">{SITE.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
              Luxury landscaping, living gardens, and curated plant experiences
              for villas, estates, hotels, and inspired workplaces.
            </p>

            <form className="mt-8 max-w-md">
              <label htmlFor="newsletter" className="text-sm text-white/70">
                Newsletter
              </label>
              <div className="mt-2 flex overflow-hidden rounded-full border border-white/15 bg-white/5 p-1">
                <input
                  id="newsletter"
                  type="email"
                  placeholder="Your email"
                  className="h-11 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/35"
                />
                <button
                  type="submit"
                  className="rounded-full bg-gold-500 px-5 text-sm font-medium text-forest-950 transition hover:bg-gold-400"
                >
                  Join
                </button>
              </div>
            </form>
          </div>

          <div>
            <h3 className="text-sm tracking-[0.18em] text-gold-400 uppercase">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/65 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/booking" className="text-white/65 transition hover:text-white">
                  Book Site Visit
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm tracking-[0.18em] text-gold-400 uppercase">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/65 transition hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm tracking-[0.18em] text-gold-400 uppercase">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/65">
              <li>
                <a href={`tel:${SITE.contact_phone}`} className="hover:text-white">
                  {SITE.contact_phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.contact_email}`} className="hover:text-white">
                  {SITE.contact_email}
                </a>
              </li>
              <li>{SITE.contact_address}</li>
              <li>Mon – Sat · 9:00 AM – 7:00 PM</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a
                href={SITE.social_instagram}
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-gold-500 hover:text-gold-400"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE.social_facebook}
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-gold-500 hover:text-gold-400"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE.social_youtube}
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-gold-500 hover:text-gold-400"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="gradient-divider mt-14" />
        <div className="mt-6 flex flex-col gap-3 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Bindaas Garden. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
