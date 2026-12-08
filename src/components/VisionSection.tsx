import { motion, useReducedMotion } from 'motion/react';
import { EditorialImage } from './EditorialImage';

export function VisionSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="vision" className="py-20 md:py-28 bg-[#F4EFE6] border-b border-[#E4E0D8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-12 md:mb-14"
        >
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#234E40] mb-3">
            Our Vision
          </p>
          <h2 className="font-editorial text-3xl md:text-[46px] font-medium text-[#1C2220] leading-[1.12] tracking-[-0.015em] mb-5">
            Better Service Should Be the Standard, Not the Exception.
          </h2>
          <p className="text-base md:text-[17px] text-[#4C5551] leading-[1.65] max-w-2xl mx-auto">
            From first seating to final checkout, every guest deserves prompt, gracious attention. PinchServe brings calmer coordination between guests and hospitality teams.
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl overflow-hidden border border-[#DED8CC] shadow-md aspect-[16/9] max-h-[560px] w-full"
        >
          <EditorialImage
            src="/src/assets/images/vision_hospitality_scene_1796715412768.jpg"
            alt="Sunlit stone courtyard restaurant and hotel terrace with warm linen tables and lush greenery"
            className="w-full h-full"
            fallbackTitle="Calm, Connected Hospitality"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1C2220]/70 via-[#1C2220]/25 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 px-6 py-5 md:px-10 md:py-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <p className="font-editorial text-lg md:text-2xl text-white font-medium">
              Designed for warmth, poise, and human hospitality.
            </p>
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#F4EFE6]/85 whitespace-nowrap">
              Restaurants · Cafés · Lounges · Hotels
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
