import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { Language, ProjectItem, UI_COPY } from '../data/portfolioData';
import { ProjectPatternArtwork } from './ProjectPatternArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  theme: 'dark' | 'light';
  onClose: () => void;
}

export function ProjectModal({ project, lang, theme, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const t = UI_COPY[lang].projects.modal;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Pattern Banner */}
        <div className="relative h-40 sm:h-48 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] overflow-hidden">
          <ProjectPatternArtwork projectId={project.id} />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] hover:border-[var(--brand-green)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-green)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <header className="space-y-2 border-b border-[var(--border-hairline)] pb-6">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono-tabular text-[var(--text-muted)]">
              <span>{project.role[lang]}</span>
              {project.award && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--brand-accent)] font-medium">
                    {project.award[lang]}
                  </span>
                </>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]"
            >
              {project.name} — {project.subtitle[lang]}
            </h3>
          </header>

          {/* Summary */}
          <section className="space-y-2">
            <h4 className="text-sm font-semibold text-[var(--brand-green)]">
              {t.summary}
            </h4>
            <p className="text-base leading-relaxed text-[var(--text-primary)]">
              {project.summary[lang]}
            </p>
          </section>

          {/* Problem */}
          {project.problem && (
            <section className="space-y-2">
              <h4 className="text-sm font-semibold text-[var(--brand-green)]">
                {t.problem}
              </h4>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
                {project.problem[lang]}
              </p>
            </section>
          )}

          {/* Features & Technical Decisions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <section className="space-y-3">
              <h4 className="text-sm font-semibold text-[var(--brand-green)]">
                {t.whatItDoes}
              </h4>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.features[lang].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-xs shrink-0 bg-[var(--brand-green)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h4 className="text-sm font-semibold text-[var(--brand-green)]">
                {t.technicalDecisions}
              </h4>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.technicalDecisions[lang].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-xs shrink-0 bg-[var(--brand-accent)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Contribution, Limitation & Team */}
          {(project.myContribution || project.limitation || project.team) && (
            <div className="space-y-4 pt-4 border-t border-[var(--border-hairline)]">
              {project.myContribution && (
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold text-[var(--text-primary)]">
                    {t.contribution}
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {project.myContribution[lang]}
                  </p>
                </div>
              )}

              {project.limitation && (
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold text-[var(--text-primary)]">
                    {t.limitation}
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {project.limitation[lang]}
                  </p>
                </div>
              )}

              {project.team && (
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold text-[var(--text-primary)]">
                    {t.team}
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {project.team}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Stack & Footer CTA */}
          <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-[var(--border-hairline)]">
            <div className="space-y-1">
              <span className="block text-xs text-[var(--text-muted)]">{t.stack}</span>
              <p className="text-xs font-mono-tabular text-[var(--text-primary)]">
                {project.stack.join(' · ')}
              </p>
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-green)]"
              style={{
                backgroundColor: 'var(--brand-green)',
                color: theme === 'dark' ? '#030B05' : '#FFFFFF',
              }}
            >
              <span>{t.viewGithub}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </footer>
        </div>
      </div>
    </div>
  );
}
