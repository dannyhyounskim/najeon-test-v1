"use client";

import { useState, useEffect, useRef } from "react";
import { Search, ShoppingBag, X, ChevronDown, Menu } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/lib/cartContext";

const shopCategories = [
  { label: "T-Shirts", href: "/shop/t-shirts" },
  { label: "Sweatshirts", href: "/shop/sweatshirts" },
  { label: "Sweaters", href: "/shop/sweaters" },
  { label: "Sweatpants", href: "/shop/sweatpants" },
  { label: "Shorts", href: "/shop/shorts" },
  { label: "Outerwear", href: "/shop/outerwear" },
];

const navLinks = [
  { label: "Shop", href: "/shop", dropdown: shopCategories },
  { label: "Collections", href: "/collections" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { totalItems, openDrawer } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShopOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#FAFAF8]/95 backdrop-blur-sm shadow-[0_1px_0_0_rgba(0,0,0,0.08)]"
            : "bg-[#FAFAF8]"
        }`}
      >
        {/* Search bar */}
        {searchOpen && (
          <div className="absolute inset-0 z-10 bg-[#FAFAF8] flex items-center px-6">
            <Search className="w-4 h-4 text-[#8a7f78] shrink-0 mr-3" />
            <input
              autoFocus
              type="text"
              placeholder="Search for products…"
              className="flex-1 bg-transparent text-sm tracking-wide outline-none placeholder:text-[#C4B5A5]"
            />
            <button onClick={() => setSearchOpen(false)} className="ml-4 text-[#8a7f78] hover:text-black transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="max-w-[1440px] mx-auto px-6 md:px-10 h-[60px] flex items-center justify-between relative">

          {/* Left — desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label} className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setShopOpen((p) => !p)}
                    className="nav-link flex items-center gap-1 text-[11px] font-medium tracking-[0.12em] uppercase text-black hover:text-[#8a7f78] transition-colors"
                  >
                    {link.label}
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ${shopOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {shopOpen && (
                    <div className="absolute top-full left-0 mt-4 bg-[#FAFAF8] border border-[#EDE7DF] shadow-lg py-4 w-44 z-50">
                      {link.dropdown.map((cat) => (
                        <Link
                          key={cat.label}
                          href={cat.href}
                          onClick={() => setShopOpen(false)}
                          className="block px-5 py-2 text-[11px] tracking-[0.1em] uppercase text-[#1a1a1a] hover:bg-[#F5F0EB] hover:text-black transition-colors"
                        >
                          {cat.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="nav-link text-[11px] font-medium tracking-[0.12em] uppercase text-black hover:text-[#8a7f78] transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Center — logo */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 font-serif-display text-[22px] tracking-[0.22em] uppercase font-semibold text-black hover:opacity-70 transition-opacity"
          >
            NAJEON
          </Link>

          {/* Right — icons */}
          <div className="flex items-center gap-4 ml-auto">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="text-black hover:text-[#8a7f78] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              onClick={openDrawer}
              aria-label="Open cart"
              className="relative text-black hover:text-[#8a7f78] transition-colors"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-black text-[#F5F0EB] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
              className="md:hidden text-black hover:text-[#8a7f78] transition-colors"
            >
              <Menu className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] flex">
          <div
            className="flex-1 bg-black/30"
            onClick={() => setMobileOpen(false)}
          />
          <div className="w-72 bg-[#FAFAF8] flex flex-col py-8 px-8 overflow-y-auto">
            <button
              onClick={() => setMobileOpen(false)}
              className="self-end text-[#8a7f78] hover:text-black mb-8"
            >
              <X className="w-5 h-5" />
            </button>

            <Link
              href="/"
              className="font-serif-display text-2xl tracking-[0.18em] uppercase font-semibold mb-10"
              onClick={() => setMobileOpen(false)}
            >
              NAJEON
            </Link>

            <nav className="flex flex-col gap-1">
              {shopCategories.map((cat) => (
                <Link
                  key={cat.label}
                  href={cat.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-[11px] tracking-[0.12em] uppercase text-[#1a1a1a] hover:text-[#8a7f78] border-b border-[#EDE7DF] transition-colors"
                >
                  {cat.label}
                </Link>
              ))}
              {navLinks
                .filter((l) => !l.dropdown)
                .map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-[11px] tracking-[0.12em] uppercase text-[#1a1a1a] hover:text-[#8a7f78] border-b border-[#EDE7DF] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
