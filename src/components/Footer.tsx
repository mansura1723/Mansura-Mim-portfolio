import { FOOTER_CONTENT, PORTFOLIO_IDENTITY } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  hasCustomEdits: boolean;
  onResetAllEdits: () => void;
}

export function Footer({
  onNavigate,
  hasCustomEdits,
  onResetAllEdits,
}: FooterProps) {
  return (
    <footer className="border-t border-[#D8CFC2] bg-[#F5F2EC] py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center lg:px-10">
        <div>
          <p className="font-display text-lg font-semibold tracking-wide text-[#171717]">
            {PORTFOLIO_IDENTITY.fullName}
          </p>
          <p className="mt-1.5 text-sm text-[#8A8178]">
            {FOOTER_CONTENT.tagline}
          </p>
          <p className="mt-2 text-xs text-[#8A8178]">
            © {new Date().getFullYear()} {PORTFOLIO_IDENTITY.brandName}
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <a
              href={`mailto:${PORTFOLIO_IDENTITY.email}`}
              className="text-[#171717] underline decoration-[#D8CFC2] underline-offset-4 transition-colors hover:text-[#8B5CF6] hover:decoration-[#8B5CF6]"
            >
              {PORTFOLIO_IDENTITY.email}
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#8A8178]">
          {[
            { id: 'home', label: 'Home' },
            { id: 'about', label: 'About' },
            { id: 'projects', label: 'Projects' },
            { id: 'skills', label: 'Skills' },
            { id: 'education', label: 'Education' },
            { id: 'contact', label: 'Contact' },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className="transition-colors hover:text-[#171717]"
            >
              {item.label}
            </a>
          ))}
          {hasCustomEdits && (
            <button
              type="button"
              onClick={onResetAllEdits}
              className="text-xs font-medium text-[#8B5CF6] underline underline-offset-4 hover:text-[#171717]"
            >
              Reset Local Edits
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
