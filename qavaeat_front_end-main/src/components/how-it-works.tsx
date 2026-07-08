"use client";

import { motion, type Variants } from "framer-motion";
import { Button } from "./ui/button";
import { Wallet, Repeat, Activity, Check, type LucideIcon } from "lucide-react";
import { useRouter } from "next/navigation";

interface Step {
  id: number;
  icon: LucideIcon;
  title: string;
  description: string;
  benefits: string[];
  quote: string;
}

const howItWorksSteps: Step[] = [
  {
    id: 1,
    icon: Wallet,
    title: "Lock Your Meal Budget",
    description:
      "Set aside your weekly or monthly food budget into your qavaeat wallet. This money is reserved strictly for meals.",
    benefits: [
      "Separate food money from rent, transport, and emergencies",
      "Eliminate impulse spending and last-minute food decisions",
      "Start small and scale your budget as you build consistency",
    ],
    quote:
      "Just like you budget for bills, now you can budget for your lunch and lock it in.",
  },
  {
    id: 2,
    icon: Repeat,
    title: "Subscribe & Pay Automatically",
    description:
      "Choose meal plans from trusted chefs and kitchens. Payments happen seamlessly from your wallet with no repeated checkout.",
    benefits: [
      "Daily meals paid for without manual payments",
      "Real-time wallet balance after every meal",
      "No surprise charges or hidden costs",
    ],
    quote: "Clarity is power. Know exactly where your food money is going.",
  },
  {
    id: 3,
    icon: Activity,
    title: "Track, Optimize & Stay in Control",
    description:
      "Monitor your spending patterns, consumption history and remaining balance, all in one place.",
    benefits: [
      "Clear daily and monthly spending visibility",
      "Gentle alerts before you run low",
      "Rewards for consistent, disciplined usage",
    ],
    quote: "Turn financial discipline into a habit that pays you back.",
  },
];

export function HowItWorks() {
  const router = useRouter();
  const handlePlanning = () => {
    router.replace("/auth");
  };
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="relative w-full py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:px-24 flex flex-col items-center bg-background">
      <div className="text-center max-w-4xl mb-12 md:mb-20">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-4 py-1.5 md:px-6 md:py-2 rounded-full bg-secondary text-secondary-foreground text-[10px] md:text-xs font-bold tracking-widest uppercase mb-4 md:mb-8"
        >
          How It Works
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-extrabold text-foreground mb-4 md:mb-6 leading-tight"
        >
          A System of Eating Without Stress
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-base md:text-xl text-muted-foreground font-medium px-2"
        >
          qavaeat turns food into a predictable system so you always know what
          you&apos;ll eat, when you&apos;ll eat and how much you&apos;ll spend.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full max-w-7xl mb-16 md:mb-24"
      >
        {howItWorksSteps.map((step) => (
          <motion.div
            key={step.id}
            variants={cardVariants}
            whileHover={{ y: -10 }}
            className="bg-card border border-border rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-8 md:p-10 flex flex-col h-full shadow-xl relative overflow-hidden group"
          >
            <div className="absolute top-6 right-6 md:top-8 md:right-8 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-[9px] md:text-[10px] font-bold uppercase">
              Step {step.id}
            </div>
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-primary flex items-center justify-center mb-6 md:mb-8 shadow-lg shadow-primary/20">
              <step.icon
                className="w-6 h-6 md:w-8 md:h-8 text-primary-foreground"
                strokeWidth={1.5}
              />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">
              {step.title}
            </h3>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6 md:mb-8">
              {step.description}
            </p>
            <ul className="space-y-3 md:space-y-4 mb-auto">
              {step.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 w-4 h-4 md:w-5 md:h-5 rounded-full bg-secondary flex items-center justify-center">
                    <Check
                      className="w-2.5 h-2.5 md:w-3 md:h-3 text-secondary-foreground"
                      strokeWidth={3}
                    />
                  </div>
                  <span className="text-xs md:text-sm font-semibold text-card-foreground leading-snug">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 md:mt-10 pt-6 md:pt-8 border-t border-border">
              <p className="text-primary italic font-medium text-xs md:text-sm leading-relaxed">
                &ldquo;{step.quote}&rdquo;
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-6xl bg-primary rounded-[2rem] md:rounded-[2.5rem] py-12 md:py-16 px-6 md:px-16 text-center text-primary-foreground shadow-2xl relative overflow-hidden"
      >
        <h3 className="text-2xl md:text-4xl font-bold mb-4 relative z-10">
          Lock Your Meal Budget
        </h3>
        <p className="text-primary-foreground/80 text-base md:text-lg mb-8 md:mb-10 max-w-2xl mx-auto relative z-10 px-2">
          Join professionals who&apos;ve replaced daily food decisions with a
          simple, reliable meal system.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
          <Button
            onClick={() => handlePlanning()}
            className="bg-background text-primary hover:bg-background/90 font-bold text-base md:text-lg px-8 md:px-10 py-5 md:py-7 rounded-full h-auto transition-transform hover:scale-105 active:scale-95 w-full sm:w-auto"
          >
            Start Planning Your Meals
          </Button>
        </div>
        <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-primary-foreground/5 rounded-full -mr-16 -mt-16 md:-mr-20 md:-mt-20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 md:w-64 md:h-64 bg-primary-foreground/5 rounded-full -ml-16 -mb-16 md:-ml-20 md:-mb-20 blur-3xl" />
      </motion.div>
    </section>
  );
}