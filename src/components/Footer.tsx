import Image from "next/image";
import Link from "next/link";
import { AtSign, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/10 overflow-hidden">

      {/* ── Faint background photo ──────────────────────────────────────── */}
      {/* Uses the jeans category image — just texture/depth, not a focal shot */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <Image
          src="/images/categories/jeans.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
          aria-hidden="true"
        />
        {/* Heavy top-to-bottom dark overlay — photo barely peeks through */}
        <div className="absolute inset-0 bg-[#0a0a0a]/92" />
        {/* Extra fade at very top so it blends with the page bg */}
        <div
          className="absolute inset-x-0 top-0 h-24"
          style={{ background: "linear-gradient(to bottom, #141414, transparent)" }}
        />
      </div>

      {/* ── Content ─────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top marquee strip */}
        <div className="border-b border-white/10 py-4 overflow-hidden">
          <div className="flex gap-10 whitespace-nowrap animate-[marquee_18s_linear_infinite]">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="text-white/10 font-[family-name:var(--font-display)] text-2xl tracking-[0.3em] uppercase shrink-0"
              >
                Vicou&apos;s Luxury &nbsp;✦&nbsp; Live Your Fashion Fantasy &nbsp;✦&nbsp;
              </span>
            ))}
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-16">

          {/* Brand column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-purple-700 rotate-45 flex items-center justify-center">
                <span className="text-white font-bold -rotate-45">V</span>
              </div>
              <span className="text-white font-[family-name:var(--font-display)] text-2xl tracking-widest uppercase">
                Vicou&apos;s <span className="text-purple-400">Luxury</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mb-8">
              Live your Fashion Fantasy. Premium clothing and footwear designed for those who dare to stand out.
            </p>

            {/* Social buttons */}
            <div className="flex items-center gap-3 mb-8">
              <a
                href="https://instagram.com/vicousluxury"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-white/15 hover:border-purple-500 text-gray-400 hover:text-white text-xs tracking-widest uppercase px-4 py-2.5 transition-colors"
                aria-label="Instagram"
              >
                <AtSign size={14} />
                Instagram
              </a>
              <a
                href="https://wa.me/2349130065399"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-white/15 hover:border-green-500 text-gray-400 hover:text-green-400 text-xs tracking-widest uppercase px-4 py-2.5 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={14} />
                WhatsApp
              </a>
            </div>

            {/* Tagline stamp */}
            <div className="inline-flex items-center gap-2 border border-purple-900 px-4 py-2">
              <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
              <span className="text-purple-400 text-[10px] tracking-[0.4em] uppercase font-semibold">
                Premium Fashion · Nigeria
              </span>
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-1" />

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-white font-[family-name:var(--font-display)] text-xl tracking-widest uppercase mb-6">
              Navigate
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/shop", label: "Shop" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-gray-500 hover:text-white text-sm transition-colors"
                  >
                    <span className="w-4 h-px bg-purple-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="md:col-span-3">
            <h4 className="text-white font-[family-name:var(--font-display)] text-xl tracking-widest uppercase mb-6">
              Collections
            </h4>
            <ul className="space-y-3">
              {["T-shirt", "Polo", "Jeans", "Short", "Shoes"].map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/shop?category=${cat}`}
                    className="group flex items-center gap-2 text-gray-500 hover:text-white text-sm transition-colors"
                  >
                    <span className="w-4 h-px bg-purple-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
            <a
              href="https://wa.me/2349130065399"
              className="flex items-center gap-2 hover:text-green-400 transition-colors"
            >
              <MessageCircle size={13} />
              09130065399
            </a>
            <a
              href="https://instagram.com/vicousluxury"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-purple-400 transition-colors"
            >
              <AtSign size={13} />
              @VICOUSLUXURY
            </a>
          </div>
          <p className="text-gray-700 text-xs tracking-wider">
            © {new Date().getFullYear()} Vicou&apos;s Luxury. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

