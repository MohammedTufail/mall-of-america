import { Building2, Calendar, CheckCircle2, Users2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Transition } from "motion/react";
import { useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface CardData {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  cta: string;
  ocid: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const CARDS: CardData[] = [
  {
    id: "lease",
    icon: Building2,
    title: "Lease Retail Space",
    description:
      "Premium retail locations from 500 to 50,000 sq ft. Built for high-traffic brands ready to scale.",
    cta: "Explore Spaces",
    ocid: "partner.lease_card",
  },
  {
    id: "brand",
    icon: Users2,
    title: "Partner as a Brand",
    description:
      "Sponsorship, co-branding, and activation opportunities at scale. Reach 40 million visitors annually.",
    cta: "Partner With Us",
    ocid: "partner.brand_card",
  },
  {
    id: "event",
    icon: Calendar,
    title: "Book an Event",
    description:
      "Host your next product launch, brand activation, or live experience at America's top destination.",
    cta: "Book a Venue",
    ocid: "partner.event_card",
  },
];

const TRUST_STATS = [
  "500+ current brand partners",
  "40M annual footfall",
  "America's #1 destination",
];

// ─── FadeUp helper ────────────────────────────────────────────────────────────

function FadeUp({
  index,
  children,
  className,
  style,
  "data-ocid": dataOcid,
}: {
  index: number;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  "data-ocid"?: string;
}) {
  const transition: Transition = {
    duration: 0.6,
    delay: index * 0.12,
    ease: EASE,
  };
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={transition}
      data-ocid={dataOcid}
    >
      {children}
    </motion.div>
  );
}

// ─── Form ─────────────────────────────────────────────────────────────────────

interface FormState {
  name: string;
  company: string;
  email: string;
  message: string;
}

const EMPTY_FORM: FormState = { name: "", company: "", email: "", message: "" };

function InquiryModal({
  card,
  onClose,
}: {
  card: CardData | null;
  onClose: () => void;
}) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): boolean {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.company.trim()) next.company = "Company is required";
    if (!form.email.trim()) {
      next.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address";
    }
    if (!form.message.trim()) next.message = "Message is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleClose() {
    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitted(false);
    onClose();
  }

  const panelTransition: Transition = {
    duration: 0.35,
    ease: EASE,
  };

  return (
    <AnimatePresence>
      {card && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <button
            type="button"
            className="absolute inset-0 cursor-pointer border-0 bg-transparent"
            style={{ background: "oklch(0.04 0 0 / 0.85)" }}
            onClick={handleClose}
            aria-label="Close dialog"
            tabIndex={-1}
          />

          {/* Panel */}
          <motion.dialog
            open
            className="relative w-full max-w-lg bg-white text-black overflow-hidden m-0 p-0 border-0"
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={panelTransition}
            aria-labelledby="inq-title"
            data-ocid="partner.dialog"
          >
            {/* Header */}
            <div className="flex items-start justify-between px-8 pt-8 pb-6 border-b border-black/10">
              <div>
                <p className="text-xs font-semibold tracking-[0.25em] uppercase text-black/40 mb-1">
                  Inquiry
                </p>
                <h2 id="inq-title" className="text-xl font-bold text-black">
                  {card.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                data-ocid="partner.close_button"
                className="p-1 text-black/40 hover:text-black transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Body */}
            <div className="px-8 py-6">
              {submitted ? (
                <motion.div
                  className="flex flex-col items-center text-center py-6 gap-4"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  data-ocid="partner.success_state"
                >
                  <CheckCircle2
                    className="w-12 h-12"
                    strokeWidth={1.5}
                    style={{ color: "oklch(0.65 0.18 70)" }}
                  />
                  <p className="text-lg font-bold text-black">Message Sent</p>
                  <p className="text-sm text-black/60 max-w-xs">
                    We'll be in touch within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    data-ocid="partner.confirm_button"
                    className="mt-2 px-8 py-3 text-xs font-semibold tracking-[0.2em] uppercase text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:opacity-90 transition-opacity duration-200"
                    style={{ background: "oklch(0.08 0 0)" }}
                  >
                    Close
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-black/50 mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="inq-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        onBlur={() => validate()}
                        data-ocid="partner.name.input"
                        className="w-full px-3 py-2.5 text-sm bg-transparent border border-black/20 text-black placeholder-black/30 focus:outline-none focus:border-black transition-colors duration-200"
                        placeholder="Your name"
                        autoComplete="name"
                      />
                      {errors.name && (
                        <p
                          className="text-xs mt-1"
                          style={{ color: "oklch(0.55 0.22 25)" }}
                          data-ocid="partner.name.field_error"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="inq-company"
                        className="block text-xs font-semibold uppercase tracking-wider text-black/50 mb-1.5"
                      >
                        Company
                      </label>
                      <input
                        id="inq-company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={handleChange}
                        onBlur={() => validate()}
                        data-ocid="partner.company.input"
                        className="w-full px-3 py-2.5 text-sm bg-transparent border border-black/20 text-black placeholder-black/30 focus:outline-none focus:border-black transition-colors duration-200"
                        placeholder="Company name"
                        autoComplete="organization"
                      />
                      {errors.company && (
                        <p
                          className="text-xs mt-1"
                          style={{ color: "oklch(0.55 0.22 25)" }}
                          data-ocid="partner.company.field_error"
                        >
                          {errors.company}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-black/50 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="inq-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={() => validate()}
                      data-ocid="partner.email.input"
                      className="w-full px-3 py-2.5 text-sm bg-transparent border border-black/20 text-black placeholder-black/30 focus:outline-none focus:border-black transition-colors duration-200"
                      placeholder="you@company.com"
                      autoComplete="email"
                    />
                    {errors.email && (
                      <p
                        className="text-xs mt-1"
                        style={{ color: "oklch(0.55 0.22 25)" }}
                        data-ocid="partner.email.field_error"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="mb-6">
                    <label
                      htmlFor="inq-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-black/50 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="inq-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      onBlur={() => validate()}
                      data-ocid="partner.message.textarea"
                      rows={4}
                      className="w-full px-3 py-2.5 text-sm bg-transparent border border-black/20 text-black placeholder-black/30 focus:outline-none focus:border-black transition-colors duration-200 resize-none"
                      placeholder="Tell us about your goals…"
                    />
                    {errors.message && (
                      <p
                        className="text-xs mt-1"
                        style={{ color: "oklch(0.55 0.22 25)" }}
                        data-ocid="partner.message.field_error"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={handleClose}
                      data-ocid="partner.cancel_button"
                      className="text-xs font-semibold uppercase tracking-wider text-black/40 hover:text-black transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      data-ocid="partner.submit_button"
                      className="px-8 py-3 text-xs font-semibold tracking-[0.2em] uppercase text-white hover:opacity-90 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                      style={{ background: "oklch(0.08 0 0)" }}
                    >
                      Send Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.dialog>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function PartnerSection() {
  const [activeCard, setActiveCard] = useState<CardData | null>(null);

  return (
    <section
      id="partner"
      data-ocid="partner.section"
      className="relative min-h-screen flex flex-col"
      style={{ background: "oklch(0.97 0 0)" }}
    >
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-24 md:py-32">
        <div className="w-full max-w-6xl mx-auto">
          {/* Section label */}
          <FadeUp index={0} className="text-center" data-ocid="partner.label">
            <p
              className="text-section-label tracking-[0.3em] mb-5"
              style={{ color: "oklch(0.12 0 0)" }}
            >
              Partner With Us
            </p>
          </FadeUp>

          {/* Headline */}
          <FadeUp
            index={1}
            className="text-center"
            data-ocid="partner.headline"
          >
            <h2
              className="font-bold leading-tight mb-6"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                color: "oklch(0.08 0 0)",
                letterSpacing: "-0.02em",
              }}
            >
              Your Brand Deserves
              <br className="hidden md:block" /> a Bigger Stage.
            </h2>
          </FadeUp>

          {/* Subtext */}
          <FadeUp index={2} className="text-center" data-ocid="partner.subtext">
            <p
              className="text-lg md:text-xl mb-16 max-w-xl mx-auto"
              style={{ color: "oklch(0.4 0 0)" }}
            >
              Reach 40 million visitors. Join the world's most visited retail
              destination.
            </p>
          </FadeUp>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {CARDS.map((card, i) => {
              const Icon = card.icon;
              return (
                <FadeUp key={card.id} index={i + 3} data-ocid={card.ocid}>
                  <motion.div
                    className="group flex flex-col border p-8 h-full"
                    style={{
                      borderColor: "oklch(0.85 0 0)",
                      background: "oklch(1 0 0)",
                    }}
                    whileHover={{ y: -4, transition: { duration: 0.25 } }}
                  >
                    {/* Icon */}
                    <div
                      className="mb-6 w-10 h-10 flex items-center justify-center"
                      style={{
                        background: "oklch(0.96 0.04 70)",
                        border: "1px solid oklch(0.82 0.12 70 / 0.4)",
                      }}
                    >
                      <Icon
                        className="w-5 h-5"
                        strokeWidth={1.5}
                        style={{ color: "oklch(0.52 0.16 70)" }}
                      />
                    </div>

                    {/* Title */}
                    <h3
                      className="text-lg font-bold mb-3 leading-tight"
                      style={{ color: "oklch(0.08 0 0)" }}
                    >
                      {card.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="text-sm leading-relaxed mb-8 flex-1"
                      style={{ color: "oklch(0.45 0 0)" }}
                    >
                      {card.description}
                    </p>

                    {/* CTA */}
                    <button
                      type="button"
                      onClick={() => setActiveCard(card)}
                      data-ocid={`${card.ocid}.open_modal_button`}
                      className="self-start px-6 py-3 text-xs font-semibold tracking-[0.2em] uppercase text-white hover:opacity-85 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                      style={{ background: "oklch(0.08 0 0)" }}
                    >
                      {card.cta}
                    </button>
                  </motion.div>
                </FadeUp>
              );
            })}
          </div>

          {/* Trust bar */}
          <FadeUp
            index={7}
            className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-0"
            data-ocid="partner.trust_bar"
          >
            {TRUST_STATS.map((stat, i) => (
              <div key={stat} className="flex items-center">
                <span
                  className="text-sm font-semibold tracking-wide px-6 md:px-8 text-center"
                  style={{ color: "oklch(0.3 0 0)" }}
                >
                  {stat}
                </span>
                {i < TRUST_STATS.length - 1 && (
                  <span
                    className="hidden md:block w-px h-4"
                    style={{ background: "oklch(0.75 0 0)" }}
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </FadeUp>
        </div>
      </div>

      {/* Footer */}
      <FadeUp
        index={8}
        className="w-full border-t px-6 py-10 flex flex-col items-center text-center gap-3"
        style={{
          borderColor: "oklch(0.88 0 0)",
          background: "oklch(0.95 0 0)",
        }}
        data-ocid="partner.footer"
      >
        <p
          className="text-xl font-bold tracking-tight"
          style={{
            color: "oklch(0.08 0 0)",
            fontFamily: "var(--font-display)",
          }}
        >
          Mall of America
        </p>
        <p
          className="text-xs font-medium tracking-[0.25em] uppercase"
          style={{ color: "oklch(0.5 0 0)" }}
        >
          More Than Retail. A Global Platform.
        </p>
        <p className="text-xs mt-1" style={{ color: "oklch(0.65 0 0)" }}>
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline transition-smooth"
          >
            Built with love using caffeine.ai
          </a>
        </p>
      </FadeUp>

      {/* Modal */}
      <InquiryModal card={activeCard} onClose={() => setActiveCard(null)} />
    </section>
  );
}
