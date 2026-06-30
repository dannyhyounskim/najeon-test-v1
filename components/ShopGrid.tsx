"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { SlidersHorizontal, X } from "lucide-react";
import { products, categories } from "@/lib/data";

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Newest", value: "newest" },
];

export default function ShopGrid() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = useMemo(() => {
    let list =
      activeCategory === "all"
        ? [...products]
        : products.filter((p) => p.categorySlug === activeCategory);

    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "newest") list = list.filter((p) => p.tag === "New").concat(list.filter((p) => p.tag !== "New"));

    return list;
  }, [activeCategory, sort]);

  return (
    <div className="bg-[#FAFAF8] min-h-screen">
      {/* Page header */}
      <div className="border-b border-[#EDE7DF]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-10">
          <h1 className="font-serif-display text-[32px] md:text-[42px] font-medium tracking-[0.03em]">
            Shop
          </h1>
          <p className="text-[12px] text-[#8a7f78] tracking-wide mt-1">
            {filtered.length} {filtered.length === 1 ? "item" : "items"}
          </p>
        </div>
      </div>

      {/* Filter + sort bar */}
      <div className="sticky top-[60px] z-40 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#EDE7DF]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-3 flex items-center justify-between gap-4">

          {/* Category pills — desktop */}
          <div className="hidden md:flex items-center gap-1 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-4 py-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors border ${
                  activeCategory === cat.slug
                    ? "bg-black text-[#F5F0EB] border-black"
                    : "bg-transparent text-[#8a7f78] border-[#EDE7DF] hover:border-black hover:text-black"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Mobile filter toggle */}
          <button
            onClick={() => setFilterOpen(true)}
            className="md:hidden flex items-center gap-2 text-[11px] tracking-[0.12em] uppercase"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filter
          </button>

          {/* Sort */}
          <div className="flex items-center gap-2 ml-auto">
            <label className="text-[10px] tracking-[0.12em] uppercase text-[#8a7f78] hidden md:block">
              Sort:
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="text-[11px] tracking-wide bg-transparent border border-[#EDE7DF] py-1.5 px-3 outline-none cursor-pointer hover:border-black transition-colors"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filterOpen && (
        <div className="fixed inset-0 z-[150] flex md:hidden">
          <div className="flex-1 bg-black/30" onClick={() => setFilterOpen(false)} />
          <div className="w-64 bg-[#FAFAF8] p-8 flex flex-col gap-2">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[11px] tracking-[0.18em] uppercase font-medium">Filter</span>
              <button onClick={() => setFilterOpen(false)}>
                <X className="w-4 h-4 text-[#8a7f78]" />
              </button>
            </div>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => { setActiveCategory(cat.slug); setFilterOpen(false); }}
                className={`text-left py-2.5 text-[11px] tracking-[0.1em] uppercase border-b border-[#EDE7DF] transition-colors ${
                  activeCategory === cat.slug ? "text-black font-medium" : "text-[#8a7f78] hover:text-black"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Product grid */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-10">
        {filtered.length === 0 ? (
          <div className="py-32 text-center">
            <p className="text-[12px] tracking-[0.14em] uppercase text-[#8a7f78]">
              No products found
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
            {filtered.map((product) => (
              <Link
                key={product.id}
                href={`/shop/${product.categorySlug}/${product.slug}`}
                className="product-card group block"
              >
                <div className="relative overflow-hidden mb-3" style={{ paddingBottom: "133%" }}>
                  <div
                    className="product-img absolute inset-0"
                    style={{ background: product.bg }}
                  />
                  <div className="absolute top-2.5 left-2.5 text-white/30 text-[9px] tracking-widest uppercase">
                    [ Photo ]
                  </div>
                  {product.tag && (
                    <div className="absolute top-2.5 right-2.5 bg-black text-[#F5F0EB] text-[9px] tracking-[0.12em] uppercase px-2 py-0.5">
                      {product.tag}
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-[#FAFAF8]/95 text-black text-[10px] tracking-[0.14em] uppercase text-center py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    View Product
                  </div>
                </div>
                <p className="text-[10px] tracking-[0.12em] uppercase text-[#8a7f78] mb-1">
                  {product.category}
                </p>
                <p className="text-[13px] tracking-wide text-black mb-1 leading-snug">
                  {product.name}
                </p>
                <p className="text-[13px] tracking-wide text-[#1a1a1a]">
                  ${product.price}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
