"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

const values = [
  {
    title: "Premium Quality",
    desc: "Every piece in our collection is handpicked for quality — because you deserve nothing but the best.",
  },
  {
    title: "Luxury at Every Price",
    desc: "We believe fashion should be accessible. Our prices reflect value, not compromise.",
  },
  {
    title: "Style for Everyone",
    desc: "From streets to special occasions, our collection covers every part of your wardrobe.",
  },
  {
    title: "Fast & Reliable",
    desc: "Order via WhatsApp and get prompt, professional service every single time.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-purple-400 text-xs tracking-[0.4em] uppercase font-semibold">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-6xl font-[family-name:var(--font-display)] text-white mt-3 tracking-tight leading-tight">
            Fashion Is Not Just
            <br />
            <span className="text-purple-400">What You Wear.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-6 leading-relaxed">
            It&apos;s how you feel walking into a room. At Vicou&apos;s Luxury, we curate pieces
            that make you feel confident, powerful, and undeniably stylish — every single day.
          </p>
        </motion.div>

        {/* Brand Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-[family-name:var(--font-display)] text-white tracking-tight">
              Born From a Passion for Style
            </h2>
            <p className="text-gray-400 leading-relaxed">
              Vicou&apos;s Luxury was built on a simple belief: premium fashion shouldn&apos;t be
              out of reach. We started with a curated selection of T-shirts, Polos, Jeans, Shorts,
              and Shoes — each piece chosen with care.
            </p>
            <p className="text-gray-400 leading-relaxed">
              We&apos;re not just a store. We&apos;re a fashion community that celebrates
              individuality. Whether you&apos;re dressing for the streets or for a special moment,
              Vicou&apos;s Luxury has exactly what you need.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-purple-700 hover:bg-purple-600 text-white px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-colors"
            >
              Explore Collection
            </Link>
          </motion.div>

          {/* Visual placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-square bg-[#1c1c1c] border border-white/10 flex items-center justify-center"
          >
            <div className="text-center">
              <div className="text-8xl mb-4">✦</div>
              <div className="text-white font-[family-name:var(--font-display)] text-2xl tracking-widest uppercase">
                Vicou&apos;s
              </div>
              <div className="text-purple-400 font-[family-name:var(--font-display)] text-2xl tracking-widest uppercase">
                Luxury
              </div>
            </div>
            <div className="absolute top-4 right-4 w-20 h-20 border border-purple-700/40 rotate-45" />
            <div className="absolute bottom-4 left-4 w-12 h-12 border border-purple-700/30 rotate-12" />
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <span className="text-purple-400 text-xs tracking-[0.4em] uppercase font-semibold">
              What We Stand For
            </span>
            <h2 className="text-3xl sm:text-4xl font-[family-name:var(--font-display)] text-white mt-3">Our Values</h2>
            <div className="w-16 h-1 bg-purple-700 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 p-6 bg-white/5 border border-white/10 hover:border-purple-500/40 transition-colors"
              >
                <CheckCircle2 size={24} className="text-purple-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-white font-semibold mb-2">{v.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
