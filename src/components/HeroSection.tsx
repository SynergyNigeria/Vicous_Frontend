"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useState, useEffect } from "react";

// ─── Mobile background cycling images ─────────────────────────────────────────
// Each slot has its own object-position + custom gradient so every slide
// has a distinct editorial feel while keeping the left text zone readable.
const mobileBgImages = [
  {
    // Polo — photo bleeds in from the far right edge
    src: "/images/hero/polo.jpg",
    alt: "Luxury polo shirt",
    objectPosition: "75% center",
    gradient:
      "linear-gradient(to right, #141414 45%, rgba(20,20,20,0.78) 68%, rgba(20,20,20,0.45) 100%)",
  },
  {
    // Jeans — angled reveal: dark bottom-left corner, photo shows upper-right
    src: "/images/hero/jeans.jpg",
    alt: "Premium denim jeans",
    objectPosition: "65% 15%",
    gradient:
      "linear-gradient(118deg, #141414 40%, rgba(20,20,20,0.80) 60%, rgba(20,20,20,0.35) 100%)",
  },
  {
    // T-shirt — photo peeks in from the bottom-right corner
    src: "/images/hero/tshirt.jpg",
    alt: "Designer T-shirt",
    objectPosition: "65% 80%",
    gradient:
      "linear-gradient(to top right, #141414 35%, rgba(20,20,20,0.82) 58%, rgba(20,20,20,0.40) 100%)",
  },
];

// ─── Desktop card collage images ───────────────────────────────────────────────
const heroImages = [
  {
    src: "/images/hero/polo.jpg",
    alt: "Luxury polo shirt",
    label: "Polo",
  },
  {
    src: "/images/hero/jeans.jpg",
    alt: "Premium denim jeans",
    label: "Jeans",
  },
  {
    src: "/images/hero/tshirt.jpg",
    alt: "Designer T-shirt",
    label: "T-shirt",
  },
];

function ClothingCard({
  src,
  alt,
  label,
}: {
  src: string;
  alt: string;
  label: string;
}) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#1c1c1c] border border-white/10">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 0px, 260px"
        className="object-cover"
        onError={() => {}}
      />
    </div>
  );
}

