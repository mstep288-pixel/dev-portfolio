import type { Metadata } from "next";
import { Anton, Montserrat } from "next/font/google";
import "./globals.css";
import { SmoothScroll, Cursor, Preloader, Header, Footer, WhatsAppFloat } from "@/components/chrome";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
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
    images: [{ url: "/images/bg-hero.jpg", width: 1920, height: 1080 }],
  },
  icons: { icon: "/images/logo-mark.png", apple: "/images/logo-mark.png" },
  twitter: {
    card: "summary_large_image",
    title: "Michael Akinbodewa | Websites, Design and Video That Convert",
    description:
      "Booking websites, premium carousels, and short-form video engineered for bookings, showings, and sales.",
    images: ["/images/bg-hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anton.variable} ${montserrat.variable}`}>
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
