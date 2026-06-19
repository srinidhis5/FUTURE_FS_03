"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/order", label: "Order Now" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-ivory/82 shadow-soft backdrop-blur-xl" : "bg-ivory/45 backdrop-blur-md"
      }`}
    >
      <nav className="section-shell flex h-20 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3" aria-label="DKS DOLCI home">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-chocolate text-lg font-black text-ivory shadow-glow">
            D
          </span>
          <span>
            <span className="block font-display text-2xl font-bold leading-none text-chocolate">DKS DOLCI</span>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-rose">Chennai Patisserie</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-extrabold text-cocoa transition hover:text-rose">
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/order"
          className="hidden rounded-full bg-chocolate px-5 py-3 text-sm font-black text-ivory shadow-glow transition hover:-translate-y-0.5 hover:bg-cocoa lg:inline-flex"
        >
          Start an Order
        </Link>

        <button
          className="grid h-11 w-11 place-items-center rounded-full border border-ivory/40 bg-chocolate text-ivory shadow-glow lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-chocolate/70 backdrop-blur-md lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="ml-auto flex h-full w-[82%] max-w-sm flex-col bg-ivory p-6 shadow-soft ring-1 ring-rose/20"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-display text-2xl font-bold text-chocolate">DKS DOLCI</span>
                <button
                  className="grid h-11 w-11 place-items-center rounded-full border border-rose/25 text-chocolate"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>
              <div className="grid gap-3">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-rose/25 bg-cream px-5 py-4 font-extrabold text-cocoa shadow-soft"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
