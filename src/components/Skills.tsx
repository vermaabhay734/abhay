import { skillGroups } from '../data/skills';

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p
            className="text-sm font-semibold tracking-wide"
            style={{ color: 'var(--accent-text)' }}
          >
            Skills
          </p>
          <h2
            className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text)' }}
          >
            Core stack and engineering tools
          </h2>
        </div>

        <dl
          className="mt-10 divide-y border-t border-b sm:mt-12"
          style={{ borderColor: 'var(--border)' }}
        >
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="grid gap-3 py-6 sm:grid-cols-12 sm:items-center sm:gap-8"
              style={{ borderColor: 'var(--border)' }}
            >
              <dt
                className="font-display text-base font-bold sm:col-span-3 sm:text-lg"
                style={{ color: 'var(--text)' }}
              >
                {group.category}
              </dt>
              <dd className="sm:col-span-9">
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border px-3 py-1.5 text-sm font-medium"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text)',
                      }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
