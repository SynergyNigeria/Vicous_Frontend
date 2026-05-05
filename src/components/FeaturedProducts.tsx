"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { APIProduct } from "@/lib/api-types";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  const [featured, setFeatured] = useState<APIProduct[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data: APIProduct[]) => {
        const f = data.filter((p) => p.is_featured);
        setFeatured(f.length > 0 ? f.slice(0, 4) : data.slice(0, 4));
      })
      .catch(() => {});
  }, []);

  return (
    <section className="py-24 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4"
        >
          <div>
            <span className="text-purple-400 text-xs tracking-[0.4em] uppercase font-semibold">
              Hand-Picked For You
            </span>
            <h2 className="text-4xl sm:text-5xl font-[family-name:var(--font-display)] text-white mt-2 tracking-tight">
              Featured Pieces
            </h2>
            <div className="w-16 h-1 bg-purple-700 mt-3" />
          </div>
          <Link
            href="/shop"
            className="group flex items-center gap-2 text-purple-400 hover:text-white text-sm tracking-wider uppercase transition-colors"
          >
            View All
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
