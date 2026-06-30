"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, Check } from "lucide-react";
import { useCart } from "@/lib/cartContext";
import type { Product } from "@/lib/data";
import { products } from "@/lib/data";

export default function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const relatedProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2000);
      return;
    }
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      size: selectedSize,
      color: selectedColor.name,
      bg: product.bg,
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-[#FAFAF8]">

      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-6 pb-2">
        <nav className="flex items-center gap-2 text-[10px] tracking-[0.1em] uppercase text-[#8a7f78]">
          <Link href="/" className="hover:text-black transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/shop" className="hover:text-black transition-colors">Shop</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href={`/shop/${product.categorySlug}`} className="hover:text-black transition-colors capitalize">
            {product.category}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-black">{product.name}</span>
        </nav>
      </div>

      {/* Main product area */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-8">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Images — left */}
          <div className="grid grid-cols-2 gap-2.5">
            {/* Main image */}
            <div
              className="col-span-2 relative overflow-hidden"
              style={{ paddingBottom: "125%", background: product.bg }}
            >
              <div className="absolute top-4 left-4 text-white/25 text-[9px] tracking-widest uppercase">
                [ Product Photo ]
              </div>
              {product.tag && (
                <div className="absolute top-4 right-4 bg-black text-[#F5F0EB] text-[9px] tracking-[0.12em] uppercase px-2 py-0.5">
                  {product.tag}
                </div>
              )}
            </div>
            {/* Alternate angle */}
            <div
              className="relative overflow-hidden"
              style={{ paddingBottom: "133%", background: product.bgAlt || product.bg }}
            >
              <div className="absolute top-3 left-3 text-white/20 text-[9px] tracking-widest uppercase">
                [ Detail ]
              </div>
            </div>
            <div
              className="relative overflow-hidden"
              style={{
                paddingBottom: "133%",
                background: product.bg,
                filter: "brightness(0.94)",
              }}
            >
              <div className="absolute top-3 left-3 text-white/20 text-[9px] tracking-widest uppercase">
                [ Back ]
              </div>
            </div>
          </div>

          {/* Details — right (sticky on desktop) */}
          <div className="md:sticky md:top-[88px] flex flex-col gap-7">

            {/* Name + price */}
            <div>
              <p className="text-[10px] tracking-[0.16em] uppercase text-[#8a7f78] mb-2">
                {product.category}
              </p>
              <h1 className="font-serif-display text-[28px] md:text-[32px] font-medium leading-tight tracking-[0.02em] mb-3">
                {product.name}
              </h1>
              <p className="text-[18px] tracking-wide">
                ${product.price.toFixed(2)}
              </p>
            </div>

            {/* Description */}
            <p className="text-[13px] text-[#3a3a3a] leading-relaxed tracking-wide">
              {product.description}
            </p>

            {/* Color */}
            <div>
              <p className="text-[10px] tracking-[0.14em] uppercase text-[#8a7f78] mb-3">
                Colour — <span className="text-black">{selectedColor.name}</span>
              </p>
              <div className="flex items-center gap-2.5">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    title={color.name}
                    className={`w-7 h-7 rounded-full border-2 transition-all ${
                      selectedColor.name === color.name
                        ? "border-black scale-110"
                        : "border-transparent hover:border-[#C4B5A5]"
                    }`}
                    style={{ background: color.hex, outline: "1px solid #EDE7DF" }}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className={`text-[10px] tracking-[0.14em] uppercase ${sizeError ? "text-red-500" : "text-[#8a7f78]"}`}>
                  {sizeError ? "Please select a size" : "Size"}
                </p>
                <button className="text-[10px] tracking-[0.1em] uppercase text-[#8a7f78] hover:text-black transition-colors border-b border-[#C4B5A5] pb-0.5">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}
                    className={`px-4 py-2.5 text-[11px] tracking-[0.1em] uppercase border transition-all ${
                      selectedSize === size
                        ? "bg-black text-[#F5F0EB] border-black"
                        : "bg-transparent text-black border-[#C4B5A5] hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to bag */}
            <button
              onClick={handleAddToCart}
              className={`w-full py-4 text-[11px] tracking-[0.18em] uppercase font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                added
                  ? "bg-[#3a3a3a] text-[#F5F0EB]"
                  : "bg-black text-[#F5F0EB] hover:bg-[#1a1a1a]"
              }`}
            >
              {added ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Added to Bag
                </>
              ) : (
                "Add to Bag"
              )}
            </button>

            {/* Product details accordion */}
            <div className="border-t border-[#EDE7DF]">
              <button
                onClick={() => setDetailsOpen((p) => !p)}
                className="w-full flex items-center justify-between py-4 text-[11px] tracking-[0.14em] uppercase"
              >
                Product Details
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#8a7f78] transition-transform duration-200 ${
                    detailsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {detailsOpen && (
                <ul className="pb-5 flex flex-col gap-2">
                  {product.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3 text-[12px] text-[#3a3a3a] tracking-wide leading-relaxed">
                      <span className="text-[#C4B5A5] mt-0.5">—</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Shipping note */}
            <p className="text-[10px] text-[#8a7f78] tracking-wide border-t border-[#EDE7DF] pt-5">
              Free shipping on orders over $150. Complimentary returns within 30 days.
            </p>
          </div>
        </div>
      </div>

      {/* You may also like */}
      {relatedProducts.length > 0 && (
        <div className="border-t border-[#EDE7DF] py-14">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10">
            <h2 className="font-serif-display text-[22px] font-medium tracking-[0.03em] mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8">
              {relatedProducts.map((p) => (
                <Link
                  key={p.id}
                  href={`/shop/${p.categorySlug}/${p.slug}`}
                  className="product-card group block"
                >
                  <div className="relative overflow-hidden mb-3" style={{ paddingBottom: "133%" }}>
                    <div className="product-img absolute inset-0" style={{ background: p.bg }} />
                    <div className="absolute top-2 left-2 text-white/25 text-[9px] tracking-widest uppercase">[ Photo ]</div>
                    {p.tag && (
                      <div className="absolute top-2 right-2 bg-black text-[#F5F0EB] text-[9px] tracking-[0.12em] uppercase px-2 py-0.5">
                        {p.tag}
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-[#FAFAF8]/95 text-black text-[10px] tracking-[0.14em] uppercase text-center py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      View Product
                    </div>
                  </div>
                  <p className="text-[10px] tracking-[0.12em] uppercase text-[#8a7f78] mb-1">{p.category}</p>
                  <p className="text-[13px] tracking-wide text-black mb-1">{p.name}</p>
                  <p className="text-[13px] tracking-wide">${p.price}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
