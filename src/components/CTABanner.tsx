"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";

// Floating decorative words that drift across the banner
const driftWords = ["Style", "Luxury", "Fashion", "Quality", "Exclusive", "Premium"];

export default function CTABanner() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-[#0f0f0f] border border-white/10"
        >
          {/* ── Left purple accent panel ── */}
          <div className="absolute inset-y-0 left-0 w-2 bg-purple-700" />

          {/* ── Diagonal stripe texture ── */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
              backgroundSize: "12px 12px",
            }}
          />

          {/* ── Animated floating words ── */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
            {driftWords.map((word, i) => (
              <motion.span
                key={word}
                className="absolute text-white/[0.03] font-[family-name:var(--font-display)] text-6xl whitespace-nowrap"
                style={{
                  top: `${10 + (i * 15) % 80}%`,
                  left: `${(i * 18) % 90}%`,
                }}
                animate={{ x: [0, 30, 0], y: [0, -12, 0] }}
                transition={{
                  duration: 8 + i * 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.8,
                }}
              >
                {word}
              </motion.span>
            ))}
          </div>

          {/* ── Large decorative V mark ── */}
          <div className="absolute -right-8 -top-8 w-48 h-48 border-[40px] border-purple-900/20 rotate-12" />
          <div className="absolute -left-6 -bottom-6 w-32 h-32 border-[28px] border-purple-900/15 -rotate-12" />

          {/* ── Content ── */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] items-center gap-10 p-10 sm:p-14 lg:p-16">
            {/* Text side */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-purple-500" />
                <span className="text-purple-400 text-xs tracking-[0.45em] uppercase font-semibold">
                  Ready to Order?
                </span>
              </div>

              <h2 className="text-4xl sm:text-6xl font-[family-name:var(--font-display)] text-white tracking-tight leading-tight mb-5">
                Message Us on
                <br />
                <span className="text-purple-400">WhatsApp</span> &amp; Get
                <br />
                Yours Today
              </h2>

              <p className="text-gray-400 text-sm sm:text-base max-w-md leading-relaxed">
                Browse the collection, pick your favourites, and reach out instantly.
                Fast delivery. Premium quality. Always guaranteed.
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-2 mt-6">
                {["Fast Delivery", "Premium Quality", "Easy Ordering"].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-purple-300 border border-purple-800 px-3 py-1 tracking-wider uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA side */}
            <div className="flex flex-col items-start lg:items-center gap-4 lg:pr-4">
              {/* Big WhatsApp number */}
              <div className="text-center lg:text-center">
                <p className="text-white/30 text-xs tracking-[0.3em] uppercase mb-1">
                  Call or WhatsApp
                </p>
                <p className="text-white font-[family-name:var(--font-display)] text-3xl tracking-widest">
                  09130065399
                </p>
              </div>

              <a
                href="https://wa.me/2349130065399?text=Hi%20Vicou's%20Luxury!%20I'd%20like%20to%20place%20an%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 bg-purple-700 hover:bg-purple-600 text-white font-bold px-8 py-4 text-sm tracking-widest uppercase transition-colors duration-300 w-full lg:w-auto justify-center"
              >
                <MessageCircle size={18} />
                Chat Now
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <p className="text-gray-600 text-xs tracking-widest uppercase text-center">
                @vicousluxury on Instagram
              </p>
            </div>
          </div>

          {/* Bottom accent bar */}
          <div className="h-1 w-full bg-purple-700" />
        </motion.div>
      </div>
    </section>
  );
}
