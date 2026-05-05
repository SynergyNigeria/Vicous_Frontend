"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { APICategory } from "@/lib/api-types";

// Grid areas for up to 5 categories (named by index)
const AREAS = ["polo", "jeans", "tshirt", "short", "shoes"];

function CategoryCard({
  cat,
  area,
  index,
}: {
  cat: APICategory;
  area: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.09 }}
      className="relative w-full h-full min-h-[200px]"
    >
      <Link href={`/shop?category=${encodeURIComponent(cat.name)}`} className="group absolute inset-0 block overflow-hidden">
        {/* Photo */}
        <div className="absolute inset-0 bg-[#191820]">
          {cat.image_url && (
            <Image
              src={cat.image_url}
              alt={cat.name}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
        </div>

        {/* Persistent dark scrim */}
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-[rgba(0,0,0,0.55)]" />

        {/* Label — bottom-left, editorial style */}
        <div className="absolute bottom-0 left-0 p-4 flex items-end gap-3">
          {/* Purple accent bar */}
          <div className="w-[3px] h-10 bg-purple-500 flex-shrink-0 mb-0.5" />
          <div>
            <p className="text-white/60 text-[10px] tracking-[0.35em] uppercase mb-0.5 font-medium">
              Collection
            </p>
            <h3 className="text-white text-2xl font-[family-name:var(--font-display)] tracking-wide leading-none">
              {cat.name}
            </h3>
          </div>
        </div>

        {/* Shop arrow — appears on hover, top-right */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-purple-700 text-white text-[10px] tracking-widest uppercase font-semibold px-3 py-1.5 opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-300">
          Shop
          <ArrowRight size={11} />
        </div>
      </Link>
    </motion.div>
  );
}

export default function CategoryGrid() {
  const [categories, setCategories] = useState<APICategory[]>([]);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((data: APICategory[]) => setCategories(data))
      .catch(() => {});
  }, []);

  const visibleCats = categories.slice(0, 5);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <span className="text-purple-400 text-xs tracking-[0.4em] uppercase font-semibold">
          Browse By Category
        </span>
        <h2 className="text-4xl sm:text-5xl font-[family-name:var(--font-display)] text-white mt-3 tracking-tight">
          Shop Our Collections
        </h2>
        <div className="w-16 h-1 bg-purple-700 mx-auto mt-4" />
      </motion.div>

      {visibleCats.length === 0 ? (
        <div className="text-center text-gray-600 py-12 text-sm">No categories yet.</div>
      ) : (
        <>
          {/* ── Desktop: editorial staggered grid ───────────────────────── */}
          <div
            className="hidden lg:grid gap-3"
            style={{
              gridTemplateColumns: "1fr 1fr 1fr",
              gridTemplateRows: "280px 280px 220px",
              gridTemplateAreas: `
                "${AREAS[0]} ${AREAS[1]} ${AREAS[2]}"
                "${AREAS[0]} ${AREAS[3]} ${AREAS[2]}"
                "${AREAS[4]} ${AREAS[4]} ${AREAS[2]}"
              `,
            }}
          >
            {visibleCats.map((cat, i) => (
              <div key={cat.id} style={{ gridArea: AREAS[i] }}>
                <CategoryCard cat={cat} area={AREAS[i]} index={i} />
              </div>
            ))}
          </div>

          {/* ── Mobile / tablet: 2-col grid, equal height ───────────────── */}
          <div className="grid lg:hidden grid-cols-2 sm:grid-cols-3 gap-3">
            {visibleCats.map((cat, i) => (
              <div key={cat.id} className="aspect-[3/4]">
                <CategoryCard cat={cat} area={AREAS[i]} index={i} />
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
