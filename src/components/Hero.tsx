import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { profile } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './Icons';

export function Hero() {
  const github = profile.socials.find((s) => s.id === 'github');
  const linkedin = profile.socials.find((s) => s.id === 'linkedin');

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
          {/* Portrait first on mobile for immediate warmth, right column on desktop */}
          <div className="flex justify-center md:order-2 md:col-span-5 md:justify-end">
            <div className="relative h-56 w-56 rounded-full ring-2 ring-[#FFC400] sm:h-72 sm:w-72 lg:h-88 lg:w-88">
              <div
                className="h-full w-full overflow-hidden rounded-full"
                style={{ backgroundColor: '#000000' }}
              >
                <picture>
                  <source
                    type="image/webp"
                    srcSet="images/profile-400.webp 400w, images/profile-640.webp 640w, images/profile-800.webp 800w"
                    sizes="(max-width: 639px) 224px, (max-width: 1023px) 288px, 352px"
                  />
                  <img
                    src="images/profile-640.webp"
                    alt="Portrait of Abhay Verma"
                    width={640}
                    height={640}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full rounded-full object-cover"
                  />
                </picture>
              </div>
            </div>
          </div>

          <div className="md:order-1 md:col-span-7">
            <p
              className="mb-4 text-sm font-semibold tracking-wide"
              style={{ color: 'var(--accent-text)' }}
            >
              {profile.title}
            </p>

            <h1
              className="font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl"
              style={{ color: 'var(--text)' }}
            >
              {profile.name}
            </h1>

            <p
              className="mt-5 max-w-xl text-lg leading-relaxed sm:text-xl"
              style={{ color: 'var(--text-muted)' }}
            >
              {profile.heroValueLine}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors sm:text-base"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                View my products
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors hover:bg-[var(--bg-subtle)] sm:text-base"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
              >
                Contact me
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 flex items-center gap-5">
              {github && (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:underline underline-offset-4"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:underline underline-offset-4"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              )}
              <span className="text-sm" style={{ color: 'var(--text-faint)' }}>
                {profile.location}
              </span>
            </div>

            {/* Quiet proof points */}
            <dl
              className="mt-10 grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-3 sm:gap-6"
              style={{ borderColor: 'var(--border)' }}
            >
              {profile.proofPoints.map((item) => (
                <div key={item.value} className="flex flex-col">
                  <dt
                    className="font-display text-lg font-bold leading-snug sm:text-xl"
                    style={{ color: 'var(--text)' }}
                  >
                    {item.value}
                  </dt>
                  <dd className="mt-0.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
