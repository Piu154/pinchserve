import { Frown, MessageSquareWarning, UserMinus, Users, TrendingDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const CONSEQUENCES = [
  {
    number: '01',
    title: 'Customer Frustration',
    description: 'Guests feel ignored when forced to wave or wait for basic attention.',
    icon: Frown,
  },
  {
    number: '02',
    title: 'Negative Reviews',
    description: 'Slow responses drag down online ratings and word of mouth.',
    icon: MessageSquareWarning,
  },
  {
    number: '03',
    title: 'Lost Repeat Business',
    description: 'Repeated service friction quietly sends regulars to competitors.',
    icon: UserMinus,
  },
  {
    number: '04',
    title: 'Staff Pressure',
    description: 'Communication gaps add avoidable stress to busy hospitality teams.',
    icon: Users,
  },
  {
    number: '05',
    title: 'Missed Business Opportunities',
    description: 'Delayed follow-ups cost second rounds, turn times, and guest loyalty.',
    icon: TrendingDown,
  },
];

export function BusinessImpact() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="impact" className="py-18 md:py-24 bg-[#FAF8F4] border-b border-[#E4E0D8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B6763C] mb-3">
              Why It Matters
            </p>
            <h2 className="font-editorial text-3xl md:text-[42px] font-medium text-[#1C2220] leading-[1.14] tracking-[-0.015em] mb-4">
              Poor Service Costs More Than Just Time.
            </h2>
            <p className="text-base text-[#56605C] leading-[1.6]">
              Small delays compound—shaping guest perception, team morale, and long-term revenue.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E4E0D8] border-t border-b border-[#E4E0D8]">
            {CONSEQUENCES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.number}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="py-5 md:py-6 flex items-start gap-5 md:gap-6 group"
                >
                  <span className="font-editorial text-sm font-medium text-[#B6763C] tabular-nums pt-1 shrink-0">
                    {item.number}
                  </span>

                  <div className="flex-1">
                    <h3 className="font-editorial text-xl md:text-2xl font-medium text-[#1C2220] mb-1 group-hover:text-[#234E40] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[15px] text-[#56605C] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="w-10 h-10 rounded-lg bg-[#EEF3F0] border border-[#DCE4DF] flex items-center justify-center shrink-0 text-[#234E40]">
                    <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
