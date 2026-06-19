"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { cakeItems, categories } from "@/lib/cakes";
import MenuCard from "@/components/MenuCard";

export default function MenuPage() {
  const [active, setActive] = useState("All");
  const cakes = useMemo(
    () => (active === "All" ? cakeItems : cakeItems.filter((cake) => cake.category === active)),
    [active]
  );

  return (
    <div className="relative z-10 pt-28">
      <section className="section-shell py-12">
        <p className="eyebrow">Full Menu</p>
        <div className="mt-3 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-display text-5xl font-bold text-chocolate md:text-6xl">Menu, prices, cakes, and desserts.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-cocoa">
              Browse fresh cream cakes, chocolate flavours, cheesecakes, brownies, jar cakes, drinks, sandwiches, waffles, and celebration add-ons.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActive(category)}
                className={`rounded-full px-4 py-2 text-sm font-black transition ${
                  active === category ? "bg-chocolate text-ivory" : "bg-cream text-cocoa hover:bg-blush"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell grid gap-6 pb-20 md:grid-cols-2 lg:grid-cols-3">
        {cakes.map((cake, index) => (
          <motion.div
            key={cake.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.03 }}
          >
            <MenuCard cake={cake} />
          </motion.div>
        ))}
      </section>
    </div>
  );
}
