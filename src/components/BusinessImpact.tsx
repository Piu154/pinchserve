import { Globe, Store } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EditorialImage } from './EditorialImage';

const OFFLINE_IMPACTS = [
  {
    title: 'Frustrated Guests',
    detail: 'Waiting for attention interrupts dining and stays.',
  },
  {
    title: 'Never Visiting Again',
    detail: 'Dissatisfied visitors quietly choose competitors next time.',
  },
  {
    title: 'Staff Burnout',
    detail: 'Communication gaps create avoidable stress on shift.',
  },
  {
    title: 'Missed Revenue',
    detail: 'Slower table turns and fewer second rounds.',
  },
];

const ONLINE_IMPACTS = [
  {
    title: 'Negative Public Reviews',
    detail: 'Slow service drives 1-star feedback even when food is great.',
  },
  {
    title: 'Lower Ratings & Discovery',
    detail: 'Poor scores hurt visibility on Google Maps and booking apps.',
  },
  {
    title: 'Weakened Word-of-Mouth',
    detail: 'Fewer shares, recommendations, and organic reservations.',
  },
  {
    title: 'Lasting Brand Damage',
    detail: 'One bad review lingers long after the shift ends.',
  },
];

export function BusinessImpact() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="impact" className="py-16 md:py-22 bg-[#0A0B0A] border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C89B62] mb-2.5">
              What Is Impacted
            </p>
            <h2 className="font-editorial text-3xl md:text-[40px] font-medium text-[#F5F2EB] leading-[1.14] tracking-[-0.015em]">
              The Cost: Offline & Online.
            </h2>
          </div>
          <p className="text-sm md:text-[15px] text-[#A5A198] max-w-sm">
            One ignored request follows a guest out the door—onto their phone and away from your venue for good.
          </p>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl overflow-hidden border border-white/12 aspect-[16/9] max-h-[420px] w-full mb-8"
        >
          <EditorialImage
            src="/src/assets/images/impact_bad_review_screen_1796791968817.jpg"
            alt="Disappointed diner holding a smartphone showing a 1-star review reading Waited too long, ignored by staff, never coming back"
            className="w-full h-full"
            fallbackTitle="Lost Guest & 1-Star Review"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0B0A]/90 via-[#0A0B0A]/45 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C89B62] mb-1">
                After Poor Service
              </p>
              <p className="font-editorial text-lg md:text-2xl text-[#F5F2EB] font-medium">
                A bad review posted online—and a guest who never returns.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-[#151817] border border-white/10 p-7 md:p-8"
          >
            <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C89B62] mb-1">
                  In-Venue
                </p>
                <h3 className="font-editorial text-2xl font-medium text-[#F5F2EB]">
                  Offline Impact
                </h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-[#1F2321] border border-white/10 flex items-center justify-center text-[#C89B62]">
                <Store className="w-5 h-5" strokeWidth={1.75} />
              </div>
            </div>

            <div className="space-y-4">
              {OFFLINE_IMPACTS.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C89B62] shrink-0"
                  />
                  <div>
                    <p className="text-[15px] font-semibold text-[#F5F2EB]">{item.title}</p>
                    <p className="text-sm text-[#A5A198]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-[#151817] border border-white/10 p-7 md:p-8"
          >
            <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7DA392] mb-1">
                  Digital Reputation
                </p>
                <h3 className="font-editorial text-2xl font-medium text-[#F5F2EB]">
                  Online Impact
                </h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-[#1F2321] border border-white/10 flex items-center justify-center text-[#7DA392]">
                <Globe className="w-5 h-5" strokeWidth={1.75} />
              </div>
            </div>

            <div className="space-y-4">
              {ONLINE_IMPACTS.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#7DA392] shrink-0"
                  />
                  <div>
                    <p className="text-[15px] font-semibold text-[#F5F2EB]">{item.title}</p>
                    <p className="text-sm text-[#A5A198]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
