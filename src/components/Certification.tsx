import { Award, ExternalLink } from 'lucide-react';
import { primaryCertification, trainings } from '../data/certification';

export function Certification() {
  return (
    <section
      id="certification"
      className="scroll-mt-20 border-b"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p
            className="text-sm font-semibold tracking-wide"
            style={{ color: 'var(--accent-text)' }}
          >
            Certification
          </p>
          <h2
            className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text)' }}
          >
            Verified Anthropic credential
          </h2>
        </div>

        {/* Prominent unmodified certificate spotlight */}
        <div
          className="mt-10 grid items-center gap-8 rounded-2xl border p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)' }}
        >
          <div className="lg:col-span-7">
            <div
              className="overflow-hidden rounded-xl border"
              style={{ borderColor: 'var(--border)' }}
            >
              <img
                src={primaryCertification.image}
                alt={primaryCertification.imageAlt}
                width={1024}
                height={792}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
            >
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Issued by {primaryCertification.issuer}</span>
            </div>

            <h3
              className="font-display mt-4 text-2xl font-bold leading-snug sm:text-3xl"
              style={{ color: 'var(--text)' }}
            >
              {primaryCertification.title}
            </h3>

            <dl
              className="mt-6 grid grid-cols-2 gap-4 border-t border-b py-4"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-faint)' }}>
                  Issued
                </dt>
                <dd className="mt-1 text-sm font-semibold" style={{ color: 'var(--text)' }}>
                  {primaryCertification.issued}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-faint)' }}>
                  Expires
                </dt>
                <dd className="mt-1 text-sm font-semibold" style={{ color: 'var(--text)' }}>
                  {primaryCertification.expires}
                </dd>
              </div>
            </dl>

            <a
              href={primaryCertification.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              Verify on Credly
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Smaller training list */}
        <div className="mt-12">
          <h3
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'var(--text-faint)' }}
          >
            Training
          </h3>
          <ul
            className="mt-4 divide-y border-t border-b"
            style={{ borderColor: 'var(--border)' }}
          >
            {trainings.map((item) => (
              <li
                key={item.title}
                className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                style={{ borderColor: 'var(--border)' }}
              >
                <span className="text-base font-medium" style={{ color: 'var(--text)' }}>
                  {item.title}
                </span>
                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  {item.provider}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
