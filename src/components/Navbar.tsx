import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Our Vision', href: '#vision' },
  { label: 'Industries', href: '#industries' },
  { label: 'Impact', href: '#impact' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Contact', href: '#register' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F4]/92 backdrop-blur-md border-b border-[#E4E0D8]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#"
          className="inline-flex items-center text-lg font-semibold tracking-[0.06em] text-[#1C2220] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#234E40] rounded-sm"
        >
          <span className="font-sans font-bold tracking-[0.14em] text-[15px]">PINCHSERVE</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#56605C] hover:text-[#234E40] transition-colors duration-150 whitespace-nowrap shrink-0 relative after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 after:bg-[#234E40] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#234E40] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#register"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-semibold text-white bg-[#234E40] hover:bg-[#1A3B30] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234E40]"
          >
            Register Interest
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#1C2220] hover:bg-[#EEF3F0] transition-colors focus-visible:outline-2 focus-visible:outline-[#234E40]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4E0D8] bg-[#FAF8F4] px-6 py-5 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-base font-medium text-[#1C2220] hover:text-[#234E40] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <a
              href="#register"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#234E40] hover:bg-[#1A3B30] rounded-lg transition-colors"
            >
              Register Interest
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
