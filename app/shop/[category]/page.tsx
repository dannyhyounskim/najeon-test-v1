import { notFound } from "next/navigation";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { categories, getProductsByCategory } from "@/lib/data";

export async function generateStaticParams() {
  return categories
    .filter((c) => c.slug !== "all")
    .map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = categories.find((c) => c.slug === category);
  return {
    title: cat ? `${cat.label} — NAJEON` : "Shop — NAJEON",
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = categories.find((c) => c.slug === category);
  if (!cat || cat.slug === "all") notFound();

  const catProducts = getProductsByCategory(category);

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main className="bg-[#FAFAF8] min-h-screen">

        {/* Header */}
        <div className="border-b border-[#EDE7DF]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-10">
            <h1 className="font-serif-display text-[32px] md:text-[42px] font-medium tracking-[0.03em]">
              {cat.label}
            </h1>
            <p className="text-[12px] text-[#8a7f78] tracking-wide mt-1">
              {catProducts.length} {catProducts.length === 1 ? "item" : "items"}
            </p>
          </div>
        </div>

        {/* Category sub-nav */}
        <div className="border-b border-[#EDE7DF]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-3 flex items-center gap-1 overflow-x-auto">
            {categories
              .filter((c) => c.slug !== "all")
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/shop/${c.slug}`}
                  className={`px-4 py-1.5 text-[10px] tracking-[0.12em] uppercase whitespace-nowrap transition-colors border ${
                    c.slug === category
                      ? "bg-black text-[#F5F0EB] border-black"
                      : "bg-transparent text-[#8a7f78] border-[#EDE7DF] hover:border-black hover:text-black"
                  }`}
                >
                  {c.label}
                </Link>
              ))}
          </div>
        </div>

        {/* Grid */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-10">
          {catProducts.length === 0 ? (
            <div className="py-32 text-center">
              <p className="text-[12px] tracking-[0.14em] uppercase text-[#8a7f78] mb-4">
                No products in this category yet
              </p>
              <Link
                href="/shop"
                className="text-[11px] tracking-[0.14em] uppercase border-b border-black pb-0.5 hover:text-[#8a7f78] hover:border-[#8a7f78] transition-colors"
              >
                Browse All
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
              {catProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/shop/${product.categorySlug}/${product.slug}`}
                  className="product-card group block"
                >
                  <div className="relative overflow-hidden mb-3" style={{ paddingBottom: "133%" }}>
                    <div className="product-img absolute inset-0" style={{ background: product.bg }} />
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
      </main>
      <Footer />
    </>
  );
}
