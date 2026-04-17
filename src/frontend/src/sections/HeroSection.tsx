import { ChevronDown } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useVideoAutoplay } from "../hooks/useVideoAutoplay";

interface HeroSectionProps {
  muted: boolean;
}

export default function HeroSection({ muted }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useVideoAutoplay(videoRef);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax: background moves at 40% speed of scroll
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  // Content moves slightly slower (subtle depth)
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  function handleEnterExperience() {
    const target = document.getElementById("why-property");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  const headlineVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      ref={containerRef}
      data-ocid="hero.section"
      className="relative h-screen overflow-hidden flex items-center justify-center"
    >
      {/* Animated gradient background — simulates cinematic video atmosphere */}
      <motion.div className="absolute inset-0 z-0" style={{ y: backgroundY }}>
        {/* Video element — placeholder src, will be replaced with real video */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          src="/assets/generated/hero-poster.jpg"
          poster="/assets/images/hero-poster.jpg"
          autoPlay
          loop
          playsInline
          muted={muted}
          tabIndex={-1}
          aria-label="Background cinematic video"
        />

        {/* Cinematic animated gradient fallback / overlay base */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 120% 80% at 50% 120%, oklch(0.15 0.04 70 / 0.6) 0%, transparent 60%),
              radial-gradient(ellipse 80% 60% at 80% 20%, oklch(0.12 0.02 250 / 0.4) 0%, transparent 50%),
              linear-gradient(160deg, oklch(0.06 0 0) 0%, oklch(0.12 0.01 40) 35%, oklch(0.08 0 0) 65%, oklch(0.04 0 0) 100%)
            `,
            animation: "heroAmbient 12s ease-in-out infinite alternate",
          }}
        />
      </motion.div>

      {/* Dark cinematic overlay — deep blacks anchoring top and bottom */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.04 0 0 / 0.85) 0%, oklch(0.06 0 0 / 0.3) 40%, oklch(0.06 0 0 / 0.3) 60%, oklch(0.04 0 0 / 0.9) 100%)",
        }}
      />

      {/* Main content */}
      <motion.div
        className="relative z-20 flex flex-col items-center justify-center text-center px-6 max-w-5xl mx-auto"
        style={{ y: contentY }}
      >
        {/* Section label */}
        <motion.p
          className="text-section-label text-accent mb-10 tracking-[0.3em]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.2,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          data-ocid="hero.label"
        >
          Mall of America — Minneapolis, Minnesota
        </motion.p>

        {/* Headline line 1 */}
        <motion.h1
          className="text-hero text-foreground leading-[0.95] mb-2"
          variants={headlineVariants}
          initial="hidden"
          animate="visible"
          transition={{
            duration: 0.9,
            delay: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          data-ocid="hero.headline_1"
        >
          More Than Retail.
        </motion.h1>

        {/* Headline line 2 */}
        <motion.h1
          className="text-hero text-foreground leading-[0.95] mb-2"
          variants={headlineVariants}
          initial="hidden"
          animate="visible"
          transition={{
            duration: 0.9,
            delay: 1.0,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          data-ocid="hero.headline_2"
        >
          A Global Platform.
        </motion.h1>

        {/* Headline line 3 — gold accent */}
        <motion.h1
          className="text-hero text-accent leading-[0.95] mb-12"
          variants={headlineVariants}
          initial="hidden"
          animate="visible"
          transition={{
            duration: 0.9,
            delay: 1.5,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          data-ocid="hero.headline_3"
          style={{
            textShadow:
              "0 0 60px oklch(0.65 0.18 70 / 0.35), 0 0 120px oklch(0.65 0.18 70 / 0.15)",
          }}
        >
          Mall of America.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="text-lg md:text-xl text-foreground/70 tracking-wide mb-14 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 2.0,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          data-ocid="hero.subtext"
        >
          40 Million Visitors.&nbsp;&nbsp;One Destination.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 2.5,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          <button
            type="button"
            onClick={handleEnterExperience}
            data-ocid="hero.primary_button"
            className="group relative px-10 py-4 text-sm font-semibold tracking-[0.2em] uppercase text-accent border border-accent/60 bg-transparent transition-cinematic hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            style={{
              animation: "ctaPulse 3s ease-in-out infinite",
            }}
          >
            <span className="relative z-10">Enter Experience</span>
            {/* Hover fill layer */}
            <span
              className="absolute inset-0 bg-accent scale-x-0 origin-left transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-x-100"
              aria-hidden="true"
            />
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2, duration: 0.8 }}
        data-ocid="hero.scroll_indicator"
        aria-hidden="true"
      >
        <span className="text-section-label text-foreground/30 tracking-[0.25em] text-[10px]">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <ChevronDown
            className="w-5 h-5 text-foreground/30"
            strokeWidth={1.5}
          />
        </motion.div>
      </motion.div>

      {/* Ambient keyframes injected via style tag */}
      <style>{`
        @keyframes heroAmbient {
          0% {
            background:
              radial-gradient(ellipse 120% 80% at 50% 120%, oklch(0.15 0.04 70 / 0.6) 0%, transparent 60%),
              radial-gradient(ellipse 80% 60% at 80% 20%, oklch(0.12 0.02 250 / 0.4) 0%, transparent 50%),
              linear-gradient(160deg, oklch(0.06 0 0) 0%, oklch(0.12 0.01 40) 35%, oklch(0.08 0 0) 65%, oklch(0.04 0 0) 100%);
          }
          33% {
            background:
              radial-gradient(ellipse 100% 90% at 30% 110%, oklch(0.14 0.03 70 / 0.5) 0%, transparent 60%),
              radial-gradient(ellipse 90% 70% at 70% 10%, oklch(0.10 0.01 250 / 0.3) 0%, transparent 50%),
              linear-gradient(175deg, oklch(0.05 0 0) 0%, oklch(0.14 0.02 50) 40%, oklch(0.09 0 0) 70%, oklch(0.05 0 0) 100%);
          }
          66% {
            background:
              radial-gradient(ellipse 140% 70% at 70% 130%, oklch(0.16 0.05 65 / 0.55) 0%, transparent 55%),
              radial-gradient(ellipse 70% 50% at 90% 30%, oklch(0.11 0.02 260 / 0.35) 0%, transparent 45%),
              linear-gradient(150deg, oklch(0.07 0 0) 0%, oklch(0.11 0.01 35) 30%, oklch(0.08 0 0) 60%, oklch(0.04 0 0) 100%);
          }
          100% {
            background:
              radial-gradient(ellipse 110% 85% at 40% 115%, oklch(0.13 0.035 72 / 0.45) 0%, transparent 58%),
              radial-gradient(ellipse 85% 65% at 60% 15%, oklch(0.12 0.015 240 / 0.38) 0%, transparent 52%),
              linear-gradient(165deg, oklch(0.06 0 0) 0%, oklch(0.13 0.015 45) 38%, oklch(0.085 0 0) 68%, oklch(0.04 0 0) 100%);
          }
        }

        @keyframes ctaPulse {
          0%, 100% {
            box-shadow: 0 0 0 0 oklch(0.65 0.18 70 / 0), 0 0 20px oklch(0.65 0.18 70 / 0.08);
          }
          50% {
            box-shadow: 0 0 0 4px oklch(0.65 0.18 70 / 0.12), 0 0 30px oklch(0.65 0.18 70 / 0.18);
          }
        }
      `}</style>
    </section>
  );
}
