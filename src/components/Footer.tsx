import { profile } from '../data/profile';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './Icons';

export function Footer() {
  const year = new Date().getFullYear();

  const socialIcon = (id: 'github' | 'linkedin' | 'instagram') => {
    if (id === 'github') return <GitHubIcon className="h-4 w-4" />;
    if (id === 'linkedin') return <LinkedInIcon className="h-4 w-4" />;
    return <InstagramIcon className="h-4 w-4" />;
  };

  return (
    <footer className="border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-sm font-bold" style={{ color: 'var(--text)' }}>
            {profile.name}
          </p>
          <p className="mt-1 text-xs" style={{ color: 'var(--text-faint)' }}>
            © {year} {profile.name}. {profile.location}.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href="#products" className="text-xs font-medium hover:underline underline-offset-4" style={{ color: 'var(--text-muted)' }}>
            Products
          </a>
          <a href="#work" className="text-xs font-medium hover:underline underline-offset-4" style={{ color: 'var(--text-muted)' }}>
            Work
          </a>
          <a href="#experience" className="text-xs font-medium hover:underline underline-offset-4" style={{ color: 'var(--text-muted)' }}>
            Experience
          </a>
          <a href="#certification" className="text-xs font-medium hover:underline underline-offset-4" style={{ color: 'var(--text-muted)' }}>
            Certification
          </a>
          <a href="#contact" className="text-xs font-medium hover:underline underline-offset-4" style={{ color: 'var(--text-muted)' }}>
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          {profile.socials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:bg-[var(--bg-subtle)]"
              style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
            >
              {socialIcon(social.id)}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
