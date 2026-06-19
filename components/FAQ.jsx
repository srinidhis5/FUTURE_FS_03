"use client";

import { Disclosure } from "@headlessui/react";
import { ChevronDown } from "lucide-react";

const questions = [
  {
    q: "How early should I order a custom made cake?",
    a: "For simple fresh cream cakes, one day of notice is helpful. For theme cakes, multi-tiered cakes, and detailed custom made designs, please order two to four days earlier so the finish is clean."
  },
  {
    q: "Do you offer home delivery?",
    a: "Yes. DKS DOLCI offers home delivery within Chennai only. Delivery to other cities or states is not available right now."
  },
  {
    q: "Can I request custom made designs?",
    a: "Yes. The shop makes custom made cakes, theme cakes, multi-tiered cakes, and fresh cream cakes for birthdays and other occasions."
  },
  {
    q: "Do you make fully custom made cakes?",
    a: "Yes. You can share the theme, occasion, special message, servings, flavor, and a reference idea when you call or message the shop."
  },
  {
    q: "Where can I check prices?",
    a: "The menu page lists the available cakes, desserts, drinks, sandwiches, waffles, and prices from the DKS DOLCI menu."
  },
  {
    q: "What else do you sell apart from cakes?",
    a: "The shop also sells brownies, lava cake, dream cake, waffles, sandwiches, burgers, french fries, nuggets, rolls, cupcakes, chocolates, ice cream, snow spray, party poppers, and sprinkler candles."
  },
  {
    q: "Are you open every day?",
    a: "Yes. DKS DOLCI works 7 days a week for cake orders, snacks, desserts, and celebration add-ons."
  },
  {
    q: "Where is the shop located?",
    a: "No. 14 B, Murugappa Nagar, Puzhuthivakkam, Ullagaram, Chennai 600091."
  }
];

export default function FAQ() {
  return (
    <section className="bg-ivory py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-chocolate md:text-5xl">Before you order.</h2>
          <p className="mt-5 leading-8 text-cocoa">
            Clear answers for delivery, menu prices, custom made cakes, snacks, desserts, and timing.
          </p>
        </div>
        <div className="grid gap-3">
          {questions.map((item) => (
            <Disclosure key={item.q}>
              {({ open }) => (
                <div className="rounded-2xl border border-rose/15 bg-cream/70">
                  <Disclosure.Button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-chocolate">
                    {item.q}
                    <ChevronDown className={`shrink-0 transition ${open ? "rotate-180" : ""}`} size={20} />
                  </Disclosure.Button>
                  <Disclosure.Panel className="px-5 pb-5 leading-7 text-cocoa">{item.a}</Disclosure.Panel>
                </div>
              )}
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  );
}
