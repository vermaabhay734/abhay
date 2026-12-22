import { company, experienceRoles } from '../data/experience';

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="text-sm font-semibold tracking-wide"
              style={{ color: 'var(--accent-text)' }}
            >
              Experience
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: 'var(--text)' }}
            >
              {company.name}
            </h2>
          </div>
          <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
            {company.location} · {company.tenure}
          </p>
        </div>

        <ol className="relative mt-12 space-y-12 md:mt-14">
          {experienceRoles.map((role, index) => {
            const isLast = index === experienceRoles.length - 1;
            return (
              <li
                key={role.id}
                className="relative grid gap-4 md:grid-cols-12 md:gap-8"
              >
                {/* Date column (desktop left) */}
                <div className="pl-8 md:col-span-3 md:pl-0 md:text-right md:pt-1">
                  <span
                    className="text-sm font-semibold tabular-nums"
                    style={{ color: role.isCurrent ? 'var(--accent-text)' : 'var(--text-muted)' }}
                  >
                    {role.period}
                  </span>
                </div>

                {/* Timeline rail + marker */}
                <div className="relative pl-8 md:col-span-9 md:pl-10">
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[7px] top-4 -bottom-14 w-px md:left-[7px]"
                      style={{ backgroundColor: 'var(--border-strong)' }}
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2"
                    style={{
                      borderColor: role.isCurrent ? 'var(--accent)' : 'var(--border-strong)',
                      backgroundColor: role.isCurrent ? 'var(--accent)' : 'var(--bg)',
                      boxShadow: role.isCurrent ? '0 0 0 4px var(--accent-soft)' : 'none',
                    }}
                  />

                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3
                      className="font-display text-xl font-bold sm:text-2xl"
                      style={{ color: 'var(--text)' }}
                    >
                      {role.role}
                    </h3>
                    {role.isCurrent && (
                      <span
                        className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
                      >
                        Current
                      </span>
                    )}
                  </div>

                  {role.client && (
                    <p className="mt-1 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                      {role.client}
                    </p>
                  )}

                  <ul className="mt-4 space-y-2.5">
                    {role.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="relative pl-4 text-base leading-relaxed"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: 'var(--border-strong)' }}
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
