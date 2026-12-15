import type { PortfolioTranslation } from '../translations';

export const enTranslation: PortfolioTranslation = {
    meta: {
      title: 'Octavionus Chandra | Backend Engineer',
    },
    header: {
      skipLink: 'Skip to main content',
      primaryNavAria: 'Primary',
      languageSelectLabel: 'Select language',
      nav: {
        services: 'Services',
        systems: 'Systems',
        experience: 'Experience',
        skills: 'Skills',
        contact: 'Contact',
      },
      cta: "Let's Talk",
      themeSwitchToLight: 'Switch to light theme',
      themeSwitchToDark: 'Switch to dark theme',
    },
    hero: {
      eyebrowRole: 'Backend Engineer',
      location: 'Jakarta, Indonesia',
      headline: 'I build the backends & APIs apps run on.',
      about:
        "Hi, I'm a Backend Engineer with 2.5 Years of Experience. My experience ranges from dealer management and supply chain platforms to ERP automation and billing, I mostly build with C# (.NET 8 / ASP.NET Core & .NET Framework), Go, PHP (Laravel), SQL Server, and PostgreSQL.",
      downloadCvCta: 'Download CV',
      secondaryCta: "See What I've Built",
      portraitAriaLabel: 'Portrait of Octavionus Chandra',
      portraitLabel: 'Photo Placeholder',
      portraitHint: 'Drop your photo here later',
    },
    services: {
      index: '01 / SERVICES',
      title: 'What I Can Build For You',
      description:
        'Solid backend code, clean databases, and APIs that your web or mobile team can plug straight into.',
      technologiesSuffix: 'technologies',
      items: [
        {
          id: 'api-backends',
          index: '01',
          title: 'APIs & Backend Services',
          description:
            'Clean, reliable GET/POST endpoints and backend services in C# (.NET 8 / ASP.NET Core & .NET Framework), Go, and PHP (Laravel) built for web apps, mobile clients, and ERPs.',
          tags: ['C# / .NET', 'Go', 'PHP (Laravel)', 'REST API'],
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
      ],
    },
    systems: {
      index: '02 / SYSTEMS',
      title: "Systems I've Built",
      description:
        'A closer look at the backends, database tables, pricing rules, and APIs I built for car dealers, pawn shops, distributors, and support teams.',
      filterGroupAria: 'Filter systems by technology',
      shippedBadge: 'SHIPPED',
      architectureLabel: 'Architecture Flow',
      stackSuffix: 'stack',
      filters: {
        all: 'All Systems',
        dotnet: 'C# / .NET',
        laravel: 'PHP / Laravel',
        go: 'Go',
        operations: 'Operations',
      },
      items: [
        {
          id: 'enterprise-dms-scm',
          title: 'Toyota Dealer Management & MPM (Honda) Supply Chain',
          clientOrCompany: 'PT. Besmart Global Indonesia',
          domain: 'Automotive Systems',
          category: 'dotnet',
          categoryLabel: 'C# / .NET',
          summary:
            'Web backends and SQL Server databases built in C# (.NET 8 / ASP.NET Core and .NET Framework) for two large automotive platforms: Toyota Dealer Management System (.NET Framework 4.8, 4.5.2 & 4.5) and MPM (Honda) Supply Chain Management (.NET 8).',
          metrics: [
            { value: '>80%', label: 'Test coverage across 10 modules' },
            { value: '-10ms', label: 'Faster avg API response time' },
          ],
          deliverables: [
            {
              label: 'Web Backends',
              detail:
                'Built core backend modules in C# — using .NET Framework (4.8, 4.5.2 & 4.5) for Toyota Dealer Management System and .NET 8 / ASP.NET Core for MPM (Honda) Supply Chain Management.',
            },
            {
              label: 'Database Updates',
              detail:
                'Created and updated SQL Server tables, columns, and schemas whenever new design docs or client change requests came in.',
            },
            {
              label: 'Testing & Bug Fixes',
              detail:
                'Wired up APIs with frontend devs and worked alongside QA on unit tests, functional tests, and scenario tests to fix bugs before launch.',
            },
          ],
          stack: [
            'C#',
            '.NET 8 / ASP.NET Core',
            '.NET Framework',
            'SQL Server',
            'Database Design',
            'Unit & Scenario Tests',
            'API Integration',
          ],
        },
        {
          id: 'gadai-inventory-patrol',
          title: 'Inventory Return, Branch Patrol & Damage Pricing APIs',
          clientOrCompany: 'Pusat Gadai Indonesia',
          domain: 'Pawn & Retail Finance',
          category: 'laravel',
          categoryLabel: 'PHP / Laravel',
          summary:
            'Internal PHP (Laravel) web backends, an automatic damage-based pricing flow, and REST APIs powering both branch web dashboards and mobile patrol apps.',
          metrics: [{ value: '20+', label: 'Branches relying on the system' }],
          deliverables: [
            {
              label: 'Inventory & Patrol',
              detail:
                'Built the item return-to-inventory flow so returned goods go straight back into stock, plus the branch patrol system for tracking branch checks in PHP (Laravel).',
            },
            {
              label: 'Damage Pricing Rules',
              detail:
                'Wrote the price adjustment logic for damaged items—automatically calculating final item value from base category price, category percentage adjustment, and damage percentage.',
            },
            {
              label: 'Tables & Mobile APIs',
              detail:
                'Set up new database tables and columns for internal apps, then built and connected REST APIs—including the branch patrol API—with mobile and frontend developers.',
            },
          ],
          stack: [
            'PHP',
            'Laravel',
            'REST APIs',
            'Pricing Logic',
            'Database Design',
            'Mobile APIs',
          ],
        },
        {
          id: 'sari-tirta-erp',
          title: 'Employee Self-Service & ERP Integration Suite',
          clientOrCompany: 'Sari Tirta Group',
          domain: 'Distribution & ERP',
          category: 'go',
          categoryLabel: 'Go',
          summary:
            'Go backend APIs and internal desktop tools built to run Employee Self-Service, Sari Tirta Indonesia’s ERP contract billing, and automated stock and attendance syncing.',
          metrics: [{ value: '~10 hrs/wk', label: 'Manual work saved' }],
          deliverables: [
            {
              label: 'ESS & ERP APIs',
              detail:
                'Built Go APIs running the Employee Self-Service app and Sari Tirta Indonesia’s ERP—including automated attendance import/export and pulling employee attendance patterns.',
            },
            {
              label: 'Contract Billing',
              detail:
                'Built GET and POST endpoints to manage customer contracts, automatically add up total contract billing, and save customer details cleanly into PostgreSQL.',
            },
            {
              label: 'Desktop Sync Tools',
              detail:
                'Wrote in-house desktop tools that load marketplace stock straight into PostgreSQL and Excel, autofill employee attendance sheets in Excel, and create and assign customer contracts.',
            },
          ],
          stack: [
            'Go',
            'PostgreSQL',
            'REST APIs',
            'Contract Billing',
            'Excel Tools',
            'Tech Docs',
          ],
        },
        {
          id: 'genesys-operations',
          title: 'Genesys Stability & System Updates',
          clientOrCompany: 'Phintraco Consulting',
          domain: 'Support Systems · Internship',
          category: 'operations',
          categoryLabel: 'Operations',
          summary:
            'Keeping live enterprise Genesys contact-center setups steady day to day, finding what causes user errors, and rolling out requested system updates.',
          deliverables: [
            {
              label: 'Daily Uptime',
              detail:
                'Kept live Genesys products steady and dependable every day for teams using the system.',
            },
            {
              label: 'Bug Hunting & Updates',
              detail:
                'Tracked down errors and bugs reported by users, found what triggered them, and applied requested Genesys system updates cleanly.',
            },
            {
              label: 'IT Teamwork',
              detail:
                'Worked right alongside the internal IT team to test fixes and roll out practical solutions for users.',
            },
          ],
          stack: [
            'Genesys',
            'Bug Fixing',
            'Live Support',
            'System Updates',
            'IT Teamwork',
          ],
        },
      ],
    },
    experience: {
      index: '03 / EXPERIENCE',
      title: "Where I've Worked",
      description:
        'What my day-to-day role looked like at each company—from working off specs and teaming up with QA or mobile devs to maintaining live apps and writing guides.',
      focusSuffix: 'focus',
      items: [
        {
          id: 'besmart',
          role: 'Junior Backend Developer',
          company: 'PT. Besmart Global Indonesia',
          domain: 'Car Dealer & Supply Chain Apps',
          period: 'July 2025 – October 2026',
          duration: '1 yr 4 mos',
          stackLabel: 'Stack',
          stack: ['C#', '.NET 8 / ASP.NET Core', '.NET Framework', 'QA & Testing'],
          highlights: [
            {
              lead: 'Working from Client Specs',
              summary:
                'Built backend modules in C# (.NET 8 / ASP.NET Core and .NET Framework 4.8/4.5.2/4.5) following client design specs for Toyota and MPM (Honda) automotive platforms',
            },
            {
              lead: 'Updating Databases on Demand',
              summary:
                'Added new SQL Server tables and updated existing schemas whenever requirements shifted or change requests came in',
            },
            {
              lead: 'Testing with QA & Frontend',
              summary:
                'Teamed up closely with QA testers and frontend devs for API hookups, unit tests, and functional/scenario testing',
            },
            {
              lead: 'Fixing Bugs Before Release',
              summary:
                'Tracked down and fixed backend bugs caught during testing across requested modules',
            },
          ],
        },
        {
          id: 'pusat-gadai',
          role: 'Backend Developer',
          company: 'Pusat Gadai Indonesia',
          domain: 'Finance & Branch Tools',
          period: 'December 2024 – March 2025',
          duration: '4 mos',
          stackLabel: 'Stack',
          stack: ['PHP', 'Laravel', 'Table Design', 'Mobile & Web APIs'],
          highlights: [
            {
              lead: 'Building Internal Apps',
              summary:
                'Built new backend features in PHP (Laravel) to run day-to-day branch tools and automated price calculations',
            },
            {
              lead: 'Setting Up Database Tables',
              summary:
                'Planned and added new database tables and columns tailored for internal business apps',
            },
            {
              lead: 'Connecting Mobile & Web Teams',
              summary:
                'Worked hand in hand with mobile app devs and frontend devs to build, connect, and test APIs together',
            },
            {
              lead: 'Keeping Apps Up to Date',
              summary:
                'Maintained and updated existing internal apps so branch staff could use them smoothly every day',
            },
          ],
        },
        {
          id: 'sari-tirta',
          role: 'Software Engineer',
          company: 'Sari Tirta Group',
          domain: 'ERP & Office Automation',
          period: 'May 2024 – November 2024',
          duration: '7 mos',
          stackLabel: 'Stack',
          stack: ['Go', 'PostgreSQL', 'Planning', 'Guides & Changelogs'],
          highlights: [
            {
              lead: 'Gathering Requirements',
              summary:
                'Talked directly with people on the team to gather project requirements before building Go backends and desktop tools',
            },
            {
              lead: 'Cutting Out Manual Work',
              summary:
                'Automated daily tasks tying together marketplace stock, Excel sheets, PostgreSQL records, attendance, and contract billing',
            },
            {
              lead: 'Supporting Live Apps',
              summary:
                'Maintained existing company apps alongside shipping new features so everyday office work never slowed down',
            },
            {
              lead: 'Writing Docs & Changelogs',
              summary:
                'Wrote clear technical docs for devs, step-by-step user guides for staff, and release changelogs tracking updates',
            },
          ],
        },
        {
          id: 'phintraco',
          role: 'Technical Consultant Intern',
          company: 'Phintraco Consulting',
          domain: 'Contact Center Support · Internship',
          period: 'February 2022 – February 2023',
          duration: '1 yr',
          stackLabel: 'Stack',
          stack: ['Genesys', 'Troubleshooting', 'IT Support'],
          highlights: [
            {
              lead: 'Keeping Tools Steady',
              summary:
                'Supported live Genesys setups as an intern, helping make sure everyday tools stayed steady and reliable for users',
            },
            {
              lead: 'Checking Errors & Updates',
              summary:
                'Looked into errors and bugs reported by users and helped apply requested Genesys system updates',
            },
            {
              lead: 'Teaming Up with IT',
              summary:
                'Worked side-by-side with the internal IT team to put practical fixes in place for end users',
            },
          ],
        },
      ],
    },
    skills: {
      index: '04 / STACK',
      title: 'Tools & Stack I Use',
      description:
        'The languages, frameworks, databases, and everyday dev tools I reach for when building and testing.',
      playLabel: 'Play',
      pauseLabel: 'Pause',
      playAria: 'Play technology carousels',
      pauseAria: 'Pause technology carousels',
      groupLabels: {
        'languages-frameworks': 'Languages & Frameworks',
        databases: 'Databases',
        'tools-testing': 'Tools & Testing',
      },
    },
    contact: {
      index: '05 / CONTACT',
      title: 'Got a Backend Project in Mind?',
      description:
        'Need help building an API, cleaning up a database, wiring up an ERP workflow, or fixing a stubborn backend? Drop me a message.',
      emailCta: 'Email Me',
      linkedinCta: 'LinkedIn',
      githubCta: 'GitHub',
      labels: {
        email: 'Email',
        location: 'Location',
        linkedin: 'LinkedIn',
        github: 'GitHub',
      },
      locationValue: 'Jakarta, Indonesia',
      copy: 'Copy',
      copied: 'Copied',
      copiedEmailAnnouncement: 'Email address copied to clipboard.',
    },
    footer: {
      dinoAlt: 'Google Chrome offline dinosaur runner animation',
      rights: 'All rights reserved.',
    },
};
