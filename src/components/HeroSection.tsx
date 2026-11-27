import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_IDENTITY, type SocialLinksState } from '../data/portfolioData';

interface HeroSectionProps {
  portraitSrc: string;
  hasCustomPortrait: boolean;
  onReplacePortrait: (dataUrl: string) => void;
  onResetPortrait: () => void;
  onExploreWork: () => void;
  onGetInTouch: () => void;
  onScrollDown: () => void;
  socialLinks: SocialLinksState;
  onConfigureSocialLink: (platform: 'github' | 'linkedin') => void;
}

export function HeroSection({
  portraitSrc,
  hasCustomPortrait,
  onReplacePortrait,
  onResetPortrait,
  onExploreWork,
  onGetInTouch,
  onScrollDown,
  socialLinks,
  onConfigureSocialLink,
}: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageError, setImageError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageError(false);
        onReplacePortrait(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#D8CFC2] bg-[#F5F2EC]"
    >
      {/* Subtle Architectural Animated Background Detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          className="hero-ambient-ring absolute -right-24 -top-24 h-[560px] w-[560px] text-[#D8CFC2]/70"
          viewBox="0 0 500 500"
          fill="none"
        >
          <circle
            cx="250"
            cy="250"
            r="212"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle
            cx="250"
            cy="250"
            r="150"
            stroke="#8B5CF6"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <line
            x1="250"
            y1="20"
            x2="250"
            y2="480"
            stroke="currentColor"
            strokeWidth="0.75"
          />
          <line
            x1="20"
            y1="250"
            x2="480"
            y2="250"
            stroke="currentColor"
            strokeWidth="0.75"
          />
        </svg>
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1200px] flex-col justify-between px-6 pb-8 pt-12 lg:px-10 lg:pb-10 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Hierarchy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              {/* Identity & Role Line */}
              <div className="mb-8 space-y-2">
                <p className="font-display text-lg font-medium tracking-wide text-[#171717]">
                  {PORTFOLIO_IDENTITY.fullName}
                </p>
                <p className="text-xs font-medium tracking-wider text-[#8A8178]">
                  {PORTFOLIO_IDENTITY.roles.join(' · ')}
                </p>
              </div>

              {/* Main Editorial Headline */}
              <h1
                id="hero-heading"
                className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#171717] sm:text-5xl lg:text-[3.75rem]"
              >
                {PORTFOLIO_IDENTITY.heroHeading}
              </h1>

              {/* Supporting Text */}
              <p className="mt-7 max-w-xl border-t border-[#D8CFC2] pt-6 text-base leading-relaxed text-[#171717]/80 sm:text-[1.075rem]">
                {PORTFOLIO_IDENTITY.heroIntro}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="inline-flex min-h-[44px] items-center gap-2.5 bg-[#171717] px-6 py-3 text-sm font-medium text-[#F5F2EC] transition-colors duration-150 hover:bg-[#8B5CF6] whitespace-nowrap shrink-0"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onGetInTouch}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#171717]/25 bg-white px-6 py-3 text-sm font-medium text-[#171717] transition-colors duration-150 hover:border-[#171717] whitespace-nowrap shrink-0"
                >
                  <span>Get In Touch</span>
                </button>

                {/* Download CV rendered only when a real CV file URL is available */}
                {PORTFOLIO_IDENTITY.hasRealCv && PORTFOLIO_IDENTITY.cvUrl && (
                  <a
                    href={PORTFOLIO_IDENTITY.cvUrl}
                    download
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#D8CFC2] px-5 py-3 text-sm font-medium text-[#171717] transition-colors duration-150 hover:border-[#171717] whitespace-nowrap shrink-0"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                )}
              </div>
            </div>

            {/* Social Links — only active external links when supplied */}
            <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-[#D8CFC2] pt-6 text-sm text-[#8A8178]">
              {socialLinks.githubUrl ? (
                <a
                  href={socialLinks.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-[#171717] transition-colors hover:text-[#8B5CF6] whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onConfigureSocialLink('github')}
                  className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-[#171717] whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub (Not linked)</span>
                </button>
              )}

              <span aria-hidden="true" className="text-[#D8CFC2]">
                /
              </span>

              {socialLinks.linkedinUrl ? (
                <a
                  href={socialLinks.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-[#171717] transition-colors hover:text-[#8B5CF6] whitespace-nowrap shrink-0"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onConfigureSocialLink('linkedin')}
                  className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-[#171717] whitespace-nowrap shrink-0"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn (Not linked)</span>
                </button>
              )}

              <span aria-hidden="true" className="text-[#D8CFC2]">
                /
              </span>

              <a
                href={`mailto:${socialLinks.email}`}
                className="inline-flex min-h-[40px] items-center gap-2 text-[#171717] transition-colors hover:text-[#8B5CF6] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Replaceable Portrait Frame */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div className="relative flex-1 overflow-hidden border border-[#D8CFC2] bg-white p-2.5">
              <div className="aspect-[3/4] h-full w-full overflow-hidden bg-[#EAE4DA]">
                {!imageError ? (
                  <img
                    src={portraitSrc}
                    alt="Portrait placeholder for Mansura Mim, Web Developer"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#EAE4DA] p-8 text-center">
                    <span className="font-display text-2xl text-[#171717]">
                      Mansura Mim
                    </span>
                    <span className="mt-2 text-xs text-[#8A8178]">
                      Portrait Placeholder
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-4 text-xs text-[#8A8178]">
              <span>
                {hasCustomPortrait
                  ? 'Custom portrait loaded'
                  : 'Portrait placeholder'}
              </span>
              <div className="flex items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                  aria-label="Upload replacement portrait image"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[#171717] underline decoration-[#D8CFC2] underline-offset-4 transition-colors hover:text-[#8B5CF6] hover:decoration-[#8B5CF6] whitespace-nowrap shrink-0"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Replace Portrait</span>
                </button>
                {hasCustomPortrait && (
                  <button
                    type="button"
                    onClick={onResetPortrait}
                    aria-label="Reset portrait to default"
                    className="inline-flex min-h-[36px] items-center gap-1 text-[#8A8178] transition-colors hover:text-[#171717] whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 flex justify-start border-t border-[#D8CFC2]/70 pt-5">
          <button
            type="button"
            onClick={onScrollDown}
            className="inline-flex min-h-[36px] items-center gap-2 text-xs font-medium tracking-wider text-[#8A8178] transition-colors hover:text-[#171717]"
          >
            <ArrowDown className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
            <span>Scroll to About Me</span>
          </button>
        </div>
      </div>
    </section>
  );
}
