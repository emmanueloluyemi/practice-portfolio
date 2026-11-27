import { useState } from 'react';
import { Menu, Moon, Sun, X, ArrowRight } from 'lucide-react';
import { NAV_LINKS, STUDIO_LOGO } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
}

export function Header({ activeSection, isDark, onToggleTheme, onNavigate }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setDrawerOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-50 px-4 pt-2 lg:px-12">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 rounded-xl border border-outline-variant/30 bg-surface-lowest/85 px-4 shadow-[0_4px_24px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:px-6">
          {/* Zone 1: Brand Wordmark & Official Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            className="group flex shrink-0 items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent rounded-lg"
          >
            <span className="flex h-9 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#faf8f5] p-1 ring-1 ring-outline-variant/40 transition-all group-hover:ring-primary-accent">
              <SafeImage
                src={STUDIO_LOGO}
                alt="Digit Studio official DS logo"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight whitespace-nowrap text-on-surface transition-colors group-hover:text-primary-accent sm:text-2xl">
              DIGIT STUDIO
            </span>
          </button>

          {/* Zone 2: Primary Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 xl:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent ${
                    isActive
                      ? 'bg-surface-high font-semibold text-on-surface'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Theme Toggle, Primary CTA & Mobile Drawer Trigger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent"
            >
              {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-outline-variant/40 bg-secondary-container px-4 py-2 text-[13px] font-semibold text-white shadow-[0_0_24px_rgba(230,57,70,0.25)] transition-colors hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent sm:inline-flex"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-secondary-fixed">
                Open to enquiries
              </span>
              <span className="border-l border-white/25 pl-2.5">Let&apos;s talk</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-outline-variant/30 px-3 text-on-surface transition-colors hover:border-primary-accent/50 hover:bg-surface-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent xl:hidden"
            >
              <span className="hidden font-mono text-xs uppercase tracking-widest md:inline">
                Menu
              </span>
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="flex h-full w-full max-w-sm flex-col justify-between border-l border-outline-variant/30 bg-surface-lowest p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-10 items-center justify-center overflow-hidden rounded-md bg-[#faf8f5] p-1 ring-1 ring-outline-variant/40">
                  <SafeImage
                    src={STUDIO_LOGO}
                    alt="Digit Studio official DS logo"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="font-display text-xl font-bold tracking-tight text-on-surface">
                  DIGIT STUDIO
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant/30 text-on-surface hover:bg-surface-high"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-8 flex flex-col gap-2">
              {NAV_LINKS.map((link, index) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-left transition-colors ${
                      isActive
                        ? 'bg-secondary-container text-white'
                        : 'text-on-surface hover:bg-surface-high'
                    }`}
                  >
                    <span className="font-display text-2xl font-bold">{link.label}</span>
                    <span className="font-mono text-xs opacity-70">0{index + 1}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex flex-col gap-3 border-t border-outline-variant/20 pt-5">
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-secondary-container px-4 py-3 font-semibold text-white transition-colors hover:bg-primary-container"
              >
                <span>Start your project</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="https://wa.me/2348028634791"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center font-mono text-xs text-on-surface-variant hover:text-primary-accent"
              >
                WhatsApp: +234 802 863 4791
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
