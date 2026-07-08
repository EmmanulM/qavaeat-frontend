import type { Metadata } from "next";

import { HeroSection } from "@/components/hero-section";

import { HowItWorks } from "../../components/how-it-works";
import { TransformationSection } from "../../components/transformation-section";
import { MarketplaceSection } from "../../components/marketplace-section";
import { ChefPartnerSection } from "../../components/chef-partner-section";
import { TestimonialsSection } from "../../components/testimonials-section";
import { FAQSection } from "../../components/faq-section";
import { Footer } from "../../components/footer";
import { FeaturesSection } from "../../components/features-section";

export const metadata: Metadata = {
  title: {
    default: "qavaeat | #1 Weekly Meal Planning & Pre-ordering App in Nairobi",
    template: "%s | qavaeat",
  },
  description:
    "qavaeat is Nairobi's leading weekly meal planning and pre-ordering platform. Subscribe to chef-curated meal plans, lock your food budget, and enjoy stress-free meals delivered on time. Join 500+ professionals today.",
  keywords: [
    "meal planning app Nairobi",
    "weekly meal planning service Kenya",
    "meal pre-ordering platform",
    "chef curated meal plans",
    "meal subscription service Nairobi",
    "prepaid meal plans Kenya",
    "office lunch meal plans",
    "affordable meal plans Nairobi",
    "meal prep planning service",
    "food budget app Kenya",
    "qavaeat",
  ],

  metadataBase: new URL("https://www.qavaeat.com"),
  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: "https://www.qavaeat.com",
    siteName: "qavaeat",
    title: "qavaeat | Weekly Meal Planning & Pre-ordering App — Nairobi",
    description:
      "Stop deciding what to eat every day. qavaeat connects you with verified chefs who build weekly meal plans around your budget. Pre-order, subscribe, and eat better.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "qavaeat — Weekly Meal Planning App for Busy Professionals in Nairobi",
      },
    ],
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    site: "@qavaeat",
    creator: "@qavaeat",
    title: "qavaeat | Weekly Meal Planning & Pre-ordering App — Nairobi",
    description:
      "Stop deciding what to eat every day. qavaeat connects you with verified chefs who build weekly meal plans around your budget.",
    images: ["/og-image.png"],
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  applicationName: "qavaeat",
  authors: [{ name: "qavaeat Inc.", url: "https://www.qavaeat.com" }],
  category: "Food & Drink",
};

// ─── Viewport ────────────────────────────────────────────────────────────────
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    // 1. Organisation
    {
      "@type": "Organization",
      "@id": "https://www.qavaeat.com/#organization",
      name: "qavaeat",
      url: "https://www.qavaeat.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.qavaeat.com/qavaeat_logo.png",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+254792016907",
        contactType: "customer service",
        areaServed: "KE",
        availableLanguage: "English",
      },
      sameAs: [
        "https://www.instagram.com/qavaeat",
        "https://www.twitter.com/qavaeat",
        "https://www.facebook.com/qavaeat",
        "https://www.linkedin.com/company/qavaeat",
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Westlands",
        addressLocality: "Nairobi",
        addressCountry: "KE",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.qavaeat.com/#website",
      url: "https://www.qavaeat.com",
      name: "qavaeat",
      description:
        "Nairobi's leading weekly meal planning and pre-ordering platform for busy professionals.",
      publisher: { "@id": "https://www.qavaeat.com/#organization" },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://www.qavaeat.com/menu?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
    // 3. SoftwareApplication — for the meal planning app itself
    {
      "@type": "SoftwareApplication",
      name: "qavaeat",
      operatingSystem: "iOS, Android, Web",
      applicationCategory: "LifestyleApplication",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "KES",
        description: "Free to sign up. Pay only for your meal plan.",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "500",
        bestRating: "5",
      },
    },
    // 4. FAQPage — powers FAQ rich results in Google Search
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is Qavaeat a food delivery app?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Qavaeat is a meal planning and pre-ordering platform. We connect you with trusted partner chefs who curate weekly meal plans. You browse, pick a plan, set your budget, and your meals are handled. Think of it as your personal meal planner, not a delivery app.",
          },
        },
        {
          "@type": "Question",
          name: "How does payment work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You load your qavaeat wallet upfront. Your chosen meal plan is then deducted automatically, ensuring your food budget is locked and protected from impulse spending.",
          },
        },
        {
          "@type": "Question",
          name: "What happens if I miss my meal or change my plans?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our system is built for flexibility. You can pause or reschedule meals within the app guidelines, ensuring your credits stay safe for when you actually need them.",
          },
        },
        {
          "@type": "Question",
          name: "Who prepares the meals?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "All meals are prepared by our verified partner chefs — real culinary professionals who have passed our vetting process. Each chef profile shows their certifications, ratings, and specialties so you know exactly who is cooking for you.",
          },
        },
        {
          "@type": "Question",
          name: "Can I choose what I eat?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. You select from curated meal plans that fit your dietary preferences (Keto, Traditional, Vegetarian, etc.) when you set up your weekly schedule.",
          },
        },
      ],
    },
  ],
};

// ─── Page ────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen w-full">
        <HeroSection />
        <FeaturesSection />
        <HowItWorks />
        <TransformationSection />
        <MarketplaceSection />
        <ChefPartnerSection />
        <TestimonialsSection />
        <FAQSection />
        <Footer />
      </main>
    </>
  );
}
