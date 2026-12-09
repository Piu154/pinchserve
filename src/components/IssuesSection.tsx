import { motion, useReducedMotion } from 'motion/react';
import { EditorialImage } from './EditorialImage';

interface IssueCard {
  id: string;
  venue: string;
  title: string;
  image: string;
  imageAlt: string;
  points: string[];
}

const MAIN_ISSUES: IssueCard[] = [
  {
    id: 'restaurants',
    venue: 'Restaurants',
    title: 'Waving & Waiting While Staff Walk Past',
    image: '/src/assets/images/issue_restaurant_wait_1796791541080.jpg',
    imageAlt: 'Seated restaurant guest raising her hand for attention while a busy server walks past',
    points: [
      'Guest waving repeatedly during busy dinner rushes',
      'Requests ignored, leading to long waits & frustration',
      'Leaves disappointed and never wants to return',
    ],
  },
  {
    id: 'cafes',
    venue: 'Cafés',
    title: 'Forgotten in a Quiet Corner',
    image: '/src/assets/images/issue_cafe_ignored_1796791540570.jpg',
    imageAlt: 'Cafe customer sitting alone at a quiet corner table waiting with an empty cup while baristas are swamped',
    points: [
      'Quiet tables overlooked while counters stay packed',
      'Slow follow-up turns a calm break into impatience',
      'Poor service feelings replace morning loyalty',
    ],
  },
  {
    id: 'bars-lounges',
    venue: 'Bars & Lounges',
    title: 'Unheard in Crowded Evening Spaces',
    image: '/src/assets/images/issue_bar_crowded_1796791539704.jpg',
    imageAlt: 'Guest in a dimly lit crowded cocktail lounge raising her hand trying to signal a distant bartender',
    points: [
      'Guests forced to raise hands or leave seats to order',
      'Empty glasses waiting during peak evening hours',
      'Frustrated guests cut nights short and skip next rounds',
    ],
  },
  {
    id: 'hotels',
    venue: 'Hotels',
    title: 'Called from the Room, Still Waiting',
    image: '/src/assets/images/issue_hotel_room_call_1796792589629.jpg',
    imageAlt: 'Hotel guest sitting on the bed holding the room telephone waiting on hold for housekeeping or room service',
    points: [
      'Guest calls from the room for basic help or amenities',
      'Requests get delayed between front desk and staff',
      'Waiting in the room turns a stay into frustration',
    ],
  },
];

export function IssuesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="issues" className="py-16 md:py-22 bg-[#111312] border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C89B62] mb-2.5">
              Main Issues Identified
            </p>
            <h2 className="font-editorial text-3xl md:text-[40px] font-medium text-[#F5F2EB] leading-[1.14] tracking-[-0.015em]">
              Ignored Requests Cost You Guests.
            </h2>
          </div>
          <p className="text-sm md:text-[15px] text-[#A5A198] max-w-sm">
            Whether busy or tucked in a quiet corner, waiting makes guests feel forgotten.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MAIN_ISSUES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl overflow-hidden bg-[#161918] border border-white/10 flex flex-col"
            >
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10">
                <EditorialImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-500 hover:scale-[1.02]"
                  fallbackTitle={item.venue}
                />
              </div>

              <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C89B62] mb-2">
                    0{idx + 1} · {item.venue}
                  </p>
                  <h3 className="font-editorial text-xl md:text-2xl font-medium text-[#F5F2EB] mb-4">
                    {item.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#C8C3B9]">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C89B62] shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
