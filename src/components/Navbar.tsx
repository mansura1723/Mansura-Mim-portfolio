import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

export interface NavItem {
  id: string;
  label: string;
}

const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
];

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F5F2EC]/95 backdrop-blur-md border-b border-[#D8CFC2]'
          : 'bg-[#F5F2EC]/85 backdrop-blur-sm border-b border-[#D8CFC2]/60'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-lg font-semibold tracking-tight text-[#171717] whitespace-nowrap shrink-0"
        >
          Mansura Mim
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#171717]/75"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 hover:text-[#171717] ${
                  isActive ? 'text-[#171717]' : ''
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'nav-underline'}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#8B5CF6]"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="hidden md:inline-flex items-center justify-center bg-[#171717] px-4 py-2 text-xs font-medium tracking-wide text-[#F5F2EC] transition-colors duration-150 hover:bg-[#8B5CF6] whitespace-nowrap shrink-0"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex md:hidden h-11 w-11 items-center justify-center border border-[#D8CFC2] text-[#171717] transition-colors hover:border-[#171717]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#D8CFC2] bg-[#F5F2EC] px-6 py-5"
        >
          <ul className="flex flex-col divide-y divide-[#D8CFC2]/70">
            {[...PRIMARY_NAV_ITEMS, { id: 'contact', label: 'Contact' }].map(
              (item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                      className={`flex min-h-[44px] items-center justify-between py-2.5 text-base font-medium transition-colors ${
                        isActive ? 'text-[#8B5CF6]' : 'text-[#171717]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-mono text-[#171717]/45">
                        {isActive ? 'Active' : ''}
                      </span>
                    </a>
                  </li>
                );
              },
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
