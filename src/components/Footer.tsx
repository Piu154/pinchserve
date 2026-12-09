export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070808] text-[#F5F2EB] py-14 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <a href="#" className="inline-flex items-center mb-3">
              <span className="font-sans font-bold tracking-[0.16em] text-sm text-[#F5F2EB]">
                PINCHSERVE
              </span>
            </a>
            <p className="font-editorial text-lg text-[#E4DFD5] mb-2">
              “Every Request Matters. Every Experience Counts.”
            </p>
            <p className="text-sm text-[#9C988F] max-w-sm leading-relaxed">
              Thoughtful hospitality service improvement for restaurants, cafés, bars, lounges, and hotels.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C89B62] mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#C8C3B9]">
              <li>
                <a href="#issues" className="hover:text-[#F5F2EB] transition-colors">
                  Main Issues
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-[#F5F2EB] transition-colors">
                  Online & Offline Impact
                </a>
              </li>
              <li>
                <a href="#help" className="hover:text-[#F5F2EB] transition-colors">
                  How We Help
                </a>
              </li>
              <li>
                <a href="#register" className="hover:text-[#F5F2EB] transition-colors">
                  Register Interest
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C89B62] mb-4">
              Contact
            </p>
            <ul className="space-y-2.5 text-sm text-[#C8C3B9]">
              <li>
                <a
                  href="mailto:hello@pinchserve.com"
                  className="hover:text-[#F5F2EB] transition-colors"
                >
                  hello@pinchserve.com
                </a>
              </li>
              <li>
                <a href="#register" className="hover:text-[#F5F2EB] transition-colors">
                  Request an Introduction
                </a>
              </li>
              <li className="pt-2 flex items-center gap-4 text-xs text-[#9C988F]">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F5F2EB] transition-colors"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F5F2EB] transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8D8980]">
          <p>© {currentYear} PINCHSERVE. All rights reserved.</p>
          <p>Hospitality Service Experience Platform</p>
        </div>
      </div>
    </footer>
  );
}
