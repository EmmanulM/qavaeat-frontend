"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";

interface FAQItem { question: string; answer: string; }

const faqs: FAQItem[] = [
  { question: "Is Qavaeat a food delivery app?", answer: "No. Qavaeat is a meal planning and pre-ordering platform. We connect you with trusted partner chefs who curate weekly meal plans. You browse, pick a plan, set your budget, and your meals are handled. Think of it as your personal meal planner, not a delivery app." },
  { question: "How does payment work?", answer: "You load your qavaeat wallet upfront. Your chosen meal plan is then deducted automatically, ensuring your food budget is locked and protected from impulse spending." },
  { question: "What happens if I miss my meal or change my plans?", answer: "Our system is built for flexibility. You can pause or reschedule meals within the app guidelines, ensuring your credits stay safe for when you actually need them." },
  { question: "Who prepares the meals?", answer: "All meals are prepared by our verified partner chefs — real culinary professionals who have passed our vetting process. Each chef profile shows their certifications, ratings, and specialties so you know exactly who's cooking for you." },
  { question: "Can I choose what I eat?", answer: "Absolutely. You select from curated meal plans that fit your dietary preferences (Keto, Traditional, Vegetarian, etc.) when you set up your weekly schedule." },
];

export function FAQSection() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section className="bg-background py-24 px-6 md:px-12 lg:px-24 flex flex-col items-center">
      <motion.div initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-block px-6 py-2 rounded-full bg-secondary text-primary text-xs font-bold tracking-widest uppercase mb-8">
        FREQUENTLY ASKED QUESTIONS
      </motion.div>

      <div className="text-center max-w-3xl mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-foreground leading-tight">Questions People Ask Before Joining</h2>
      </div>

      <div className="w-full max-w-4xl space-y-4 mb-16">
        {faqs.map((faq, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} viewport={{ once: true }} className="group">
            <button
              onClick={() => setActiveIdx(activeIdx === i ? null : i)}
              className="w-full bg-card border border-border shadow-sm hover:shadow-md transition-all rounded-2xl md:rounded-full px-6 md:px-10 py-5 flex items-center justify-between hover:border-primary/20"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full border border-primary flex items-center justify-center flex-shrink-0">
                  <HelpCircle className="w-4 h-4 text-primary" strokeWidth={2.5} />
                </div>
                <span className="text-left font-bold text-foreground text-base md:text-lg">{faq.question}</span>
              </div>
              <motion.div animate={{ rotate: activeIdx === i ? 180 : 0 }} transition={{ duration: 0.3, ease: "easeInOut" as const }}>
                <ChevronDown className="w-6 h-6 text-primary" strokeWidth={3} />
              </motion.div>
            </button>
            <AnimatePresence>
              {activeIdx === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" as const }}
                  className="overflow-hidden px-10 md:px-20"
                >
                  <p className="py-6 text-muted-foreground font-medium leading-relaxed border-l-2 border-secondary ml-4 pl-6">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-12 py-6 text-sm font-bold uppercase tracking-widest transition-all">
          See All FAQs
        </Button>
      </motion.div>
    </section>
  );
}