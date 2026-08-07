import Link from "next/link";
import { Button } from "@/components/atoms/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-forest-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(196,163,90,0.16),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(139,154,91,0.18),transparent_35%)]" />
      <div className="noise-overlay" />
      <div className="container-luxury relative py-32 text-center">
        <p className="text-xs tracking-[0.24em] text-gold-400 uppercase">
          404
        </p>
        <h1 className="mt-4 font-display text-5xl md:text-7xl">
          This path has grown over
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-base text-white/70 md:text-lg">
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved. Let&apos;s get you back to the garden.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button asChild variant="gold" size="lg">
            <Link href="/">Return home</Link>
          </Button>
          <Button asChild variant="ghost" size="lg">
            <Link href="/contact">Contact us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
