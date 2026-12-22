export interface Certification {
  title: string;
  issuer: string;
  issued: string;
  expires: string;
  verifyUrl: string;
  image: string;
  imageAlt: string;
}

export interface Training {
  title: string;
  provider: string;
}

export const primaryCertification: Certification = {
  title: 'Claude Certified Associate - Foundations',
  issuer: 'Anthropic',
  issued: '6 Nov 2026',
  expires: '6 Nov 2027',
  verifyUrl: 'https://www.credly.com/badges/c279f335-6a17-41bf-9967-1f4b47eac7d9',
  image: 'images/claude-certificate.png',
  imageAlt: 'Claude Certified Associate - Foundations certificate issued by Anthropic to Abhay Verma',
};

export const trainings: Training[] = [
  { title: 'Complete DotNet Mastery & React', provider: 'Cognizant' },
  { title: 'Python Programming', provider: 'Microsoft' },
  { title: 'Complete SQL Server', provider: 'Udemy' },
];
