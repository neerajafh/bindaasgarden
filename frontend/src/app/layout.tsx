import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { Toaster } from "sonner";
import { Navbar } from "@/components/organisms/layout/Navbar";
import { Footer } from "@/components/organisms/layout/Footer";
import { SmoothScroll } from "@/components/organisms/layout/SmoothScroll";
import { buildMetadata, organizationSchema } from "@/lib/seo";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = buildMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${cormorant.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema()),
          }}
        />
        <SmoothScroll>
          <Navbar />
          <main className="page-enter min-h-screen">{children}</main>
          <Footer />
        </SmoothScroll>
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
