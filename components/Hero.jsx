"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const slides = [
  {
    tag: "Handcrafted with Love",
    heading: "Cakes That Make Every Moment Sweeter",
    sub: "Custom Made designs, fresh ingredients, delivered to your door",
    cta: "Order Now",
    href: "/order",
    bg: "linear-gradient(135deg, rgba(255, 240, 243, 0.78), rgba(255, 228, 204, 0.72))"
  },
  {
    tag: "Custom Made Orders Welcome",
    heading: "Your Dream Cake, Exactly as You Imagined",
    sub: "Tell us your vision - we'll bake it to perfection",
    cta: "Design Your Cake",
    href: "/order",
    bg: "linear-gradient(135deg, rgba(253, 246, 236, 0.76), rgba(253, 232, 216, 0.72))"
  },
  {
    tag: "Wedding & Events",
    heading: "Elegant Cakes for Your Most Special Days",
    sub: "Tiered wedding cakes, anniversary specials & more",
    cta: "Explore Cakes",
    href: "/menu",
    bg: "linear-gradient(135deg, rgba(254, 240, 245, 0.76), rgba(249, 228, 240, 0.72))"
  },
  {
    tag: "Fresh Every Day",
    heading: "Baked Fresh, Delivered with Care",
    sub: "No preservatives. No shortcuts. Just real ingredients.",
    cta: "View Menu",
    href: "/menu",
    bg: "linear-gradient(135deg, rgba(245, 240, 255, 0.76), rgba(255, 232, 245, 0.72))"
  }
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  const goTo = (index) => setActive(index);
  const slide = slides[active];

  return (
    <section className="relative z-10 flex min-h-[92vh] items-center overflow-hidden pt-20 backdrop-blur-[1px]" style={{ background: slide.bg }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          className="section-shell relative z-20 flex min-h-[calc(92vh-80px)] items-center justify-center py-16 text-center"
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -36 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="max-w-4xl">
            <motion.p
              className="mx-auto mb-6 inline-flex rounded-full bg-ivory/80 px-5 py-2 text-sm font-black uppercase tracking-[0.18em] text-rose shadow-soft"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
            >
              {slide.tag}
            </motion.p>
            <motion.h1
              className="font-display text-5xl font-bold leading-[1.03] text-chocolate drop-shadow-[0_3px_10px_rgba(255,250,240,0.8)] md:text-7xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {slide.heading}
            </motion.h1>
            <motion.p
              className="mx-auto mt-6 max-w-2xl text-lg font-black leading-8 text-cocoa drop-shadow-[0_2px_8px_rgba(255,250,240,0.75)] md:text-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {slide.sub}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <Link
                href={slide.href}
                className="mt-9 inline-flex rounded-full bg-chocolate px-8 py-4 font-black text-ivory shadow-glow transition hover:-translate-y-1 hover:bg-cocoa"
              >
                {slide.cta}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-8 left-0 right-0 z-10 flex justify-center gap-3">
        {slides.map((item, index) => (
          <button
            key={item.tag}
            className={`h-3 rounded-full transition-all ${active === index ? "w-9 bg-chocolate" : "w-3 bg-chocolate/35"}`}
            onClick={() => goTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
