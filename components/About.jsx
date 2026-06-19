"use client";

import { motion } from "framer-motion";

const stats = [
  ["500+", "Cakes"],
  ["200+", "Customers"],
  ["5-star", "Rating"]
];

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <motion.div
          className="overflow-hidden rounded-[2rem] border border-rose/20 bg-blush/40 p-4 shadow-soft"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div
            className="aspect-[4/5] rounded-[1.5rem] bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1559620192-032c4bc4674e?auto=format&fit=crop&w=900&h=1100&q=90')" }}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.1 }}
        >
          <p className="eyebrow">Our Story</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-chocolate md:text-5xl">
            A warm Chennai cake studio for fresh celebrations.
          </h2>
          <p className="mt-6 text-lg leading-8 text-cocoa">
            DKS DOLCI is a one-shop boutique patisserie in Puzhuthivakkam, Ullagaram, focused on fresh cakes,
            chocolate flavours, cheesecakes, brownies, waffles, jar cakes, drinks, and savoury snacks for Chennai
            celebrations. Every item is made to feel warm, fresh, and celebration-ready.
          </p>
          <p className="mt-4 text-lg leading-8 text-cocoa">
            From fresh cream cakes and custom made theme designs to brownies, lava cake, waffles, sandwiches, burgers,
            fries, nuggets, rolls, cupcakes, chocolates, ice cream, snow spray, party poppers, and sprinkler candles,
            the shop is built for complete celebrations across Chennai.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {stats.map(([number, label]) => (
              <div key={label} className="rounded-2xl border border-rose/15 bg-ivory p-5 text-center shadow-soft">
                <div className="font-display text-3xl font-bold text-rose">{number}</div>
                <div className="mt-1 text-sm font-black uppercase tracking-widest text-cocoa">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
