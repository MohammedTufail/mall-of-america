import { Globe, UtensilsCrossed, Wine } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const DINING_CARDS = [
  {
    icon: UtensilsCrossed,
    title: "Fine Dining",
    description:
      "Award-winning chefs and Michelin-inspired tasting menus in an intimate setting.",
    gradient:
      "linear-gradient(135deg, oklch(0.12 0.025 55) 0%, oklch(0.08 0.015 45) 100%)",
    id: "dining.card.1",
  },
  {
    icon: Globe,
    title: "Global Cuisine",
    description:
      "From Tokyo ramen to Parisian brasseries — authentic flavors from 20+ culinary traditions.",
    gradient:
      "linear-gradient(135deg, oklch(0.11 0.02 60) 0%, oklch(0.07 0.01 50) 100%)",
    id: "dining.card.2",
  },
  {
    icon: Wine,
    title: "Social Bars & Lounges",
    description:
      "Craft cocktail bars and curated wine experiences perfect for brand activations.",
    gradient:
      "linear-gradient(135deg, oklch(0.13 0.03 50) 0%, oklch(0.08 0.018 40) 100%)",
    id: "dining.card.3",
  },
];

const EASING = [0.16, 1, 0.3, 1] as const;
const DURATION = 1.0;

export default function DiningSection() {
  const labelRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  const labelInView = useInView(labelRef, { once: true, margin: "-15%" });
  const cardsInView = useInView(cardsRef, { once: true, margin: "-10%" });
  const quoteInView = useInView(quoteRef, { once: true, margin: "-10%" });
  const visualInView = useInView(visualRef, { once: true, margin: "-10%" });

  return (
    <section
      id="dining"
      data-ocid="dining.section"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "oklch(0.05 0.005 40)" }}
    >
      {/* Warm ambient background glow */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 70% 50% at 20% 60%, oklch(0.18 0.06 55 / 0.2) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 80% 30%, oklch(0.15 0.04 60 / 0.15) 0%, transparent 50%),
            linear-gradient(160deg, oklch(0.1 0.01 50 / 0.5) 0%, oklch(0.05 0 0) 50%, oklch(0.09 0.008 45 / 0.3) 100%)
          `,
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 py-28 md:py-36">
        {/* Label + Headline */}
        <div ref={labelRef} className="mb-8 md:mb-12">
          <motion.p
            className="text-section-label tracking-[0.4em] mb-7"
            style={{ color: "oklch(0.7 0.18 60)" }}
            data-ocid="dining.label"
            initial={{ opacity: 0, y: 16 }}
            animate={labelInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: DURATION, ease: EASING }}
          >
            Dining &amp; Lifestyle
          </motion.p>

          <motion.h2
            className="font-display font-bold text-foreground leading-[0.93] tracking-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 6.5vw, 5rem)" }}
            data-ocid="dining.headline"
            initial={{ opacity: 0, y: 28 }}
            animate={labelInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            transition={{ duration: DURATION, delay: 0.12, ease: EASING }}
          >
            Destination Dining,
            <br />
            <span style={{ color: "oklch(0.7 0.18 60)" }}>
              Not Food Courts.
            </span>
          </motion.h2>

          <motion.p
            className="text-base md:text-lg font-light leading-relaxed max-w-2xl"
            style={{ color: "oklch(0.5 0.02 55)" }}
            data-ocid="dining.subtext"
            initial={{ opacity: 0, y: 20 }}
            animate={labelInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: DURATION, delay: 0.24, ease: EASING }}
          >
            Over 50 dining concepts. Michelin-inspired quality. Social
            atmosphere.
          </motion.p>
        </div>

        {/* Full-width cinematic visual */}
        <motion.div
          ref={visualRef}
          className="relative w-full h-52 md:h-72 mb-16 md:mb-20 overflow-hidden"
          data-ocid="dining.visual"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={
            visualInView
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.98 }
          }
          transition={{ duration: 1.3, ease: EASING }}
        >
          <img
            src="/assets/generated/dining-atmosphere.dim_1600x640.jpg"
            alt="Upscale dining atmosphere with warm amber lighting"
            className="w-full h-full object-cover"
            loading="lazy"
          />

          {/* Warm overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: `
                linear-gradient(to right, oklch(0.07 0.01 50 / 0.6) 0%, transparent 40%, transparent 60%, oklch(0.07 0.01 50 / 0.6) 100%),
                linear-gradient(to bottom, transparent 40%, oklch(0.05 0.005 45 / 0.8) 100%)
              `,
            }}
            aria-hidden="true"
          />

          {/* Amber shimmer band */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, oklch(0.7 0.18 60 / 0.05) 50%, transparent 100%)",
            }}
            aria-hidden="true"
          />

          {/* Corner stat */}
          <div className="absolute bottom-6 right-8 text-right">
            <div
              className="font-display text-3xl md:text-4xl font-bold"
              style={{ color: "oklch(0.7 0.18 60)" }}
            >
              50+
            </div>
            <div
              className="text-[11px] tracking-[0.3em] uppercase font-medium"
              style={{ color: "oklch(0.6 0.08 60 / 0.8)" }}
            >
              Dining Concepts
            </div>
          </div>
        </motion.div>

        {/* Cards grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20 md:mb-24"
        >
          {DINING_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                data-ocid={card.id}
                className="relative group p-7 border overflow-hidden"
                style={{
                  background: card.gradient,
                  borderColor: "oklch(0.7 0.18 60 / 0.12)",
                }}
                initial={{ opacity: 0, y: 40 }}
                animate={
                  cardsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
                }
                transition={{
                  duration: DURATION,
                  delay: i * 0.15,
                  ease: EASING,
                }}
                whileHover={{
                  borderColor: "oklch(0.7 0.18 60 / 0.35)",
                  y: -4,
                  transition: { duration: 0.3 },
                }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 100% 100% at 50% 100%, oklch(0.7 0.18 60 / 0.08) 0%, transparent 70%)",
                  }}
                  aria-hidden="true"
                />

                {/* Top amber accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{
                    background:
                      "linear-gradient(to right, transparent, oklch(0.7 0.18 60 / 0.4), transparent)",
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div
                    className="mb-5 w-10 h-10 flex items-center justify-center border"
                    style={{
                      borderColor: "oklch(0.7 0.18 60 / 0.3)",
                      color: "oklch(0.7 0.18 60)",
                    }}
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </div>

                  <h3
                    className="font-display font-semibold text-lg mb-3 tracking-tight"
                    style={{ color: "oklch(0.88 0.03 55)" }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="text-sm font-light leading-relaxed"
                    style={{ color: "oklch(0.52 0.03 55)" }}
                  >
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Pull quote */}
        <div ref={quoteRef} className="relative">
          <motion.div
            className="py-10 border-t border-b"
            style={{ borderColor: "oklch(0.7 0.18 60 / 0.15)" }}
            data-ocid="dining.pull_quote"
            initial={{ opacity: 0 }}
            animate={quoteInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1.4, ease: EASING }}
          >
            {/* Decorative quotemark */}
            <span
              className="block font-display text-7xl leading-none mb-2 select-none"
              style={{ color: "oklch(0.7 0.18 60 / 0.2)" }}
              aria-hidden="true"
            >
              "
            </span>
            <motion.p
              className="font-display font-light italic text-xl md:text-3xl leading-snug max-w-3xl"
              style={{
                color: "oklch(0.75 0.06 55)",
                fontSize: "clamp(1.25rem, 3vw, 2rem)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={
                quoteInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{ duration: 1.2, delay: 0.2, ease: EASING }}
            >
              Where business lunches become brand moments.
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to top, oklch(0.06 0 0) 0%, transparent 100%)",
        }}
        aria-hidden="true"
      />
    </section>
  );
}
