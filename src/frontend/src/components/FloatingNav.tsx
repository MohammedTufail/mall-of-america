import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { NAV_SECTIONS } from "../types";
import type { SectionId } from "../types";

interface FloatingNavProps {
  activeSection: SectionId | null;
}

export function FloatingNav({ activeSection }: FloatingNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredDot, setHoveredDot] = useState<SectionId | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const scrollTo = (id: SectionId) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  if (isMobile) {
    return (
      <>
        <button
          data-ocid="nav.hamburger_button"
          onClick={() => setMenuOpen((v) => !v)}
          type="button"
          className="fixed top-5 right-5 z-50 w-11 h-11 flex items-center justify-center bg-black/80 backdrop-blur-md border border-white/10 text-foreground transition-cinematic hover:border-accent"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              data-ocid="nav.mobile_menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
            >
              {NAV_SECTIONS.map((section, i) => (
                <motion.button
                  key={section.id}
                  data-ocid={`nav.mobile_link.${i + 1}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.06,
                    duration: 0.4,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  onClick={() => scrollTo(section.id)}
                  className={`text-2xl font-display font-bold tracking-tight transition-cinematic ${
                    activeSection === section.id
                      ? "text-accent"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {section.label}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <nav
      data-ocid="nav.floating_dots"
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-5"
      aria-label="Section navigation"
    >
      {NAV_SECTIONS.map((section, i) => {
        const isActive = activeSection === section.id;
        const isHovered = hoveredDot === section.id;

        return (
          <div key={section.id} className="relative flex items-center group">
            {/* Tooltip label */}
            <AnimatePresence>
              {isHovered && (
                <motion.span
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-7 whitespace-nowrap text-xs font-display font-semibold tracking-widest uppercase bg-black/90 backdrop-blur-md border border-white/10 px-3 py-1.5 text-foreground/90 pointer-events-none"
                >
                  {section.shortLabel}
                </motion.span>
              )}
            </AnimatePresence>

            <motion.button
              data-ocid={`nav.dot.${i + 1}`}
              onClick={() => scrollTo(section.id)}
              onMouseEnter={() => setHoveredDot(section.id)}
              onMouseLeave={() => setHoveredDot(null)}
              aria-label={`Navigate to ${section.label}`}
              className="relative flex items-center justify-center w-7 h-7 group"
              animate={isActive ? { scale: 1 } : { scale: 1 }}
            >
              {/* Glow ring */}
              {isActive && (
                <motion.span
                  layoutId="dot-glow"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "oklch(0.65 0.18 70 / 0.25)",
                    boxShadow: "0 0 12px 4px oklch(0.65 0.18 70 / 0.4)",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {/* Dot */}
              <motion.span
                className="block rounded-full transition-cinematic"
                animate={{
                  width: isActive ? 10 : isHovered ? 8 : 6,
                  height: isActive ? 10 : isHovered ? 8 : 6,
                  backgroundColor: isActive
                    ? "oklch(0.65 0.18 70)"
                    : isHovered
                      ? "oklch(0.8 0 0)"
                      : "oklch(0.4 0 0)",
                }}
                transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
              />
            </motion.button>
          </div>
        );
      })}
    </nav>
  );
}
