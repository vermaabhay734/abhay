import { education } from '../data/education';

export function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-b"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-6 md:grid-cols-12 md:items-center md:gap-8">
          <div className="md:col-span-3">
            <p
              className="text-sm font-semibold tracking-wide"
              style={{ color: 'var(--accent-text)' }}
            >
              Education
            </p>
          </div>

          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline md:col-span-9">
            <div>
              <h2
                className="font-display text-2xl font-bold tracking-tight"
                style={{ color: 'var(--text)' }}
              >
                {education.degree}, {education.field}
              </h2>
              <p className="mt-1 text-base" style={{ color: 'var(--text-muted)' }}>
                {education.institution}
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm font-medium sm:text-right">
              <span className="tabular-nums" style={{ color: 'var(--text-muted)' }}>
                {education.period}
              </span>
              <span aria-hidden="true" style={{ color: 'var(--border-strong)' }}>
                ·
              </span>
              <span style={{ color: 'var(--text)' }}>{education.grade}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
