"use client";

const items = [
  "Free Returns",
  "Sustainably Made",
  "Women-Owned",
  "Core Essentials",
  "SS25 Now Live",
  "Free Returns",
  "Sustainably Made",
  "Women-Owned",
  "Core Essentials",
  "SS25 Now Live",
];

export default function MarqueeStrip() {
  return (
    <div className="bg-black text-[#F5F0EB] py-5 overflow-hidden select-none">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={i} className="mx-8 text-[11px] tracking-[0.2em] uppercase whitespace-nowrap font-medium">
            {item}
            <span className="mx-8 opacity-30">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
