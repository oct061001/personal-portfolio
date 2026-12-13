import csharpDotnetIcon from '../assets/icons/csharp-dotnet.svg';
import flagEnIcon from '../assets/icons/flag-en.svg';
import flagIdIcon from '../assets/icons/flag-id.svg';
import flagJaIcon from '../assets/icons/flag-ja.svg';
import flagZhIcon from '../assets/icons/flag-zh.svg';
import goIcon from '../assets/icons/go.svg';
import laravelIcon from '../assets/icons/laravel.svg';
import postgresqlIcon from '../assets/icons/postgresql.svg';
import sqlServerIcon from '../assets/icons/sql-server.svg';

export interface QuickSpecBadge {
  label: string;
  iconSrc: string;
  iconWidth: number;
  iconHeight: number;
  variant: 'tech' | 'flag';
}

export type QuickSpecItem =
  | { label: string; kind: 'text'; value: string }
  | { label: string; kind: 'badges'; items: QuickSpecBadge[] };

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

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export const RESUME_DATA = {
  profile: {
    name: 'Octavionus Chandra',
    role: 'Backend Engineer',
    freelanceHeadline: 'I build the backends & APIs apps run on.',
    location: 'Jakarta, Indonesia',
    phone: '+62 878-7583-2825',
    phoneHref: 'tel:+6287875832825',
    email: 'octavionus.chandra@gmail.com',
    emailHref: 'mailto:octavionus.chandra@gmail.com',
    linkedinDisplay: 'linkedin.com/in/octavionus-chandra-714283223',
    linkedinUrl: 'https://www.linkedin.com/in/octavionus-chandra-714283223',
    about:
      "I'm a Binus University Computer Science grad who loves building clean backends, REST APIs, and internal tools. From dealer management and supply chain platforms to ERP automation and billing, I mostly build with C# (.NET Framework), Go, PHP (Laravel), SQL Server, and PostgreSQL.",
    quickSpecs: [
      {
        label: 'Primary Stack',
        kind: 'badges',
        items: [
          {
            label: 'C# (.NET)',
            iconSrc: csharpDotnetIcon,
            iconWidth: 32,
            iconHeight: 32,
            variant: 'tech',
          },
          {
            label: 'Go',
            iconSrc: goIcon,
            iconWidth: 32,
            iconHeight: 32,
            variant: 'tech',
          },
          {
            label: 'PHP (Laravel)',
            iconSrc: laravelIcon,
            iconWidth: 32,
            iconHeight: 32,
            variant: 'tech',
          },
        ],
      },
      {
        label: 'Databases',
        kind: 'badges',
        items: [
          {
            label: 'SQL Server',
            iconSrc: sqlServerIcon,
            iconWidth: 32,
            iconHeight: 32,
            variant: 'tech',
          },
          {
            label: 'PostgreSQL',
            iconSrc: postgresqlIcon,
            iconWidth: 32,
            iconHeight: 32,
            variant: 'tech',
          },
        ],
      },
      {
        label: 'Focus Areas',
        kind: 'text',
        value: 'APIs, Databases, ERP & Internal Tools',
      },
      {
        label: 'Education',
        kind: 'text',
        value: 'B.Sc. Computer Science (High Merit), Binus University',
      },
      {
        label: 'Languages',
        kind: 'badges',
        items: [
          {
            label: 'Bahasa Indonesia',
            iconSrc: flagIdIcon,
            iconWidth: 32,
            iconHeight: 24,
            variant: 'flag',
          },
          {
            label: 'English',
            iconSrc: flagEnIcon,
            iconWidth: 32,
            iconHeight: 24,
            variant: 'flag',
          },
          {
            label: 'Chinese',
            iconSrc: flagZhIcon,
            iconWidth: 32,
            iconHeight: 24,
            variant: 'flag',
          },
          {
            label: 'Japanese',
            iconSrc: flagJaIcon,
            iconWidth: 32,
            iconHeight: 24,
            variant: 'flag',
          },
        ],
      },
    ] satisfies QuickSpecItem[],
  },
  services: [
    {
      id: 'api-backends',
      index: '01',
      title: 'APIs & Backend Services',
      description:
        'Clean, reliable GET/POST endpoints and backend services in C# (.NET Framework), Go, and PHP (Laravel) built for web apps, mobile clients, and ERPs.',
      tags: ['C# / .NET Framework', 'Go', 'PHP (Laravel)', 'REST API'],
    },
    {
      id: 'database-architecture',
      index: '02',
      title: 'Database Design & Updates',
      description:
        'Setting up tables, columns, and schemas in SQL Server and PostgreSQL from scratch—or updating existing ones safely as requirements change.',
      tags: ['SQL Server', 'PostgreSQL', 'Schema Design', 'Data Integrity'],
    },
    {
      id: 'enterprise-erp',
      index: '03',
      title: 'Business & ERP Workflows',
      description:
        'Turning messy manual work into dependable backend flows—like inventory pricing, dealer management, attendance sync, and contract billing.',
      tags: ['ERP Integration', 'Excel Automation', 'Workflow Automation', 'Business Logic'],
    },
    {
      id: 'qa-reliability',
      index: '04',
      title: 'Testing, Docs & Bug Fixes',
      description:
        'Working closely with frontend, mobile, and QA folks to test APIs, squash bugs before launch, and write clear docs and changelogs.',
      tags: ['Swagger / Postman', 'Unit & Scenario Testing', 'Jenkins & SonarQube', 'Technical Docs'],
    },
  ] satisfies ServiceOffering[],
  systems: [
    {
      id: 'enterprise-dms-scm',
      title: 'Toyota Dealer Management & MPM (Honda) Supply Chain',
      clientOrCompany: 'PT. Besmart Global Indonesia',
      period: 'July 2025 – October 2026',
      category: 'dotnet',
      categoryLabel: 'C# / .NET',
      summary:
        'Backend modules for large automotive dealer and supply chain platforms.',
      deliverables: [
        'Built web backends for Toyota Dealer Management System and MPM (Honda) Supply Chain Management using C# and .NET Framework.',
        'Created and updated SQL Server database schemas whenever specs or change requests came in.',
        'Teamed up with QA and frontend devs on API integration, unit tests, scenario testing, and bug fixes.',
      ],
      stack: ['C#', '.NET Framework', 'SQL Server', 'Unit Testing', 'API Integration'],
    },
    {
      id: 'gadai-inventory-patrol',
      title: 'Inventory Return, Branch Patrol & Damage Pricing APIs',
      clientOrCompany: 'Pusat Gadai Indonesia',
      period: 'December 2024 – March 2025',
      category: 'laravel',
      categoryLabel: 'PHP / Laravel',
      summary:
        'Internal Laravel backends, damage pricing math, and APIs for web and mobile teams.',
      deliverables: [
        'Built the item return-to-inventory flow and branch patrol system in PHP (Laravel).',
        'Coded damage-based inventory pricing (calculating category price, category percentage, and damage percentage).',
        'Set up new database tables and columns and wired up APIs—including the branch patrol API—with mobile and frontend devs.',
      ],
      stack: ['PHP', 'Laravel', 'REST API', 'Relational Schema', 'Mobile API Integration'],
    },
    {
      id: 'sari-tirta-erp',
      title: 'Employee Self-Service & ERP Integration Suite',
      clientOrCompany: 'Sari Tirta Group',
      period: 'May 2024 – November 2024',
      category: 'go',
      categoryLabel: 'Go',
      summary:
        'Go APIs and in-house desktop utilities that synced marketplace stock, attendance, and contract billing.',
      deliverables: [
        'Built Go APIs powering the Employee Self-Service app and Sari Tirta Indonesia’s ERP.',
        'Automated employee attendance import/export and pattern lookups, plus GET/POST endpoints for customer contract billing.',
        'Wrote in-house desktop tools to push marketplace stock into PostgreSQL and Excel, autofill attendance sheets, and assign contracts.',
      ],
      stack: ['Go', 'PostgreSQL', 'Excel Automation', 'ERP APIs', 'Technical Docs'],
    },
    {
      id: 'genesys-operations',
      title: 'Genesys Stability & System Updates',
      clientOrCompany: 'Phintraco Consulting',
      period: 'February 2022 – February 2023',
      category: 'operations',
      categoryLabel: 'Operations',
      summary:
        'Keeping enterprise Genesys contact-center setups stable, healthy, and up to date.',
      deliverables: [
        'Kept day-to-day Genesys systems running smoothly for users.',
        'Tracked down user-reported bugs and rolled out requested system updates.',
        'Worked directly with internal IT teams to solve user issues quickly.',
      ],
      stack: ['Genesys', 'Root-Cause Triage', 'System Changes', 'IT Collaboration'],
    },
  ] satisfies SystemCaseStudy[],
  experiences: [
    {
      id: 'besmart',
      role: 'Junior Backend Developer',
      company: 'PT. Besmart Global Indonesia',
      period: 'July 2025 – October 2026',
      stack: ['C#', '.NET Framework', 'Database Schemas', 'QA & Unit Testing'],
      highlights: [
        {
          summary: 'Built web application backends using C# and .NET Framework for:',
          subItems: [
            'Toyota Dealer Management System',
            'MPM (Honda) Supply Chain Management',
          ],
        },
        {
          summary: 'Added and updated database schemas whenever design specs or change requests came in',
        },
        {
          summary: 'Worked closely with QA and frontend devs on API integration, scenario testing, and unit tests',
        },
        {
          summary: 'Tracked down and fixed bugs found during testing across requested modules',
        },
      ],
    },
    {
      id: 'pusat-gadai',
      role: 'Backend Developer',
      company: 'Pusat Gadai Indonesia',
      period: 'December 2024 – March 2025',
      stack: ['PHP', 'Laravel', 'Database Design', 'Mobile & Web APIs'],
      highlights: [
        {
          summary: 'Built internal web backends in PHP (Laravel), including:',
          subItems: [
            'Item return-to-inventory workflow and branch patrol system',
            'Damage-based inventory pricing (calculating category price, category percentage adjustment, and damage percentage)',
          ],
        },
        {
          summary: 'Designed database tables and columns for internal apps',
        },
        {
          summary: 'Teamed up with mobile and frontend developers to build and integrate APIs, including the branch patrol API',
        },
        {
          summary: 'Maintained and updated existing internal apps',
        },
      ],
    },
    {
      id: 'sari-tirta',
      role: 'Software Engineer',
      company: 'Sari Tirta Group',
      period: 'May 2024 – November 2024',
      stack: ['Go', 'PostgreSQL', 'ERP APIs', 'Documentation'],
      highlights: [
        {
          summary: 'Built web application backends in Go',
        },
        {
          summary:
            'Wrote in-house desktop tools to load marketplace stock into PostgreSQL and Excel, autofill employee attendance into Excel, and create/assign customer contracts in the database',
        },
        {
          summary: 'Built APIs for the Employee Self-Service app and Sari Tirta Indonesia’s ERP in Go:',
          subItems: [
            'Automated importing/exporting employee attendance data and pulling attendance patterns',
            'Built GET and POST endpoints to manage customer contracts, calculate total contract billing, and save customer details',
          ],
        },
        {
          summary:
            'Gathered project requirements, kept existing apps running, and wrote technical docs, user guides, and release changelogs',
        },
      ],
    },
    {
      id: 'phintraco',
      role: 'Technical Consultant',
      company: 'Phintraco Consulting',
      period: 'February 2022 – February 2023',
      stack: ['Genesys', 'Troubleshooting', 'Change Implementation'],
      highlights: [
        {
          summary: 'Kept Genesys products stable and reliable for everyday users',
        },
        {
          summary: 'Debugged user-reported issues and rolled out requested Genesys updates',
        },
        {
          summary: 'Worked alongside the internal IT team to solve problems for users',
        },
      ],
    },
  ] satisfies ExperienceItem[],
  skills: [
    {
      id: 'languages-frameworks',
      label: 'Languages & Frameworks',
      items: [
        'C#',
        '.NET Framework',
        'Go',
        'PHP (Laravel)',
        'JavaScript',
        'TypeScript',
        'Node.js',
        'Java',
        'C',
      ],
    },
    {
      id: 'databases',
      label: 'Databases',
      items: ['SQL Server', 'PostgreSQL'],
    },
    {
      id: 'tools-testing',
      label: 'Tools & Testing',
      items: [
        'GitHub',
        'Visual Studio',
        'Visual Studio Code',
        'Eclipse IDE',
        'Progress Developer Studio',
        'DBeaver',
        'pgAdmin',
        'phpMyAdmin',
        'Postman',
        'Insomnia',
        'Bruno',
        'Swagger',
        'Sourcetree',
        'Jenkins',
        'SonarQube',
      ],
    },
    {
      id: 'spoken-languages',
      label: 'Languages',
      items: ['Bahasa Indonesia', 'English', 'Chinese', 'Japanese'],
    },
  ] satisfies SkillGroup[],
  education: {
    degree: 'Bachelor of Computer Science (High Merit Graduate)',
    institution: 'School of Computer Science, Binus University',
    period: 'August 2019 – August 2023',
  },
  honors: {
    title: 'Contestant, ICPC Indonesia National Contest (INC)',
    subtitle: 'International Collegiate Programming Contest — Official Participant',
    period: 'December 2020',
  },
  organization: {
    role: 'Member Support Administrator',
    organization: 'Nippon Club Binus University',
    period: 'October 2019 – August 2021',
    bullets: [
      'Planned monthly gatherings for members and managed event feedback to improve future gatherings',
      'Acted as a mediator among members',
    ],
  },
} as const;
