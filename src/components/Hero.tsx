import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EditorialImage } from './EditorialImage';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative bg-[#FAF8F4] pt-10 pb-16 md:pt-16 md:pb-24 border-b border-[#E4E0D8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center py-2"
          >
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B6763C] mb-4">
              Introducing PinchServe
            </p>

            <h1
              className="font-editorial font-medium text-[#1C2220] tracking-[-0.02em] leading-[1.08] mb-5"
              style={{ fontSize: 'clamp(2.35rem, 4.1vw, 3.75rem)' }}
            >
              Every Request Matters.{' '}
              <span className="text-[#234E40]">Every Experience Counts.</span>
            </h1>

            <p className="font-editorial text-xl md:text-2xl text-[#333C38] leading-snug mb-4">
              Great Hospitality Deserves Better Service.
            </p>

            <p className="text-[15px] md:text-base text-[#56605C] leading-[1.6] max-w-[48ch] mb-7">
              Built for restaurants, cafés, bars, lounges, and hotels—turning delayed requests and service gaps into calm, responsive guest care.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-7">
              <a
                href="#register"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#234E40] hover:bg-[#1A3B30] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234E40]"
              >
                Register Your Interest
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#vision"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#1C2220] bg-white hover:bg-[#F4EFE6] border border-[#D8D3C8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234E40]"
              >
                Our Vision
              </a>
            </div>

            <div className="pt-5 border-t border-[#E4E0D8] max-w-lg">
              <p className="text-sm italic text-[#56605C]">
                “Because a great experience should never be interrupted by poor service.”
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full min-h-[360px] lg:min-h-[540px] rounded-2xl overflow-hidden border border-[#E4E0D8] shadow-md">
              <EditorialImage
                src="/src/assets/images/hero_hospitality_dining_1796715411865.jpg"
                alt="Warm sunlit modern restaurant dining room with attentive server speaking with happy guests"
                className="w-full h-full"
                fallbackTitle="Attentive Hospitality"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1C2220]/75 via-[#1C2220]/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#F4EFE6]/85 mb-1">
                    Hospitality Service Standard
                  </p>
                  <p className="font-editorial text-lg md:text-xl text-white font-medium">
                    Better Service. Better Experiences.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
