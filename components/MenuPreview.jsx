import Link from "next/link";
import { cakeItems } from "@/lib/cakes";
import MenuCard from "@/components/MenuCard";

export default function MenuPreview() {
  const previewIds = [
    "fresh-vanilla",
    "fresh-red-velvet",
    "signature-choco-truffle",
    "cheesecake-blueberry-cheese-cake",
    "brownie-nutella-brownie",
    "waffle-brownie-heaven"
  ];
  const previewItems = previewIds
    .map((id) => cakeItems.find((item) => item.id === id))
    .filter(Boolean);

  return (
    <section className="py-20">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Menu Preview</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-chocolate md:text-5xl">Sweet favorites from the counter.</h2>
          </div>
          <Link href="/menu" className="font-black text-rose transition hover:text-chocolate">
            View Full Menu
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {previewItems.map((cake) => (
            <MenuCard key={cake.id} cake={cake} />
          ))}
        </div>
      </div>
    </section>
  );
}
