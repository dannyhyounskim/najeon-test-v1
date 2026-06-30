import { notFound } from "next/navigation";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { collections, getCollection, getCollectionProducts } from "@/lib/data";

export async function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const col = getCollection(slug);
  return { title: col ? `${col.title} — NAJEON` : "Collection — NAJEON" };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const col = getCollection(slug);
  if (!col) notFound();

  const colProducts = getCollectionProducts(col);

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main className="bg-[#FAFAF8] min-h-screen">

        {/* Hero banner */}
        <div className="relative overflow-hidden" style={{ height: "380px" }}>
          <div className="absolute inset-0" style={{ background: col.bg }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent" />
          <div className="absolute top-4 left-4 text-white/25 text-[9px] tracking-widest uppercase">
            [ Collection Image ]
          </div>
          <div className="relative h-full flex flex-col items-center justify-end pb-12 text-center px-6">
            <p className="text-white/60 text-[10px] tracking-[0.2em] uppercase mb-3">
              {col.subtitle}
            </p>
            <h1 className="font-serif-display text-white text-[38px] md:text-[52px] font-medium leading-tight tracking-[0.03em] mb-3">
              {col.title}
            </h1>
            <p className="text-white/70 text-[13px] tracking-wide max-w-md">
              {col.description}
            </p>
          </div>
        </div>

        {/* Products */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-12">
          <div className="flex items-center justify-between mb-8">
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#8a7f78]">
              {colProducts.length} {colProducts.length === 1 ? "piece" : "pieces"}
            </p>
            <Link
              href="/shop"
              className="text-[11px] tracking-[0.14em] uppercase text-[#8a7f78] hover:text-black transition-colors border-b border-[#C4B5A5] pb-0.5"
            >
              Shop All
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
            {colProducts.map((product) => (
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
        </div>
      </main>
      <Footer />
    </>
  );
}
