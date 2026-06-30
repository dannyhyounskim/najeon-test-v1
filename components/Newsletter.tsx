"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <section className="bg-[#F5F0EB] py-20 px-6 md:px-10">
      <div className="max-w-[1440px] mx-auto">
        <div className="max-w-2xl mx-auto text-center">

          <p className="text-[11px] tracking-[0.2em] uppercase text-[#8a7f78] mb-4">
            The NAJEON Edit
          </p>

          <h2 className="font-serif-display text-[30px] md:text-[38px] font-medium leading-tight tracking-[0.02em] mb-4">
            Join the inner circle
          </h2>

          <p className="text-[13px] text-[#8a7f78] tracking-wide leading-relaxed mb-10 max-w-md mx-auto">
            Subscribe for early access to new arrivals, exclusive member offers,
            and curated style dispatches.
          </p>

          {submitted ? (
            <div className="text-[13px] tracking-[0.1em] uppercase text-[#1a1a1a] font-medium">
              Thank you — welcome to NAJEON.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto border border-black">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-transparent px-5 py-4 text-[12px] tracking-wide outline-none placeholder:text-[#C4B5A5] text-black"
              />
              <button
                type="submit"
                className="bg-black text-[#F5F0EB] px-6 py-4 flex items-center justify-center gap-2 text-[11px] tracking-[0.14em] uppercase hover:bg-[#1a1a1a] transition-colors shrink-0"
              >
                Subscribe
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}

          <p className="mt-5 text-[10px] tracking-wide text-[#C4B5A5]">
            Unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </div>
    </section>
  );
}
