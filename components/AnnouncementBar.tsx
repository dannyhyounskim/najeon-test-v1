"use client";

const messages = [
  "Free shipping on orders over $150",
  "New arrivals — Core Collection SS25",
  "Complimentary returns within 30 days",
  "Members receive early access to drops",
  "Free shipping on orders over $150",
  "New arrivals — Core Collection SS25",
  "Complimentary returns within 30 days",
  "Members receive early access to drops",
];

export default function AnnouncementBar() {
  return (
    <div className="bg-black text-[#F5F0EB] text-[11px] tracking-[0.14em] uppercase py-2.5 overflow-hidden select-none">
      <div className="marquee-track">
        {messages.map((msg, i) => (
          <span key={i} className="mx-10 whitespace-nowrap">
            {msg}
            <span className="mx-10 opacity-40">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
