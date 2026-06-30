"use client";

import { useEffect } from "react";
import { X, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/lib/cartContext";

export default function CartDrawer() {
  const {
    items,
    drawerOpen,
    closeDrawer,
    totalItems,
    subtotal,
    removeItem,
    increment,
    decrement,
  } = useCart();

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [closeDrawer]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[200] bg-black/40 transition-opacity duration-300 ${
          drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`fixed top-0 right-0 z-[201] h-full w-full max-w-[420px] bg-[#FAFAF8] flex flex-col shadow-2xl transition-transform duration-350 ease-in-out ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-7 py-5 border-b border-[#EDE7DF]">
          <div className="flex items-center gap-3">
            <h2 className="text-[12px] tracking-[0.18em] uppercase font-medium">
              Your Bag
            </h2>
            {totalItems > 0 && (
              <span className="bg-black text-[#F5F0EB] text-[9px] w-5 h-5 rounded-full flex items-center justify-center font-medium">
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={closeDrawer}
            aria-label="Close cart"
            className="text-[#8a7f78] hover:text-black transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-7 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
              <ShoppingBag className="w-10 h-10 text-[#C4B5A5]" />
              <p className="text-[12px] tracking-[0.1em] uppercase text-[#8a7f78]">
                Your bag is empty
              </p>
              <button
                onClick={closeDrawer}
                className="mt-2 text-[11px] tracking-[0.14em] uppercase border-b border-black pb-0.5 hover:text-[#8a7f78] hover:border-[#8a7f78] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-6">
              {items.map((item) => (
                <li
                  key={`${item.id}-${item.size}-${item.color}`}
                  className="flex gap-4"
                >
                  {/* Thumbnail */}
                  <div
                    className="w-20 h-24 shrink-0"
                    style={{ background: item.bg }}
                  />

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[12px] tracking-wide font-medium leading-snug">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#8a7f78] mt-0.5 tracking-wide">
                        {item.color} · {item.size}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      {/* Qty control */}
                      <div className="flex items-center border border-[#EDE7DF]">
                        <button
                          onClick={() => decrement(item.id, item.size, item.color)}
                          className="w-7 h-7 flex items-center justify-center text-[#8a7f78] hover:text-black hover:bg-[#F5F0EB] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-[12px] font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => increment(item.id, item.size, item.color)}
                          className="w-7 h-7 flex items-center justify-center text-[#8a7f78] hover:text-black hover:bg-[#F5F0EB] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-[13px] font-medium">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() => removeItem(item.id, item.size, item.color)}
                          aria-label="Remove item"
                          className="text-[#C4B5A5] hover:text-black transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer — summary + checkout */}
        {items.length > 0 && (
          <div className="border-t border-[#EDE7DF] px-7 py-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[11px] tracking-[0.12em] uppercase text-[#8a7f78]">
                Subtotal
              </span>
              <span className="text-[14px] font-medium">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <p className="text-[10px] text-[#8a7f78] tracking-wide">
              Shipping and taxes calculated at checkout.
            </p>

            <Link
              href="/checkout"
              onClick={closeDrawer}
              className="flex items-center justify-center gap-2 w-full bg-black text-[#F5F0EB] py-4 text-[11px] tracking-[0.18em] uppercase hover:bg-[#1a1a1a] transition-colors"
            >
              Checkout
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={closeDrawer}
              className="w-full text-center text-[11px] tracking-[0.12em] uppercase text-[#8a7f78] hover:text-black transition-colors py-1"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
