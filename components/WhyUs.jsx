"use client";

import { motion } from "framer-motion";
import { Clock, Heart, Leaf, Palette, Sparkles, WalletCards } from "lucide-react";

const features = [
  { title: "Fresh Ingredients", icon: Leaf, text: "Soft sponges, fresh cream, real chocolate, and carefully chosen toppings." },
  { title: "Custom Made Designs", icon: Palette, text: "Theme cakes, multi-tiered cakes, names, colors, and special messages shaped around your event." },
  { title: "On-Time Delivery", icon: Clock, text: "Chennai-only home delivery planned around the date and time your celebration needs." },
  { title: "Desserts & Snacks", icon: Sparkles, text: "Brownies, jar cakes, thick shakes, mocktails, sandwiches, waffles, and party add-ons." },
  { title: "Affordable", icon: WalletCards, text: "Boutique finishing with practical pricing for family birthdays and small gatherings." },
  { title: "Made with Love", icon: Heart, text: "Every order is handled like it belongs at our own table." }
];

export default function WhyUs() {
  return (
    <section className="bg-chocolate py-20 text-ivory">
      <div className="section-shell">
        <div className="max-w-2xl">
          <p className="eyebrow text-blush">Why Choose Us</p>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">Celebration-ready cakes without the fuss.</h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                className="rounded-3xl border border-ivory/12 bg-ivory/8 p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-ivory/12"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-rose text-ivory">
                  <Icon size={23} />
                </div>
                <h3 className="font-display text-2xl font-bold">{feature.title}</h3>
                <p className="mt-3 leading-7 text-cream">{feature.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
