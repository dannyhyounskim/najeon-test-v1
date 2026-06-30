import Link from "next/link";

const footerLinks = {
  Shop: [
    { label: "T-Shirts", href: "/shop/t-shirts" },
    { label: "Sweatshirts", href: "/shop/sweatshirts" },
    { label: "Sweaters", href: "/shop/sweaters" },
    { label: "Sweatpants", href: "/shop/sweatpants" },
    { label: "Shorts", href: "/shop/shorts" },
    { label: "Outerwear", href: "/shop/outerwear" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Collections", href: "/collections" },
    { label: "Contact", href: "/contact" },
    { label: "Sustainability", href: "/sustainability" },
  ],
  Help: [
    { label: "Shipping & Returns", href: "/shipping" },
    { label: "Size Guide", href: "/size-guide" },
    { label: "FAQ", href: "/faq" },
    { label: "Care Instructions", href: "/care" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-black text-[#F5F0EB]">

      {/* Main footer grid */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-serif-display text-[20px] tracking-[0.2em] uppercase font-semibold block mb-5 hover:opacity-70 transition-opacity">
              NAJEON
            </Link>
            <p className="text-[12px] text-[#C4B5A5] leading-relaxed tracking-wide max-w-[200px]">
              Women&apos;s core essentials designed for quiet confidence and everyday ease.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-[#C4B5A5] hover:text-[#F5F0EB] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              {/* Pinterest SVG — Lucide doesn't include it, using inline */}
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="text-[#C4B5A5] hover:text-[#F5F0EB] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-[10px] tracking-[0.18em] uppercase text-[#8a7f78] mb-5 font-medium">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[12px] tracking-wide text-[#C4B5A5] hover:text-[#F5F0EB] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1a1a1a]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[10px] tracking-[0.1em] text-[#8a7f78]">
            © {new Date().getFullYear()} NAJEON. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-[10px] tracking-[0.1em] text-[#8a7f78] hover:text-[#F5F0EB] transition-colors uppercase">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-[10px] tracking-[0.1em] text-[#8a7f78] hover:text-[#F5F0EB] transition-colors uppercase">
              Terms
            </Link>
          </div>
        </div>
      </div>

    </footer>
  );
}
