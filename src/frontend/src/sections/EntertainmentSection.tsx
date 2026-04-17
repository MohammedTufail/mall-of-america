import { Play, Sparkles, Waves, X, Zap } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface Attraction {
  id: string;
  icon: React.ReactNode;
  title: string;
  tagline: string;
  description: string;
  color: string;
}

const ATTRACTIONS: Attraction[] = [
  {
    id: "nickelodeon",
    icon: <Sparkles className="w-8 h-8" />,
    title: "Nickelodeon Universe",
    tagline: "The largest indoor theme park in the US",
    description:
      "7 acres of thrilling rides, iconic attractions, and immersive experiences inside the mall. With over 30 rides and attractions, Nickelodeon Universe delivers unmatched foot traffic and dwell time — making it the anchor that keeps visitors coming back.",
    color: "oklch(0.65 0.18 70)",
  },
  {
    id: "sealife",
    icon: <Waves className="w-8 h-8" />,
    title: "SEA LIFE Aquarium",
    tagline: "Over 10,000 sea creatures under one roof",
    description:
      "An award-winning aquarium experience featuring sharks, rays, jellyfish, and 300+ species across 35 breathtaking displays. Drawing 1.2M+ annual visitors, SEA LIFE is a destination attraction driving multi-hour visits and premium spend.",
    color: "oklch(0.65 0.18 220)",
  },
  {
    id: "family",
    icon: <Zap className="w-8 h-8" />,
    title: "Family Attractions",
    tagline: "Mini golf, comedy clubs, and more",
    description:
      "Beyond the theme park — celebrity mini golf, escape rooms, comedy clubs, flight simulators, and a curated mix of entertainment that ensures every demographic finds their experience. Every attraction drives additional retail and dining revenue.",
    color: "oklch(0.65 0.18 130)",
  },
];

const STATS = [
  { value: "2M+ sq ft", label: "of entertainment space" },
  { value: "10+", label: "unique attractions" },
  { value: "All ages", label: "something for everyone" },
];

interface OverlayProps {
  attraction: Attraction;
  onClose: () => void;
}

