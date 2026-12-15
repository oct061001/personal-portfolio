import brunoIcon from '../assets/icons/bruno.svg';
import csharpDotnetIcon from '../assets/icons/csharp-dotnet.svg';
import dbeaverIcon from '../assets/icons/dbeaver.svg';
import dotnetIcon from '../assets/icons/dotnet.svg';
import githubIcon from '../assets/icons/github.svg';
import goIcon from '../assets/icons/go.svg';
import insomniaIcon from '../assets/icons/insomnia.svg';
import javascriptIcon from '../assets/icons/javascript.svg';
import jenkinsIcon from '../assets/icons/jenkins.svg';
import laravelIcon from '../assets/icons/laravel.svg';
import postgresqlIcon from '../assets/icons/postgresql.svg';
import postmanIcon from '../assets/icons/postman.svg';
import sonarqubeIcon from '../assets/icons/sonarqube.svg';
import sourcetreeIcon from '../assets/icons/sourcetree.svg';
import sqlServerIcon from '../assets/icons/sql-server.svg';
import swaggerIcon from '../assets/icons/swagger.svg';
import typescriptIcon from '../assets/icons/typescript.svg';
import visualstudioIcon from '../assets/icons/visualstudio.svg';
import vscodeIcon from '../assets/icons/vscode.svg';

export interface ExperienceHighlight {
  summary: string;
  subItems?: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  stack: string[];
  highlights: ExperienceHighlight[];
}

export interface SystemCaseStudy {
  id: string;
  title: string;
  clientOrCompany: string;
  period: string;
  category: 'dotnet' | 'go' | 'laravel' | 'operations';
  categoryLabel: string;
  summary: string;
  deliverables: string[];
  stack: string[];
}

export interface ServiceOffering {
  id: string;
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export interface SkillItem {
  name: string;
  iconSrc: string;
  invertOnDark?: boolean;
}

export interface SkillGroup {
  id: 'languages-frameworks' | 'databases' | 'tools-testing';
  label: string;
  items: SkillItem[];
}

export const RESUME_DATA = {
  profile: {
    name: 'Octavionus Chandra',
    role: 'Backend Engineer',
    freelanceHeadline: 'I build the backends & APIs apps run on.',
    location: 'Jakarta, Indonesia',
    email: 'octavionus.chandra@gmail.com',
    emailHref: 'mailto:octavionus.chandra@gmail.com',
    linkedinDisplay: 'linkedin.com/in/octavionus-chandra-714283223',
    linkedinUrl: 'https://www.linkedin.com/in/octavionus-chandra-714283223',
    githubDisplay: 'github.com/oct061001',
    githubUrl: 'https://github.com/oct061001',
  },
  skills: [
    {
      id: 'languages-frameworks',
      label: 'Languages & Frameworks',
      items: [
        { name: 'C#', iconSrc: csharpDotnetIcon },
        { name: '.NET 8', iconSrc: dotnetIcon },
        { name: 'ASP.NET Core', iconSrc: dotnetIcon },
        { name: '.NET Framework', iconSrc: dotnetIcon },
        { name: 'Go', iconSrc: goIcon },
        { name: 'PHP (Laravel)', iconSrc: laravelIcon },
        { name: 'JavaScript', iconSrc: javascriptIcon },
        { name: 'TypeScript', iconSrc: typescriptIcon },
      ],
    },
    {
      id: 'databases',
      label: 'Databases',
      items: [
        { name: 'SQL Server', iconSrc: sqlServerIcon },
        { name: 'PostgreSQL', iconSrc: postgresqlIcon },
      ],
    },
    {
      id: 'tools-testing',
      label: 'Tools & Testing',
      items: [
        { name: 'GitHub', iconSrc: githubIcon, invertOnDark: true },
        { name: 'Visual Studio', iconSrc: visualstudioIcon },
        { name: 'Visual Studio Code', iconSrc: vscodeIcon },
        { name: 'DBeaver', iconSrc: dbeaverIcon },
        { name: 'Postman', iconSrc: postmanIcon },
        { name: 'Insomnia', iconSrc: insomniaIcon },
        { name: 'Bruno', iconSrc: brunoIcon },
        { name: 'Swagger', iconSrc: swaggerIcon },
        { name: 'Sourcetree', iconSrc: sourcetreeIcon },
        { name: 'Jenkins', iconSrc: jenkinsIcon },
        { name: 'SonarQube', iconSrc: sonarqubeIcon },
      ],
    },
  ] satisfies SkillGroup[],
} as const;
