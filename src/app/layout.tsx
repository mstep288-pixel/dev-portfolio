import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScroll, Header, Footer, WhatsAppFloat } from "@/components/chrome";

/* Self-hosted Inter only. No build-time Google fetch. */
const inter = localFont({
  src: [
    { path: "../fonts/inter-400.woff2", weight: "400" },
    { path: "../fonts/inter-500.woff2", weight: "500" },
    { path: "../fonts/inter-600.woff2", weight: "600" },
    { path: "../fonts/inter-700.woff2", weight: "700" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: "Michael Akinbodewa | Websites, Design and Video That Convert",
  description:
    "Dev builds booking websites, carousel design systems, illustration, book design, and short-form video that turn scrollers into clients. Lagos based, working worldwide.",
  openGraph: {
    title: "Michael Akinbodewa | Websites, Design and Video That Convert",
    description:
      "Booking websites, premium carousels, and short-form video engineered for bookings, showings, and sales.",
    type: "website",
    images: [{ url: "/works/site-christone.jpg", width: 1280, height: 800 }],
  },
  icons: { icon: "/images/logo-mark.png", apple: "/images/logo-mark.png" },
  twitter: {
    card: "summary_large_image",
    title: "Michael Akinbodewa | Websites, Design and Video That Convert",
    description:
      "Booking websites, premium carousels, and short-form video engineered for bookings, showings, and sales.",
    images: ["/works/site-christone.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="grain">
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </SmoothScroll>
      </body>
    </html>
  );
}
