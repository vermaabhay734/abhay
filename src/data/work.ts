export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  domain: string;
  stack: string[];
  problem: string;
  built: string;
  result: string;
}

export const featuredWork: CaseStudy[] = [
  {
    id: 'genai-medical-document-automation',
    index: '01',
    title: 'GenAI Medical Document Automation',
    domain: 'U.S. Healthcare',
    stack: ['.NET Core', 'Angular', 'SQL Server', 'Python'],
    problem: 'Medical PDFs needed manual processing.',
    built: 'An end-to-end GenAI extraction pipeline integrated with .NET APIs.',
    result: 'Automated 7 workflows with 96% accuracy and 60% less processing time.',
  },
  {
    id: 'bcg-vacation-tracker',
    index: '02',
    title: 'BCG Vacation Tracker',
    domain: 'Global Consulting',
    stack: ['.NET Core', 'React', 'SQL Server'],
    problem: 'Employees apply for, approve and track leave across the organisation.',
    built: 'REST APIs and UI for the request and approval flows.',
    result: 'Delivered modules and fixes for the global tracker; in this role, stored procedure and index optimisation improved data fetch performance by 25% and support ticket reopen rate fell by 30%.',
  },
];
