import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Essential Rib Tee",
    category: "T-Shirts",
    price: "$48",
    href: "/shop/t-shirts/essential-rib-tee",
    bg: "linear-gradient(160deg, #d8d0c8 0%, #c8beb5 100%)",
    tag: "New",
  },
  {
    id: 2,
    name: "Core Crew Sweatshirt",
    category: "Sweatshirts",
    price: "$98",
    href: "/shop/sweatshirts/core-crew",
    bg: "linear-gradient(160deg, #c4bdb6 0%, #b8b0a8 100%)",
    tag: null,
  },
  {
    id: 3,
    name: "Cashmere Blend Sweater",
    category: "Sweaters",
    price: "$148",
    href: "/shop/sweaters/cashmere-blend",
    bg: "linear-gradient(160deg, #d0c8c0 0%, #c0b8af 100%)",
    tag: "New",
  },
  {
    id: 4,
    name: "Relaxed Fleece Sweatpant",
    category: "Sweatpants",
    price: "$88",
    href: "/shop/sweatpants/relaxed-fleece",
    bg: "linear-gradient(160deg, #bab4ae 0%, #a8a29c 100%)",
    tag: null,
  },
  {
    id: 5,
    name: "Lounge Short",
    category: "Shorts",
    price: "$62",
    href: "/shop/shorts/lounge-short",
    bg: "linear-gradient(160deg, #cec6be 0%, #beb6ae 100%)",
    tag: null,
  },
  {
    id: 6,
    name: "Oversized Wool Coat",
    category: "Outerwear",
    price: "$298",
    href: "/shop/outerwear/oversized-wool-coat",
    bg: "linear-gradient(160deg, #b4b0aa 0%, #a09b95 100%)",
    tag: "Best Seller",
  },
  {
    id: 7,
    name: "Muscle Tee",
    category: "T-Shirts",
    price: "$42",
    href: "/shop/t-shirts/muscle-tee",
    bg: "linear-gradient(160deg, #d4cdc5 0%, #c4bdb5 100%)",
    tag: null,
  },
  {
    id: 8,
    name: "Half-Zip Pullover",
    category: "Sweatshirts",
    price: "$112",
    href: "/shop/sweatshirts/half-zip",
    bg: "linear-gradient(160deg, #c8c0b8 0%, #b8b0a8 100%)",
    tag: "New",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-[#F5F0EB] py-16 px-6 md:px-10">
      <div className="max-w-[1440px] mx-auto">

        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif-display text-[22px] tracking-[0.04em] font-medium">
            New Arrivals
          </h2>
          <Link
            href="/shop"
            className="text-[11px] tracking-[0.14em] uppercase text-[#8a7f78] hover:text-black transition-colors border-b border-[#C4B5A5] pb-0.5"
          >
            Shop All
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {products.map((product) => (
            <Link
              key={product.id}
              href={product.href}
              className="product-card group block"
            >
              {/* Image area */}
              <div className="relative overflow-hidden mb-3" style={{ paddingBottom: "133%" }}>
                <div
                  className="product-img absolute inset-0"
                  style={{ background: product.bg }}
                />

                {/* Placeholder */}
                <div className="absolute top-2.5 left-2.5 text-white/30 text-[9px] tracking-widest uppercase">
                  [ Photo ]
                </div>

                {/* Tag */}
                {product.tag && (
                  <div className="absolute top-2.5 right-2.5 bg-black text-[#F5F0EB] text-[9px] tracking-[0.12em] uppercase px-2 py-0.5">
                    {product.tag}
                  </div>
                )}

                {/* Quick add overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-[#FAFAF8]/95 text-black text-[10px] tracking-[0.14em] uppercase text-center py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  Quick Add
                </div>
              </div>

              {/* Info */}
              <div>
                <p className="text-[10px] tracking-[0.12em] uppercase text-[#8a7f78] mb-1">
                  {product.category}
                </p>
                <p className="text-[13px] tracking-wide text-black mb-1 leading-snug">
                  {product.name}
                </p>
                <p className="text-[13px] tracking-wide text-[#1a1a1a]">
                  {product.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
