import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  MessageSquare,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import {
  EXPERIENCES,
  Language,
  PROFILE,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
  STACK_CATEGORIES,
  UI_COPY,
} from './data/portfolioData';
import { GuillocheMoireCanvas } from './components/GuillocheMoireCanvas';
import { GuillocheDivider } from './components/GuillocheDivider';
import { ProjectPatternArtwork } from './components/ProjectPatternArtwork';
import { ProjectModal } from './components/ProjectModal';

type ThemeMode = 'dark' | 'light';
type ExperienceFilter = 'all' | 'work' | 'hackathon' | 'education';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-lang');
      if (saved === 'es' || saved === 'en') return saved;
    }
    return 'es';
  });

  const [expFilter, setExpFilter] = useState<ExperienceFilter>('all');
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem('portfolio-lang', lang);
  }, [lang]);

  const t = UI_COPY[lang];

  const filteredExperiences = useMemo(() => {
    if (expFilter === 'all') return EXPERIENCES;
    return EXPERIENCES.filter((item) => item.kind === expFilter);
  }, [expFilter]);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'all') return PROJECTS;
    return PROJECTS.filter((item) => item.category === projectFilter);
  }, [projectFilter]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const buttonPrimaryStyle = {
    backgroundColor: 'var(--brand-green)',
    color: theme === 'dark' ? '#030B05' : '#FFFFFF',
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] relative">
      {/* Subtle geometric Moiré background aura (pure geometry, zero text watermarks) */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.12] dark:opacity-[0.075]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'repeating-radial-gradient(circle at 82% 14%, var(--brand-green) 0, var(--brand-green) 1.15px, transparent 1.15px, transparent 18px), repeating-radial-gradient(circle at 80% 16%, var(--brand-accent) 0, var(--brand-accent) 1.15px, transparent 1.15px, transparent 21px)',
        }}
      />

      {/* Sticky 3-Zone Header Contract */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-green)]"
          >
            {PROFILE.shortBrand}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--text-muted)]"
            aria-label={lang === 'es' ? 'Navegación principal' : 'Primary navigation'}
          >
            <a
              href="#about"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 decoration-[var(--brand-green)] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.about}
            </a>
            <a
              href="#experience"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 decoration-[var(--brand-green)] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.experience}
            </a>
            <a
              href="#stack"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 decoration-[var(--brand-green)] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.stack}
            </a>
            <a
              href="#projects"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 decoration-[var(--brand-green)] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.projects}
            </a>
            <a
              href="#contact"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 decoration-[var(--brand-green)] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.contact}
            </a>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PROFILE.cvPdfUrl}
              download="CV-Laura-Garcia-Angel-2026.pdf"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-green)]"
              style={buttonPrimaryStyle}
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.nav.downloadCv}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 space-y-4">
            <nav className="flex flex-col gap-3 text-sm font-medium">
              {[
                { href: '#about', label: t.nav.about },
                { href: '#experience', label: t.nav.experience },
                { href: '#stack', label: t.nav.stack },
                { href: '#projects', label: t.nav.projects },
                { href: '#contact', label: t.nav.contact },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 text-[var(--text-primary)] hover:text-[var(--brand-green)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 p-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                {(['es', 'en'] as Language[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                      lang === code
                        ? 'bg-[var(--brand-green)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                    style={
                      lang === code
                        ? { color: theme === 'dark' ? '#030B05' : '#FFFFFF' }
                        : undefined
                    }
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5" />
                    <span>{t.controls.themeLight}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5" />
                    <span>{t.controls.themeDark}</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={PROFILE.cvPdfUrl}
              download="CV-Laura-Garcia-Angel-2026.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-semibold"
              style={buttonPrimaryStyle}
            >
              <Download className="w-4 h-4" />
              <span>{t.nav.downloadCv}</span>
            </a>
          </div>
        )}
      </header>

      <main id="top" className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Hero Workspace Controls: Bilingual ES/EN + Light/Dark Switcher */}
        <div className="pt-6 pb-2 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-mono-tabular text-[var(--text-muted)]">
            {t.hero.location}
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            {t.hero.traits}
          </p>

          <div className="flex items-center gap-3">
            {/* Language Segmented Control */}
            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              role="group"
              aria-label={t.controls.languageLabel}
            >
              {(['es', 'en'] as Language[]).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-green)] ${
                      active
                        ? 'bg-[var(--brand-green)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                    style={
                      active
                        ? { color: theme === 'dark' ? '#030B05' : '#FFFFFF' }
                        : undefined
                    }
                  >
                    {code.toUpperCase()}
                  </button>
                );
              })}
            </div>

            {/* Theme Segmented Control */}
            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              role="group"
              aria-label={theme === 'dark' ? t.controls.switchToLight : t.controls.switchToDark}
            >
              <button
                type="button"
                onClick={() => setTheme('light')}
                aria-pressed={theme === 'light'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-green)] ${
                  theme === 'light'
                    ? 'bg-[var(--brand-green)] text-white'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>{t.controls.themeLight}</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-green)] ${
                  theme === 'dark'
                    ? 'bg-[var(--brand-green)] text-[#030B05]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>{t.controls.themeDark}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Hero Split */}
        <section className="pt-8 pb-12 lg:pt-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Typographic Hierarchy */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8"
            >
              <div className="space-y-5">
                <p className="text-sm font-medium text-[var(--brand-green)]">
                  {t.hero.kicker}
                </p>

                <div className="space-y-3">
                  <h1
                    className="font-bold tracking-tight text-[var(--text-primary)] leading-[1.06]"
                    style={{ fontSize: 'clamp(2.5rem, 4.4vw, 4rem)' }}
                  >
                    {PROFILE.name}
                  </h1>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)] leading-snug">
                    {t.hero.role}{' '}
                    <span className="font-normal text-[var(--text-muted)]">
                      — {t.hero.subtitle}
                    </span>
                  </p>
                </div>

                <p className="text-base sm:text-lg leading-relaxed text-[var(--text-muted)] max-w-[56ch]">
                  {t.hero.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={PROFILE.cvPdfUrl}
                  download="CV-Laura-Garcia-Angel-2026.pdf"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-green)]"
                  style={buttonPrimaryStyle}
                >
                  <Download className="w-4 h-4" />
                  <span>{t.hero.primaryCta}</span>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--brand-green)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-green)]"
                >
                  <Linkedin className="w-4 h-4 text-[var(--brand-green)]" />
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)]" />
                </a>
              </div>
            </motion.div>

            {/* Right Column: Interactive Guilloché & Moiré Artwork */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <GuillocheMoireCanvas theme={theme} lang={lang} />
            </motion.div>
          </div>

          {/* Full-width Highlights Strip directly below Hero Split */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[var(--border-hairline)] rounded-xl bg-[var(--bg-surface)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)]">
            {t.hero.highlights.map((item, idx) => (
              <div key={idx} className="p-5 space-y-1">
                <p className="font-display text-lg font-bold tabular-nums text-[var(--text-primary)]">
                  {item.value}
                </p>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <GuillocheDivider />

        {/* Section 01: Sobre mí / About */}
        <section id="about" className="py-16 lg:py-20 scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-mono-tabular text-[var(--brand-green)]">
                  {t.about.index}
                </p>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                  {t.about.title}
                </h2>
              </div>

              {/* Clean architectural pull-quote without thick left accent bar */}
              <blockquote className="p-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm sm:text-base leading-relaxed text-[var(--text-primary)]">
                “{t.about.quote}”
              </blockquote>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4 text-base leading-[1.7] text-[var(--text-muted)] max-w-[68ch]">
                {t.about.paragraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? 'text-[var(--text-primary)]' : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Trajectory Row */}
              <div className="pt-6 border-t border-[var(--border-hairline)] space-y-2.5">
                <p className="text-xs font-mono-tabular text-[var(--text-muted)]">
                  {t.about.trajectoryLabel}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-[var(--text-primary)]">
                  {t.about.trajectorySteps.map((step, i) => (
                    <span key={step} className="inline-flex items-center gap-3">
                      <span>{step}</span>
                      {i < t.about.trajectorySteps.length - 1 && (
                        <span className="text-[var(--brand-accent)]" aria-hidden="true">
                          →
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <GuillocheDivider />

        {/* Section 02: Experiencia y Formación */}
        <section id="experience" className="py-16 lg:py-20 scroll-mt-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-mono-tabular text-[var(--brand-green)]">
                {t.experience.index}
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                {t.experience.title}
              </h2>
            </div>

            {/* Functional Filter Segmented Control */}
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] self-start"
              role="group"
              aria-label={t.experience.index}
            >
              {(['all', 'work', 'hackathon', 'education'] as ExperienceFilter[]).map((key) => {
                const active = expFilter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setExpFilter(key)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-green)] ${
                      active
                        ? 'bg-[var(--brand-green)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                    style={
                      active
                        ? { color: theme === 'dark' ? '#030B05' : '#FFFFFF' }
                        : undefined
                    }
                  >
                    {t.experience.filters[key]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            {filteredExperiences.map((item) => (
              <article
                key={item.id}
                className="p-6 sm:p-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-colors duration-200 hover:border-[var(--border-strong)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left metadata column */}
                  <div className="lg:col-span-4 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono-tabular text-[var(--text-muted)]">
                      <span>{item.period[lang]}</span>
                      {item.badge && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[var(--brand-accent)] font-semibold">
                            {item.badge[lang]}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                      {item.title[lang]}
                    </h3>
                    <p className="text-sm font-medium text-[var(--brand-green)]">
                      {item.organization}
                    </p>
                  </div>

                  {/* Right details column */}
                  <div className="lg:col-span-8 space-y-4">
                    <ul className="space-y-3">
                      {item.highlights.map((hl, idx) => (
                        <li
                          key={idx}
                          className="text-sm sm:text-base leading-relaxed text-[var(--text-muted)]"
                        >
                          <strong className="font-semibold text-[var(--text-primary)]">
                            {hl.label[lang]}:{' '}
                          </strong>
                          <span>{hl.text[lang]}</span>
                        </li>
                      ))}
                    </ul>

                    {item.tools && (
                      <p className="pt-3 border-t border-[var(--border-hairline)] text-xs font-mono-tabular text-[var(--text-muted)]">
                        {item.tools.join(' · ')}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <GuillocheDivider />

        {/* Section 03: Stack técnico */}
        <section id="stack" className="py-16 lg:py-20 scroll-mt-20 space-y-10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono-tabular text-[var(--brand-green)]">
              {t.stack.index}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
              {t.stack.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STACK_CATEGORIES.map((category, idx) => (
              <div
                key={category.id}
                className="p-6 sm:p-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-4"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">
                      {category.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                      {category.subtitle[lang]}
                    </p>
                  </div>
                  <span className="text-xs font-mono-tabular text-[var(--brand-accent)] shrink-0">
                    0{idx + 1}
                  </span>
                </div>

                {/* Unboxed clean typographic grid (Zero-pill discipline) */}
                <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 text-sm font-medium text-[var(--text-primary)]">
                  {category.items.map((tech) => (
                    <li key={tech} className="flex items-center gap-2">
                      <span
                        className="w-1.5 h-1.5 rotate-45 shrink-0 bg-[var(--brand-green)]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <GuillocheDivider />

        {/* Section 04: Proyectos destacados */}
        <section id="projects" className="py-16 lg:py-20 scroll-mt-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-mono-tabular text-[var(--brand-green)]">
                {t.projects.index}
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                {t.projects.title}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-muted)]">
                {t.projects.subtitle}
              </p>
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] self-start"
              role="group"
              aria-label={t.projects.index}
            >
              {(['all', 'fullstack', 'backend', 'frontend'] as ProjectCategory[]).map((cat) => {
                const active = projectFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProjectFilter(cat)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-green)] ${
                      active
                        ? 'bg-[var(--brand-green)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                    style={
                      active
                        ? { color: theme === 'dark' ? '#030B05' : '#FFFFFF' }
                        : undefined
                    }
                  >
                    {t.projects.filters[cat]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bento Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const spanWide =
                project.featuredWide &&
                (projectFilter === 'all' || projectFilter === 'fullstack');

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className={`group text-left rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden transition-all duration-200 hover:border-[var(--brand-green)] flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-green)] ${
                    spanWide ? 'md:col-span-2' : ''
                  }`}
                >
                  {/* Bespoke Guilloché/Moiré Card Header Visual */}
                  <div className="relative h-44 w-full border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] overflow-hidden">
                    <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
                      <ProjectPatternArtwork projectId={project.id} />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5 w-full">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono-tabular text-[var(--text-muted)]">
                        <span>{project.role[lang]}</span>
                        {project.award && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[var(--brand-accent)] font-semibold">
                              {project.award[lang]}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-green)] transition-colors">
                        {project.name}
                      </h3>

                      <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                        {project.shortDescription[lang]}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-4">
                      <span className="text-xs font-mono-tabular text-[var(--text-muted)] truncate">
                        {project.tags.join(' · ')}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-green)] whitespace-nowrap shrink-0">
                        <span>{t.projects.viewDetail}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--brand-green)] transition-colors"
            >
              <Github className="w-4 h-4 text-[var(--brand-green)]" />
              <span>{t.projects.moreOnGithub}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </section>

        <GuillocheDivider />

        {/* Section 05: Contacto */}
        <section id="contact" className="py-16 lg:py-24 scroll-mt-20">
          <div className="p-6 sm:p-10 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono-tabular text-[var(--brand-green)]">
                {t.contact.index}
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                {t.contact.title}
              </h2>
              <p className="text-base leading-relaxed text-[var(--text-muted)]">
                {t.contact.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Email Card with Copy + Mailto */}
              <div className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>Email</span>
                    <Mail className="w-4 h-4 text-[var(--brand-green)]" />
                  </div>
                  <p className="text-sm font-semibold text-[var(--text-primary)] break-all">
                    {PROFILE.email}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-green)]"
                    style={buttonPrimaryStyle}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{t.contact.emailCopied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.contact.emailAction}</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label={t.contact.sendEmail}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--brand-green)] transition-colors shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--brand-green)] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>LinkedIn</span>
                    <Linkedin className="w-4 h-4 text-[var(--brand-green)]" />
                  </div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {t.contact.linkedinLabel}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-green)]">
                  <span>/in/laura-garcía-ángel</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>

              {/* GitHub */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--brand-green)] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>GitHub</span>
                    <Github className="w-4 h-4 text-[var(--brand-green)]" />
                  </div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {t.contact.githubLabel}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-green)]">
                  <span>@LauraGarciaAngel</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>

              {/* WhatsApp */}
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--brand-accent)] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>WhatsApp</span>
                    <MessageSquare className="w-4 h-4 text-[var(--brand-accent)]" />
                  </div>
                  <p className="text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                    {PROFILE.phoneDisplay}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-accent)]">
                  <span>{t.contact.whatsappLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Quiet Footer */}
      <footer className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/60">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-[var(--text-primary)]">{PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.location}</span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.rights}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="hover:text-[var(--text-primary)] transition-colors cursor-pointer font-mono-tabular"
            >
              {lang === 'es' ? 'English (EN)' : 'Español (ES)'}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? t.controls.switchToLight : t.controls.switchToDark}
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Desktop Quick Switcher for mid-page access */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-30 items-center gap-1.5 p-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 backdrop-blur-md shadow-lg">
        <button
          type="button"
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          aria-label={t.controls.languageLabel}
          className="px-2.5 py-1.5 text-xs font-mono-tabular font-semibold rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-surface-alt)] transition-colors cursor-pointer"
        >
          {lang.toUpperCase()}
        </button>
        <span className="h-4 w-px bg-[var(--border-hairline)]" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={theme === 'dark' ? t.controls.switchToLight : t.controls.switchToDark}
          className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-surface-alt)] transition-colors cursor-pointer"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      {/* Interactive Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        theme={theme}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
