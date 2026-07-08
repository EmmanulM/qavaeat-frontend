"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2, XCircle, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

export function TransformationSection() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" as const },
  };

  const router = useRouter();

  const handlePreOrdering = () => {
    router.replace("/auth");
  };

  return (
    <section className="relative py-12 md:py-24 px-4 sm:px-8 md:px-12 lg:px-24 bg-background overflow-hidden">
      <div className="absolute top-[-50px] md:top-[-100px] left-1/2 -translate-x-1/2 w-[280px] md:w-[600px] h-[280px] md:h-[600px] bg-primary/5 blur-[60px] md:blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-10 md:mb-20">
          <motion.span
            {...fadeIn}
            className="inline-block px-4 py-1.5 md:px-6 md:py-2 rounded-full bg-secondary text-secondary-foreground text-[10px] md:text-xs font-bold tracking-widest uppercase mb-4 md:mb-8"
          >
            The Transformation
          </motion.span>
          <motion.h2
            {...fadeIn}
            className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-foreground mb-4 md:mb-6 leading-[1.1] tracking-tight"
          >
            End the Mental Burden of <br className="hidden sm:block" />
            <span className="text-primary">
              &ldquo;What&apos;s for Lunch?&rdquo;
            </span>
          </motion.h2>
          <p className="text-sm xs:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto font-medium px-2 leading-relaxed">
            Busy professionals lose hours to food-related decision fatigue.
            qavaeat is the <strong>meal planning app</strong> that automates
            your life via intelligent <strong>meal pre-ordering</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
          {/* BEFORE */}
          <motion.div
            whileHover={{ y: -5 }}
            className="relative flex flex-col rounded-[2rem] md:rounded-[2.5rem] bg-muted p-6 sm:p-8 lg:p-12 border border-border shadow-sm overflow-hidden transition-all"
          >
            <div className="mb-6 md:mb-8 overflow-hidden rounded-2xl md:rounded-3xl h-44 xs:h-52 md:h-64 lg:h-72 relative">
              <Image
                src="/stressed_pro.jpeg"
                alt="Busy professional overwhelmed"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <div className="bg-muted-foreground/20 p-1.5 md:p-2 rounded-xl">
                <XCircle className="text-muted-foreground w-4 h-4 md:w-6 md:h-6" />
              </div>
              <h3 className="text-lg md:text-2xl font-extrabold text-foreground tracking-tight">
                The &ldquo;Food Burden&rdquo;
              </h3>
            </div>
            <ul className="space-y-4 md:space-y-5 text-muted-foreground text-sm md:text-base font-medium grow mb-8 md:mb-12">
              <li className="flex items-start gap-3 leading-snug">
                <span className="text-primary mt-2 block w-1.5 h-1.5 rounded-full shrink-0" />
                Draining mental energy on daily choices.
              </li>
              <li className="flex items-start gap-3 leading-snug">
                <span className="text-primary mt-2 block w-1.5 h-1.5 rounded-full shrink-0" />
                Settling for expensive, unhealthy fast food.
              </li>
              <li className="flex items-start gap-3 leading-snug">
                <span className="text-primary mt-2 block w-1.5 h-1.5 rounded-full shrink-0" />
                Constant stress of an empty fridge.
              </li>
            </ul>
            <div className="pt-4 md:pt-6 border-t border-border">
              <p className="text-[10px] md:text-xs font-black text-muted-foreground uppercase tracking-widest">
                Status: Decision Fatigue
              </p>
            </div>
          </motion.div>

          {/* AFTER */}
          <motion.div
            whileHover={{ y: -5 }}
            className="relative flex flex-col rounded-[2rem] md:rounded-[2.5rem] bg-primary p-6 sm:p-8 lg:p-12 shadow-xl shadow-primary/20 overflow-hidden transition-all"
          >
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            <div className="mb-6 md:mb-8 overflow-hidden rounded-2xl md:rounded-3xl h-44 xs:h-52 md:h-64 lg:h-72 relative z-10">
              <Image
                src="/relieved_pro.jpeg"
                alt="Relieved professional"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex items-center gap-3 mb-4 md:mb-6 relative z-10">
              <div className="bg-secondary p-1.5 md:p-2 rounded-xl shadow-lg">
                <Sparkles className="text-secondary-foreground w-4 h-4 md:w-6 md:h-6 fill-current" />
              </div>
              <h3 className="text-lg md:text-2xl font-extrabold text-primary-foreground tracking-tight">
                The qavaeat Flow
              </h3>
            </div>
            <ul className="space-y-4 md:space-y-5 text-primary-foreground text-sm md:text-base font-semibold grow mb-8 md:mb-12 relative z-10">
              <li className="flex items-start gap-3 leading-snug">
                <CheckCircle2 className="text-secondary w-5 h-5 md:w-6 md:h-6 shrink-0 mt-0.5" />
                <span>
                  <strong>Weekly meal planning</strong> in 5 mins.
                </span>
              </li>
              <li className="flex items-start gap-3 leading-snug">
                <CheckCircle2 className="text-secondary w-5 h-5 md:w-6 md:h-6 shrink-0 mt-0.5" />
                <span>
                  Freshly <strong>pre-ordered</strong> meals on time.
                </span>
              </li>
              <li className="flex items-start gap-3 leading-snug">
                <CheckCircle2 className="text-secondary w-5 h-5 md:w-6 md:h-6 shrink-0 mt-0.5" />
                <span>Zero burden. Peak focus.</span>
              </li>
            </ul>
            <div className="pt-4 md:pt-6 border-t border-primary-foreground/20 relative z-10">
              <p className="text-[10px] md:text-xs font-black text-secondary uppercase tracking-widest">
                Status: Peak Performance
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 md:mt-28 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 text-center px-2">
          <div>
            <h4 className="text-base md:text-xl font-bold mb-2 md:mb-4 text-foreground">
              Reclaim 10+ Hours
            </h4>
            <p className="text-xs md:text-base text-muted-foreground">
              Put your nutrition on autopilot and stop wasting time on daily
              prep.
            </p>
          </div>
          <div>
            <h4 className="text-base md:text-xl font-bold mb-2 md:mb-4 text-foreground">
              Health on Autopilot
            </h4>
            <p className="text-xs md:text-base text-muted-foreground">
              Access <strong>affordable meal plans</strong> curated specifically
              for your busy lifestyle.
            </p>
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <h4 className="text-base md:text-xl font-bold mb-2 md:mb-4 text-foreground">
              Mental Clarity
            </h4>
            <p className="text-xs md:text-base text-muted-foreground">
              Eliminate the food burden. Your next meal is already taken care
              of.
            </p>
          </div>
        </div>

        <div className="mt-12 md:mt-24 flex flex-col items-center gap-6 px-4">
          <Button
            onClick={() => handlePreOrdering()}
            className="w-full sm:w-auto group bg-primary hover:bg-primary/90 text-primary-foreground px-8 md:px-12 py-6 md:py-8 rounded-full text-lg md:text-xl font-black shadow-xl transition-all active:scale-95 flex items-center justify-center gap-4"
          >
            Start Pre-ordering
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-muted-foreground text-[10px] md:text-sm font-semibold italic text-center">
            Optimized for busy professionals everywhere.
          </p>
        </div>
      </div>
    </section>
  );
}