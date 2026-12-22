export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Backend',
    items: ['C#', '.NET Core', 'ASP.NET Web API', 'Entity Framework Core', 'Python'],
  },
  {
    category: 'Frontend',
    items: ['Angular', 'TypeScript', 'JavaScript', 'React', 'HTML5', 'CSS3'],
  },
  {
    category: 'AI',
    items: ['Agentic AI', 'Generative AI', 'Prompt engineering', 'Claude', 'Copilot'],
  },
  {
    category: 'Data',
    items: ['SQL Server', 'PostgreSQL', 'Stored procedures', 'Query optimisation'],
  },
  {
    category: 'Architecture',
    items: ['Microservices', 'REST APIs', 'Windows Services'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub Actions', 'CI/CD', 'Postman'],
  },
];
