import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.qavaeat.com"),
  title: {
    default: "qavaeat | Weekly Meal Planning & Pre-ordering App — Nairobi",
    template: "%s | qavaeat",
  },
  description:
    "qavaeat is Nairobi's leading weekly meal planning and pre-ordering platform. Subscribe to chef-curated meal plans, lock your food budget, and enjoy stress-free meals.",
  openGraph: {
    siteName: "qavaeat",
    locale: "en_KE",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "qavaeat — Weekly Meal Planning App for Busy Professionals in Nairobi",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: "@qavaeat",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function IntroLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}