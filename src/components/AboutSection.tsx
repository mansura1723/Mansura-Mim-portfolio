import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_IDENTITY } from '../data/portfolioData';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#D8CFC2] bg-[#F5F2EC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left Column: Creative Workspace Visual */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="overflow-hidden border border-[#D8CFC2] bg-white p-2.5 lg:h-full">
              <div className="h-full w-full overflow-hidden bg-[#EAE4DA]">
                {!imageError ? (
                  <img
                    src={PORTFOLIO_IDENTITY.aboutImage}
                    alt="Minimalist developer studio workspace in warm daylight"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover aspect-[4/3] lg:aspect-auto"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#EAE4DA] p-8 text-sm text-[#8A8178]">
                    Studio Workspace Visual
                  </div>
                )}
              </div>
            </div>
            <p className="mt-3 text-xs text-[#8A8178]">
              {PORTFOLIO_IDENTITY.aboutStatement}
            </p>
          </div>

          {/* Right Column: Editorial Narrative */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-[#8B5CF6]">
                About Me
              </p>
              <h2
                id="about-heading"
                className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#171717] sm:text-4xl lg:text-[2.75rem]"
              >
                {PORTFOLIO_IDENTITY.aboutHeading}
              </h2>

              <p className="mt-8 text-lg leading-relaxed text-[#171717]/85 sm:text-xl sm:leading-relaxed">
                {PORTFOLIO_IDENTITY.aboutIntro}
              </p>
            </div>

            {/* Personal Branding Statement Card */}
            <div className="mt-12 border border-[#D8CFC2] bg-white p-7 sm:p-8">
              <p className="text-xs font-medium tracking-widest uppercase text-[#8A8178]">
                Personal Ethos
              </p>
              <p className="mt-3 font-display text-2xl font-medium text-[#171717]">
                {PORTFOLIO_IDENTITY.aboutStatement}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