export default function HeroSection() {
  const [activeBg, setActiveBg] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setActiveBg((prev) => (prev + 1) % mobileBgImages.length),
      10000,
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#141414]">

      {/* ── Mobile-only background photo — cycles every 10 s ───────────── */}
      {/* Each image fades in/out; each has its own gradient direction */}
      <div className="absolute inset-0 lg:hidden pointer-events-none select-none">
        {mobileBgImages.map((img, i) => (
          <div
            key={img.src}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === activeBg ? 1 : 0 }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 1024px) 0px, 100vw"
              className="object-cover"
              style={{ objectPosition: img.objectPosition }}
              priority={i === 0}
              loading="eager"
              aria-hidden="true"
            />
            {/* Per-photo gradient */}
            <div className="absolute inset-0" style={{ background: img.gradient }} />
          </div>
        ))}
        {/* Shared top + bottom page-blend fades */}
        <div
          className="absolute inset-x-0 top-0 h-32 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, #141414, transparent)" }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-48 pointer-events-none"
          style={{ background: "linear-gradient(to top, #141414, transparent)" }}
        />

        {/* Slide indicator dots */}
        <div className="absolute bottom-8 right-5 flex flex-col gap-1.5 z-10">
          {mobileBgImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveBg(i)}
              aria-label={`Show background ${i + 1}`}
              className={`w-1 rounded-full transition-all duration-500 ${
                i === activeBg ? "h-5 bg-purple-400" : "h-1.5 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-0 lg:min-h-screen flex flex-col lg:flex-row items-center gap-12 lg:gap-0">

        {/* ── LEFT: Text content ──────────────────────────────────────────── */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-purple-900/40 border border-purple-700/50 text-purple-300 text-xs tracking-[0.3em] uppercase px-4 py-2 mb-8"
          >
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
            Premium Fashion Collection
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-6xl sm:text-7xl lg:text-8xl font-[family-name:var(--font-display)] text-white leading-none tracking-tight mb-1"
          >
            LIVE YOUR
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-6xl sm:text-7xl lg:text-8xl font-[family-name:var(--font-display)] text-purple-400 leading-none tracking-tight mb-6"
          >
            FASHION
            <br />
            FANTASY
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-gray-400 text-base sm:text-lg max-w-md mb-10 leading-relaxed"
          >
            with{" "}
            <span className="text-white font-semibold">Vicou&apos;s Luxury</span>{" "}
            — premium T-shirts, Polos, Jeans, Shorts &amp; Shoes for those who
            dress with intention.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center lg:items-start gap-4"
          >
            <Link
              href="/shop"
              className="group flex items-center gap-3 bg-purple-700 hover:bg-purple-600 text-white px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-300"
            >
              <ShoppingBag size={18} />
              Shop Collection
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <a
              href="https://wa.me/2349130065399"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border border-white/20 hover:border-purple-500 text-white px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-300"
            >
              Order via WhatsApp
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-14 flex items-center gap-10"
          >
            {[
              { value: "500+", label: "Customers" },
              { value: "5", label: "Categories" },
              { value: "100%", label: "Quality" },
            ].map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-10">
                <div className="text-center">
                  <div className="text-3xl font-[family-name:var(--font-display)] text-white leading-none mb-1">
                    {stat.value}
                  </div>
                  <div className="text-gray-500 text-xs tracking-widest uppercase">
                    {stat.label}
                  </div>
                </div>
                {i < 2 && <div className="w-px h-8 bg-white/10" />}
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT: Clothing photo collage ───────────────────────────────── */}
        <div className="hidden lg:flex flex-1 justify-center items-center">
          <div className="relative w-[420px] h-[540px]">

            {/* Card 1 — back left: Polo */}
            <motion.div
              initial={{ opacity: 0, x: 40, rotate: -6 }}
              animate={{ opacity: 1, x: 0, rotate: -6 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              className="absolute top-0 left-0 w-[190px] h-[260px] -rotate-6 z-10"
            >
              <ClothingCard {...heroImages[0]} />
              <div className="absolute -bottom-2 -right-2 bg-purple-700 text-white text-[10px] tracking-widest uppercase px-2 py-1 font-semibold">
                {heroImages[0].label}
              </div>
            </motion.div>

            {/* Card 2 — center main: Jeans (tallest, no rotation) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
              className="absolute top-[60px] left-[110px] w-[220px] h-[310px] z-20"
            >
              <ClothingCard {...heroImages[1]} />
              <div className="absolute -bottom-2 -right-2 bg-purple-700 text-white text-[10px] tracking-widest uppercase px-2 py-1 font-semibold">
                {heroImages[1].label}
              </div>
            </motion.div>

            {/* Card 3 — front right: T-shirt */}
            <motion.div
              initial={{ opacity: 0, x: -40, rotate: 5 }}
              animate={{ opacity: 1, x: 0, rotate: 5 }}
              transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
              className="absolute bottom-0 right-0 w-[185px] h-[255px] rotate-[5deg] z-30"
            >
              <ClothingCard {...heroImages[2]} />
              <div className="absolute -bottom-2 -right-2 bg-purple-700 text-white text-[10px] tracking-widest uppercase px-2 py-1 font-semibold">
                {heroImages[2].label}
              </div>
            </motion.div>

            {/* Decorative corner bracket */}
            <div className="absolute -top-4 -left-4 w-10 h-10 border-t-2 border-l-2 border-purple-700/60" />
            <div className="absolute -bottom-4 -right-4 w-10 h-10 border-b-2 border-r-2 border-purple-700/60" />
          </div>
        </div>

      </div>
    </section>
  );
}
