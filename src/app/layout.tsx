import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import MobileStickyCTA from "@/components/MobileStickyCTA";
import CallModal from "@/components/CallModal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Butterfly Pest Control Services Pvt Ltd | Best Pest Control Services in Hyderabad",
  description: "Professional Pest Control Services in Hyderabad. Expert termite treatment, cockroach control, mosquito control, rodent control, bed bug treatment, and complete pest management solutions.",
  keywords: [
    "Pest Control Hyderabad",
    "Best Pest Control Hyderabad",
    "Termite Treatment Hyderabad",
    "Cockroach Control Hyderabad",
    "Rodent Control Hyderabad",
    "Mosquito Control Hyderabad",
    "Bed Bug Treatment Hyderabad",
    "Pest Management Hyderabad",
    "Butterfly Pest Control Hyderabad"
  ],
  metadataBase: new URL("https://www.butterflypestcontrol.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Butterfly Pest Control Services Pvt Ltd",
    description: "Serving Hyderabad with Silent Wings, Powerful Results. Safe, eco-friendly, and effective pest management.",
    url: "https://www.butterflypestcontrol.com",
    siteName: "Butterfly Pest Control Services Pvt Ltd",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-sans">
        <Navbar />
        <main className="min-h-screen pt-24 pb-16 md:pb-0">
          {children}
        </main>
        <Footer />
        <FloatingCTA />
        <MobileStickyCTA />
        <CallModal />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Butterfly Pest Control Services Pvt Ltd",
              "image": "https://www.butterflypestcontrol.com/logo.png",
              "@id": "https://www.butterflypestcontrol.com/#localbusiness",
              "url": "https://www.butterflypestcontrol.com",
              "telephone": ["+91 9642180800", "+91 7671080105"],
              "email": "butterflypcs.hyd@gmail.com",
              "description": "Government Approved & Licensed Pest Control Company in Hyderabad. Offering professional termite treatment, cockroach control, mosquito control, rodent control, bed bug treatment, and complete pest management solutions.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Flat No. 301, MIG-214, Phase-II, HUDA Colony, Serilingampally",
                "addressLocality": "Hyderabad",
                "addressRegion": "Telangana",
                "postalCode": "500019",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "17.4815",
                "longitude": "78.3242"
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday"
                ],
                "opens": "08:00",
                "closes": "20:00"
              },
              "sameAs": [
                "https://www.instagram.com/butterfly_pest_control?igsh=MWxqeTc2OWkyZ2Nrdw=="
              ]
            })
          }}
        />
      </body>
    </html>
  );
}

