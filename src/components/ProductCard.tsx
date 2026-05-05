"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { APIProduct } from "@/lib/api-types";

interface ProductCardProps {
  product: APIProduct;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);

  const whatsappMsg = encodeURIComponent(
    `Hi! I'm interested in the *${product.name}* (${product.category?.name ?? ""}) - ₦${Number(product.price).toLocaleString()}. Is it available?`
  );
  const whatsappUrl = `https://wa.me/2349130065399?text=${whatsappMsg}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative bg-[#111111] border border-white/10 hover:border-purple-500/40 transition-all duration-300 overflow-hidden"
    >
      {/* Image */}
      <div className="relative aspect-[3/4] bg-[#1c1c1c] overflow-hidden">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-[#1c1c1c]" />
        )}

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 bg-purple-700 text-white text-xs px-2 py-1 tracking-wider uppercase font-semibold">
            {product.badge}
          </div>
        )}

        {/* Quick action overlay */}
        <motion.div
          initial={false}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 bg-black/60 flex items-center justify-center gap-3"
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-purple-700 hover:bg-purple-600 text-white text-xs px-4 py-2.5 tracking-wider uppercase font-semibold transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <MessageCircle size={14} />
            Order Now
          </a>
        </motion.div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-white font-semibold text-sm leading-tight group-hover:text-purple-300 transition-colors">
            {product.name}
          </h3>
        </div>
        <p className="text-gray-500 text-xs mb-3 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-purple-400 font-bold text-base">
            ₦{Number(product.price).toLocaleString()}
          </span>
          <span className="text-gray-600 text-xs tracking-wider uppercase">{product.category?.name}</span>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="h-0.5 bg-gradient-to-r from-purple-700 to-purple-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </motion.div>
  );
}
