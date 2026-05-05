"use client";

import { motion } from "framer-motion";
import { MessageCircle, AtSign, Phone, Clock, MapPin } from "lucide-react";

const contactItems = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "09130065399",
    desc: "Chat with us directly for orders, enquiries & support.",
    href: "https://wa.me/2349130065399?text=Hi%20Vicou's%20Luxury!%20I'd%20like%20to%20enquire%20about%20your%20products.",
    cta: "Message Now",
    color: "hover:border-green-500/50 hover:shadow-[0_0_20px_rgba(34,197,94,0.15)]",
    ctaColor: "bg-green-600 hover:bg-green-500",
  },
  {
    icon: AtSign,
    title: "Instagram",
    value: "@VICOUSLUXURY",
    desc: "Follow us for new arrivals, style inspo and updates.",
    href: "https://instagram.com/vicousluxury",
    cta: "Follow Us",
    color: "hover:border-pink-500/50 hover:shadow-[0_0_20px_rgba(236,72,153,0.15)]",
    ctaColor: "bg-purple-600 hover:bg-pink-700",
  },
  {
    icon: Phone,
    title: "Phone Call",
    value: "09130065399",
    desc: "Prefer a call? Ring us any time during business hours.",
    href: "tel:09130065399",
    cta: "Call Now",
    color: "hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(124,58,237,0.15)]",
    ctaColor: "bg-purple-700 hover:bg-purple-600",
  },
];

const faqs = [
  {
    q: "How do I place an order?",
    a: "Simply browse our shop, pick your favourite items, and message us on WhatsApp with the item name, size and quantity. We'll handle the rest!",
  },
  {
    q: "Do you offer delivery?",
    a: "Yes! We offer delivery across Nigeria. Delivery fees and timelines will be confirmed when you place your order via WhatsApp.",
  },
  {
    q: "Can I see more product pictures?",
    a: "Absolutely. Follow @VICOUSLUXURY on Instagram for more photos, reels and style content, or ask us on WhatsApp for additional images of any item.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept bank transfers and other local payment options. Details will be shared after you confirm your order.",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-xs tracking-[0.4em] uppercase font-semibold">
            Get In Touch
          </span>
          <h1 className="text-4xl sm:text-6xl font-[family-name:var(--font-display)] text-white mt-3 tracking-tight">
            We&apos;d Love to Hear
            <br />
            <span className="text-purple-400">From You</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto mt-5 leading-relaxed">
            Have a question about our products? Ready to place an order? Reach us through any of the channels below.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
          {contactItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`group flex flex-col p-8 bg-white/5 border border-white/10 transition-all duration-300 ${item.color}`}
            >
              <item.icon size={28} className="text-purple-400 mb-5" />
              <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
              <p className="text-purple-300 font-semibold mb-3">{item.value}</p>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">{item.desc}</p>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 text-white text-xs font-semibold tracking-widest uppercase px-6 py-3 transition-all ${item.ctaColor}`}
              >
                {item.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Business Hours */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20"
        >
          <div className="p-8 bg-white/5 border border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <Clock size={20} className="text-purple-400" />
              <h3 className="text-white font-bold text-lg">Business Hours</h3>
            </div>
            <div className="space-y-3 text-sm">
              {[
                { day: "Monday – Friday", hours: "9:00 AM – 8:00 PM" },
                { day: "Saturday", hours: "10:00 AM – 7:00 PM" },
                { day: "Sunday", hours: "12:00 PM – 5:00 PM" },
              ].map((row) => (
                <div key={row.day} className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-gray-400">{row.day}</span>
                  <span className="text-white font-medium">{row.hours}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 bg-white/5 border border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <MapPin size={20} className="text-purple-400" />
              <h3 className="text-white font-bold text-lg">Find Us</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              We&apos;re primarily an online store serving customers across Nigeria. Order via WhatsApp and we&apos;ll arrange delivery to your location.
            </p>
            <p className="text-gray-400 text-sm">
              For in-person pickup, please contact us via WhatsApp to arrange a time and location.
            </p>
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-[family-name:var(--font-display)] text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="w-16 h-1 bg-purple-700 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-white/5 border border-white/10 hover:border-purple-500/30 transition-colors"
              >
                <h4 className="text-white font-semibold mb-3 text-sm">{faq.q}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
