export interface ExperienceRole {
  id: string;
  role: string;
  period: string;
  client?: string;
  summary?: string;
  highlights: string[];
  isCurrent?: boolean;
}

export const company = {
  name: 'Cognizant Technology Solutions',
  location: 'Noida, India',
  tenure: 'Nov 2021 – Present',
};

export const experienceRoles: ExperienceRole[] = [
  {
    id: 'associate',
    role: 'Associate',
    period: 'Jan 2024 – Present',
    client: 'Client: One Call Care Medical (OCCM), U.S. healthcare',
    isCurrent: true,
    highlights: [
      'Own features end to end across Angular UI, .NET Core APIs, SQL Server and Python services.',
      'Built a GenAI-powered PDF data extraction pipeline in Python with 96% accuracy, cutting manual processing effort by 60%.',
      'Developed 7+ microservices automating medical record workflows.',
      'Work on 9 Windows Services and RESTful APIs.',
      'Delivered 25+ security fixes, reducing vulnerabilities and improving compliance.',
      'Optimised SQL Server stored procedures and API performance.',
      'Received multiple client and lead appreciations.',
    ],
  },
  {
    id: 'software-engineer',
    role: 'Software Engineer',
    period: 'Nov 2022 – Dec 2023',
    client: 'Client: Boston Consulting Group (BCG)',
    highlights: [
      "Built modules and fixes for BCG's global Vacation Tracker (.NET Core, React, SQL Server).",
      'Optimised stored procedures and indexes, improving data fetch performance by 25%.',
      'Reduced support ticket reopen rate by 30%.',
    ],
  },
  {
    id: 'programmer-analyst',
    role: 'Programmer Analyst',
    period: 'Nov 2021 – Nov 2022',
    highlights: [
      'Completed 200+ hours of full stack .NET and Angular training.',
      'Recognised by leads for rapid upskilling and reliable delivery.',
    ],
  },
];
