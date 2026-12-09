import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EditorialImage } from './EditorialImage';

const HELP_POINTS = [
  {
    number: '01',
    title: 'No More Waving or Waiting',
    description: 'Guests request help quietly from their table—whether busy or in a quiet corner.',
  },
  {
    number: '02',
    title: 'Every Request Seen & Tracked',
    description: 'Nothing gets forgotten in a rush; teams see who needs help right away.',
  },
  {
    number: '03',
    title: 'Calmer Team Coordination',
    description: 'Less guesswork and running around, faster responses across every shift.',
  },
  {
    number: '04',
    title: 'Better Reviews & Repeat Visits',
    description: 'Attentive care turns frustrated first-timers into loyal regulars.',
  },
];

export function HowWeHelpSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="help" className="py-16 md:py-22 bg-[#111312] border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C89B62] mb-2.5">
              How PinchServe Helps · Pilot Launch
            </p>
            <h2 className="font-editorial text-3xl md:text-[40px] font-medium text-[#F5F2EB] leading-[1.14] tracking-[-0.015em] mb-4">
              Better Service Should Be the Standard, Not the Exception.
            </h2>
            <p className="text-base text-[#A5A198] leading-[1.6] mb-6">
              We are opening our <span className="text-[#F5F2EB] font-medium">early pilot launch</span> for select hospitality venues to test calmer, faster guest service in real shifts.
            </p>

            <div className="divide-y divide-white/10 border-t border-b border-white/10 mb-7">
              {HELP_POINTS.map((point) => (
                <div key={point.number} className="py-4 flex items-start gap-4">
                  <span className="font-editorial text-sm font-medium text-[#C89B62] tabular-nums pt-0.5 shrink-0">
                    {point.number}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#F5F2EB] mb-0.5">
                      {point.title}
                    </h3>
                    <p className="text-sm text-[#A5A198]">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#register"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0A0B0A] bg-[#C89B62] hover:bg-[#D9AD75] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B62]"
              >
                Apply for Pilot Testing
                <ArrowRight className="w-4 h-4" />
              </a>
              <span className="text-xs text-[#9C988F]">
                Limited venues · Hands-on pilot onboarding
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/12 aspect-[4/3] w-full">
              <EditorialImage
                src="/src/assets/images/solution_attentive_service_1796791541227.jpg"
                alt="Attentive smiling server arriving promptly at a dark wood dining table while guests smile warmly"
                className="w-full h-full"
                fallbackTitle="Attentive Service Restored"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0B0A]/90 via-[#0A0B0A]/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C89B62] mb-1">
                  With PinchServe
                </p>
                <p className="font-editorial text-lg text-[#F5F2EB] font-medium">
                  Right on cue—attentive care before frustration starts.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
