import { Briefcase, Music, Star, Target, User } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

interface EventCategory {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const EVENT_CATEGORIES: EventCategory[] = [
  {
    number: "01",
    icon: <Music className="w-6 h-6" />,
    title: "Concerts & Live Music",
    description:
      "Headline acts and intimate performances that draw tens of thousands.",
  },
  {
    number: "02",
    icon: <Target className="w-6 h-6" />,
    title: "Brand Activations",
    description:
      "Immersive brand moments at the crossroads of culture and commerce.",
  },
  {
    number: "03",
    icon: <Star className="w-6 h-6" />,
    title: "Fashion Shows",
    description:
      "Runway moments inside one of America's most visited destinations.",
  },
  {
    number: "04",
    icon: <User className="w-6 h-6" />,
    title: "Celebrity Appearances",
    description:
      "Massive turnout, earned media, and cultural relevance in one venue.",
  },
  {
    number: "05",
    icon: <Briefcase className="w-6 h-6" />,
    title: "Corporate Events",
    description:
      "World-class facilities for conferences, product launches, and more.",
  },
];

interface EventCardProps {
  event: EventCategory;
  index: number;
}

function EventCard({ event, index }: EventCardProps) {
  return (
    <motion.div
      data-ocid={`events.item.${index + 1}`}
      className="group relative flex-shrink-0 w-[280px] md:w-auto border border-border bg-card p-8 cursor-pointer overflow-hidden snap-start"
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Hover glow border */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={false}
        animate={{}}
        style={{ transition: "box-shadow 0.4s cubic-bezier(0.4, 0, 0.2, 1)" }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-cinematic"
        style={{
          boxShadow: "inset 0 0 0 1px oklch(0.65 0.18 70)",
          background:
            "radial-gradient(ellipse at 50% 100%, oklch(0.65 0.18 70 / 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10">
        {/* Number */}
        <span
          className="block font-display font-bold mb-6 leading-none select-none"
          style={{ fontSize: "3.5rem", color: "oklch(0.18 0 0)" }}
        >
          {event.number}
        </span>

        {/* Icon */}
        <div className="mb-4 text-muted-foreground group-hover:text-accent transition-smooth">
          {event.icon}
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-foreground text-lg mb-3 leading-tight group-hover:text-accent transition-smooth">
          {event.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm leading-relaxed">
          {event.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function EventsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-20%" });
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="events"
      ref={sectionRef}
      data-ocid="events.section"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "oklch(0.055 0 0)" }}
    >
      {/* Stage lighting gradient background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Purple/blue stage gradient */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: isInView
              ? "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.3 0.08 280 / 0.25) 0%, transparent 60%)"
              : "rgba(0,0,0,0)",
          }}
          transition={{ duration: 1.5 }}
        />
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1/2"
          animate={{
            background: isInView
              ? "radial-gradient(ellipse 100% 80% at 50% 100%, oklch(0.25 0.06 240 / 0.15) 0%, transparent 70%)"
              : "rgba(0,0,0,0)",
          }}
          transition={{ duration: 2 }}
        />

        {/* Animated spotlight sweep */}
        <motion.div
          className="absolute top-0 left-1/2 w-px h-full origin-top"
          animate={{
            rotate: isInView ? [-15, 15, -15] : 0,
            opacity: isInView ? [0.03, 0.06, 0.03] : 0,
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.65 0.18 70 / 0.5), transparent)",
            width: "2px",
            filter: "blur(8px)",
          }}
        />

        {/* Horizontal lines — stage floor feel */}
        <div
          className="absolute bottom-0 left-0 right-0 h-48 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, oklch(0.9 0 0) 0px, oklch(0.9 0 0) 1px, transparent 1px, transparent 12px)",
          }}
        />
      </div>

      <div className="relative z-10 px-6 md:px-12 lg:px-20 py-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-section-label text-accent mb-5 tracking-widest">
              06 — EVENTS & PLATFORM
            </p>
            <h2
              className="font-display font-bold text-foreground leading-none"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              A Stage for the
              <br />
              <span className="text-accent">World's Biggest Brands.</span>
            </h2>
          </motion.div>

          <motion.p
            className="text-muted-foreground text-base md:text-lg max-w-sm leading-relaxed md:text-right"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            From sold-out concerts to brand activations.{" "}
            <span className="text-foreground font-semibold">
              Mall of America is a media platform.
            </span>
          </motion.p>
        </div>

        {/* Event categories — horizontal scroll on mobile, grid on desktop */}
        <div
          ref={scrollRef}
          data-ocid="events.list"
          className="flex md:grid md:grid-cols-5 gap-px overflow-x-auto snap-x snap-mandatory scrollbar-none mb-16 -mx-6 md:mx-0 px-6 md:px-0"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {EVENT_CATEGORIES.map((event, index) => (
            <EventCard key={event.number} event={event} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <p className="text-muted-foreground text-sm tracking-widest uppercase mb-6">
            Ready to activate?
          </p>
          <motion.button
            type="button"
            data-ocid="events.primary_button"
            className="group relative px-12 py-5 font-display font-bold text-lg overflow-hidden"
            style={{
              background: "oklch(0.65 0.18 70)",
              color: "oklch(0.08 0 0)",
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            <motion.span
              className="absolute inset-0"
              style={{ background: "oklch(0.75 0.18 70)" }}
              initial={{ scaleX: 0, originX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            />
            <span className="relative z-10 tracking-wide">Host Your Event</span>
          </motion.button>

          <p className="text-muted-foreground text-xs mt-4">
            Connect with our events team — 40M visitors can be your audience.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
