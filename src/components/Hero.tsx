import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EditorialImage } from './EditorialImage';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative bg-[#0A0B0A] pt-10 pb-14 md:pt-14 md:pb-20 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center py-2"
          >
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C89B62] mb-4">
              Restaurants · Cafés · Bars · Lounges · Hotels
            </p>

            <h1
              className="font-editorial font-medium text-[#F5F2EB] tracking-[-0.02em] leading-[1.08] mb-4"
              style={{ fontSize: 'clamp(2.35rem, 4.1vw, 3.75rem)' }}
            >
              Every Request Matters.{' '}
              <span className="text-[#C89B62]">Every Experience Counts.</span>
            </h1>

            <p className="text-base md:text-lg text-[#A5A198] leading-[1.6] max-w-[44ch] mb-7">
              Great hospitality deserves better service. We turn delayed guest requests into calm, responsive care.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#register"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0A0B0A] bg-[#C89B62] hover:bg-[#D9AD75] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B62]"
              >
                Register Interest
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#issues"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#F5F2EB] bg-[#161918] hover:bg-[#1F2321] border border-white/15 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B62]"
              >
                See Main Issues
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full min-h-[320px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-white/12">
              <EditorialImage
                src="/src/assets/images/hero_hospitality_dining_1796715411865.jpg"
                alt="Warm sunlit modern restaurant dining room with attentive server speaking with happy guests"
                className="w-full h-full"
                fallbackTitle="Attentive Hospitality"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0B0A]/90 via-[#0A0B0A]/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between">
                <p className="font-editorial text-lg md:text-xl text-[#F5F2EB] font-medium">
                  Better Service. Better Experiences.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
