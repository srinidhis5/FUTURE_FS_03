"use client";

export default function MenuCard({ cake }) {
  return (
    <article className="group overflow-hidden rounded-[1.6rem] border border-rose/15 bg-ivory shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={cake.image}
          alt={cake.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.style.background = "linear-gradient(135deg,#f9e4d4,#f5c6b0)";
            event.currentTarget.src = "";
            event.currentTarget.alt = event.currentTarget.alt;
          }}
        />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-bold text-chocolate">{cake.name}</h3>
        </div>
        <p className="mt-3 min-h-20 leading-7 font-black text-cocoa">{cake.price}</p>
      </div>
    </article>
  );
}
