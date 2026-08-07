"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Leaf,
  Menu,
  MessageCircle,
  Search,
  X,
  ChevronDown,
} from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn, whatsappUrl } from "@/lib/utils";
import { Button } from "@/components/atoms/Button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-forest-800/8 bg-ivory/90 py-3 shadow-[0_10px_40px_rgba(7,21,16,0.06)] backdrop-blur-xl"
            : "bg-transparent py-5"
        )}
      >
        <div className="container-luxury flex items-center justify-between gap-4">
          <Link href="/" className="group flex items-center gap-3">
            <span
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full transition",
                scrolled
                  ? "bg-forest-800 text-gold-400"
                  : "bg-white/15 text-gold-400 backdrop-blur"
              )}
            >
              <Leaf className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span
                className={cn(
                  "font-display block text-2xl tracking-tight transition",
                  scrolled ? "text-forest-900" : "text-white"
                )}
              >
                Bindaas Garden
              </span>
              <span
                className={cn(
                  "hidden text-[10px] tracking-[0.18em] uppercase sm:block",
                  scrolled ? "text-olive-500" : "text-white/65"
                )}
              >
                {SITE.tagline}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() =>
                  setActiveMega(item.children ? item.label : null)
                }
                onMouseLeave={() => setActiveMega(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm transition",
                    scrolled
                      ? "text-forest-800 hover:bg-forest-800/5"
                      : "text-white/90 hover:bg-white/10"
                  )}
                >
                  {item.label}
                  {item.children ? <ChevronDown className="h-3.5 w-3.5" /> : null}
                </Link>

                <AnimatePresence>
                  {item.children && activeMega === item.label ? (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.25 }}
                      className="absolute left-1/2 top-full z-50 w-[420px] -translate-x-1/2 pt-4"
                    >
                      <div className="glass rounded-[1.5rem] p-3">
                        <div className="grid gap-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="rounded-2xl px-4 py-3 transition hover:bg-forest-800/[0.04]"
                            >
                              <div className="text-sm font-medium text-forest-900">
                                {child.label}
                              </div>
                              {child.description ? (
                                <div className="mt-0.5 text-xs text-muted">
                                  {child.description}
                                </div>
                              ) : null}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className={cn(
                "hidden h-11 w-11 items-center justify-center rounded-full transition md:inline-flex",
                scrolled
                  ? "bg-forest-800/5 text-forest-800"
                  : "bg-white/10 text-white"
              )}
            >
              <Search className="h-4 w-4" />
            </button>
            <a
              href={whatsappUrl(
                SITE.whatsapp_number,
                "Hi Bindaas Garden, I'd like to enquire about your services."
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={cn(
                "hidden h-11 w-11 items-center justify-center rounded-full transition sm:inline-flex",
                scrolled
                  ? "bg-[#25D366]/15 text-[#128C7E]"
                  : "bg-white/10 text-white"
              )}
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <Button asChild variant={scrolled ? "gold" : "ghost"} size="sm" className="hidden md:inline-flex">
              <Link href="/booking">{SITE.homepage_cta_label}</Link>
            </Button>
            <button
              aria-label="Open menu"
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden",
                scrolled
                  ? "bg-forest-800 text-white"
                  : "bg-white/15 text-white"
              )}
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[60] bg-forest-950/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between px-5 py-5">
              <span className="font-display text-2xl text-white">Bindaas Garden</span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-2 px-5 pt-6">
              {NAV_LINKS.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-white/10 py-4 font-display text-3xl text-white"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8 flex flex-col gap-3">
                <Button asChild variant="gold" size="lg">
                  <Link href="/booking" onClick={() => setOpen(false)}>
                    Book Site Visit
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="lg">
                  <a
                    href={whatsappUrl(SITE.whatsapp_number)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Us
                  </a>
                </Button>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {searchOpen ? (
          <motion.div
            className="fixed inset-0 z-[70] flex items-start justify-center bg-forest-950/70 px-4 pt-28 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
          >
            <motion.form
              action="/search"
              className="glass w-full max-w-2xl rounded-[1.75rem] p-3"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 10, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 rounded-2xl bg-white px-4">
                <Search className="h-5 w-5 text-muted" />
                <input
                  name="q"
                  autoFocus
                  placeholder="Search services, projects, plants..."
                  className="h-14 w-full bg-transparent text-base outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="text-sm text-muted"
                >
                  Esc
                </button>
              </div>
            </motion.form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
