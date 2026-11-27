import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lock,
  Mail,
  MessageCircle,
  Plus,
  Send,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import {
  CASE_STUDIES,
  CaseStudy,
  CREDENTIAL_STATS,
  FAQ_ITEMS,
  MARQUEE_ROW_1,
  MARQUEE_ROW_2,
  PROCESS_PHASES,
  SERVICES,
  STUDIO_LOGO,
} from './data/studioData';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Header } from './components/Header';
import { HeroCanvas } from './components/HeroCanvas';
import { PrivacyModal } from './components/PrivacyModal';
import { SafeImage } from './components/SafeImage';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  const [activeSection, setActiveSection] = useState('hero');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(SERVICES[0].id);
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // Live clocks
  const [clocks, setClocks] = useState({ lagos: '14:00', local: '--:--' });

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('web');
  const [budget, setBudget] = useState('Below $500');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Sync reduced motion class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
  }, [reducedMotion]);

  // Update live Lagos (WAT) & local clocks
  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      const lagos = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Lagos',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(now);
      const local = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(now);
      setClocks({ lagos, local });
    };
    updateClocks();
    const timer = window.setInterval(updateClocks, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll spy for active nav section
  useEffect(() => {
    const sectionIds = ['hero', 'work', 'services', 'process', 'about', 'faq', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleRequestProjectFromContext = (serviceValue: string, prefillNote: string) => {
    setSelectedCaseStudy(null);
    setService(serviceValue);
    setMessage(prefillNote);
    setFormSubmitted(false);
    setFormError('');
    scrollToSection('contact');
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setFormError('Please enter your name or company.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setFormError('Please include a brief project scope (at least 10 characters).');
      return;
    }

    setFormError('');
    setFormSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setFormSubmitted(false);
    setFormError('');
  };

  const whatsappSummaryUrl = `https://wa.me/2348028634791?text=${encodeURIComponent(
    `Hi Emmanuel, I'm ${name || 'a founder'} (${email || 'no email'}). Service: ${service}, Budget: ${budget}. Scope: ${message}`
  )}`;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-surface-lowest text-on-surface transition-colors duration-200">
      {/* Ambient Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(146,19,30,0.16)_0%,transparent_50%),radial-gradient(circle_at_bottom_left,rgba(146,19,30,0.1)_0%,transparent_42%)]"
      />

      <Header
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigate={scrollToSection}
      />

      <main className="relative z-10 w-full bg-transparent pt-20">
        {/* 01. INTERACTIVE HERO SECTION */}
        <section
          id="hero"
          className="relative flex min-h-[calc(100vh-5rem)] w-full select-none flex-col justify-between overflow-hidden px-4 pb-8 lg:px-12"
        >
          <HeroCanvas reducedMotion={reducedMotion} isDark={isDark} />

          {/* Ambient Crimson Flare Layers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 -right-40 h-[560px] w-[560px] rounded-full bg-secondary-container/20 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-10 h-[480px] w-[480px] rounded-full bg-primary-container/10 blur-[120px]"
          />

          {/* Top Dispatch & Live Clocks */}
          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 pt-4 font-mono text-xs">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <span className="uppercase tracking-widest">[ STUDIO DISPATCH 2025 ]</span>
            </div>

            <div className="flex items-center gap-5 tabular-nums text-on-surface-variant">
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-primary-accent" aria-hidden="true" />
                <span>
                  LAGOS (WAT):{' '}
                  <strong className="font-semibold text-on-surface">{clocks.lagos}</strong>
                </span>
              </div>
              <div className="hidden items-center gap-1.5 sm:flex">
                <span>
                  LOCAL:{' '}
                  <strong className="font-semibold text-on-surface">{clocks.local}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Massive Typographic Core */}
          <div className="relative z-10 mx-auto my-auto w-full max-w-7xl py-8 lg:py-4">
            <h1 className="flex flex-col leading-[0.88] tracking-tighter [text-wrap:balance]">
              <span className="font-display text-[clamp(48px,9vw,124px)] font-extrabold text-on-surface transition-transform duration-300 hover:translate-x-2">
                BUILT TO
              </span>
              <span
                className="font-display text-[clamp(48px,9vw,124px)] font-extrabold text-transparent transition-transform duration-300 hover:translate-x-3"
                style={{ WebkitTextStroke: '1.5px var(--hero-stroke)' }}
              >
                WIN
              </span>
              <span className="font-display text-[clamp(48px,9vw,124px)] font-extrabold text-primary-accent drop-shadow-[0_0_40px_rgba(255,83,91,0.35)] transition-transform duration-300 hover:translate-x-2">
                CLIENTS
              </span>
              <span className="font-display text-[clamp(48px,9vw,124px)] font-extrabold text-on-surface transition-transform duration-300 hover:translate-x-3">
                THAT STAY.
              </span>
            </h1>
          </div>

          {/* Hero Bottom Bar */}
          <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="flex flex-col gap-2.5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-on-surface-variant">
                <span className="font-semibold uppercase tracking-wider text-on-surface">
                  Open to enquiries
                </span>
                <span aria-hidden="true">·</span>
                <span className="uppercase tracking-wider">Response &lt; 2 hrs</span>
              </div>
              <p className="max-w-xl font-display text-2xl font-medium text-on-surface">
                Hi, I&apos;m Emmanuel. Tell me what you want to build.
              </p>
              <p className="max-w-lg text-[15px] leading-relaxed text-on-surface-variant">
                Creative thinking, digital craft and visual storytelling for ambitious brands.
                Founder-led by Emmanuel Oluyemi. Based in Nigeria, working worldwide.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-start gap-3 lg:col-span-6 lg:justify-end">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-secondary-container px-6 py-3 text-[15px] font-semibold text-white shadow-xl shadow-secondary-container/30 transition-all hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent"
              >
                <span>Start your project</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="https://wa.me/2348028634791"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-outline-variant/30 bg-surface-high/70 px-5 py-3 text-[15px] font-medium text-on-surface transition-colors hover:bg-surface-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent"
              >
                <MessageCircle className="h-4 w-4 text-primary-accent" aria-hidden="true" />
                <span>WhatsApp Quick Talk</span>
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('who-we-are')}
                aria-label="Scroll to introduction"
                className="ml-3 hidden flex-col items-center gap-1.5 text-on-surface-variant transition-colors hover:text-on-surface xl:flex"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest [writing-mode:vertical-rl]">
                  SCROLL
                </span>
                <span className="relative h-12 w-px overflow-hidden bg-surface-highest">
                  <span className="absolute top-0 h-1/2 w-full bg-primary-accent" />
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* 02. INTRO STATEMENT SECTION */}
        <section
          id="who-we-are"
          className="relative w-full bg-surface-lowest px-4 py-16 lg:px-12 lg:py-24"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-8">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-primary-accent">
              <span>[ 01 / WHO WE ARE ]</span>
              <span className="h-px w-12 bg-primary-accent/40" />
            </div>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <h2 className="font-display text-3xl font-bold tracking-tight text-on-surface [text-wrap:balance] sm:text-4xl lg:col-span-8 lg:text-[42px] lg:leading-[1.15]">
                An independent creative and digital studio bridging high-precision engineering with
                cinematic storytelling.
              </h2>

              <div className="flex flex-col gap-5 text-base leading-relaxed text-on-surface-variant sm:text-lg lg:col-span-4">
                <p>
                  Digit Studio crafts websites, identity systems, and motion sequences that
                  don&apos;t just look distinguished—they convert attention into enterprise
                  valuation.
                </p>
                <div className="flex flex-col gap-1.5 rounded-xl border border-outline-variant/25 bg-surface-low p-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary-accent">
                    OPERATING MODEL
                  </span>
                  <p className="text-[13px] leading-relaxed text-on-surface">
                    Direct access to Emmanuel with remote-first agility and dedicated senior
                    creative partners across the UK and US. No agency bloating. No telephone game.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03. CREATIVE & DIGITAL INDEX (ACCORDION) */}
        <section
          id="services"
          className="relative w-full bg-surface-low px-4 py-16 lg:px-12 lg:py-24"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs uppercase tracking-widest text-primary-accent">
                  [ 02 / CAPABILITIES &amp; CRAFT ]
                </span>
                <h2 className="font-display text-3xl font-bold tracking-tight text-on-surface sm:text-5xl">
                  Creative &amp; Digital Index
                </h2>
              </div>
              <p className="max-w-sm text-sm text-on-surface-variant">
                Select an execution vertical to preview scope, deliverables, and production
                frameworks.
              </p>
            </div>

            <div className="mt-2 flex flex-col gap-3">
              {SERVICES.map((item) => {
                const isExpanded = expandedServiceId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-outline-variant/20 bg-surface-base transition-colors hover:bg-surface-high"
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedServiceId((prev) => (prev === item.id ? null : item.id))
                      }
                      className="flex w-full flex-col justify-between gap-3 p-5 text-left md:flex-row md:items-center lg:p-7"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-semibold tabular-nums text-primary-accent">
                          {item.number}
                        </span>
                        <h3 className="font-display text-xl font-bold text-on-surface sm:text-3xl">
                          {item.title}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between gap-4 md:justify-end">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                          {item.subtitle}
                        </span>
                        <ChevronDown
                          className={`h-6 w-6 shrink-0 text-on-surface-variant transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-primary-accent' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="grid grid-cols-1 gap-6 border-t border-outline-variant/20 px-5 pt-5 pb-6 lg:grid-cols-12 lg:px-7 lg:pb-7">
                        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
                          <div className="flex flex-col gap-4">
                            <p className="text-[15px] leading-relaxed text-on-surface-variant">
                              {item.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {item.deliverables.map((del) => (
                                <span
                                  key={del}
                                  className="rounded bg-surface-highest px-2.5 py-1 font-mono text-xs text-on-surface-variant"
                                >
                                  {del}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() =>
                                handleRequestProjectFromContext(
                                  item.formValue,
                                  `We'd like to scope a ${item.title} engagement.`
                                )
                              }
                              className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary-accent hover:underline"
                            >
                              <span>Scope this vertical</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="relative h-48 overflow-hidden rounded-lg lg:col-span-5 lg:h-52">
                          <SafeImage
                            src={item.image}
                            alt={item.imageAlt}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 04. SELECTED WORK (COLOUR-FLOOD CASE SHOWCASES) */}
        <section
          id="work"
          className="relative w-full bg-surface-lowest px-4 py-16 lg:px-12 lg:py-24"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-12">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs uppercase tracking-widest text-primary-accent">
                  [ 03 / PORTFOLIO DIRECTORY ]
                </span>
                <h2 className="font-display text-3xl font-bold tracking-tight text-on-surface sm:text-5xl">
                  Selected Work
                </h2>
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-on-surface-variant">
                03 Curated Case Studies
              </span>
            </div>

            {CASE_STUDIES.map((cs) => {
              const isCrimson = cs.variant === 'crimson';
              const isInverse = cs.variant === 'inverse';

              const cardClasses = isCrimson
                ? 'bg-secondary-container text-white'
                : isInverse
                  ? 'bg-inverse-surface text-inverse-on-surface'
                  : 'bg-surface-base text-on-surface border border-outline-variant/25';

              const descClasses = isCrimson
                ? 'text-secondary-fixed-dim'
                : isInverse
                  ? 'text-inverse-on-surface/80'
                  : 'text-on-surface-variant';

              const tagClasses = isCrimson
                ? 'bg-black/25 text-white'
                : isInverse
                  ? 'bg-inverse-on-surface/10 text-inverse-on-surface'
                  : 'bg-surface-high text-on-surface-variant';

              const ctaClasses = isCrimson
                ? 'bg-white text-on-secondary-fixed hover:bg-secondary-fixed'
                : isInverse
                  ? 'bg-secondary-container text-white hover:bg-primary-container'
                  : 'bg-surface-highest text-on-surface hover:bg-secondary-container hover:text-white';

              const imageLeft = isInverse;

              return (
                <article
                  key={cs.id}
                  className={`group relative w-full overflow-hidden rounded-2xl p-6 shadow-2xl lg:p-12 ${cardClasses}`}
                >
                  {isCrimson && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 -right-20 h-96 w-96 rounded-full bg-primary-container/30 blur-[90px]"
                    />
                  )}

                  <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                    <div
                      className={`flex flex-col gap-5 lg:col-span-6 ${
                        imageLeft ? 'order-1 lg:order-2' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        {cs.isProtected && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span className="font-semibold uppercase tracking-wider">
                          {cs.kicker}
                        </span>
                        <span className="opacity-75">{cs.yearOrStatus}</span>
                      </div>

                      <h3 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                        {cs.title}
                      </h3>

                      <p className={`max-w-md text-base leading-relaxed sm:text-lg ${descClasses}`}>
                        {cs.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {cs.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded px-2.5 py-1 font-mono text-xs ${tagClasses}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => setSelectedCaseStudy(cs)}
                          className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold shadow-lg transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent ${ctaClasses}`}
                        >
                          <span>{cs.ctaLabel}</span>
                          {cs.variant === 'obsidian' ? (
                            <ArrowRight className="h-4 w-4" />
                          ) : (
                            <ArrowUpRight className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div
                      className={`relative h-72 overflow-hidden rounded-xl shadow-2xl sm:h-80 lg:col-span-6 lg:h-96 ${
                        imageLeft ? 'order-2 lg:order-1' : ''
                      }`}
                    >
                      <SafeImage
                        src={cs.image}
                        alt={cs.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 05. FOUNDER & HUMAN CORE */}
        <section
          id="about"
          className="relative w-full bg-surface-low px-4 py-16 lg:px-12 lg:py-24"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-8">
            <div className="font-mono text-xs uppercase tracking-widest text-primary-accent">
              <span>[ 04 / FOUNDER &amp; HUMAN CORE ]</span>
            </div>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="group relative lg:col-span-5">
                <div className="flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-2xl border border-outline-variant/25 bg-[#faf8f5] p-8 shadow-2xl">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-[#574948]">
                    <span>DIGIT STUDIO</span>
                    <span>MONOLITH MARK</span>
                  </div>
                  <div className="my-auto flex items-center justify-center py-6">
                    <SafeImage
                      src={STUDIO_LOGO}
                      alt="Digit Studio official DS monogram logo"
                      className="max-h-56 w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-[#181515]/10 pt-4 font-mono text-[11px] uppercase tracking-wider text-[#574948]">
                    <span>FOUNDER-LED PRACTICE</span>
                    <span>LAGOS · GLOBAL</span>
                  </div>
                </div>
                <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-outline-variant/30 bg-surface-high/95 px-3.5 py-2 shadow-lg backdrop-blur-md sm:absolute sm:-right-3 sm:-bottom-4 sm:mt-0">
                  <Clock className="h-3.5 w-3.5 text-primary-accent" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold text-on-surface">
                    Active in Lagos, WAT
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-5 lg:col-span-7 lg:pl-6">
                <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant">
                  Founder &amp; Creative Technologist
                </span>
                <h2 className="font-display text-3xl font-bold tracking-tight text-on-surface sm:text-5xl">
                  Emmanuel Oluyemi
                </h2>
                <p className="text-lg font-medium leading-relaxed text-on-surface">
                  &ldquo;Clients don&apos;t hire agencies for layers of account executives. They
                  hire for taste, velocity, and direct technical execution.&rdquo;
                </p>
                <div className="flex flex-col gap-3 text-[15px] leading-relaxed text-on-surface-variant">
                  <p>
                    I lead every project personally at Digit Studio. When we build, you speak
                    directly with the mind translating your product vision into code and imagery.
                    We pull from a tight network of specialized creative directors, 3D animators,
                    and engineers based across the UK and US when enterprise scale is required.
                  </p>
                  <p className="font-medium text-on-surface">
                    Direct access. Zero middle managers. Rapid execution cycles.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="https://wa.me/2348028634791"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-surface-highest px-4 py-2.5 font-mono text-xs text-on-surface transition-colors hover:bg-secondary-container hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 text-primary-accent" aria-hidden="true" />
                    <span>WhatsApp: +2348028634791</span>
                  </a>
                  <a
                    href="mailto:oluyemiemmanuel21@gmail.com"
                    className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-surface-highest px-4 py-2.5 font-mono text-xs text-on-surface transition-colors hover:bg-secondary-container hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-primary-accent" aria-hidden="true" />
                    <span>oluyemiemmanuel21@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06. PROOF & REAL STATS */}
        <section className="relative w-full bg-surface-lowest px-4 py-16 lg:px-12 lg:py-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-8">
            <div className="font-mono text-xs uppercase tracking-widest text-primary-accent">
              <span>[ 05 / VERIFIED CREDENTIALS ]</span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CREDENTIAL_STATS.map((stat) => (
                <div
                  key={stat.title}
                  className="flex flex-col gap-2 rounded-2xl border border-outline-variant/20 bg-surface-base p-6 transition-colors hover:bg-surface-high"
                >
                  <span
                    className={`font-display text-5xl font-extrabold leading-tight tabular-nums ${
                      stat.highlight ? 'text-primary-accent' : 'text-on-surface'
                    }`}
                  >
                    {stat.value}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-on-surface">
                    {stat.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-on-surface-variant">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07. TOOLS MARQUEE (DUAL ROW FLOWING STREAM) */}
        <section
          aria-label="Studio technology stack"
          className="marquee-container relative w-full select-none overflow-hidden bg-surface-lowest py-10"
        >
          <div className="flex flex-col gap-3">
            <div className="animate-marquee flex w-max gap-3 whitespace-nowrap">
              {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((tool, idx) => (
                <span
                  key={`r1-${idx}`}
                  className="rounded-full border border-outline-variant/20 bg-surface-base px-5 py-2 font-mono text-xs uppercase text-on-surface"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="animate-marquee-reverse flex w-max gap-3 whitespace-nowrap">
              {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((tool, idx) => (
                <span
                  key={`r2-${idx}`}
                  className="rounded-full border border-outline-variant/20 bg-surface-base px-5 py-2 font-mono text-xs uppercase text-primary-accent"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 08. CRAFT IN MOTION CONTRAST BAND */}
        <section className="relative w-full overflow-hidden bg-primary-container px-4 py-16 text-white lg:px-12 lg:py-24">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-white/85">
              [ CINEMATIC VELOCITY ]
            </span>
            <h2 className="max-w-5xl font-display text-[clamp(32px,6.2vw,84px)] font-extrabold leading-[0.95] uppercase tracking-tight text-white [text-wrap:balance]">
              CRAFT IN MOTION — MOTION THAT FEELS ALIVE
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              Static designs are dead. We introduce physics, depth, and kinetic rhythm to elevate
              human interaction with your product.
            </p>
          </div>
        </section>

        {/* 09. HOW PROJECTS MOVE (PROCESS) */}
        <section
          id="process"
          className="relative w-full bg-surface-low px-4 py-16 lg:px-12 lg:py-24"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-12">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs uppercase tracking-widest text-primary-accent">
                  [ 06 / METHODOLOGY ]
                </span>
                <h2 className="font-display text-3xl font-bold tracking-tight text-on-surface sm:text-5xl">
                  How Projects Move
                </h2>
              </div>
              <p className="max-w-sm text-sm text-on-surface-variant">
                A predictable 6-phase engineering track delivering uncompromising craft without
                friction.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {PROCESS_PHASES.map((phase) => (
                <div
                  key={phase.number}
                  className="flex flex-col gap-3 rounded-2xl border border-outline-variant/20 bg-surface-base p-7 transition-colors hover:bg-surface-high"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-lg font-bold tabular-nums text-primary-accent">
                      {phase.number}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                      {phase.phaseLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-on-surface">{phase.title}</h3>
                  <p className="text-[13px] leading-relaxed text-on-surface-variant">
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. FAQ ACCORDION */}
        <section
          id="faq"
          className="relative w-full bg-surface-lowest px-4 py-16 lg:px-12 lg:py-24"
        >
          <div className="mx-auto flex max-w-4xl flex-col gap-8">
            <div className="flex flex-col items-center gap-1.5 text-center">
              <span className="font-mono text-xs uppercase tracking-widest text-primary-accent">
                [ 07 / CLARITY ]
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-on-surface sm:text-5xl">
                Frequently Answered
              </h2>
            </div>

            <div className="mt-2 flex flex-col gap-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = expandedFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-outline-variant/20 bg-surface-base transition-colors hover:bg-surface-high"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpandedFaqId((prev) => (prev === item.id ? null : item.id))}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <h3 className="font-display text-lg font-semibold text-on-surface sm:text-xl">
                        {item.question}
                      </h3>
                      <Plus
                        className={`h-5 w-5 shrink-0 text-primary-accent transition-transform duration-200 ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-outline-variant/15 px-5 pt-4 pb-5 text-[15px] leading-relaxed text-on-surface-variant">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 11. START YOUR PROJECT / CONTACT */}
        <section
          id="contact"
          className="relative w-full bg-surface-low px-4 py-16 lg:px-12 lg:py-24"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-12">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-primary-accent">
                [ 08 / MAKE CONTACT ]
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-on-surface sm:text-5xl">
                Start Your Project
              </h2>
              <p className="max-w-xl text-base text-on-surface-variant sm:text-lg">
                Direct engagement with Emmanuel Oluyemi. Drop a line or initiate a direct chat.
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              {/* Direct Channels Card */}
              <div className="flex flex-col gap-4 lg:col-span-5">
                <div className="flex flex-col gap-4 rounded-2xl border border-outline-variant/20 bg-surface-base p-6 lg:p-7">
                  <h3 className="font-display text-2xl font-semibold text-on-surface">
                    Direct founder channels
                  </h3>
                  <p className="text-[13px] leading-relaxed text-on-surface-variant">
                    For rapid inquiries, WhatsApp is the fastest way to get a reply, voice note,
                    or book a sprint.
                  </p>

                  <a
                    href="https://wa.me/2348028634791"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl bg-secondary-container p-4 text-white shadow-lg transition-colors hover:bg-primary-container"
                  >
                    <div className="flex items-center gap-3">
                      <MessageCircle className="h-6 w-6 text-emerald-300" aria-hidden="true" />
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-widest text-secondary-fixed">
                          WhatsApp Founder Chat
                        </div>
                        <div className="font-display text-xl font-bold tabular-nums text-white">
                          +234 802 863 4791
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </a>

                  <a
                    href="mailto:oluyemiemmanuel21@gmail.com"
                    className="group flex items-center justify-between rounded-xl border border-outline-variant/20 bg-surface-high p-4 transition-colors hover:bg-surface-highest"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <AtSign
                        className="h-6 w-6 shrink-0 text-primary-accent"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] uppercase tracking-widest text-on-surface-variant">
                          Direct Email
                        </div>
                        <div className="truncate text-[15px] font-semibold text-on-surface">
                          oluyemiemmanuel21@gmail.com
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                  </a>

                  <div className="flex items-center gap-2 pt-1 font-mono text-xs text-on-surface-variant">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-primary-accent"
                      aria-hidden="true"
                    />
                    <span>NDA signed upon request. 100% confidential.</span>
                  </div>
                </div>
              </div>

              {/* Project Inquiry Form */}
              <div className="rounded-2xl border border-outline-variant/20 bg-surface-base p-6 lg:col-span-7 lg:p-8">
                {!formSubmitted ? (
                  <form onSubmit={handleFormSubmit} className="flex flex-col gap-5" noValidate>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="name"
                          className="font-mono text-xs uppercase text-on-surface-variant"
                        >
                          Your Name / Company
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Vance"
                          required
                          className="w-full rounded-lg border border-outline-variant/30 bg-surface-lowest px-3.5 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/45 focus:border-primary-accent focus:outline-none focus:ring-1 focus:ring-primary-accent"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="email"
                          className="font-mono text-xs uppercase text-on-surface-variant"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@company.com"
                          required
                          className="w-full rounded-lg border border-outline-variant/30 bg-surface-lowest px-3.5 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/45 focus:border-primary-accent focus:outline-none focus:ring-1 focus:ring-primary-accent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="service"
                          className="font-mono text-xs uppercase text-on-surface-variant"
                        >
                          Primary Service
                        </label>
                        <select
                          id="service"
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full rounded-lg border border-outline-variant/30 bg-surface-lowest px-3.5 py-2.5 text-[15px] text-on-surface focus:border-primary-accent focus:outline-none focus:ring-1 focus:ring-primary-accent"
                        >
                          <option value="web">Web Design &amp; Development</option>
                          <option value="brand">Branding &amp; Graphic Design</option>
                          <option value="video">AI Video &amp; Animation</option>
                          <option value="social">Social Media &amp; Marketing</option>
                          <option value="content">Content Creation</option>
                          <option value="other">Something Else</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="budget"
                          className="font-mono text-xs uppercase text-on-surface-variant"
                        >
                          Anticipated Budget
                        </label>
                        <select
                          id="budget"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full rounded-lg border border-outline-variant/30 bg-surface-lowest px-3.5 py-2.5 text-[15px] text-on-surface focus:border-primary-accent focus:outline-none focus:ring-1 focus:ring-primary-accent"
                        >
                          <option value="Below $500">Below $500</option>
                          <option value="$500 – $1,000">$500 – $1,000</option>
                          <option value="$1,000 – $3,000">$1,000 – $3,000</option>
                          <option value="$3,000 – $7,500">$3,000 – $7,500</option>
                          <option value="$7,500 – $15,000+">$7,500 – $15,000+</option>
                          <option value="Monthly Retainer">Monthly Retainer</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="message"
                        className="font-mono text-xs uppercase text-on-surface-variant"
                      >
                        Project Scope / Brief
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about what you want to achieve, timeline constraints, and reference links..."
                        required
                        className="w-full resize-none rounded-lg border border-outline-variant/30 bg-surface-lowest px-3.5 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/45 focus:border-primary-accent focus:outline-none focus:ring-1 focus:ring-primary-accent"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="font-mono text-xs text-primary-container">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-2 rounded-lg bg-secondary-container px-5 py-3.5 font-display text-lg font-semibold text-white shadow-xl shadow-secondary-container/20 transition-colors hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent"
                    >
                      <span>Transmit Project Inquiry</span>
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </form>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
                    <CheckCircle2 className="h-12 w-12 text-emerald-400" aria-hidden="true" />
                    <h4 className="font-display text-3xl font-bold text-on-surface">
                      Inquiry Received
                    </h4>
                    <p className="max-w-sm text-[15px] leading-relaxed text-on-surface-variant">
                      Emmanuel has received your brief, {name}. You will receive an initial response
                      within &lt; 2 hours.
                    </p>
                    <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={whatsappSummaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-secondary-container px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-container"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send via WhatsApp too</span>
                      </a>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-lg border border-outline-variant/30 px-4 py-2.5 text-sm font-medium text-on-surface-variant transition-colors hover:bg-surface-high hover:text-on-surface"
                      >
                        Send another inquiry
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 w-full overflow-hidden border-t border-outline-variant/20 bg-surface-lowest pt-16 pb-8">
        <div className="mx-auto w-full max-w-7xl px-4 lg:px-12">
          <div className="mb-14 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="flex flex-col gap-3 md:col-span-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary-accent">
                [ 00 / Editorial Desk ]
              </span>
              <p className="max-w-md font-display text-2xl font-semibold text-on-surface">
                Architecture, creative direction &amp; executive digital crafts.
              </p>
              <p className="mt-1 max-w-sm text-[13px] text-on-surface-variant">
                Based in Nigeria (Lagos), working worldwide. Team members in the UK and US.
              </p>
            </div>

            <div className="flex flex-col gap-3 md:col-span-4">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">
                Direct Enquiries
              </span>
              <div className="flex flex-col gap-2 font-mono text-xs">
                <a
                  href="https://wa.me/2348028634791"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-on-surface transition-colors hover:text-primary-accent"
                >
                  <span className="text-primary-accent">&rarr;</span>
                  <span>WhatsApp +2348028634791</span>
                </a>
                <a
                  href="mailto:oluyemiemmanuel21@gmail.com"
                  className="inline-flex items-center gap-2 text-on-surface transition-colors hover:text-primary-accent"
                >
                  <span className="text-primary-accent">&rarr;</span>
                  <span>oluyemiemmanuel21@gmail.com</span>
                </a>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-on-surface transition-colors hover:text-primary-accent"
                >
                  <span className="text-primary-accent">&rarr;</span>
                  <span>LinkedIn / digit-studio</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3 md:col-span-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">
                Recognition
              </span>
              <div className="flex items-center gap-3 rounded-lg border border-outline-variant/30 bg-surface-low p-3.5">
                <BadgeCheck className="h-6 w-6 shrink-0 text-primary-accent" aria-hidden="true" />
                <div>
                  <p className="font-mono text-xs font-semibold text-on-surface">UPWORK 100%</p>
                  <p className="text-[13px] text-on-surface-variant">Top Rated Studio</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-outline-variant/20 py-4 font-mono text-xs text-on-surface-variant sm:flex-row">
            <div>&copy; 2025 DIGIT STUDIO. ALL RIGHTS RESERVED.</div>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="transition-colors hover:text-on-surface"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                aria-pressed={reducedMotion}
                onClick={() => setReducedMotion((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 transition-colors hover:text-on-surface ${
                  reducedMotion ? 'font-semibold text-primary-accent' : ''
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reduced Motion {reducedMotion ? 'On' : 'Off'}</span>
              </button>
            </div>
          </div>

          {/* Architectural Footer Wordmark */}
          <div className="mt-6 w-full select-none overflow-hidden leading-none pointer-events-none">
            <span className="-mb-4 block whitespace-nowrap text-center font-display text-[clamp(48px,11vw,140px)] font-extrabold uppercase tracking-tighter text-surface-high/60 md:-mb-8">
              DIGIT STUDIO
            </span>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onRequestProject={handleRequestProjectFromContext}
      />

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
