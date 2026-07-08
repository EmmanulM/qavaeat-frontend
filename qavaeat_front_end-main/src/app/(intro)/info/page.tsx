"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const CheckIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
    <path
      fillRule="evenodd"
      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
      clipRule="evenodd"
    />
  </svg>
);

const PlayIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
      clipRule="evenodd"
    />
  </svg>
);

const ArrowRightIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
    <path
      fillRule="evenodd"
      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
      clipRule="evenodd"
    />
  </svg>
);

const ShieldIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="w-6 h-6"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  </svg>
);

const AlertIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path
      fillRule="evenodd"
      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
      clipRule="evenodd"
    />
  </svg>
);

// ── Why-partner cards ────────────────────────────────────────────────────────

const whyCards = [
  {
    emoji: "📊",
    title: "Predictable Orders",
    body: "Receive scheduled meal requests from customers who have already committed to their meals in advance.",
  },
  {
    emoji: "⚡",
    title: "Faster & More Reliable Payments",
    body: "Payments are processed through the qavaeat platform and remitted directly to your account according to our payment schedule.",
  },
  {
    emoji: "🍳",
    title: "Better Kitchen Planning",
    body: "Know upcoming demand earlier and prepare ingredients, inventory, and staffing more efficiently.",
  },
  {
    emoji: "👥",
    title: "Access to Recurring Customers",
    body: "Build long-term customer relationships through repeat meal plans rather than one-time purchases.",
  },
  {
    emoji: "📈",
    title: "Business Growth Insights",
    body: "Gain visibility into your order performance and customer demand trends as qavaeat expands its vendor tools.",
  },
];

// ── How it works steps ───────────────────────────────────────────────────────

const steps = [
  {
    num: 1,
    icon: "👤",
    title: "Create Profile",
    body: "Sign up and tell us about your food business.",
  },
  {
    num: 2,
    icon: "✅",
    title: "Get Verified",
    body: "We verify your business to build trust with customers.",
  },
  {
    num: 3,
    icon: "📋",
    title: "Upload Menus",
    body: "Add your menus, prices and food photos.",
  },
  {
    num: 4,
    icon: "📦",
    title: "Receive Orders",
    body: "Get scheduled orders from customers.",
  },
  {
    num: 5,
    icon: "🍽️",
    title: "Prepare Meals",
    body: "Prepare and deliver quality meals over time.",
  },
  {
    num: 6,
    icon: "💰",
    title: "Get Paid",
    body: "Receive payments as per our agreed commission and payment schedule.",
  },
];

const stepColors = [
  "#DD3131",
  "#F4CD2E",
  "#DD3131",
  "#F4CD2E",
  "#DD3131",
  "#007606",
];

// ── Platform expectations ────────────────────────────────────────────────────

const expectations = [
  "Provide accurate and truthful information.",
  "Maintain food quality and safety standards.",
  "Fulfill confirmed orders with the set timelines.",
  "Keep menu availability and pricing up to date.",
  "Comply with food safety and business regulations.",
  "Agree to Qavaeat's commission and payment processing terms.",
  "Respect customer service and dispute resolution procedures.",
];

// ── Checkbox + CTA sub-component ─────────────────────────────────────────────

