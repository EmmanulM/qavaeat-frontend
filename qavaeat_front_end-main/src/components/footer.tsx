"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, ChevronUp } from "lucide-react";

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}
function IconTwitter({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}
function IconFacebook({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}
function IconLinkedin({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

// Apple logo glyph — used for the App Store badge.
function IconApple({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-3.014 1.57-.12 0-.23-.02-.3-.03-.014-.1-.04-.32-.04-.55 0-1.14.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.077.4.077.59zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.39-1.94 2.77-3.43 2.79-1.444.04-1.91-.85-3.566-.85-1.657 0-2.182.83-3.55.89-1.43.06-2.52-1.49-3.477-2.87-1.887-2.75-3.33-7.76-1.39-11.14.96-1.68 2.69-2.74 4.56-2.77 1.42-.03 2.34.95 3.53.95 1.16 0 1.93-.95 3.55-.95.79 0 2.92.32 4.39 2.46-3.18 1.74-2.7 5.94-.18 7.55l.08.04z" />
    </svg>
  );
}

// Google "G" multi-color glyph — used for the Google Play badge.
function IconGooglePlay({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path
        d="M3.6 2.1c-.3.2-.5.5-.5.9v18c0 .4.2.7.5.9l9.9-9.9-9.9-9.9z"
        fill="#00D2FF"
      />
      <path
        d="M16.8 8.5l-3.6-2-9-4.9c-.3-.2-.6-.2-.9-.1l9.9 9.9 3.6-3.6v.7z"
        fill="#11D478"
      />
      <path
        d="M3.4 21.4c.3.1.6.1.9-.1l9-4.9 3.5-1.9-3.6-3.6-9.8 9.9v.6z"
        fill="#FFB900"
      />
      <path
        d="M16.8 15.5l3.6-2c.5-.3.8-.8.8-1.4s-.3-1.1-.8-1.4l-3.6-2-3.6 3.6 3.6 3.2z"
        fill="#FF3333"
      />
    </svg>
  );
}

interface FooterLink {
  label: string;
  href: string;
}
interface FooterColumn {
  title: string;
  links: FooterLink[];
}

const platformLinks: FooterColumn = {
  title: "PLATFORM",
  links: [
    { label: "Meal Plans", href: "#" },
    { label: "Chef-Curated Menus", href: "#" },
    { label: "Corporate & Event Orders", href: "#" },
    { label: "qavaeat for Business", href: "#" },
    { label: "FAQs & Support", href: "#" },
  ],
};
const companyLinks: FooterColumn = {
  title: "COMPANY",
  links: [
    { label: "Our Story", href: "#" },
    { label: "Our Chefs", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "News & Press", href: "#" },
    { label: "Investor Relations", href: "#" },
  ],
};
const legalLinks: FooterColumn = {
  title: "LEGAL & LEARN",
  links: [
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Delivery Policy", href: "#" },
    { label: "Cancellation Policy", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Guides", href: "#" },
  ],
};

const storeBadges = [
  {
    label: "App Store",
    sub: "Download on the",
    Icon: IconApple,
    href: "#",
  },
  {
    label: "Google Play",
    sub: "Get it on",
    Icon: IconGooglePlay,
    href: "#",
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  // Footer keeps its gradient — no CSS var equivalent for the dark-red gradient ends
  const linkHover = {
    rest: { x: 0, color: "#f3f4f6" },
    hover: { x: 4, color: "var(--secondary)", transition: { duration: 0.2 } },
  };
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer
      className="relative w-full pt-16 pb-8 px-6 md:px-12 lg:px-24 text-primary-foreground overflow-hidden"
      style={{
        background:
          "linear-gradient(90deg, #4A0404 0%, #8E0A0A 40%, var(--primary) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
        <div className="flex flex-col gap-6 items-start">
          <div className="relative w-32 h-20 md:w-40 md:h-32">
            <Image
              src="/logo.png"
              alt="qavaeat Logo"
              fill
              className="object-contain object-left"
            />
          </div>
          <div className="space-y-3">
            <a
              href="mailto:qavaeatdesk@gmail.com"
              className="flex items-center gap-3 text-sm hover:text-secondary transition-colors"
            >
              <Mail className="w-4 h-4 text-secondary" />
              qavaeatdesk@gmail.com
            </a>
            <p className="flex items-start gap-3 text-sm text-primary-foreground/80">
              <MapPin className="w-4 h-4 text-secondary flex-shrink-0" />
              Westlands, Nairobi
            </p>
          </div>
        </div>

        {[platformLinks, companyLinks, legalLinks].map((col) => (
          <div key={col.title}>
            <h4 className="text-secondary font-bold text-sm tracking-wider uppercase mb-6">
              {col.title}
            </h4>
            <ul className="space-y-4">
              {col.links.map((link, i) => (
                <motion.li
                  key={i}
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                >
                  <Link href={link.href}>
                    <motion.span
                      variants={linkHover}
                      className="text-sm font-medium inline-block"
                    >
                      {link.label}
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex flex-col gap-8">
          <div>
            <h4 className="text-secondary font-bold text-sm tracking-wider uppercase mb-4">
              STAY UPDATED
            </h4>
            <form
              className="flex flex-col gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Newsletter Email"
                className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-secondary transition-all"
              />
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="bg-secondary text-secondary-foreground font-bold text-xs py-3 rounded-lg uppercase tracking-widest shadow-md"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
          <div>
            <h4 className="text-secondary font-bold text-sm tracking-wider uppercase mb-3">
              CALL US
            </h4>
            <a
              href="tel:+254792016907"
              className="inline-flex items-center gap-2 text-sm font-bold bg-primary-foreground/10 px-4 py-2 rounded-lg border border-primary-foreground/10 hover:border-secondary transition-all"
            >
              <Phone className="w-4 h-4 text-secondary" />
              +254 792 016 907
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-primary-foreground/20">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <p className="text-[11px] md:text-xs font-medium text-primary-foreground/60 order-2 lg:order-1">
              © {currentYear} qavaeat Inc. | All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-[10px] md:text-xs font-bold uppercase tracking-widest order-1 lg:order-2">
              {["Privacy", "Terms", "Status", "Cookies"].map((label) => (
                <Link
                  key={label}
                  href="#"
                  className="hover:text-secondary transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 bg-black/20 p-6 rounded-2xl border border-primary-foreground/5">
            <div className="flex flex-wrap justify-center gap-3">
              {storeBadges.map(({ label, sub, Icon, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ y: -2, borderColor: "var(--secondary)" }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2.5 w-[150px] h-12 bg-black/40 rounded-xl px-3.5 border border-primary-foreground/15 hover:bg-black/60 cursor-pointer transition-colors"
                >
                  <Icon className="w-6 h-6 text-secondary flex-shrink-0" />
                  <span className="flex flex-col leading-tight text-left">
                    <span className="text-[8px] font-medium text-primary-foreground/70">
                      {sub}
                    </span>
                    <span className="text-[12px] font-bold text-primary-foreground tracking-tight">
                      {label}
                    </span>
                  </span>
                </motion.a>
              ))}
            </div>
            <div className="flex items-center gap-6 md:gap-10">
              <div className="flex gap-5">
                {[
                  { Icon: IconInstagram, href: "#" },
                  { Icon: IconTwitter, href: "#" },
                  { Icon: IconFacebook, href: "#" },
                  { Icon: IconLinkedin, href: "#" },
                ].map(({ Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    className="text-primary-foreground hover:text-secondary transition-all hover:-translate-y-1"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
              <button
                onClick={scrollToTop}
                className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center hover:scale-110 active:scale-90 transition-all shadow-xl shadow-black/20"
              >
                <ChevronUp className="w-5 h-5 stroke-[3px]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}