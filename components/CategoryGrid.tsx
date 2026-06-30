import Link from "next/link";

const categories = [
  {
    label: "T-Shirts",
    href: "/shop/t-shirts",
    bg: "linear-gradient(135deg, #c9bdb4 0%, #b8aca3 100%)",
    accent: "#8a7f78",
  },
  {
    label: "Sweatshirts",
    href: "/shop/sweatshirts",
    bg: "linear-gradient(135deg, #bab4ae 0%, #a8a29c 100%)",
    accent: "#7a746e",
  },
  {
    label: "Sweaters",
    href: "/shop/sweaters",
    bg: "linear-gradient(135deg, #d4c9c0 0%, #c0b3a8 100%)",
    accent: "#9e8878",
  },
  {
    label: "Sweatpants",
    href: "/shop/sweatpants",
    bg: "linear-gradient(135deg, #c5bdb7 0%, #b0a89f 100%)",
    accent: "#7e7470",
  },
  {
    label: "Shorts",
    href: "/shop/shorts",
    bg: "linear-gradient(135deg, #cec7c0 0%, #bab2a9 100%)",
    accent: "#948880",
  },
  {
    label: "Outerwear",
    href: "/shop/outerwear",
    bg: "linear-gradient(135deg, #b8b2ac 0%, #a09a94 100%)",
    accent: "#6e6a66",
  },
];

export default function CategoryGrid() {
  return (
    <section className="bg-[#FAFAF8] py-16 px-6 md:px-10">
      <div className="max-w-[1440px] mx-auto">

        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif-display text-[22px] tracking-[0.04em] font-medium">
            Shop by Category
          </h2>
          <Link
            href="/shop"
            className="text-[11px] tracking-[0.14em] uppercase text-[#8a7f78] hover:text-black transition-colors border-b border-[#C4B5A5] pb-0.5"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.label}
              href={cat.href}
              className="group relative overflow-hidden"
              style={{ paddingBottom: "125%" }}
            >
              {/* Background */}
              <div
                className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]"
                style={{ background: cat.bg }}
              />

              {/* Placeholder label */}
              <div className="absolute top-3 left-3 text-white/30 text-[9px] tracking-widest uppercase">
                [ Image ]
              </div>

              {/* Bottom label */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/30 to-transparent">
                <p className="text-white text-[12px] tracking-[0.14em] uppercase font-medium">
                  {cat.label}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
