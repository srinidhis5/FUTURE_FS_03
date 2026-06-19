export const metadata = {
  title: "Order Information",
  description: "Contact DKS DOLCI for cake orders, menu questions, and Chennai delivery."
};

export default function OrderPage() {
  return (
    <div className="pt-28">
      <section className="section-shell grid gap-8 py-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow">Order Now</p>
          <h1 className="mt-3 font-display text-5xl font-bold text-chocolate md:text-6xl">Design your cake.</h1>
          <p className="mt-5 text-lg leading-8 text-cocoa">
            Choose from fresh cream cakes, chocolate flavours, cheesecakes, brownies, waffles, drinks, snacks, and
            custom made celebration cakes. For orders and price confirmation, call or message the shop directly.
          </p>
          <div className="mt-6 rounded-3xl bg-cream p-6 text-cocoa">
            <p className="font-black text-chocolate">Delivery area</p>
            <p className="mt-2 leading-7">Home delivery is available within Chennai only. Other cities and states are not served right now.</p>
          </div>
        </div>
        <div className="glass-panel rounded-[2rem] p-5 md:p-8">
          <div className="mb-8 grid gap-3 sm:grid-cols-3">
            {["Choose", "Call", "Confirm"].map((step, index) => (
              <div key={step} className={`rounded-2xl px-4 py-3 ${index === 0 ? "bg-rose text-ivory" : "bg-cream text-cocoa"}`}>
                <span className="text-xs font-black uppercase tracking-widest">Step {index + 1}</span>
                <p className="font-display text-xl font-bold">{step}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-rose/15 bg-ivory p-5">
              <p className="font-black text-chocolate">Phone</p>
              <a href="tel:+919790975665" className="mt-2 block font-display text-3xl font-bold text-rose">9790975665</a>
            </div>
            <div className="rounded-2xl border border-rose/15 bg-ivory p-5">
              <p className="font-black text-chocolate">WhatsApp</p>
              <a href="https://wa.me/919790975665" className="mt-2 block font-display text-3xl font-bold text-rose">Message Shop</a>
            </div>
          </div>
          <div className="mt-5 rounded-2xl border border-rose/15 bg-cream/70 p-5 text-cocoa">
            <p className="font-black text-chocolate">Address</p>
            <p className="mt-2 leading-7">No. 14 B, Murugappa Nagar, Puzhuthivakkam, Ullagaram, Chennai 600091</p>
          </div>
        </div>
      </section>
    </div>
  );
}
