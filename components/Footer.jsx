import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="relative z-10 bg-chocolate text-ivory">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-[1.1fr_0.8fr_1fr]">
        <div>
          <h2 className="font-display text-3xl font-bold">DKS DOLCI</h2>
          <p className="mt-3 max-w-sm leading-7 text-cream">
            Boutique cakes, desserts, snacks, and celebration extras handmade in Puzhuthivakkam for Chennai moments.
          </p>
        </div>

        <div>
          <h3 className="font-display text-xl font-bold">Quick Links</h3>
          <div className="mt-4 grid gap-3 text-cream">
            <Link className="relative z-20 transition hover:text-blush" href="/">Home</Link>
            <Link className="relative z-20 transition hover:text-blush" href="/menu">Menu</Link>
            <Link className="relative z-20 transition hover:text-blush" href="/order">Order Now</Link>
            <Link className="relative z-20 transition hover:text-blush" href="/#about">About Us</Link>
          </div>
        </div>

        <div>
          <h3 className="font-display text-xl font-bold">Visit or Call</h3>
          <p className="mt-4 leading-7 text-cream">
            Owner: Dinesh Kumar<br />
            <a href="tel:+919790975665" className="font-black text-ivory">9790975665</a><br />
            No. 14 B, Murugappa Nagar, Puzhuthivakkam, Ullagaram, Chennai 600091
          </p>
        </div>
      </div>
      <div className="border-t border-ivory/10 py-5 text-center text-sm text-cream">
        Copyright {new Date().getFullYear()} DKS DOLCI. All rights reserved.
      </div>
    </footer>
  );
}
