import { Check, Code2, Wrench } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { SkillItem } from '../utils/portfolioLogic';

interface SkillsSectionProps {
  skills: SkillItem[];
}

const CATEGORY_META: Array<{
  key: 'frontend' | 'tools';
  title: string;
  subtitle: string;
  Icon: typeof Code2;
}> = [
  {
    key: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Confirmed web markup, styling, and client-side scripting',
    Icon: Code2,
  },
  {
    key: 'tools',
    title: 'Tools',
    subtitle: 'Version control, editor workspace, and AI-assisted building',
    Icon: Wrench,
  },
];

export function SkillsSection({ skills }: SkillsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const confirmedSkills = skills.filter((s) => s.confirmed);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#D8CFC2] bg-[#F5F2EC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D8CFC2] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-[#8B5CF6]">
              Capabilities
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl lg:text-[2.75rem]"
            >
              Skills & Tools
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#8A8178]">
            Confirmed technologies and development tools used in current web
            projects, presented without arbitrary ratings or percentages.
          </p>
        </div>

        {/* 2-Column Editorial Categories (Programming category hidden until confirmed) */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {CATEGORY_META.map(({ key, title, subtitle, Icon }, catIdx) => {
            const categorySkills = confirmedSkills.filter(
              (s) => s.category === key,
            );
            return (
              <motion.div
                key={key}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: catIdx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col border border-[#D8CFC2] bg-white p-7 sm:p-9"
              >
                <div className="flex items-start justify-between gap-4 border-b border-[#D8CFC2] pb-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#171717] sm:text-2xl">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#8A8178]">{subtitle}</p>
                  </div>
                  <Icon
                    className="h-5 w-5 shrink-0 text-[#8B5CF6]"
                    aria-hidden="true"
                  />
                </div>

                <ul className="mt-4 divide-y divide-[#D8CFC2]/80">
                  {categorySkills.map((skill) => (
                    <li
                      key={skill.id}
                      className="flex items-center justify-between gap-4 py-4 last:pb-0"
                    >
                      <div>
                        <span className="block text-base font-medium text-[#171717]">
                          {skill.name}
                        </span>
                        {skill.note && (
                          <span className="mt-0.5 block text-xs text-[#8A8178]">
                            {skill.note}
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171717]/75 whitespace-nowrap shrink-0">
                        <Check
                          className="h-3.5 w-3.5 text-[#8B5CF6]"
                          aria-hidden="true"
                        />
                        <span>Confirmed</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
