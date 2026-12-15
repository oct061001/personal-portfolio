import type { PortfolioTranslation } from '../translations';

export const zhTranslation: PortfolioTranslation = {
    meta: {
      title: 'Octavionus Chandra | 后端工程师',
    },
    header: {
      skipLink: '跳至主要内容',
      primaryNavAria: '主导航',
      languageSelectLabel: '选择语言',
      nav: {
        services: '服务',
        systems: '系统案例',
        experience: '工作经历',
        skills: '技术栈',
        contact: '联系',
      },
      cta: '联系我',
      themeSwitchToLight: '切换到浅色主题',
      themeSwitchToDark: '切换到深色主题',
    },
    hero: {
      eyebrowRole: '后端工程师',
      location: '印度尼西亚 · 雅加达',
      headline: '专注于构建应用背后的稳定后端与 API。',
      about:
        '你好，我是一名拥有 2.5 年经验的后端工程师。过往项目涵盖经销商管理、供应链平台到 ERP 自动化与合同计费，主要使用 C# (.NET 8 / ASP.NET Core 与 .NET Framework)、Go、PHP (Laravel)、SQL Server 和 PostgreSQL 进行开发。',
      downloadCvCta: '下载简历',
      secondaryCta: '查看项目成果',
      portraitAriaLabel: 'Octavionus Chandra 的个人照片',
      portraitLabel: '照片预留位',
      portraitHint: '稍后可在此放入个人照片',
    },
    services: {
      index: '01 / 服务内容',
      title: '我能为你做什么',
      description: '扎实的后端代码、清晰的数据库结构，以及网页或移动端团队可直接对接的可靠 API。',
      technologiesSuffix: '技术栈',
      items: [
        {
          id: 'api-backends',
          index: '01',
          title: 'API 与后端服务',
          description:
            '使用 C# (.NET 8 / ASP.NET Core 与 .NET Framework)、Go 和 PHP (Laravel) 打造干净可靠的 GET/POST 接口与后端服务，满足 Web、移动端与 ERP 系统需求。',
          tags: ['C# / .NET', 'Go', 'PHP (Laravel)', 'REST API'],
        },
        {
          id: 'database-architecture',
          index: '02',
          title: '数据库设计与迭代',
          description:
            '在 SQL Server 与 PostgreSQL 中从零搭建数据表、字段与 Schema，或随业务需求安全地扩展现有结构。',
          tags: ['SQL Server', 'PostgreSQL', 'Schema 设计', '数据一致性'],
        },
        {
          id: 'enterprise-erp',
          index: '03',
          title: '业务流与 ERP 自动化',
          description:
            '把繁琐的人工流程变成可靠的后端自动化——涵盖库存折损定价、经销商管理、考勤同步与合同计费。',
          tags: ['ERP 集成', 'Excel 自动化', '流程自动化', '业务逻辑'],
        },
        {
          id: 'qa-reliability',
          index: '04',
          title: '测试、文档与故障修复',
          description:
            '与前端、移动端和 QA 紧密协作，在上线前验证接口、排查修复 Bug，并维护清晰的技术文档与更新日志。',
          tags: ['Swagger / Postman', '单元与场景测试', 'Jenkins & SonarQube', '技术文档'],
        },
      ],
    },
    systems: {
      index: '02 / 系统案例',
      title: '我做过的系统',
      description:
        '详细介绍我为汽车经销商、典当门店、分销企业和客服团队搭建的后端、数据库表、算价规则和 API。',
      filterGroupAria: '按技术筛选系统',
      shippedBadge: '已上线',
      architectureLabel: '系统架构流',
      stackSuffix: '技术栈',
      filters: {
        all: '全部系统',
        dotnet: 'C# / .NET',
        laravel: 'PHP / Laravel',
        go: 'Go',
        operations: '系统运维',
      },
      items: [
        {
          id: 'enterprise-dms-scm',
          title: 'Toyota 经销商管理与 MPM (Honda) 供应链系统',
          clientOrCompany: 'PT. Besmart Global Indonesia',
          domain: '汽车业务系统',
          category: 'dotnet',
          categoryLabel: 'C# / .NET',
          summary:
            '用 C# (.NET 8 / ASP.NET Core 与 .NET Framework) 和 SQL Server 为两大汽车业务平台——Toyota 经销商管理系统 (.NET Framework 4.8 / 4.5.2 / 4.5) 和 MPM (Honda) 供应链管理系统 (.NET 8) 打造的 Web 后端。',
          metrics: [
            { value: '>80%', label: '10 个模块测试覆盖率' },
            { value: '-10ms', label: 'API 平均响应耗时缩短' },
          ],
          deliverables: [
            {
              label: 'Web 后端开发',
              detail:
                '使用 C# 开发核心后端模块——分别基于 .NET Framework (4.8 / 4.5.2 / 4.5) 支撑 Toyota 经销商管理流程，以及基于 .NET 8 / ASP.NET Core 支撑 MPM (Honda) 供应链业务。',
            },
            {
              label: '数据库更新',
              detail:
                '每次有新设计文档或客户变更需求时，及时新建和调整 SQL Server 数据表、字段和库表结构。',
            },
            {
              label: '测试与修 Bug',
              detail:
                '配合前端对接 API，并和 QA 团队一起做单元测试、功能测试和场景测试，把上线前发现的 Bug 解决干净。',
            },
          ],
          stack: [
            'C#',
            '.NET 8 / ASP.NET Core',
            '.NET Framework',
            'SQL Server',
            '数据库设计',
            '单元与场景测试',
            'API 对接',
          ],
        },
        {
          id: 'gadai-inventory-patrol',
          title: '库存退回、门店巡检与定损定价 API',
          clientOrCompany: 'Pusat Gadai Indonesia',
          domain: '典当与零售金融',
          category: 'laravel',
          categoryLabel: 'PHP / Laravel',
          summary:
            '基于 PHP (Laravel) 的内部 Web 后台、按损坏情况自动算价的功能，以及供门店网页和手机巡检 App 调用的 REST API。',
          metrics: [{ value: '20+', label: '门店依赖该系统运行' }],
          deliverables: [
            {
              label: '退库与门店巡检',
              detail:
                '用 PHP (Laravel) 开发物品退回库存流程，让退回物品顺畅回到库存记录中，同时搭建用于跟踪巡检的门店巡检系统。',
            },
            {
              label: '定损算价规则',
              detail:
                '编写按物品损坏程度调价的逻辑——根据品类基础价、品类百分比调整和损坏扣减比例，自动算出最终价格。',
            },
            {
              label: '建表与手机端接口',
              detail:
                '为内部应用设计新的数据表和字段，并与手机端和前端同事联调门店巡检 API 等 REST 接口。',
            },
          ],
          stack: [
            'PHP',
            'Laravel',
            'REST API',
            '算价逻辑',
            '数据库设计',
            '手机端接口',
          ],
        },
        {
          id: 'sari-tirta-erp',
          title: '员工自助服务与 ERP 集成套件',
          clientOrCompany: 'Sari Tirta Group',
          domain: '分销与 ERP',
          category: 'go',
          categoryLabel: 'Go',
          summary:
            '用 Go 开发的 Web API 和内部桌面小工具，负责驱动员工自助应用、Sari Tirta Indonesia 的 ERP 合同算账，以及库存与考勤自动同步。',
          metrics: [{ value: '~10 小时/周', label: '节省人工工时' }],
          deliverables: [
            {
              label: '员工自助与 ERP 接口',
              detail:
                '使用 Go 开发员工自助应用和 Sari Tirta Indonesia ERP 的后端 API，自动完成员工考勤导入导出和排班规律查询。',
            },
            {
              label: '合同算账接口',
              detail:
                '开发管理客户合同的 GET 和 POST 接口，自动计算合同总账单并把客户详情保存到 PostgreSQL。',
            },
            {
              label: '桌面同步工具',
              detail:
                '开发内部桌面工具，把平台库存直接导入 PostgreSQL 和 Excel、自动填好员工考勤 Excel，并在数据库里创建和分配客户合同。',
            },
          ],
          stack: [
            'Go',
            'PostgreSQL',
            'REST API',
            '合同计费',
            'Excel 工具',
            '技术文档',
          ],
        },
        {
          id: 'genesys-operations',
          title: 'Genesys 系统稳定性保障与变更',
          clientOrCompany: 'Phintraco Consulting',
          domain: '客服支持系统 · 实习',
          category: 'operations',
          categoryLabel: '系统运维',
          summary:
            '确保线上的企业级 Genesys 客服系统日常稳定运行、追查用户遇到的问题并按要求完成系统更新。',
          deliverables: [
            {
              label: '日常稳定运行',
              detail: '保证日常业务中团队成员使用的 Genesys 系统平稳顺畅、不易出错。',
            },
            {
              label: '查错与系统更新',
              detail: '追查用户上报的报错和 Bug，找到触发原因，并按要求顺利上线 Genesys 更新。',
            },
            {
              label: '配合 IT 团队',
              detail: '直接与内部 IT 同事一起测试修复方案，为业务用户解决实际难题。',
            },
          ],
          stack: ['Genesys', '修 Bug', '日常支持', '系统更新', 'IT 协作'],
        },
      ],
    },
    experience: {
      index: '03 / 工作经历',
      title: '工作经历',
      description:
        '每段工作里的日常职责与合作方式——从看懂设计文档、配合 QA 和手机端开发测试，到维护旧系统和写手册。',
      focusSuffix: '技术方向',
      items: [
        {
          id: 'besmart',
          role: 'Junior Backend Developer',
          company: 'PT. Besmart Global Indonesia',
          domain: '汽车与供应链系统',
          period: '2025年7月 – 2026年10月',
          duration: '1年4个月',
          stackLabel: '方向',
          stack: ['C#', '.NET 8 / ASP.NET Core', '.NET Framework', 'QA 与测试'],
          highlights: [
            {
              lead: '按客户文档开发',
              summary:
                '按照客户的设计说明书，使用 C# (.NET 8 / ASP.NET Core 与 .NET Framework 4.8/4.5.2/4.5) 为 Toyota 和 MPM (Honda) 汽车业务平台开发后端模块',
            },
            {
              lead: '随需求调整数据库',
              summary:
                '当项目设计变化或收到客户变更请求时，及时新增 SQL Server 表并修改库表结构',
            },
            {
              lead: '和 QA 及前端配合测试',
              summary:
                '在接口联调、单元测试以及功能/场景测试阶段与前端和 QA 紧密配合',
            },
            {
              lead: '交付前修好 Bug',
              summary:
                '定位并修复测试过程中在各需求模块里发现的后端 Bug，确保顺利上线',
            },
          ],
        },
        {
          id: 'pusat-gadai',
          role: 'Backend Developer',
          company: 'Pusat Gadai Indonesia',
          domain: '金融与门店系统',
          period: '2024年12月 – 2025年3月',
          duration: '4个月',
          stackLabel: '方向',
          stack: ['PHP', 'Laravel', '建表设计', '手机与 Web 接口'],
          highlights: [
            {
              lead: '开发内部后台功能',
              summary:
                '用 PHP (Laravel) 开发新的后端功能，支持各门店日常流程和按规则算价',
            },
            {
              lead: '从零设计表和字段',
              summary:
                '为内部应用从头规划数据表和字段，让业务数据存得清晰稳妥',
            },
            {
              lead: '多端联合对接接口',
              summary:
                '与手机 App 开发和前端同事一起设计、对接并测试 API 接口',
            },
            {
              lead: '维护并迭代现有应用',
              summary:
                '持续维护和更新既有的内部应用，保证门店人员每天都能顺畅使用',
            },
          ],
        },
        {
          id: 'sari-tirta',
          role: 'Software Engineer',
          company: 'Sari Tirta Group',
          domain: 'ERP 与办公自动化',
          period: '2024年5月 – 2024年11月',
          duration: '7个月',
          stackLabel: '方向',
          stack: ['Go', 'PostgreSQL', '需求沟通', '文档与日志'],
          highlights: [
            {
              lead: '对接团队梳理需求',
              summary:
                '直接和团队沟通需求细节，然后再把它们做成 Go 后端服务和内部桌面工具',
            },
            {
              lead: '减少繁琐手工操作',
              summary:
                '把平台库存、Excel 考勤表、PostgreSQL 记录和客户合同分配串成自动流程，省去重复手工',
            },
            {
              lead: '维护正在运行的系统',
              summary:
                '在开发新功能的同时照顾好现有系统，让公司日常办公稳定不掉链子',
            },
            {
              lead: '编写文档与更新日志',
              summary:
                '为开发写清楚的技术文档、为同事写易懂的使用手册，并记录每个版本的更新日志',
            },
          ],
        },
        {
          id: 'phintraco',
          role: 'Technical Consultant (实习)',
          company: 'Phintraco Consulting',
          domain: '客服中心支持 · 实习',
          period: '2022年2月 – 2023年2月',
          duration: '1年',
          stackLabel: '方向',
          stack: ['Genesys', '故障排查', 'IT 支持'],
          highlights: [
            {
              lead: '保障日常系统稳定',
              summary:
                '实习期间协助支持线上 Genesys 环境，保障大家每天使用的工具平稳可靠',
            },
            {
              lead: '排查报错与协助更新',
              summary:
                '跟进用户反馈的报错和 Bug，并协助落实大家需要的 Genesys 系统更新',
            },
            {
              lead: '配合内部 IT 团队',
              summary:
                '与客户内部 IT 同事并肩协作，把实用的解决措施落到业务一线',
            },
          ],
        },
      ],
    },
    skills: {
      index: '04 / 技术栈',
      title: '常用工具与技术栈',
      description: '日常开发、建库与测试最常使用的编程语言、框架、数据库和工程工具。',
      playLabel: '播放',
      pauseLabel: '暂停',
      playAria: '播放技术栈轮播',
      pauseAria: '暂停技术栈轮播',
      groupLabels: {
        'languages-frameworks': '语言与框架',
        databases: '数据库',
        'tools-testing': '工具与测试',
      },
    },
    contact: {
      index: '05 / 联系方式',
      title: '有后端项目想聊聊吗？',
      description:
        '无论是搭建新 API、梳理数据库架构、打通 ERP 流程，还是排查难缠的后端 Bug，都欢迎直接联系我。',
      emailCta: '发送邮件',
      linkedinCta: 'LinkedIn',
      githubCta: 'GitHub',
      labels: {
        email: '邮箱',
        location: '所在地',
        linkedin: 'LinkedIn',
        github: 'GitHub',
      },
      locationValue: '印度尼西亚 · 雅加达',
      copy: '复制',
      copied: '已复制',
      copiedEmailAnnouncement: '邮箱地址已复制到剪贴板。',
    },
    footer: {
      dinoAlt: 'Google Chrome 离线小恐龙奔跑动画',
      rights: '保留所有权利。',
    },
};
