import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";

export default function CustomOrderSection() {
  return (
    <section className="py-20">
      <div className="section-shell overflow-hidden rounded-[2rem] bg-rose shadow-glow">
        <div className="grid gap-8 p-8 text-ivory md:p-12 lg:grid-cols-[1fr_0.75fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-ivory/18 px-4 py-2 text-sm font-black">
              <CalendarCheck size={18} /> Choose, call, confirm
            </div>
            <h2 className="font-display text-4xl font-bold md:text-5xl">Need a custom made birthday or theme cake?</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ivory/88">
              Share the occasion, flavor, servings, message, and any reference idea directly with the shop. The team
              will confirm availability, price, and Chennai delivery or pickup details.
            </p>
          </div>
          <Link
            href="/order"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ivory px-7 py-4 font-black text-chocolate shadow-soft transition hover:-translate-y-1 md:w-auto"
          >
            Build My Cake <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