function AttractionOverlay({ attraction, onClose }: OverlayProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <motion.div
      data-ocid="entertainment.dialog"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="absolute inset-0 bg-background/90 backdrop-blur-xl"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.div
        className="relative z-10 w-full max-w-3xl bg-card border border-border overflow-hidden"
        initial={{ scale: 0.9, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 20, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <button
          type="button"
          data-ocid="entertainment.close_button"
          className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center border border-border bg-background/80 backdrop-blur-sm text-muted-foreground hover:text-foreground transition-smooth"
          onClick={onClose}
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video placeholder */}
        <div
          className="relative w-full aspect-video bg-background flex items-center justify-center"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.1 0 0), oklch(0.15 0.05 70))",
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="w-20 h-20 rounded-full flex items-center justify-center border-2 cursor-pointer"
              style={{ borderColor: attraction.color, color: attraction.color }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="w-8 h-8 ml-1" fill="currentColor" />
            </motion.div>
          </div>
          <div
            className="absolute bottom-4 left-4 right-4 flex items-center gap-3"
            style={{ color: attraction.color }}
          >
            {attraction.icon}
            <span
              className="text-section-label"
              style={{ color: attraction.color }}
            >
              {attraction.title}
            </span>
          </div>
        </div>

        <div className="p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 font-display">
            {attraction.title}
          </h2>
          <p className="text-accent text-section-label mb-4">
            {attraction.tagline}
          </p>
          <p className="text-muted-foreground leading-relaxed">
            {attraction.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

interface CardProps {
  attraction: Attraction;
  index: number;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onClick: (attraction: Attraction) => void;
  anyHovered: boolean;
}

function AttractionCard({
  attraction,
  index,
  isHovered,
  onHover,
  onClick,
  anyHovered,
}: CardProps) {
  const directions = [
    { x: -80, y: 0 },
    { x: 0, y: 80 },
    { x: 80, y: 0 },
  ];

  return (
    <motion.div
      data-ocid={`entertainment.item.${index + 1}`}
      className="relative flex-1 min-w-0 border border-border bg-card cursor-pointer overflow-hidden"
      style={{
        flexGrow: isHovered ? 2.2 : anyHovered ? 0.6 : 1,
        transition: "flex-grow 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      }}
      initial={{ opacity: 0, x: directions[index].x, y: directions[index].y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onHoverStart={() => onHover(attraction.id)}
      onHoverEnd={() => onHover(null)}
      onClick={() => onClick(attraction)}
      whileTap={{ scale: 0.98 }}
    >
      {/* Animated glow border on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          boxShadow: isHovered
            ? `inset 0 0 0 1px ${attraction.color}, 0 0 40px ${attraction.color}22`
            : "inset 0 0 0 0px transparent, 0 0 0px transparent",
        }}
        transition={{ duration: 0.4 }}
      />

      {/* Background pulse on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: isHovered
            ? `radial-gradient(ellipse at 50% 100%, ${attraction.color}15 0%, transparent 70%)`
            : "rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.5 }}
      />

      <div className="relative z-10 p-8 h-full flex flex-col min-h-[320px] md:min-h-[400px]">
        <motion.div
          className="mb-6"
          animate={{ color: isHovered ? attraction.color : "oklch(0.6 0 0)" }}
          transition={{ duration: 0.3 }}
        >
          {attraction.icon}
        </motion.div>

        <h3
          className="font-display font-bold text-foreground mb-2 transition-smooth"
          style={{ fontSize: isHovered ? "1.5rem" : "1.25rem" }}
        >
          {attraction.title}
        </h3>

        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {attraction.tagline}
        </p>

        {/* Expanded content revealed on hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
            >
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3">
                {attraction.description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-auto">
          <motion.div
            className="flex items-center gap-2 text-sm font-semibold"
            animate={{ color: isHovered ? attraction.color : "oklch(0.4 0 0)" }}
            transition={{ duration: 0.3 }}
          >
            <Play className="w-4 h-4" fill="currentColor" />
            <span>Explore</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function EntertainmentSection() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [selectedAttraction, setSelectedAttraction] =
    useState<Attraction | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-20%" });

  return (
    <section
      id="entertainment"
      ref={sectionRef}
      data-ocid="entertainment.section"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-background"
      style={{ background: "oklch(0.06 0 0)" }}
    >
      {/* Animated radial gradient pulses */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[600px] h-[600px] -top-32 left-1/2 -translate-x-1/2"
          animate={{
            scale: isInView ? [1, 1.3, 1] : 1,
            opacity: isInView ? [0.15, 0.25, 0.15] : 0.1,
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.65 0.18 70 / 0.3) 0%, transparent 70%)",
          }}
        />
        <motion.div
          className="absolute w-[800px] h-[400px] bottom-0 left-0 -translate-x-1/4"
          animate={{
            scale: isInView ? [1, 1.2, 1] : 1,
            opacity: isInView ? [0.1, 0.2, 0.1] : 0.05,
          }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.65 0.18 220 / 0.2) 0%, transparent 70%)",
          }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] bottom-0 right-0"
          animate={{
            scale: isInView ? [1, 1.4, 1] : 1,
            opacity: isInView ? [0.08, 0.18, 0.08] : 0.05,
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.65 0.18 130 / 0.2) 0%, transparent 70%)",
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.9 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(0.9 0 0) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative z-10 px-6 md:px-12 lg:px-20 py-24">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-section-label text-accent mb-5 tracking-widest">
            05 — ATTRACTIONS & ENTERTAINMENT
          </p>
          <h2
            className="font-display font-bold text-foreground mb-6 leading-none"
            style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)" }}
          >
            Built for Foot Traffic
            <br />
            <span className="text-accent">at Scale.</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl leading-relaxed">
            30M+ rides. 1.2M aquarium visitors.{" "}
            <span className="text-foreground font-semibold">
              Zero competition.
            </span>
          </p>
        </motion.div>

        {/* Attraction cards */}
        <div
          className="flex flex-col md:flex-row gap-px border border-border overflow-hidden mb-px"
          style={{ minHeight: "400px" }}
        >
          {ATTRACTIONS.map((attraction, index) => (
            <AttractionCard
              key={attraction.id}
              attraction={attraction}
              index={index}
              isHovered={hoveredCard === attraction.id}
              anyHovered={hoveredCard !== null}
              onHover={setHoveredCard}
              onClick={setSelectedAttraction}
            />
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          className="border border-border border-t-0 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.value}
              data-ocid={`entertainment.stat.${i + 1}`}
              className="px-8 py-6 flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
            >
              <span className="font-display font-bold text-xl text-accent">
                {stat.value}
              </span>
              <span className="text-muted-foreground text-sm">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Overlay */}
      <AnimatePresence>
        {selectedAttraction && (
          <AttractionOverlay
            attraction={selectedAttraction}
            onClose={() => setSelectedAttraction(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
