export interface SocialLink {
  id: 'github' | 'linkedin' | 'instagram';
  label: string;
  href: string;
}

export interface ProofPoint {
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  title: string;
  experienceYears: string;
  location: string;
  summary: string;
  heroValueLine: string;
  email: string;
  siteUrl: string;
  socials: SocialLink[];
  proofPoints: ProofPoint[];
  navLinks: { label: string; href: string }[];
}

export const profile: Profile = {
  name: 'Abhay Verma',
  title: 'Full Stack Developer, .NET Core and Angular',
  experienceYears: '5+ years',
  location: 'Noida, India',
  summary:
    'Full Stack Developer with 5+ years building enterprise applications in .NET Core, Angular and SQL Server, currently delivering end-to-end solutions for a U.S. healthcare client, including GenAI solutions in Python.',
  heroValueLine:
    'I build reliable enterprise software in .NET Core, Angular and SQL Server—and practical GenAI and Agentic AI systems in Python.',
  email: 'vermaabhay734@gmail.com',
  siteUrl: 'https://vermaabhay734.github.io/abhay/',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/vermaabhay734',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vermaabhay734/',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/abhay_verma143/',
    },
  ],
  proofPoints: [
    { value: '5+ years', label: 'Enterprise .NET & Angular' },
    { value: '96%', label: 'GenAI extraction accuracy' },
    { value: 'Claude Certified', label: 'Anthropic Foundations' },
  ],
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Work', href: '#work' },
    { label: 'Skills', href: '#skills' },
    { label: 'Certification', href: '#certification' },
    { label: 'Contact', href: '#contact' },
  ],
};

export const emailJsConfig = {
  serviceId: 'service_skxktes',
  templateId: 'template_2myun8z',
  publicKey: 'EwbnT8JTaiEIakCVq',
} as const;
