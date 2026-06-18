import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Toaster } from "sonner";

import { AppointmentModal } from "@/components/appointment/AppointmentModal";
import { AppointmentProvider } from "@/components/appointment/AppointmentProvider";
import { LanguageProvider } from "@/components/shared/LanguageProvider";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { Navbar } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/shared/JsonLd";
import { siteConfig } from "@/lib/site-config";

import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Best Dental Clinic in Ranchi, Hinoo | Karuna Dental Clinic",
  description:
    "Karuna Dental Clinic is the best dental clinic in Hinoo, Ranchi. Led by Dr. Karun, we offer pain-free dental implants, root canals, braces, and cosmetic dentistry.",
  keywords: [
    "best dental clinic in ranchi",
    "best dental clinic in hinoo",
    "dentist in ranchi",
    "dentist in hinoo ranchi",
    "karuna dental clinic ranchi",
    "root canal treatment in ranchi",
    "dental implants ranchi",
    "teeth whitening ranchi",
    "painless dentist ranchi",
  ],
  openGraph: {
    title: "Best Dental Clinic in Ranchi, Hinoo | Karuna Dental Clinic",
    description:
      "Looking for the best dentist in Hinoo, Ranchi? Karuna Dental Clinic offers expert, painless dental treatments under Dr. Karun in a warm, relaxing environment.",
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Dental Clinic in Ranchi, Hinoo | Karuna Dental Clinic",
    description:
      "Karuna Dental Clinic is the best dental clinic in Hinoo, Ranchi. Expert implants, root canals, and cosmetic design by Dr. Karun.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <JsonLd />
      </head>
      <body className="min-h-full bg-cream font-sans text-charcoal">
        <LanguageProvider>
          <AppointmentProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <FloatingActions />
            <MobileStickyBar />
            <AppointmentModal />
            <Toaster
              position="top-center"
              toastOptions={{
                classNames: {
                  toast:
                    "bg-ivory border-beige text-charcoal shadow-soft-md rounded-xl",
                },
              }}
            />
          </AppointmentProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
