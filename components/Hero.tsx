"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "calc(100vh - 84px)", minHeight: "560px" }}>
      {/* Placeholder background — warm cream gradient simulating a lifestyle image */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #d6ccc2 0%, #c4b5a5 30%, #b5a091 60%, #9e8878 100%)",
        }}
      />

      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Dark gradient for text legibility */}
      <div className="hero-overlay absolute inset-0" />

      {/* Placeholder image label */}
      <div className="absolute top-6 left-6 text-white/40 text-[10px] tracking-widest uppercase">
        [ Hero Image ]
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-end pb-20 px-6 text-center">
        <p className="text-[#F5F0EB]/80 text-[11px] tracking-[0.22em] uppercase mb-5">
          Core Collection — SS25
        </p>

        <h1
          className="font-serif-display text-[#F5F0EB] font-semibold leading-none tracking-[0.06em] uppercase mb-8"
          style={{ fontSize: "clamp(52px, 9vw, 120px)" }}
        >
          NAJEON
        </h1>

        <p className="text-[#F5F0EB]/75 text-sm tracking-[0.1em] mb-10 max-w-sm">
          Effortless essentials crafted for the modern woman.
        </p>

        <Link
          href="/shop"
          className="inline-block bg-[#F5F0EB] text-black text-[11px] tracking-[0.18em] uppercase px-10 py-4 hover:bg-white transition-colors duration-200 font-medium"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
