import { motion, useReducedMotion } from 'motion/react';
import { DEVELOPMENT_PHILOSOPHY } from '../data/portfolioData';

export function ProcessSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-[#D8CFC2] bg-[#171717] py-20 text-[#F5F2EC] lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F5F2EC]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-[#8B5CF6]">
              Approach
            </p>
            <h2
              id="process-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F2EC] sm:text-4xl lg:text-[2.75rem]"
            >
              Development Philosophy
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#F5F2EC]/70">
            Four guiding stages from initial concept to continuous refinement.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {DEVELOPMENT_PHILOSOPHY.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between border border-[#F5F2EC]/15 bg-[#1E1E1E] p-7 transition-colors duration-200 hover:border-[#8B5CF6]/70"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm tabular-nums text-[#8B5CF6]">
                    {step.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-[#F5F2EC]/20 transition-colors duration-200 group-hover:bg-[#8B5CF6]"
                  />
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium tracking-wide text-[#F5F2EC]">
                  {step.title}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#F5F2EC]/75">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
