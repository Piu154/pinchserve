import { motion, useReducedMotion } from 'motion/react';

const BENEFITS = [
  {
    number: '01',
    title: 'More Responsive Service',
    description: 'Guests receive timely attention the moment they need it.',
  },
  {
    number: '02',
    title: 'Better Communication',
    description: 'Close the gap between guest requests and your service team.',
  },
  {
    number: '03',
    title: 'Improved Coordination',
    description: 'Keep floor staff and departments aligned during peak hours.',
  },
  {
    number: '04',
    title: 'Smoother Experiences',
    description: 'Deliver warm, consistent care that brings guests back.',
  },
];

export function BenefitsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="benefits" className="py-18 md:py-24 bg-white border-b border-[#E4E0D8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B6763C] mb-3">
              The Outcome
            </p>
            <h2 className="font-editorial text-3xl md:text-[42px] font-medium text-[#1C2220] leading-[1.14] tracking-[-0.015em]">
              What Better Hospitality Can Look Like.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BENEFITS.map((benefit, index) => (
            <motion.div
              key={benefit.number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-[#FAF8F4] border border-[#E4E0D8] p-7 md:p-8 hover:border-[#5C8374] transition-colors duration-200"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#234E40] tabular-nums">
                  {benefit.number}
                </span>
                <span className="h-[1px] flex-1 bg-[#E4E0D8]" aria-hidden="true" />
              </div>
              <h3 className="font-editorial text-2xl font-medium text-[#1C2220] mb-2">
                {benefit.title}
              </h3>
              <p className="text-[15px] text-[#56605C] leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
