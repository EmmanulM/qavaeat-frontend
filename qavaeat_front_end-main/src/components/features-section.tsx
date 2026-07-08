"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { Button } from "./ui/button";
import { CalendarCheck, Clock, LayoutGrid, Zap, Utensils, type LucideIcon } from "lucide-react";
import { useRouter } from "next/navigation";

type FeatureCard = {
  icon: LucideIcon;
  title: string;
  description: string;
  pills: string[];
};

export function FeaturesSection() {
  const router = useRouter();
   const handlePreOrder = () => {
    router.replace("/auth");
   };
  
  
  const featureCards: FeatureCard[] = [
    {
      icon: CalendarCheck,
      title: "Weekly & Monthly Pre-ordering",
      description: "The most reliable meal planning app for professionals. Pre-order your meals for the entire week or month to ensure you never miss a healthy lunch.",
      pills: ["Weekly meal planning service", "Monthly meal plan service", "Automated scheduling"],
    },
    {
      icon: LayoutGrid,
      title: "Chef-Curated Meal Subscription",
      description: "Browse and subscribe to structured meal plans from verified chefs. From Keto to traditional, find an affordable meal plan that fits your lifestyle.",
      pills: ["Meal subscription service", "Prepaid meal plans", "Chef-curated menus"],
    },
    {
      icon: Clock,
      title: "Advanced Scheduling System",
      description: "Our meal planner app allows you to schedule delivery times in advance. No more last-minute decisions or waiting for on-demand deliveries.",
      pills: ["Lunch planning service", "Office lunch meal plans", "On-time delivery"],
    },
    {
      icon: Utensils,
      title: "Customizable Meal Prep Planning",
      description: "Discover a meal prep planning service that adapts to you. Swap meals, adjust portions, and manage your pre-orders with one tap.",
      pills: ["Meal prep planning service", "Affordable lunch plans", "Dietary customization"],
    },
    {
      icon: Zap,
      title: "5-Minute Weekly Scheduling",
      description: "Plan your entire week of meals in under 5 minutes. qavaeat is the fastest meal planner app for busy students and office workers.",
      pills: ["One-tap reordering", "Student meal plans", "Smart recommendations"],
    },
  ];

  return (
    <section className="px-4 py-16 sm:px-6 md:px-8 md:py-24 relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="bg-secondary text-secondary-foreground font-bold text-xs sm:text-sm px-4 py-1.5 rounded-full mb-4 inline-block uppercase tracking-wider">
            Elite Meal Planning App
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 text-foreground">
            Effortless <span className="text-primary">Meal Planning and Pre-ordering</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-medium max-w-3xl">
            Stop worrying about what to eat. qavaeat is the <strong>weekly meal planning service</strong> that automates your nutrition through advanced <strong>meal pre-ordering</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="scale-110 lg:scale-125"
            >
              <Image
                src="/qavaeat_mobile.png"
                alt="qavaeat meal planning app showing pre-ordered weekly calendar and chef menus"
                width={650}
                height={950}
                className="object-contain drop-shadow-2xl"
                priority
              />
            </motion.div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            {featureCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div key={index} whileHover={{ y: -6 }} className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-transparent via-muted/60 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition duration-500" />
                  <div className="relative bg-card border border-border rounded-3xl p-6 sm:p-8 flex items-start gap-6 shadow-md hover:shadow-xl transition-all duration-500">
                    <div className="bg-primary rounded-2xl p-4 flex items-center justify-center min-w-[64px] min-h-[64px] shadow-md group-hover:scale-110 group-hover:rotate-3 transition duration-300">
                      <Icon className="w-7 h-7 text-primary-foreground" strokeWidth={2.5} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">{card.title}</h3>
                      <p className="text-muted-foreground mb-4 text-sm sm:text-base leading-relaxed">{card.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {card.pills.map((pill, i) => (
                          <span key={i} className="bg-secondary text-secondary-foreground text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full hover:bg-primary hover:text-primary-foreground transition border border-border">
                            {pill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center mt-20 gap-4">
          <Button onClick={() => handlePreOrder()} className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-12 py-7 rounded-full shadow-xl transition-transform hover:scale-105">
            Pre-order Your First Meal Plan
          </Button>
          <p className="text-sm text-muted-foreground font-medium italic">
            Join the #1 meal subscription service for busy professionals.
          </p>
        </div>
      </div>
    </section>
  );
}