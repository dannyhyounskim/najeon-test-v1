import Link from "next/link";

export default function EditorialBanner() {
  return (
    <section className="bg-[#FAFAF8] py-0">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-16">
        <div className="grid md:grid-cols-2 gap-4 md:gap-6 items-stretch">

          {/* Large editorial image */}
          <div className="relative overflow-hidden" style={{ minHeight: "520px" }}>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(155deg, #c0b9b1 0%, #a89f96 40%, #8e847a 100%)",
              }}
            />
            <div className="absolute top-4 left-4 text-white/30 text-[9px] tracking-widest uppercase">
              [ Editorial Image ]
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="text-white/70 text-[10px] tracking-[0.18em] uppercase mb-2">
                SS25 Lookbook
              </p>
              <h3 className="font-serif-display text-white text-[28px] md:text-[34px] leading-tight font-medium mb-5">
                Quiet Luxury,<br />Everyday Ease
              </h3>
              <Link
                href="/collections/ss25"
                className="inline-block text-[#F5F0EB] text-[10px] tracking-[0.18em] uppercase border-b border-[#F5F0EB]/60 pb-0.5 hover:border-[#F5F0EB] transition-colors"
              >
                Explore the Collection
              </Link>
            </div>
          </div>

          {/* Right column — two stacked cards */}
          <div className="flex flex-col gap-4 md:gap-6">
            <div className="relative overflow-hidden flex-1" style={{ minHeight: "248px" }}>
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, #d4cdc4 0%, #beb6ac 100%)",
                }}
              />
              <div className="absolute top-3 left-3 text-white/30 text-[9px] tracking-widest uppercase">
                [ Image ]
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white/70 text-[10px] tracking-[0.18em] uppercase mb-1">
                  Best Sellers
                </p>
                <h4 className="font-serif-display text-white text-[22px] leading-tight font-medium">
                  The Classics
                </h4>
              </div>
              <Link href="/collections/classics" className="absolute inset-0" aria-label="Shop classics" />
            </div>

            <div className="relative overflow-hidden flex-1" style={{ minHeight: "248px" }}>
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, #b8b2ac 0%, #a09a94 100%)",
                }}
              />
              <div className="absolute top-3 left-3 text-white/30 text-[9px] tracking-widest uppercase">
                [ Image ]
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white/70 text-[10px] tracking-[0.18em] uppercase mb-1">
                  Limited Edition
                </p>
                <h4 className="font-serif-display text-white text-[22px] leading-tight font-medium">
                  Outerwear Drop
                </h4>
              </div>
              <Link href="/shop/outerwear" className="absolute inset-0" aria-label="Shop outerwear" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
