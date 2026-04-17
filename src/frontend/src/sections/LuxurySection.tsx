import { Gem, Star } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const CALLOUTS = [
  {
    icon: Gem,
    title: "Premium Boutiques",
    description: "30+ luxury and designer brands under one roof",
    id: "luxury.callout.1",
  },
  {
    icon: Star,
    title: "VIP Experience",
    description: "Exclusive events, private shopping, and white-glove service",
    id: "luxury.callout.2",
  },
];

const EASING = [0.16, 1, 0.3, 1] as const;
const DURATION = 1.2;

export default function LuxurySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const calloutsRef = useRef<HTMLDivElement>(null);

  const headlineInView = useInView(headlineRef, { once: true, margin: "-15%" });
  const visualInView = useInView(visualRef, { once: true, margin: "-10%" });
  const calloutsInView = useInView(calloutsRef, { once: true, margin: "-10%" });

  return (
    <section
      ref={sectionRef}
      id="luxury"
      data-ocid="luxury.section"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "oklch(0.03 0 0)" }}
    >
      {/* Top gradient fade from previous section */}
      <div
        className="absolute top-0 left-0 right-0 h-40 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.08 0 0) 0%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle diagonal depth gradient */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(135deg, oklch(0.07 0.005 40 / 0.8) 0%, oklch(0.03 0 0) 40%, oklch(0.05 0.003 70 / 0.4) 70%, oklch(0.03 0 0) 100%),
            radial-gradient(ellipse 60% 50% at 80% 50%, oklch(0.1 0.015 70 / 0.25) 0%, transparent 60%)
          `,
        }}
        aria-hidden="true"
      />

      {/* Content container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 py-28 md:py-36">
        {/* Section label + headline */}
        <div ref={headlineRef} className="mb-16 md:mb-20">
          <motion.p
            className="text-section-label tracking-[0.4em] mb-8"
            style={{ color: "oklch(0.65 0.18 70)" }}
            data-ocid="luxury.label"
            initial={{ opacity: 0, y: 16 }}
            animate={
              headlineInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
            }
            transition={{ duration: DURATION, ease: EASING }}
          >
            Luxury Experience
          </motion.p>

          <motion.h2
            className="font-display font-light text-foreground leading-[0.92] tracking-tight"
            style={{ fontSize: "clamp(2.75rem, 7vw, 5.5rem)" }}
            data-ocid="luxury.headline"
            initial={{ opacity: 0, scale: 0.98, y: 24 }}
            animate={
              headlineInView
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.98, y: 24 }
            }
            transition={{ duration: DURATION, delay: 0.15, ease: EASING }}
          >
            Elevated Retail,
            <br />
            <span
              style={{
                WebkitTextStroke: "1px oklch(0.65 0.18 70 / 0.6)",
                color: "transparent",
              }}
            >
              Redefined.
            </span>
          </motion.h2>
        </div>

        {/* Two-column layout: text left, visual right */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-center mb-20 md:mb-24">
          {/* Left: supporting text */}
          <motion.div
            className="flex-1 min-w-0"
            initial={{ opacity: 0, x: -30 }}
            animate={
              headlineInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }
            }
            transition={{ duration: DURATION, delay: 0.3, ease: EASING }}
          >
            <p
              className="text-lg md:text-xl font-light leading-relaxed mb-6"
              style={{ color: "oklch(0.6 0 0)" }}
            >
              Mall of America redefines what luxury retail means in America — a
              curated environment where the world's most prestigious brands
              command the space they deserve.
            </p>
            <p
              className="text-base font-light leading-relaxed"
              style={{ color: "oklch(0.45 0 0)" }}
            >
              Every corner is designed to extend dwell time, elevate perception,
              and convert visitors into loyal customers.
            </p>

            {/* Gold accent line */}
            <div
              className="mt-10 h-px w-16"
              style={{
                background:
                  "linear-gradient(to right, oklch(0.65 0.18 70), transparent)",
              }}
              aria-hidden="true"
            />
          </motion.div>

          {/* Right: cinematic visual */}
          <motion.div
            ref={visualRef}
            className="flex-1 min-w-0 w-full"
            initial={{ opacity: 0, scale: 0.97, x: 30 }}
            animate={
              visualInView
                ? { opacity: 1, scale: 1, x: 0 }
                : { opacity: 0, scale: 0.97, x: 30 }
            }
            transition={{ duration: DURATION, delay: 0.2, ease: EASING }}
            data-ocid="luxury.visual"
          >
            <div
              className="relative w-full h-64 md:h-80 overflow-hidden"
              style={{
                background: `
                  linear-gradient(135deg,
                    oklch(0.07 0 0) 0%,
                    oklch(0.12 0.03 60) 20%,
                    oklch(0.08 0.01 50) 40%,
                    oklch(0.15 0.05 65) 55%,
                    oklch(0.06 0 0) 75%,
                    oklch(0.1 0.025 55) 100%
                  )
                `,
              }}
            >
              {/* Actual generated image */}
              <img
                src="/assets/generated/luxury-interior.dim_1600x640.jpg"
                alt="Luxury retail interior with gold and copper lighting"
                className="absolute inset-0 w-full h-full object-cover opacity-80"
                loading="lazy"
              />

              {/* Gold shimmer overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: `
                    linear-gradient(120deg,
                      transparent 0%,
                      oklch(0.65 0.18 70 / 0.06) 30%,
                      oklch(0.65 0.18 70 / 0.12) 50%,
                      oklch(0.65 0.18 70 / 0.04) 70%,
                      transparent 100%
                    )
                  `,
                }}
                aria-hidden="true"
              />

              {/* Bottom fade */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1/3"
                style={{
                  background:
                    "linear-gradient(to top, oklch(0.03 0 0 / 0.9), transparent)",
                }}
                aria-hidden="true"
              />

              {/* Corner label */}
              <div className="absolute bottom-5 left-6">
                <span
                  className="text-[10px] font-semibold tracking-[0.35em] uppercase"
                  style={{ color: "oklch(0.65 0.18 70 / 0.7)" }}
                >
                  The MoA Luxury Floor
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature callouts */}
        <div
          ref={calloutsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {CALLOUTS.map((callout, i) => {
            const Icon = callout.icon;
            return (
              <motion.div
                key={callout.title}
                data-ocid={callout.id}
                className="relative group p-8 border overflow-hidden"
                style={{
                  borderColor: "oklch(0.65 0.18 70 / 0.15)",
                  background:
                    "linear-gradient(135deg, oklch(0.08 0.005 40 / 0.6) 0%, oklch(0.05 0 0 / 0.8) 100%)",
                }}
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={
                  calloutsInView
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 30, scale: 0.98 }
                }
                transition={{
                  duration: DURATION,
                  delay: 0.1 + i * 0.2,
                  ease: EASING,
                }}
                whileHover={{ borderColor: "oklch(0.65 0.18 70 / 0.35)" }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 80% at 0% 0%, oklch(0.65 0.18 70 / 0.06) 0%, transparent 60%)",
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div
                    className="mb-5 w-10 h-10 flex items-center justify-center border"
                    style={{
                      borderColor: "oklch(0.65 0.18 70 / 0.3)",
                      color: "oklch(0.65 0.18 70)",
                    }}
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </div>

                  <h3
                    className="font-display font-semibold text-xl mb-3 tracking-tight"
                    style={{ color: "oklch(0.9 0 0)" }}
                  >
                    {callout.title}
                  </h3>
                  <p
                    className="text-sm font-light leading-relaxed"
                    style={{ color: "oklch(0.5 0 0)" }}
                  >
                    {callout.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to top, oklch(0.08 0.003 35) 0%, transparent 100%)",
        }}
        aria-hidden="true"
      />
    </section>
  );
}
