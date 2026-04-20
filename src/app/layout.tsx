import type { Metadata } from "next";
import { Geist, Fraunces } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SameDayStripe } from "@/components/SameDayStripe";
import { JsonLd } from "@/components/JsonLd";
import { business, owners, brandsServiced, reviews } from "@/lib/content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ryans-laundry-repair.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ryan's Laundry Repair. Family run laundry repair in the Bay Area.",
    template: "%s. Ryan's Laundry Repair.",
  },
  description:
    "Family owned washer, dryer, and vent repair across the San Francisco Bay Area. Residential service and commercial preventative maintenance agreements. We service Speed Queen, Maytag, Whirlpool, LG, GE, Bosch, and more.",
  openGraph: {
    title: "Ryan's Laundry Repair. Family run laundry repair in the Bay Area.",
    description:
      "Washer, dryer, and vent repair across the San Francisco Bay Area. Same day or next day. Family owned.",
    type: "website",
    locale: "en_US",
    siteName: "Ryan's Laundry Repair",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryan's Laundry Repair",
    description:
      "Washer, dryer, and vent repair across the San Francisco Bay Area. Same day or next day. Family owned.",
  },
  robots: { index: true, follow: true },
};

const verifiedReviews = reviews.filter((r) => r.verified);
const averageRating =
  verifiedReviews.length > 0
    ? verifiedReviews.reduce((s, r) => s + r.rating, 0) / verifiedReviews.length
    : null;

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://ryanslaundryrepair.com/#business",
  name: business.name,
  image: "https://ryanslaundryrepair.com/owners/ryan.jpg",
  logo: "https://ryanslaundryrepair.com/brand/rlr-logo.jpg",
  description:
    "Family owned washer and dryer repair across the San Francisco Bay Area. Residential service and commercial preventative maintenance agreements. We service Speed Queen, Maytag, Whirlpool, LG, GE, Bosch, and more.",
  url: "https://ryanslaundryrepair.com",
  telephone: owners[2].phoneRaw,
  email: business.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressRegion: "CA",
    addressLocality: "San Francisco Bay Area",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "San Francisco" },
    { "@type": "City", name: "San Mateo" },
    { "@type": "City", name: "Redwood City" },
    { "@type": "City", name: "Palo Alto" },
    { "@type": "City", name: "Mountain View" },
    { "@type": "City", name: "San Jose" },
    { "@type": "City", name: "Fremont" },
    { "@type": "City", name: "Hayward" },
    { "@type": "City", name: "Oakland" },
    { "@type": "City", name: "Berkeley" },
    { "@type": "City", name: "Daly City" },
    { "@type": "City", name: "South San Francisco" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
  makesOffer: brandsServiced.map((b) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: `${b} washer and dryer repair` },
  })),
  employee: owners.map((o) => ({
    "@type": "Person",
    name: o.name,
    jobTitle: o.role,
    telephone: o.phoneRaw,
  })),
  ...(averageRating !== null && verifiedReviews.length > 0
    ? {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: averageRating.toFixed(1),
          reviewCount: verifiedReviews.length,
        },
        review: verifiedReviews.map((r) => ({
          "@type": "Review",
          reviewRating: {
            "@type": "Rating",
            ratingValue: r.rating,
            bestRating: 5,
          },
          author: { "@type": "Person", name: r.author },
          reviewBody: r.quote,
        })),
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-ink">
        <JsonLd data={localBusinessJsonLd} />
        <SameDayStripe />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
