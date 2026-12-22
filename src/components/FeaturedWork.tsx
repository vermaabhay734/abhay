import { featuredWork } from '../data/work';

export function FeaturedWork() {
  return (
    <section
      id="work"
      className="scroll-mt-20 border-b"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p
              className="text-sm font-semibold tracking-wide"
              style={{ color: 'var(--accent-text)' }}
            >
              Featured Work
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: 'var(--text)' }}
            >
              Enterprise case studies
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed" style={{ color: 'var(--text-faint)' }}>
            Described at a high level to protect client confidentiality. No internal names, screenshots, or patient data.
          </p>
        </div>

        <div className="mt-12 divide-y border-t border-b" style={{ borderColor: 'var(--border)' }}>
          {featuredWork.map((study) => (
            <article
              key={study.id}
              className="grid gap-8 py-10 sm:py-12 lg:grid-cols-12 lg:gap-12"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest">
                  <span style={{ color: 'var(--accent-text)' }}>{study.index}</span>
                  <span aria-hidden="true" style={{ color: 'var(--border-strong)' }}>
                    /
                  </span>
                  <span style={{ color: 'var(--text-faint)' }}>{study.domain}</span>
                </div>

                <h3
                  className="font-display mt-3 text-2xl font-bold leading-tight sm:text-3xl"
                  style={{ color: 'var(--text)' }}
                >
                  {study.title}
                </h3>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${study.title} stack`}>
                  {study.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border px-2.5 py-1 text-xs font-medium"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="grid gap-5 lg:col-span-7 sm:grid-cols-1">
                <div className="grid gap-1 sm:grid-cols-12 sm:gap-4">
                  <dt
                    className="text-xs font-semibold uppercase tracking-wider sm:col-span-3 sm:pt-1"
                    style={{ color: 'var(--text-faint)' }}
                  >
                    Problem
                  </dt>
                  <dd className="text-base leading-relaxed sm:col-span-9" style={{ color: 'var(--text-muted)' }}>
                    {study.problem}
                  </dd>
                </div>

                <div className="grid gap-1 sm:grid-cols-12 sm:gap-4">
                  <dt
                    className="text-xs font-semibold uppercase tracking-wider sm:col-span-3 sm:pt-1"
                    style={{ color: 'var(--text-faint)' }}
                  >
                    What I built
                  </dt>
                  <dd className="text-base leading-relaxed sm:col-span-9" style={{ color: 'var(--text)' }}>
                    {study.built}
                  </dd>
                </div>

                <div className="grid gap-1 sm:grid-cols-12 sm:gap-4">
                  <dt
                    className="text-xs font-semibold uppercase tracking-wider sm:col-span-3 sm:pt-1"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    Result
                  </dt>
                  <dd className="text-base font-medium leading-relaxed sm:col-span-9" style={{ color: 'var(--text)' }}>
                    {study.result}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
