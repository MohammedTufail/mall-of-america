import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface StatCard {
  prefix?: string;
  value: number;
  suffix: string;
  label: string;
  display: string;
}

const STATS: StatCard[] = [
  {
    value: 5.6,
    suffix: "M",
    label: "Square Feet of Retail Space",
    display: "5.6M",
  },
  { value: 500, suffix: "+", label: "Global Brand Partners", display: "500+" },
  { value: 40, suffix: "M+", label: "Annual Visitors", display: "40M+" },
  {
    prefix: "#",
    value: 1,
    suffix: "",
    label: "Most Visited US Destination",
    display: "#1",
  },
];

const EASING = [0.25, 0.46, 0.45, 0.94] as const;

function useCounter(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    let raf: number;

    function step(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // easeOut cubic
      const eased = 1 - (1 - progress) ** 3;
      setCount(eased * target);
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    }

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  return count;
}

function StatCard({ stat, index }: { stat: StatCard; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const count = useCounter(stat.value, 2000, inView);

  function formatNumber(n: number): string {
    if (stat.suffix === "+" || stat.suffix === "M+" || stat.suffix === "M") {
      if (stat.value < 10) return n.toFixed(1);
      return Math.floor(n).toString();
    }
    return Math.floor(n).toString();
  }

  return (
    <motion.div
      ref={ref}
      data-ocid={`stats.card.${index + 1}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.2,
        ease: EASING,
      }}
      animate={inView ? { y: [0, -6, 0] } : {}}
      className="relative flex flex-col gap-4 p-8 bg-card border border-border overflow-hidden group"
      style={
        inView
          ? {
              animation: `float ${3 + index * 0.4}s ease-in-out ${index * 0.5}s infinite`,
            }
          : {}
      }
    >
      {/* Gold top border accent */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-accent" />

      {/* Background glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-cinematic pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top left, oklch(0.65 0.18 70 / 0.06), transparent 70%)",
        }}
      />

      {/* Animated number */}
      <div className="relative">
        <span
          className="text-5xl md:text-6xl font-bold tracking-tight"
          style={{
            color: "oklch(0.65 0.18 70)",
            fontFamily: "var(--font-display)",
          }}
        >
          {stat.prefix ?? ""}
          {formatNumber(count)}
          {stat.suffix}
        </span>
      </div>

      {/* Label */}
      <p className="text-sm font-medium tracking-wider uppercase text-muted-foreground">
        {stat.label}
      </p>

      {/* Corner decoration */}
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-border/40" />
    </motion.div>
  );
}

function WorldMapSVG() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 1.2, ease: EASING, delay: 0.3 }}
      className="relative w-full flex justify-center"
    >
      <svg
        ref={ref}
        viewBox="0 0 900 440"
        className="w-full max-w-3xl"
        aria-label="Global reach map centered on Mall of America, Minnesota"
        role="img"
      >
        <defs>
          <radialGradient id="globe-glow" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor="oklch(0.65 0.18 70)"
              stopOpacity="0.15"
            />
            <stop
              offset="100%"
              stopColor="oklch(0.65 0.18 70)"
              stopOpacity="0"
            />
          </radialGradient>
          <radialGradient id="mn-pulse" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor="oklch(0.65 0.18 70)"
              stopOpacity="0.8"
            />
            <stop
              offset="100%"
              stopColor="oklch(0.65 0.18 70)"
              stopOpacity="0"
            />
          </radialGradient>
          <filter id="glow-filter">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background glow */}
        <ellipse cx="450" cy="220" rx="380" ry="200" fill="url(#globe-glow)" />

        {/* Dotted grid — latitude lines */}
        {[80, 120, 160, 200, 240, 280, 320, 360].map((y) => (
          <line
            key={`lat-${y}`}
            x1="60"
            y1={y}
            x2="840"
            y2={y}
            stroke="oklch(0.95 0 0 / 0.06)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
        ))}
        {/* Longitude lines */}
        {[120, 200, 280, 360, 440, 520, 600, 680, 760].map((x) => (
          <line
            key={`lon-${x}`}
            x1={x}
            y1="60"
            x2={x}
            y2="390"
            stroke="oklch(0.95 0 0 / 0.06)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
        ))}

        {/* Simplified continent shapes */}
        {/* North America */}
        <path
          d="M 120 100 L 240 90 L 290 110 L 310 160 L 280 200 L 240 230 L 200 260 L 170 250 L 140 220 L 110 180 L 100 140 Z"
          fill="oklch(0.25 0 0)"
          stroke="oklch(0.35 0 0)"
          strokeWidth="1"
        />
        {/* Central America */}
        <path
          d="M 200 260 L 220 280 L 210 300 L 195 290 Z"
          fill="oklch(0.25 0 0)"
          stroke="oklch(0.35 0 0)"
          strokeWidth="1"
        />
        {/* South America */}
        <path
          d="M 220 290 L 260 280 L 280 310 L 285 360 L 265 400 L 240 400 L 220 370 L 215 330 Z"
          fill="oklch(0.25 0 0)"
          stroke="oklch(0.35 0 0)"
          strokeWidth="1"
        />
        {/* Europe */}
        <path
          d="M 400 80 L 470 75 L 490 100 L 480 130 L 460 140 L 430 135 L 410 120 L 395 100 Z"
          fill="oklch(0.25 0 0)"
          stroke="oklch(0.35 0 0)"
          strokeWidth="1"
        />
        {/* Africa */}
        <path
          d="M 420 150 L 490 145 L 510 175 L 510 240 L 490 290 L 460 310 L 435 300 L 415 260 L 410 210 L 415 175 Z"
          fill="oklch(0.25 0 0)"
          stroke="oklch(0.35 0 0)"
          strokeWidth="1"
        />
        {/* Asia */}
        <path
          d="M 490 80 L 650 70 L 720 90 L 740 130 L 720 160 L 680 170 L 620 165 L 560 155 L 510 145 L 490 120 Z"
          fill="oklch(0.25 0 0)"
          stroke="oklch(0.35 0 0)"
          strokeWidth="1"
        />
        {/* Southeast Asia */}
        <path
          d="M 660 165 L 710 170 L 730 200 L 700 210 L 665 195 Z"
          fill="oklch(0.25 0 0)"
          stroke="oklch(0.35 0 0)"
          strokeWidth="1"
        />
        {/* Australia */}
        <path
          d="M 670 270 L 760 260 L 790 290 L 780 330 L 740 350 L 690 345 L 665 320 L 660 295 Z"
          fill="oklch(0.25 0 0)"
          stroke="oklch(0.35 0 0)"
          strokeWidth="1"
        />

        {/* Minnesota / Mall of America point */}
        {/* approx position ~(205, 155) for Minnesota */}
        {inView && (
          <>
            {/* Pulsing rings */}
            <circle
              cx="205"
              cy="158"
              r="20"
              fill="none"
              stroke="oklch(0.65 0.18 70)"
              strokeWidth="1"
              opacity="0.5"
              style={{ animation: "ping-ring 2s ease-out infinite" }}
            />
            <circle
              cx="205"
              cy="158"
              r="35"
              fill="none"
              stroke="oklch(0.65 0.18 70)"
              strokeWidth="0.5"
              opacity="0.3"
              style={{ animation: "ping-ring 2s ease-out 0.5s infinite" }}
            />
            <circle
              cx="205"
              cy="158"
              r="50"
              fill="none"
              stroke="oklch(0.65 0.18 70)"
              strokeWidth="0.5"
              opacity="0.15"
              style={{ animation: "ping-ring 2s ease-out 1s infinite" }}
            />
          </>
        )}

        {/* Radiating lines from MN to world cities */}
        {[
          { x: 450, y: 100, city: "London", idx: 0 },
          { x: 720, y: 120, city: "Tokyo", idx: 1 },
          { x: 520, y: 180, city: "Dubai", idx: 2 },
          { x: 235, y: 295, city: "SaoPaulo", idx: 3 },
          { x: 460, y: 155, city: "Paris", idx: 4 },
          { x: 720, y: 300, city: "Sydney", idx: 5 },
        ].map((dest) => (
          <motion.line
            key={`reach-${dest.city}`}
            x1="205"
            y1="158"
            x2={dest.x}
            y2={dest.y}
            stroke="oklch(0.65 0.18 70)"
            strokeWidth="0.8"
            strokeDasharray="4 6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 0.35 } : {}}
            transition={{
              duration: 1.5,
              delay: 0.8 + dest.idx * 0.15,
              ease: "easeOut",
            }}
          />
        ))}

        {/* Destination dots */}
        {[
          { x: 450, y: 100, city: "London", idx: 0 },
          { x: 720, y: 120, city: "Tokyo", idx: 1 },
          { x: 520, y: 180, city: "Dubai", idx: 2 },
          { x: 235, y: 295, city: "SaoPaulo", idx: 3 },
          { x: 460, y: 155, city: "Paris", idx: 4 },
          { x: 720, y: 300, city: "Sydney", idx: 5 },
        ].map((dest) => (
          <motion.circle
            key={`dot-${dest.city}`}
            cx={dest.x}
            cy={dest.y}
            r="3"
            fill="oklch(0.65 0.18 70)"
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 0.6, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: 1.4 + dest.idx * 0.15 }}
          />
        ))}

        {/* MN center dot */}
        <circle
          cx="205"
          cy="158"
          r="5"
          fill="oklch(0.65 0.18 70)"
          filter="url(#glow-filter)"
        />
        <circle cx="205" cy="158" r="3" fill="oklch(0.95 0 0)" />

        {/* MN label */}
        <motion.text
          x="215"
          y="150"
          fontSize="9"
          fontFamily="var(--font-display)"
          fill="oklch(0.65 0.18 70)"
          fontWeight="600"
          letterSpacing="1"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          MALL OF AMERICA
        </motion.text>
        <motion.text
          x="217"
          y="160"
          fontSize="7"
          fontFamily="var(--font-display)"
          fill="oklch(0.95 0 0 / 0.5)"
          letterSpacing="0.5"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          Minnesota, USA
        </motion.text>

        {/* Bottom label */}
        <motion.text
          x="450"
          y="425"
          textAnchor="middle"
          fontSize="9"
          fontFamily="var(--font-display)"
          fill="oklch(0.6 0 0)"
          letterSpacing="2"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          GLOBAL VISITOR REACH ACROSS 6 CONTINENTS
        </motion.text>
      </svg>
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <section
      id="why-property"
      data-ocid="why_property.section"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "oklch(0.07 0 0)" }}
    >
      {/* Ambient background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.95 0 0 / 0.03) 1px, transparent 1px), linear-gradient(90deg, oklch(0.95 0 0 / 0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Top gradient vignette */}
      <div
        className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.07 0 0), transparent)",
        }}
      />
      {/* Bottom gradient vignette */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to top, oklch(0.07 0 0), transparent)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 md:px-12 py-24 md:py-32 flex flex-col gap-16">
        {/* Section header */}
        <motion.div
          className="flex flex-col gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASING }}
        >
          <div className="flex items-center gap-3">
            <span
              className="text-section-label"
              style={{ color: "oklch(0.65 0.18 70)" }}
              data-ocid="why_property.label"
            >
              WHY THIS PROPERTY
            </span>
            <div
              className="flex-1 h-px"
              style={{ background: "oklch(0.65 0.18 70 / 0.25)" }}
            />
          </div>

          <h2
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-none"
            style={{ fontFamily: "var(--font-display)" }}
          >
            The #1 Retail Destination
            <br />
            <span style={{ color: "oklch(0.65 0.18 70)" }}>in America.</span>
          </h2>
        </motion.div>

        {/* Stat cards grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.18 } },
          }}
          data-ocid="stats.list"
        >
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </motion.div>

        {/* World map */}
        <motion.div
          className="flex flex-col gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: EASING }}
        >
          <div className="relative rounded-none border border-border/40 bg-card/30 p-6 md:p-8 overflow-hidden">
            {/* Corner accents */}
            <div
              className="absolute top-0 left-0 w-6 h-6 border-t border-l"
              style={{ borderColor: "oklch(0.65 0.18 70 / 0.5)" }}
            />
            <div
              className="absolute top-0 right-0 w-6 h-6 border-t border-r"
              style={{ borderColor: "oklch(0.65 0.18 70 / 0.5)" }}
            />
            <div
              className="absolute bottom-0 left-0 w-6 h-6 border-b border-l"
              style={{ borderColor: "oklch(0.65 0.18 70 / 0.5)" }}
            />
            <div
              className="absolute bottom-0 right-0 w-6 h-6 border-b border-r"
              style={{ borderColor: "oklch(0.65 0.18 70 / 0.5)" }}
            />

            <WorldMapSVG />
          </div>
        </motion.div>

        {/* Bottom subtext */}
        <motion.p
          className="max-w-2xl text-sm md:text-base leading-relaxed text-muted-foreground border-l-2 pl-4"
          style={{ borderColor: "oklch(0.65 0.18 70 / 0.4)" }}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASING }}
          data-ocid="why_property.subtext"
        >
          The only property in America that is simultaneously a retail center,
          entertainment complex, and global tourism landmark.
        </motion.p>
      </div>

      {/* Float keyframes injected inline for StatCard animation */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes ping-ring {
          0% { r: 10; opacity: 0.8; }
          100% { r: 55; opacity: 0; }
        }
      `}</style>
    </section>
  );
}
