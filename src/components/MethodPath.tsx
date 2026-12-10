import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Rocket } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { methodSteps, services } from '../data/site';

interface MethodPathProps {
  expanded?: boolean;
}

const DESKTOP_CARD_DELAYS = [0.42, 1.08, 1.78];
const MOBILE_CARD_DELAYS = [0.35, 1.05, 1.75];
const SMOKE_PUFFS = [
  { delay: 0, size: 10, offset: -10 },
  { delay: 0.28, size: 16, offset: 6 },
  { delay: 0.56, size: 12, offset: -5 },
  { delay: 0.84, size: 18, offset: 4 },
];

export default function MethodPath({ expanded = false }: MethodPathProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const prefersReducedMotion = Boolean(useReducedMotion());
  const active = prefersReducedMotion || isInView;

  if (expanded) {
    return (
      <div ref={containerRef} className="grid grid-cols-1 gap-8">
        {methodSteps.map((step, index) => {
          const stepServices = services.filter((s) => step.serviceSlugs.includes(s.slug));

          return (
            <motion.div
              key={step.slug}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={active ? { opacity: 1, y: 0 } : undefined}
              transition={{
                duration: 0.55,
                delay: prefersReducedMotion ? 0 : index * 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="bg-[#303942] rounded-[16px] border border-white/10 p-[28px] md:p-9"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="w-[56px] h-[56px] rounded-full shrink-0 flex items-center justify-center font-display font-extrabold text-xl tabular-nums bg-white text-[#20262C] border border-white">
                  {step.number}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[22px] md:text-[26px] font-display font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-white/75 leading-relaxed">{step.whatItIs}</p>

                  <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-white/60 mb-3">
                        O que a BM entrega
                      </h4>
                      <ul className="space-y-2.5">
                        {step.deliverables.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-[15px] text-white/85"
                          >
                            <Check
                              className="w-4 h-4 text-[#22C55E] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-white/60 mb-3">
                        Serviços desta frente
                      </h4>
                      <div className="flex flex-wrap gap-2.5">
                        {stepServices.map((service) => (
                          <Link
                            key={service.slug}
                            to={`/servicos/${service.slug}`}
                            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[10px] bg-[#20262C] border border-white/12 text-sm font-semibold text-white hover:bg-white hover:text-[#20262C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                          >
                            <span>{service.name}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative md:pr-[92px] pb-20 md:pb-0">
      {/* Desktop (>=768px): Horizontal rocket (64px) + 4px glowing trail BEHIND cards, parked inside right end */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-y-0 left-0 right-0 pointer-events-none z-0"
      >
        {/* 4px growing trail line with rounded caps and subtle glow */}
        <motion.div
          initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
          animate={active ? { scaleX: 1 } : { scaleX: 0 }}
          transition={
            prefersReducedMotion ? { duration: 0 } : { duration: 2.4, ease: 'easeInOut' }
          }
          style={{
            transformOrigin: 'left center',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.28) 45%, rgba(255, 255, 255, 0.75) 100%)',
            filter: 'drop-shadow(0 0 6px rgba(255, 255, 255, 0.35))',
          }}
          className="absolute top-1/2 -translate-y-1/2 left-0 right-[36px] h-[4px] rounded-full"
        />

        {/* Travelling Rocket (64px) -> parks inside the right end of the container row */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { left: 'calc(100% - 68px)', opacity: 1 }
              : { left: '0%', opacity: 1 }
          }
          animate={
            active
              ? { left: 'calc(100% - 68px)', opacity: 1 }
              : { left: '0%', opacity: 0 }
          }
          transition={
            prefersReducedMotion ? { duration: 0 } : { duration: 2.4, ease: 'easeInOut' }
          }
          className="absolute top-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center"
        >
          {/* Floating bob loop once parked */}
          <motion.div
            animate={
              prefersReducedMotion || !active
                ? { y: 0 }
                : { y: [-4, 4, -4] }
            }
            transition={
              prefersReducedMotion || !active
                ? { duration: 0 }
                : { duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 2.4 }
            }
            className="relative flex items-center justify-center"
          >
            {/* Proportional smoke puffs (10-18px) emitted leftward after arrival */}
            {!prefersReducedMotion && active && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.38, duration: 0.2 }}
                className="absolute right-[52px] top-1/2 -translate-y-1/2 pointer-events-none"
              >
                {SMOKE_PUFFS.map((puff, i) => (
                  <motion.span
                    key={i}
                    style={{ width: puff.size, height: puff.size }}
                    className="block rounded-full bg-[#9CA3AF] absolute right-0 top-1/2 -translate-y-1/2"
                    animate={{
                      x: [0, -24, -46],
                      y: [puff.offset, puff.offset - 4, puff.offset + 4],
                      scale: [0.6, 1.05, 1.4],
                      opacity: [0, 0.72, 0],
                    }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: 'easeOut',
                      delay: 2.4 + puff.delay,
                    }}
                  />
                ))}
              </motion.div>
            )}

            <Rocket
              className="w-16 h-16 text-white rotate-45 drop-shadow-[0_0_16px_rgba(255,255,255,0.45)]"
              strokeWidth={1.75}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Mobile (<768px): Vertical rocket (48px) + 4px glowing trail BEHIND stacked cards */}
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-y-0 left-1/2 -translate-x-1/2 w-14 pointer-events-none z-0"
      >
        <motion.div
          initial={prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
          animate={active ? { scaleY: 1 } : { scaleY: 0 }}
          transition={
            prefersReducedMotion ? { duration: 0 } : { duration: 2.4, ease: 'easeInOut' }
          }
          style={{
            transformOrigin: 'top center',
            background:
              'linear-gradient(180deg, transparent 0%, rgba(255, 255, 255, 0.28) 45%, rgba(255, 255, 255, 0.75) 100%)',
            filter: 'drop-shadow(0 0 6px rgba(255, 255, 255, 0.35))',
          }}
          className="absolute left-1/2 -translate-x-1/2 top-0 bottom-[28px] w-[4px] rounded-full"
        />

        <motion.div
          initial={
            prefersReducedMotion
              ? { top: 'calc(100% - 54px)', opacity: 1 }
              : { top: '0%', opacity: 1 }
          }
          animate={
            active
              ? { top: 'calc(100% - 54px)', opacity: 1 }
              : { top: '0%', opacity: 0 }
          }
          transition={
            prefersReducedMotion ? { duration: 0 } : { duration: 2.4, ease: 'easeInOut' }
          }
          className="absolute left-1/2 -translate-x-1/2 w-12 h-12 flex items-center justify-center"
        >
          <motion.div
            animate={
              prefersReducedMotion || !active
                ? { y: 0 }
                : { y: [-3, 3, -3] }
            }
            transition={
              prefersReducedMotion || !active
                ? { duration: 0 }
                : { duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 2.4 }
            }
            className="relative flex items-center justify-center"
          >
            {!prefersReducedMotion && active && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.38, duration: 0.2 }}
                className="absolute bottom-[38px] left-1/2 -translate-x-1/2 pointer-events-none"
              >
                {SMOKE_PUFFS.map((puff, i) => (
                  <motion.span
                    key={i}
                    style={{ width: puff.size, height: puff.size }}
                    className="block rounded-full bg-[#9CA3AF] absolute bottom-0 left-1/2 -translate-x-1/2"
                    animate={{
                      y: [0, -22, -40],
                      x: [puff.offset, puff.offset - 3, puff.offset + 3],
                      scale: [0.6, 1.05, 1.4],
                      opacity: [0, 0.72, 0],
                    }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: 'easeOut',
                      delay: 2.4 + puff.delay,
                    }}
                  />
                ))}
              </motion.div>
            )}

            <Rocket
              className="w-12 h-12 text-white rotate-[135deg] drop-shadow-[0_0_16px_rgba(255,255,255,0.45)]"
              strokeWidth={1.75}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* 3 Method Boxes above the rocket track (z-10) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        {methodSteps.map((step, index) => (
          <motion.article
            key={step.slug}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
            animate={active ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              delay: prefersReducedMotion
                ? 0
                : DESKTOP_CARD_DELAYS[index] ?? MOBILE_CARD_DELAYS[index],
              ease: [0.16, 1, 0.3, 1],
            }}
            className="bg-[#303942] rounded-[16px] border border-white/10 p-[28px] flex flex-col gap-5 shadow-[0_12px_32px_rgba(0,0,0,0.25)]"
          >
            <div className="w-[52px] h-[52px] rounded-full shrink-0 flex items-center justify-center font-display font-extrabold text-lg tabular-nums bg-white text-[#20262C]">
              {step.number}
            </div>

            <div>
              <h3 className="text-[22px] font-display font-bold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-white/75 leading-relaxed text-[16px]">
                {step.shortDescription}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
