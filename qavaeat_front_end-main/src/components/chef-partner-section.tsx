"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Verified,
  TrendingUp,
  Zap,
  Wallet,
  ChevronRight,
  Users,
} from "lucide-react";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

const chefBenefits = [
  {
    icon: Verified,
    title: "Build Your Brand",
    desc: "Get verified and showcase your meal plans to high-quality clients.",
  },
  {
    icon: TrendingUp,
    title: "Grow Your Business",
    desc: "Turn your weekly menus into scalable subscription meal plans.",
  },
  {
    icon: Zap,
    title: "Weekly Orders",
    desc: "Receive consistent weekly orders from subscribed customers.",
  },
  {
    icon: Wallet,
    title: "Guaranteed Payments",
    desc: "We handle payments and logistics so you focus on cooking.",
  },
];

const chefStats = [
  { label: "Avg Weekly Earnings", value: "KES 25K+" },
  { label: "Active Chefs", value: "120+" },
  { label: "Weekly Orders", value: "1,200+" },
];

export function ChefPartnerSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const router = useRouter();
  const handleBecomeChefPartner = () => {
    router.replace("/register");
  };

  return (
    <section className="bg-background py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Badge */}
      <motion.div
        className="text-center mb-10 md:mb-16 lg:mb-20"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onClick={() => handleBecomeChefPartner()}
      >
        <span className="inline-block px-5 py-2 rounded-full bg-secondary text-primary text-xs font-bold tracking-widest uppercase">
          BECOME A PARTNER
        </span>
      </motion.div>

      {/* Main grid: 1-col mobile → 1-col tablet → 2-col desktop */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* ── LEFT: content ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Headline */}
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-4 md:mb-6 tracking-tight text-foreground"
          >
            Turn Your Menus Into <br className="hidden sm:block" />
            <span className="text-primary">Weekly Income.</span>
          </motion.h2>

          {/* Sub */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-muted-foreground mb-8 md:mb-10 max-w-xl leading-relaxed"
          >
            Join qavaeat&apos;s network of verified chefs and earn predictable
            weekly income from professional customers who subscribe to your meal
            plans.
          </motion.p>

          {/* Stats bar */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-6 md:gap-8 mb-8 md:mb-12 border-b border-border pb-8 md:pb-10"
          >
            {chefStats.map((stat, i) => (
              <div key={i}>
                <p className="text-2xl md:text-3xl font-black text-primary">
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm font-semibold text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Benefits grid: 1-col mobile → 2-col sm+ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-8 md:mb-12">
            {chefBenefits.map((b, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-card p-5 md:p-6 rounded-2xl shadow-sm border border-border transition-all hover:shadow-xl"
              >
                <div className="w-9 h-9 md:w-10 md:h-10 bg-secondary/20 rounded-lg flex items-center justify-center mb-3 md:mb-4">
                  <b.icon className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                </div>
                <h4 className="font-bold text-card-foreground text-sm md:text-base mb-1">
                  {b.title}
                </h4>
                <p className="text-xs md:text-sm text-muted-foreground leading-snug">
                  {b.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div variants={itemVariants}>
            <Link
              href="/chef-application-form"
              className="block w-full sm:w-auto sm:inline-block"
            >
              <Button
                onClick={() => handleBecomeChefPartner()}
                className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-8 md:px-10 py-5 md:py-7 rounded-full text-base md:text-lg font-bold shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group transition-all"
              >
                Become a Partner Chef
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* ── RIGHT: chef image + floating cards ── */}
        <motion.div
          className="relative flex justify-center lg:justify-end mt-4 lg:mt-0"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          {/* Constrain the whole visual block so floating cards don't escape */}
          <div className="relative w-full max-w-[420px] sm:max-w-[480px] lg:max-w-[500px] mx-auto lg:mx-0">
            {/* Chef image */}
            <div className="relative w-full min-h-[320px] sm:min-h-[420px] md:min-h-[500px] lg:min-h-[580px]">
              <Image
                src="/qavaeat_chef.png"
                alt="qavaeat Partner Chef"
                fill
                priority
                className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 480px, 500px"
              />
            </div>

            {/* Floating card: Subscribers — top-left */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut" as const,
              }}
              className="absolute top-4 -left-2 sm:top-8 sm:-left-6 z-20 bg-card/90 backdrop-blur-md p-3 sm:p-4 md:p-5 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-border w-44 sm:w-52 md:w-60"
            >
              <div className="flex items-center gap-2 md:gap-3 mb-1 md:mb-2">
                <div className="p-1.5 md:p-2 bg-primary/10 rounded-lg">
                  <Users className="text-primary w-4 h-4 md:w-5 md:h-5" />
                </div>
                <p className="font-bold text-card-foreground text-xs md:text-sm">
                  New Subscribers
                </p>
              </div>
              <p className="text-xl md:text-2xl font-black text-primary">
                +32{" "}
                <span className="text-xs md:text-sm font-bold text-muted-foreground">
                  This Week
                </span>
              </p>
            </motion.div>

            {/* Floating card: Payout — bottom-right */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut" as const,
                delay: 1,
              }}
              className="absolute bottom-4 -right-2 sm:bottom-8 sm:-right-4 z-20 bg-card/90 backdrop-blur-md p-4 md:p-6 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-border w-48 sm:w-56 md:w-64"
            >
              <div className="flex items-center gap-2 md:gap-3 mb-1 md:mb-2">
                <div className="p-1.5 md:p-2 bg-secondary/20 rounded-lg">
                  <Wallet className="text-primary w-4 h-4 md:w-5 md:h-5" />
                </div>
                <p className="font-bold text-card-foreground text-xs md:text-sm">
                  Weekly Payout
                </p>
              </div>
              <p className="text-xl md:text-2xl font-black text-primary">
                KES 28,400
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                  <motion.span
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    className="block h-full bg-green-500"
                  />
                </span>
                <span className="text-[10px] font-bold text-green-600 uppercase">
                  Paid
                </span>
              </div>
            </motion.div>

            {/* Decorative glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-secondary/5 rounded-full blur-3xl -z-10" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
