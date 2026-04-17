import { ArrowRight } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const BRANDS_ROW_A = [
  "Apple",
  "Nike",
  "Zara",
  "H&M",
  "Adidas",
  "Gucci",
  "Levi's",
  "Forever 21",
];

const BRANDS_ROW_B = [
  "Coach",
  "Michael Kors",
  "Sephora",
  "Pandora",
  "Kay Jewelers",
  "Lego",
  "American Girl",
];

interface BrandPillProps {
  name: string;
  index: number;
}

function BrandPill({ name, index }: BrandPillProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{ scale: 1.05 }}
      className="
        flex-shrink-0
        px-5 py-2.5
        bg-card border border-border
        text-foreground text-sm font-display font-semibold tracking-wide
        cursor-default
        transition-smooth
        hover:shadow-accent-glow hover:border-accent/50 hover:text-accent
        select-none
      "
      data-ocid={`retail.brand_pill.${index + 1}`}
    >
      {name}
    </motion.div>
  );
}

interface MarqueeRowProps {
  brands: string[];
  reversed?: boolean;
  speed?: string;
  offset?: number;
}

function MarqueeRow({
  brands,
  reversed = false,
  speed = "scroll-x",
  offset = 0,
}: MarqueeRowProps) {
  // Duplicate for seamless loop — suffix distinguishes first vs second pass
  const doubled: Array<{ label: string; uid: string }> = [
    ...brands.map((b) => ({ label: b, uid: `a-${b}` })),
    ...brands.map((b) => ({ label: b, uid: `b-${b}` })),
  ];

  return (
    <div
      className="overflow-hidden w-full"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div
        className={`flex gap-3 w-max ${speed}`}
        style={{
          animation: `scroll-x ${reversed ? 45 : 30}s linear infinite ${reversed ? "reverse" : ""}`,
          paddingLeft: `${offset}px`,
        }}
      >
        {doubled.map(({ label, uid }) => (
          <div
            key={uid}
            className="
              flex-shrink-0
              px-5 py-2.5
              bg-card border border-border
              text-foreground text-sm font-display font-semibold tracking-wide
              cursor-default
              transition-smooth
              hover:shadow-accent-glow hover:border-accent/50 hover:text-accent
              select-none
            "
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

export function RetailSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const logoGridRef = useRef<HTMLDivElement>(null);
  const isHeadlineVisible = useInView(headlineRef, {
    once: true,
    margin: "-80px",
  });
  const isGridVisible = useInView(logoGridRef, { once: true, margin: "-60px" });

  return (
    <section
      id="retail"
      ref={sectionRef}
      data-ocid="retail.section"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* ── Cinematic background gradient ── */}
      <div
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(ellipse 120% 80% at 60% 40%, oklch(0.16 0.03 70 / 0.6) 0%, oklch(0.08 0 0) 65%)",
        }}
        aria-hidden="true"
      />

      {/* Shimmer overlay — suggests light hitting glossy surfaces */}
      <div
        className="absolute inset-0 -z-10 opacity-20"
        style={{
          background:
            "linear-gradient(105deg, transparent 40%, oklch(0.65 0.18 70 / 0.08) 50%, transparent 60%)",
          backgroundSize: "200% 100%",
          animation: "shimmer 6s linear infinite",
        }}
        aria-hidden="true"
      />

      {/* Grain texture */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
        }}
        aria-hidden="true"
      />

      {/* Optional video placeholder — swap src for real footage */}
      <video
        className="absolute inset-0 w-full h-full object-cover -z-30 opacity-[0.18]"
        autoPlay
        muted
        loop
        playsInline
        tabIndex={-1}
      />

      {/* Dark gradient overlay for text legibility */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.08 0 0 / 0.55) 0%, oklch(0.08 0 0 / 0.4) 50%, oklch(0.08 0 0 / 0.75) 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-24 pb-16 max-w-6xl mx-auto w-full">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.3em" }}
          animate={
            isHeadlineVisible ? { opacity: 1, letterSpacing: "0.35em" } : {}
          }
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-section-label text-accent mb-6 tracking-[0.35em]"
          data-ocid="retail.section_label"
        >
          RETAIL
        </motion.p>

        {/* Headline */}
        <div ref={headlineRef}>
          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            animate={isHeadlineVisible ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="text-hero text-foreground font-display leading-[1.05] mb-4"
          >
            Where Global Brands Scale
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeadlineVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="text-xl font-body font-light text-muted-foreground tracking-wide mb-16"
          >
            500+ brands.&nbsp; One ecosystem.
          </motion.p>
        </div>

        {/* ── Logo cloud — desktop marquee rows ── */}
        <div
          ref={logoGridRef}
          className="w-full hidden md:flex flex-col gap-4 mb-16"
          aria-label="Featured retail brands"
          data-ocid="retail.brand_cloud"
        >
          {isGridVisible && (
            <>
              <MarqueeRow brands={BRANDS_ROW_A} reversed={false} />
              <MarqueeRow brands={BRANDS_ROW_B} reversed={true} />
            </>
          )}
        </div>

        {/* ── Logo cloud — mobile staggered grid ── */}
        <div
          className="w-full flex md:hidden flex-wrap justify-center gap-3 mb-16"
          aria-label="Featured retail brands"
          data-ocid="retail.brand_cloud_mobile"
        >
          {[...BRANDS_ROW_A, ...BRANDS_ROW_B].map((brand, i) => (
            <BrandPill key={brand} name={brand} index={i} />
          ))}
        </div>

        {/* ── Divider line ── */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-24 h-px bg-accent/50 mb-10 origin-left"
          aria-hidden="true"
        />

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <p className="text-base font-body text-muted-foreground tracking-wide">
            Join the world's most iconic retail ecosystem.
          </p>
          <motion.button
            type="button"
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              document
                .getElementById("partner")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="
              flex items-center gap-2
              px-6 py-3
              border border-accent/60 text-accent text-sm font-display font-semibold tracking-wider
              transition-smooth
              hover:bg-accent hover:text-accent-foreground hover:border-accent hover:shadow-accent-glow
              group
            "
            data-ocid="retail.cta_button"
            aria-label="Explore retail partnership opportunities"
          >
            Explore Opportunities
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