interface ConsentCTAProps {
  id: string;
  href: string;
  label: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function ConsentCTA({ id, href, label, checked, onChange }: ConsentCTAProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <label
        htmlFor={id}
        className="flex items-start gap-3 cursor-pointer flex-1 min-w-0"
      >
        <div
          className={`
            mt-0.5 flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors
            ${
              checked
                ? "bg-[#DD3131] border-[#DD3131] text-white"
                : "border-[#858484] bg-white hover:border-[#DD3131]"
            }
          `}
        >
          {checked && <CheckIcon />}
        </div>
        <input
          id={id}
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={onChange}
        />
        <span className="text-sm text-[#858484] leading-relaxed">
          I have read and understood the information above and agree to
          Qavaeat&apos;s{" "}
          <a
            href="/terms"
            className="text-[#DD3131] underline hover:opacity-80 transition-opacity"
          >
            Terms of Service
          </a>{" "}
          and{" "}
          <a
            href="/privacy"
            className="text-[#DD3131] underline hover:opacity-80 transition-opacity"
          >
            Privacy Policy
          </a>
          .
        </span>
      </label>

      <Link
        href={checked ? href : "#"}
        aria-disabled={!checked}
        onClick={(e) => !checked && e.preventDefault()}
        className={`
          flex-shrink-0 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#DD3131] focus:ring-offset-2
          ${
            checked
              ? "bg-[#DD3131] text-white hover:bg-[#c02828] shadow-md hover:shadow-lg"
              : "bg-[#EBE9E9] text-[#858484] cursor-not-allowed pointer-events-none"
          }
        `}
      >
        {label}
      </Link>
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────

export default function VendorOnboardingPage() {
  const [heroChecked, setHeroChecked] = useState(false);
  const [midChecked, setMidChecked] = useState(false);
  const [footerChecked, setFooterChecked] = useState(false);

  // Any one of the three checkboxes enables all CTAs
  const anyChecked = heroChecked || midChecked || footerChecked;

  return (
    <div className="min-h-screen bg-white text-[#858484] font-sans">
      {/* ── Hero ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl sm:text-5xl font-black text-[#1A1A1A] leading-tight mb-4">
              Grow Your Food Business{" "}
              <span className="text-[#DD3131]">with Predictable Demand.</span>
            </h1>
            <p className="text-base text-[#858484] leading-relaxed mb-4">
              qavaeat helps chefs and food vendors receive structured, prepaid
              meal demand from professionals and students who plan their meals
              in advance.
            </p>
            <p className="text-base text-[#858484] leading-relaxed mb-8">
              Instead of relying solely on unpredictable daily orders, qavaeat
              enables customers to schedule meals ahead of time, helping you
              prepare with greater confidence, reduce waste, and build more
              consistent revenue.
            </p>

            {/* Hero checkbox + CTA */}
            <div className="space-y-5">
              <ConsentCTA
                id="hero-consent"
                href="/register"
                label="Create your Business Profile"
                checked={heroChecked}
                onChange={(e) => setHeroChecked(e.target.checked)}
              />

              {/* Watch Tutorial — always available */}
              <div>
                <button className="flex items-center gap-2 border-2 border-[#DD3131] text-[#DD3131] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#DD3131] hover:text-white transition-colors">
                  <PlayIcon />
                  Watch Tutorial
                </button>
              </div>
            </div>
          </div>

          {/* Image placeholder */}
          <div className="order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden bg-[#EBE9E9] aspect-[4/3] lg:aspect-auto lg:h-[420px]">
              <Image
                src="/chef_pic.png"
                alt="qavaeat chef"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
              />
              {/* Decorative accents over image */}
              <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-[#F4CD2E] opacity-40 pointer-events-none" />
              <div className="absolute bottom-6 left-6 w-6 h-6 rounded-full bg-[#DD3131] opacity-30 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Partner ── */}
      <section className="bg-[#FAFAFA] border-y border-[#EBE9E9] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A1A] mb-10">
            Why Partner with Qavaeat?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {whyCards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-xl border border-[#EBE9E9] p-5 hover:shadow-md hover:border-[#DD3131]/20 transition-all duration-200 group"
              >
                <div className="text-2xl mb-3 group-hover:scale-110 transition-transform duration-200">
                  {card.emoji}
                </div>
                <h3 className="text-sm font-bold text-[#1A1A1A] mb-2 leading-snug">
                  {card.title}
                </h3>
                <p className="text-xs text-[#858484] leading-relaxed">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A1A] mb-10">
          How Qavaeat works
        </h2>

        {/* Steps grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="flex flex-col items-center text-center"
            >
              {/* Number badge */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-black mb-3 shadow-md"
                style={{ backgroundColor: stepColors[i] }}
              >
                {step.num}
              </div>
              {/* Icon circle */}
              <div className="w-12 h-12 rounded-xl bg-[#EBE9E9] flex items-center justify-center text-xl mb-3">
                {step.icon}
              </div>
              <h3 className="text-xs font-bold text-[#1A1A1A] mb-1">
                {step.title}
              </h3>
              <p className="text-xs text-[#858484] leading-relaxed">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        {/* Mid consent + CTA */}
        <div className="bg-[#FAFAFA] border border-[#EBE9E9] rounded-xl p-6">
          <ConsentCTA
            id="mid-consent"
            href="/register"
            label="Proceed with Onboarding"
            checked={midChecked}
            onChange={(e) => setMidChecked(e.target.checked)}
          />
        </div>
      </section>

      {/* ── Data & Platform ── */}
      <section className="bg-[#FAFAFA] border-y border-[#EBE9E9] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Data Privacy */}
            <div className="bg-white rounded-2xl border border-[#EBE9E9] p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-full bg-[#F4CD2E]/20 flex items-center justify-center text-[#F4CD2E]">
                  <ShieldIcon />
                </div>
                <h3 className="text-lg font-black text-[#1A1A1A]">
                  Data Privacy & Consent
                </h3>
              </div>
              <p className="text-sm text-[#858484] leading-relaxed mb-8">
                At Qavaeat we take your privacy seriously. We collect and
                process information that you voluntarily submit to provide our
                services and improve your experience.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  {
                    emoji: "🔒",
                    title: "Secure Storage",
                    body: "Your information is stored securely.",
                  },
                  {
                    emoji: "👁️",
                    title: "Transparent Usage",
                    body: "We use your data to help customers discover your business.",
                  },
                  {
                    emoji: "🔑",
                    title: "Controlled Access",
                    body: "Only authorized personnel can access your information.",
                  },
                  {
                    emoji: "⚖️",
                    title: "Your Rights Matter",
                    body: "You may request updates or corrections to your information.",
                  },
                ].map((item) => (
                  <div key={item.title}>
                    <div className="text-xl mb-1.5">{item.emoji}</div>
                    <p className="text-xs font-bold text-[#1A1A1A] mb-1">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#858484] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href="/privacy"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#DD3131] hover:gap-3 transition-all"
              >
                Read Our Privacy Policy <ArrowRightIcon />
              </a>
            </div>

            {/* Platform Expectations */}
            <div className="bg-white rounded-2xl border border-[#EBE9E9] p-8 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-full bg-[#DD3131]/10 flex items-center justify-center text-[#DD3131]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5"
                  >
                    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-lg font-black text-[#1A1A1A]">
                  Platform Expectations
                </h3>
              </div>
              <p className="text-sm text-[#858484] mb-6">
                To maintain customer trust, all Qavaeat partners agree to:
              </p>

              <ul className="space-y-3 flex-1 mb-6">
                {expectations.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-4 h-4 mt-0.5 rounded text-[#007606]">
                      <svg
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-4 h-4"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    <span className="text-sm text-[#858484]">{item}</span>
                  </li>
                ))}
              </ul>

              {/* Warning */}
              <div className="flex items-start gap-3 bg-[#DD3131]/10 border border-[#DD3131]/20 rounded-xl p-4">
                <span className="flex-shrink-0 text-[#DD3131] mt-0.5">
                  <AlertIcon />
                </span>
                <p className="text-sm text-[#DD3131] font-medium leading-snug">
                  Failure to comply with platform standards may result in
                  account suspension or removal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer CTA ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="border border-[#EBE9E9] rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Left */}
            <div className="flex items-center gap-4 flex-shrink-0">
              <div className="w-12 h-12 rounded-full bg-[#DD3131]/10 flex items-center justify-center text-2xl">
                🍳
              </div>
              <div>
                <h3 className="text-base font-black text-[#1A1A1A]">
                  Ready to Join Qavaeat?
                </h3>
                <p className="text-sm text-[#858484]">
                  You are one step away from becoming a verified Qavaeat
                  partner.
                </p>
              </div>
            </div>

            {/* Spacer */}
            <div className="flex-1 w-full">
              <ConsentCTA
                id="footer-consent"
                href="/register"
                label="Proceed with Onboarding"
                checked={footerChecked}
                onChange={(e) => setFooterChecked(e.target.checked)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Page footer ── */}
      <footer className="border-t border-[#EBE9E9] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#858484]">
          <span>
            <span className="font-black text-sm">
              <span className="text-[#DD3131]">Qava</span>
              <span className="text-[#F4CD2E]">Eat</span>
            </span>{" "}
            © {new Date().getFullYear()}
          </span>
          <div className="flex gap-5">
            <a href="/terms" className="hover:text-[#DD3131] transition-colors">
              Terms of Service
            </a>
            <a
              href="/privacy"
              className="hover:text-[#DD3131] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/contact"
              className="hover:text-[#DD3131] transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
