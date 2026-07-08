"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CircleHelp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const faqs = [
  {
    question: "Is Qavaeat a food delivery app?",
    answer:
      "No — Qavaeat is a meal planning platform. We connect you with trusted partner chefs who curate weekly meal plans. You browse, pick a plan, set your budget, and your meals are handled. Think of it as your personal meal planner, not a delivery app.",
  },
  {
    question: "How do I pay for my meal plan?",
    answer:
      "You can pay easily using M-Pesa. Just confirm your order, enter your M-Pesa number, and approve the payment prompt on your phone — it's instant and secure. Card payments are also accepted at checkout.",
  },
  {
    question: "Is my M-Pesa payment safe?",
    answer:
      "Yes. We use Safaricom's official secure payment system, so your money and details are protected at every step of the transaction.",
  },
  {
    question: "What if my M-Pesa payment fails?",
    answer:
      "No worries — you'll see a clear message and can simply try again. If you're still stuck, our support team is just a WhatsApp message away.",
  },
  {
    question: "What happens if I miss my meal or change my plans?",
    answer:
      "Life happens! You can reschedule or cancel a meal up to 12 hours before it's due. Head to your dashboard, find the meal, and make changes from there. Repeated cancellations may affect your plan subscription.",
  },
  {
    question: "Who prepares the meals?",
    answer:
      "All meals are prepared by our verified partner chefs — real culinary professionals who have passed our vetting process. Each chef profile shows their certifications, ratings, and specialties so you know exactly who's cooking for you.",
  },
  {
    question: "Can I choose what I eat?",
    answer:
      "Absolutely. When browsing meal plans, you can filter by cuisine, dietary preference (vegan, keto, halal, etc.), and budget. Some chefs also offer fully customizable plans where you can swap individual meals to your liking.",
  },
  {
    question: "Which areas do you currently deliver to?",
    answer:
      "We currently deliver to Kilimani, Westlands, Kileleshwa, and other central Nairobi neighborhoods, with new areas added regularly. Use our delivery checker on the homepage to confirm if we reach your estate.",
  },
  {
    question: "What if my area isn't covered yet?",
    answer:
      "Join our waitlist! We're expanding weekly, and you'll be the first to know when we launch near you.",
  },
  {
    question: "Do I need to commit to a long-term plan?",
    answer:
      "Not at all. You can start with a single week and decide week-to-week whether to continue. There's no long-term contract required.",
  },
  {
    question: "Can I pause my subscription while traveling?",
    answer:
      "Yes. You can pause your plan anytime from your dashboard and resume whenever you're ready — no penalties, no hassle.",
  },
  {
    question: "What if I have food allergies or dietary restrictions?",
    answer:
      "You can set your dietary preferences and allergies in your profile. Chefs will see this information and tailor your meals accordingly, or you can filter plans that already match your needs.",
  },
  {
    question: "How do I become a partner chef?",
    answer:
      "Click 'Become a Partner Chef' at the top of the page and fill out our application. Our team will review your profile, certifications, and sample dishes before onboarding you.",
  },
  {
    question: "Is there a minimum order or budget to get started?",
    answer:
      "There's no strict minimum — you set your own weekly budget, and we'll match you with plans that fit it comfortably.",
  },
  {
    question: "What if I'm not happy with a meal?",
    answer:
      "Your satisfaction matters to us. If a meal doesn't meet expectations, report it from your dashboard within 24 hours and our support team will make it right — whether that's a replacement or a refund.",
  },
  {
    question: "How far in advance do I need to order?",
    answer:
      "Most plans work on a weekly cycle, so ordering by end of day Sunday ensures your meals are ready for the week ahead. Some chefs also offer next-day options.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="w-full bg-background py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Badge */}
        <motion.div
          className="flex justify-center mb-5 sm:mb-6"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center px-5 py-2 rounded-full bg-secondary text-secondary-foreground text-xs sm:text-sm font-bold tracking-widest uppercase">
            FAQs
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-center mb-10 sm:mb-12 md:mb-14 leading-tight"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          Questions People Ask{" "}
          <span className="block sm:inline">Before Joining</span>
        </motion.h2>

        {/* FAQ List */}
        <div className="flex flex-col gap-3 sm:gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
              >
                <Collapsible
                  open={isOpen}
                  onOpenChange={() => handleToggle(index)}
                >
                  <div
                    className={`rounded-2xl border bg-background transition-all duration-300 px-4 sm:px-6 ${
                      isOpen
                        ? "border-primary/30 bg-primary/[0.03] shadow-sm"
                        : "border-border hover:border-primary/20"
                    }`}
                  >
                    <CollapsibleTrigger className="flex w-full items-center gap-3 sm:gap-4 py-4 sm:py-5 cursor-pointer">
                      <CircleHelp
                        className={`w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 transition-colors duration-300 ${
                          isOpen ? "text-primary" : "text-primary/60"
                        }`}
                      />
                      <span
                        className={`flex-1 text-left text-sm sm:text-base font-medium transition-colors duration-300 ${
                          isOpen ? "text-foreground" : "text-foreground/80"
                        }`}
                      >
                        {faq.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="flex-shrink-0"
                      >
                        <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                      </motion.span>
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.p
                            key="content"
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.25 }}
                            className="pl-8 sm:pl-10 pb-4 sm:pb-5 text-sm sm:text-base text-muted-foreground leading-relaxed"
                          >
                            {faq.answer}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </CollapsibleContent>
                  </div>
                </Collapsible>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          className="flex justify-center mt-10 sm:mt-12"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Button
              variant="outline"
              className="rounded-full border-2 border-primary text-primary hover:bg-primary/5 px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold"
            >
              See All FAQs
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
