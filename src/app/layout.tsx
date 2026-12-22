import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScroll, Cursor, Preloader, Header, Footer, WhatsAppFloat } from "@/components/chrome";

const anton = localFont({
  src: "../fonts/anton-400.woff2",
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const montserrat = localFont({
  src: [
    { path: "../fonts/montserrat-400.woff2", weight: "400" },
    { path: "../fonts/montserrat-500.woff2", weight: "500" },
    { path: "../fonts/montserrat-600.woff2", weight: "600" },
    { path: "../fonts/montserrat-700.woff2", weight: "700" },
  ],
  variable: "--font-montserrat",
  display: "swap",
});

const caveat = localFont({
  src: [
    { path: "../fonts/caveat-600.woff2", weight: "600" },
    { path: "../fonts/caveat-700.woff2", weight: "700" },
  ],
  variable: "--font-caveat",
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
    images: [{ url: "/images/bg-hero-dark.jpg", width: 1920, height: 1080 }],
  },
  icons: { icon: "/images/logo-mark.png", apple: "/images/logo-mark.png" },
  twitter: {
    card: "summary_large_image",
    title: "Michael Akinbodewa | Websites, Design and Video That Convert",
    description:
      "Booking websites, premium carousels, and short-form video engineered for bookings, showings, and sales.",
    images: ["/images/bg-hero-dark.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anton.variable} ${montserrat.variable} ${caveat.variable}`}>
      <body>
        <SmoothScroll>
          <Preloader />
          <Cursor />
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </SmoothScroll>
      </body>
    </html>
  );
}
