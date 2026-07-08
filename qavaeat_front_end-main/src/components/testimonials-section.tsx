"use client";

import { motion, type Variants } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  savings: string;
  content: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Karani",
    role: "Marketing Officer",
    company: "Safaricom",
    savings: "Saved KES 2,500/month",
    content:
      "qavaeat transformed how I handle lunch expenses. I used to spend KES 8,000+ monthly without tracking. Now I'm at KES 5,500 and eating better quality meals. The budget lock feature is a game changer!",
  },
  {
    id: 2,
    name: "David Omondi",
    role: "Senior Software Engineer",
    company: "High Tech Co.",
    savings: "Eliminated last-minute food decisions",
    content:
      "As a lead developer, my day is full of critical decisions. The last thing I want to think about is what's for lunch. qavaeat has completely removed that mental load. By turning my meals into a predictable system, I get restaurant-quality food delivered right when I need it. It's a productivity tool that ensures I'm fueled for every sprint.",
  },
  {
    id: 3,
    name: "Amina Hassan",
    role: "Creative Director",
    company: "Young Talents Ltd",
    savings: "Access to chef-curated menus.",
    content:
      "I used to struggle with finding healthy, consistent meal options. qavaeat's curated marketplace of verified chefs changed everything. I've discovered incredible structured meal plans—from Keto to traditional home meals—that actually fit my fitness goals. Knowing my chef is verified gives me total confidence.",
  },
];

export function TestimonialsSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };
  const router = useRouter();
  const handleStartPlanning = () => {
    router.replace("/auth");
  };

  return (
    <section className="relative w-full py-16 md:py-24 px-4 sm:px-8 md:px-12 lg:px-24 flex flex-col items-center bg-background">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-4xl mb-12 md:mb-16"
      >
        <span className="inline-block px-5 py-1.5 rounded-full bg-secondary text-secondary-foreground text-[10px] md:text-xs font-bold tracking-widest uppercase mb-6">
          TESTIMONIALS
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4 md:mb-6 leading-tight">
          Our Users Love qavaeat!
        </h2>
        <p className="text-base md:text-lg text-muted-foreground font-medium max-w-2xl mx-auto mb-8">
          Join hundreds of professionals who&apos;ve transformed their meal
          planning
        </p>
        <div className="flex flex-row justify-center gap-8 md:gap-20">
          <div className="flex flex-col items-center">
            <div className="flex gap-0.5 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-secondary text-secondary"
                />
              ))}
            </div>
            <p className="text-xs md:text-sm font-bold text-foreground">
              4.9 / 5 Rating
            </p>
          </div>
          <div className="flex flex-col items-center">
            <h4 className="text-2xl md:text-3xl font-black text-primary">
              500+
            </h4>
            <p className="text-xs md:text-sm font-bold text-foreground">
              Happy Users
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full max-w-7xl mb-16"
      >
        {testimonials.map((t) => (
          <motion.div
            key={t.id}
            variants={cardVariants}
            whileHover={{ y: -5 }}
            className="bg-card border border-border rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 relative shadow-xl flex flex-col h-full"
          >
            <Quote
              className="w-6 h-6 text-primary/20 rotate-180 mb-3"
              fill="currentColor"
            />
            <p className="text-card-foreground text-sm md:text-base leading-relaxed font-medium italic grow mb-6">
              &ldquo;{t.content}&rdquo;
            </p>
            <Quote
              className="w-6 h-6 text-primary/20 ml-auto mb-6"
              fill="currentColor"
            />
            <div className="mt-auto">
              <div className="mb-6">
                <span className="bg-secondary text-secondary-foreground text-[9px] md:text-[10px] font-black px-3 py-1 md:px-4 md:py-1.5 rounded-full uppercase inline-block">
                  {t.savings}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center font-bold text-secondary-foreground">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h5 className="font-bold text-card-foreground text-xs md:text-sm">
                    {t.name}
                  </h5>
                  <p className="text-muted-foreground text-[9px] md:text-[10px] font-bold uppercase leading-tight">
                    {t.role} | {t.company}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div onClick={() => handleStartPlanning()} className="text-center px-4">
        <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-8 md:px-12 py-6 md:py-7 rounded-full text-base md:text-lg font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
          Start Planning Your Meals
        </Button>
      </div>
    </section>
  );
}