import { motion, useReducedMotion } from 'motion/react';
import { EditorialImage } from './EditorialImage';

interface IndustryItem {
  id: string;
  category: string;
  headline: string;
  image: string;
  imageAlt: string;
  challenges: string[];
  impact: string;
}

const INDUSTRIES: IndustryItem[] = [
  {
    id: 'restaurants',
    category: 'Restaurants',
    headline: 'Every Table Deserves Attention.',
    image: '/src/assets/images/industry_restaurant_1796715413739.jpg',
    imageAlt: 'Upscale contemporary restaurant dining room with warm brass pendant lighting and attentive server',
    challenges: [
      'Guests waiting to catch a server’s eye.',
      'Delayed menu, refill, and bill requests.',
      'Staff stretched across busy floor sections.',
      'Missed requests during peak dining hours.',
    ],
    impact: 'Slower table turnover, negative reviews, and fewer repeat visits.',
  },
  {
    id: 'cafes',
    category: 'Cafés',
    headline: 'Small Delays Can Change the Experience.',
    image: '/src/assets/images/industry_cafe_1796715411695.jpg',
    imageAlt: 'Sunlit specialty cafe interior with travertine espresso counter and seated guests',
    challenges: [
      'Seated guests waiting for counter or table follow-up.',
      'Teams split between drink prep and table care.',
      'Slow responses during morning rush hours.',
      'Inconsistent service between quiet and peak times.',
    ],
    impact: 'Lower satisfaction and lost repeat neighborhood business.',
  },
  {
    id: 'bars-lounges',
    category: 'Bars & Lounges',
    headline: 'Good Atmosphere Deserves Great Service.',
    image: '/src/assets/images/industry_bar_lounge_1796715411706.jpg',
    imageAlt: 'Warm evening cocktail lounge and walnut bar with attentive bartender and seated guests',
    challenges: [
      'Hard to signal staff in lively, crowded spaces.',
      'Long waits for second rounds or checks.',
      'Requests overlooked across bar and lounge seating.',
      'Friction between bartenders and floor runners.',
    ],
    impact: 'Interrupted evenings and missed spending opportunities.',
  },
  {
    id: 'hotels',
    category: 'Hotels',
    headline: 'Every Guest Interaction Leaves an Impression.',
    image: '/src/assets/images/industry_hotel_1796715413349.jpg',
    imageAlt: 'Serene luxury boutique hotel lobby with travertine reception desk and olive tree',
    challenges: [
      'Delayed concierge and in-room assistance.',
      'Gaps between reception, dining, and housekeeping.',
      'Slow turnaround on guest amenity requests.',
      'Limited visibility into pending guest needs.',
    ],
    impact: 'Guest complaints, lower ratings, and reduced repeat stays.',
  },
];

export function IndustrySection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="industries" className="py-18 md:py-24 bg-[#EEF3F0] border-b border-[#DCE4DF]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-14 md:mb-16">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#234E40] mb-3">
            Who We Serve
          </p>
          <h2 className="font-editorial text-3xl md:text-[42px] font-medium text-[#1C2220] leading-[1.14] tracking-[-0.015em] mb-3">
            One Industry. Different Experiences. Similar Service Challenges.
          </h2>
          <p className="text-base text-[#56605C] leading-[1.6]">
            Different venues, one universal expectation: guests want to feel noticed and promptly attended to.
          </p>
        </div>

        <div className="space-y-14 md:space-y-20">
          {INDUSTRIES.map((industry, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={industry.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#DCE4DF] shadow-sm bg-white">
                    <EditorialImage
                      src={industry.image}
                      alt={industry.imageAlt}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-500 hover:scale-[1.02]"
                      fallbackTitle={industry.category}
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="bg-white/90 backdrop-blur-xs rounded-2xl p-7 md:p-8 border border-[#DCE4DF]">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#B6763C] mb-2.5">
                      <span className="tabular-nums">0{index + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{industry.category}</span>
                    </div>

                    <h3 className="font-editorial text-2xl md:text-3xl font-medium text-[#1C2220] leading-[1.2] mb-5">
                      {industry.headline}
                    </h3>

                    <ul className="space-y-2.5 mb-6">
                      {industry.challenges.map((challenge) => (
                        <li key={challenge} className="flex items-start gap-3 text-[15px] text-[#2D3532] leading-snug">
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B6763C] shrink-0"
                          />
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-[#E4E0D8]">
                      <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#234E40] mb-1">
                        Impact
                      </p>
                      <p className="text-sm font-medium text-[#1C2220] leading-relaxed">
                        {industry.impact}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
