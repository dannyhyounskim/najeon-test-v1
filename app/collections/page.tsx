import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { collections } from "@/lib/data";

export const metadata = {
  title: "Collections — NAJEON",
};

export default function CollectionsPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main className="bg-[#FAFAF8] min-h-screen">

        {/* Header */}
        <div className="border-b border-[#EDE7DF]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-10">
            <h1 className="font-serif-display text-[32px] md:text-[42px] font-medium tracking-[0.03em]">
              Collections
            </h1>
            <p className="text-[12px] text-[#8a7f78] tracking-wide mt-1">
              Curated edits, each with a distinct point of view.
            </p>
          </div>
        </div>

        {/* Collections grid */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-12">
          <div className="grid md:grid-cols-2 gap-5">
            {collections.map((col, i) => (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className="group relative overflow-hidden block"
                style={{ minHeight: i === 0 ? "480px" : "360px" }}
              >
                {/* Placeholder image */}
                <div
                  className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]"
                  style={{ background: col.bg }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                <div className="absolute top-4 left-4 text-white/25 text-[9px] tracking-widest uppercase">
                  [ Image ]
                </div>

                {/* Text */}
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="text-white/60 text-[10px] tracking-[0.2em] uppercase mb-2">
                    {col.subtitle}
                  </p>
                  <h2 className="font-serif-display text-white text-[28px] md:text-[34px] font-medium leading-tight mb-4">
                    {col.title}
                  </h2>
                  <span className="inline-block text-white text-[10px] tracking-[0.18em] uppercase border-b border-white/50 pb-0.5 group-hover:border-white transition-colors">
                    Explore Collection
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
