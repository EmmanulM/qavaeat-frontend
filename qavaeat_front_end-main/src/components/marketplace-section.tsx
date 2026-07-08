"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, type Variants } from "framer-motion";
import { Users, Calendar, ShieldCheck, Star, ChevronRight, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

interface Stat {
  value: string;
  label: string;
}

interface BusinessHour {
  day: string;
  openTime: string;
  closeTime: string;
  isClosed: boolean;
}

interface ApiChef {
  id: string;
  name: string;
  description: string | null;
  logoUrl: string | null;
  city: string;
  state: string;
  country: string;
  foodSpecialty: string[];
  services: string[];
  availability: string[];
  yearsOfExperience: number;
  businessHours: BusinessHour[];
  isOpen: boolean;
  averageRating: number | null;
  distanceKm?: number;
  chef: {
    profile: {
      firstName: string | null;
      lastName: string | null;
      avatarUrl: string | null;
    } | null;
  };
  _count: {
    menuItems: number;
    mealPlans: number;
    reviews: number;
  };
}

const marketplaceStats: Stat[] = [
  { value: "50+", label: "Verified Chefs Partners" },
  { value: "98%", label: "On-time delivery rate" },
  { value: "10K+", label: "Meals Delivered" },
  { value: "4.9", label: "Average Rating" },
];

const FEATURED_COUNT = 3;

function pickFeaturedChefs(chefs: ApiChef[]): ApiChef[] {
  const score = (c: ApiChef) => (c.averageRating ?? 0) * 1000 + c._count.reviews;

  const open = chefs.filter((c) => c.isOpen).sort((a, b) => score(b) - score(a));
  const rest = chefs.filter((c) => !c.isOpen).sort((a, b) => score(b) - score(a));

  return [...open, ...rest].slice(0, FEATURED_COUNT);
}

function chefDisplayName(chef: ApiChef) {
  const profile = chef.chef?.profile;
  const personal = [profile?.firstName, profile?.lastName].filter(Boolean).join(" ");
  return personal || chef.name;
}

function featuredTag(chef: ApiChef, rank: number): string {
  if (rank === 0) return "Top Rated";
  if (chef._count.reviews >= 100) return "Customer Favourite";
  return "Featured";
}

function FeaturedChefCardSkeleton() {
  return (
    <div className="bg-muted rounded-2xl md:rounded-3xl p-5 md:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6 animate-pulse max-w-2xl mx-auto xl:max-w-none">
      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-muted-foreground/20 flex-shrink-0" />
      <div className="flex-grow w-full space-y-2">
        <div className="h-4 bg-muted-foreground/20 rounded-full w-1/2 mx-auto sm:mx-0" />
        <div className="h-3 bg-muted-foreground/20 rounded-full w-1/3 mx-auto sm:mx-0" />
        <div className="h-3 bg-muted-foreground/20 rounded-full w-2/3 mx-auto sm:mx-0" />
      </div>
    </div>
  );
}

export function MarketplaceSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };
  const router = useRouter();
  const handleExploreChefMealPlans = () => router.replace("/menu");

  const [featuredChefs, setFeaturedChefs] = useState<ApiChef[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchFeatured = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      // Pull a wider pool so the ranking heuristic has something to work with,
      // then narrow down to FEATURED_COUNT client-side.
      const res = await fetch(`/api/public/chefs?page=1&limit=20`);
      const json = await res.json();
      if (json.success) {
        setFeaturedChefs(pickFeaturedChefs(json.data));
      } else {
        setError(true);
      }
    } catch (err) {
      console.error("Failed to fetch featured chefs:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchFeatured();
  }, [fetchFeatured]);

  return (
    <section className="bg-background py-12 md:py-24 px-4 sm:px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12 md:mb-20"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 md:px-6 md:py-2 rounded-full bg-secondary text-secondary-foreground text-[10px] md:text-xs font-bold tracking-widest uppercase mb-4 md:mb-8">
            QAVAEAT MARKETPLACE
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-primary mb-4 md:mb-6 leading-tight">
            Where Reliable Chefs Meet <br className="hidden md:block" />{" "}
            Predictable Meals
          </h2>
          <p className="text-muted-foreground text-base md:text-xl max-w-3xl mx-auto font-medium px-2">
            A curated marketplace of verified chefs and structured meal plans —
            built for professionals who value consistency, not daily decisions.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8 mb-16 md:mb-24"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {marketplaceStats.map((stat, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="p-4 md:p-8 rounded-2xl md:rounded-[2rem] text-center shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-b from-secondary-foreground to-secondary"
            >
              <h4 className="text-2xl md:text-5xl font-black text-primary mb-1">
                {stat.value}
              </h4>
              <p className="text-foreground font-semibold text-[10px] md:text-base leading-tight">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-16 items-start">
          <div className="space-y-4 md:space-y-6 max-w-2xl mx-auto xl:mx-0 w-full">
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4 md:mb-8 text-center xl:text-left">
              Featured Chefs
            </h3>

            {loading &&
              Array.from({ length: FEATURED_COUNT }).map((_, i) => (
                <FeaturedChefCardSkeleton key={`skeleton-${i}`} />
              ))}

            {!loading && error && (
              <div className="bg-muted rounded-2xl md:rounded-3xl p-6 text-center text-muted-foreground text-sm">
                Couldn&apos;t load featured chefs right now. Please try again shortly.
              </div>
            )}

            {!loading && !error && featuredChefs.length === 0 && (
              <div className="bg-muted rounded-2xl md:rounded-3xl p-6 text-center text-muted-foreground text-sm">
                No chefs available right now. Check back soon!
              </div>
            )}

            {!loading &&
              !error &&
              featuredChefs.map((chef, i) => {
                const displayName = chefDisplayName(chef);
                const avatarSrc = chef.logoUrl ?? chef.chef?.profile?.avatarUrl;
                const initials = displayName
                  .split(" ")
                  .slice(0, 2)
                  .map((w) => w[0]?.toUpperCase() ?? "")
                  .join("");

                return (
                  <motion.div
                    key={chef.id}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-muted rounded-2xl md:rounded-3xl p-5 md:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6 relative group hover:bg-muted/70 transition-colors max-w-2xl mx-auto xl:max-w-none"
                  >
                    <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-secondary text-secondary-foreground text-[9px] md:text-[10px] font-bold px-2.5 py-0.5 md:px-3 md:py-1 rounded-full uppercase z-10 shadow-sm">
                      {featuredTag(chef, i)}
                    </div>

                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden flex-shrink-0 border-2 border-background shadow-sm mt-2 sm:mt-0 flex items-center justify-center bg-primary">
                      {avatarSrc ? (
                        <img
                          src={avatarSrc}
                          alt={displayName}
                          className="object-cover w-full h-full"
                        />
                      ) : (
                        <span className="text-primary-foreground font-black text-lg">
                          {initials}
                        </span>
                      )}
                    </div>

                    <div className="flex-grow text-center sm:text-left w-full">
                      <h4 className="text-lg md:text-xl font-bold text-foreground">
                        {displayName}
                      </h4>
                      <p className="text-muted-foreground text-xs md:text-sm mb-1">
                        {chef.foodSpecialty[0] ?? chef.name}
                      </p>
                      {(chef.city || chef.state) && (
                        <p className="text-muted-foreground text-[10px] md:text-xs mb-3 flex items-center justify-center sm:justify-start gap-1">
                          <MapPin className="w-3 h-3 text-primary flex-shrink-0" />
                          {[chef.city, chef.state].filter(Boolean).join(", ")}
                        </p>
                      )}
                      <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3 md:gap-4 text-[10px] md:text-xs font-bold text-foreground">
                        {chef.averageRating != null && (
                          <span className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 md:w-4 md:h-4 text-secondary fill-secondary" />
                            {chef.averageRating.toFixed(1)}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
                          {chef._count.reviews} reviews
                        </span>
                        {chef.yearsOfExperience > 0 && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
                            {chef.yearsOfExperience}y exp
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
          </div>

          <motion.div
            className="xl:pt-12 text-center xl:text-left max-w-2xl mx-auto xl:mx-0"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl md:text-3xl font-extrabold text-foreground mb-4 md:mb-6">
              It&apos;s More than Food. It&apos;s a System
            </h3>
            <p className="text-muted-foreground text-base md:text-lg mb-8 md:mb-10 leading-relaxed font-medium">
              qavaeat replaces daily food decisions with a predictable system.
              You subscribe once, your meals are handled automatically, and your
              budget stays intact.
            </p>
            <ul className="space-y-6 md:space-y-8 mb-10 md:mb-12 text-left">
              {[
                {
                  icon: Users,
                  title: "Curated Chefs",
                  desc: "We prioritize reliability and consistency, not just taste.",
                },
                {
                  icon: ShieldCheck,
                  title: "Structured Meal Plans",
                  desc: "Built for working schedules. No guessing, no reordering.",
                },
                {
                  icon: Calendar,
                  title: "Budget Protection",
                  desc: "Automated payments ensure you never overspend or skip meals.",
                },
              ].map((item, i) => (
                <li key={i} className="flex gap-4 md:gap-5">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm md:text-base text-foreground mb-1">
                      {item.title}
                    </h5>
                    <p className="text-muted-foreground text-[11px] md:text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <Button
              onClick={() => handleExploreChefMealPlans()}
              variant="outline"
              className="w-full sm:w-auto border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-8 md:px-10 py-5 md:py-6 text-sm md:text-base font-bold transition-all flex items-center justify-center gap-2 group"
            >
              Explore Chef & Meal Plans
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}