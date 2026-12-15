import type { PortfolioTranslation } from '../translations';

export const jaTranslation: PortfolioTranslation = {
    meta: {
      title: 'Octavionus Chandra | バックエンドエンジニア',
    },
    header: {
      skipLink: 'メインコンテンツへ移動',
      primaryNavAria: 'メインナビゲーション',
      languageSelectLabel: '言語を選択',
      nav: {
        services: 'サービス',
        systems: '開発実績',
        experience: '職務経歴',
        skills: '技術スタック',
        contact: 'お問い合わせ',
      },
      cta: '相談する',
      themeSwitchToLight: 'ライトテーマに切り替え',
      themeSwitchToDark: 'ダークテーマに切り替え',
    },
    hero: {
      eyebrowRole: 'バックエンドエンジニア',
      location: 'インドネシア・ジャカルタ',
      headline: 'アプリを支えるバックエンドと API をつくります。',
      about:
        'はじめまして、実務経験2.5年のバックエンドエンジニアです。自動車ディーラー管理やサプライチェーン基盤、ERP自動化・請求処理まで幅広く手がけ、主に C# (.NET 8 / ASP.NET Core・.NET Framework)、Go、PHP (Laravel)、SQL Server、PostgreSQL で開発しています。',
      downloadCvCta: 'CV をダウンロード',
      secondaryCta: 'つくったものを見る',
      portraitAriaLabel: 'Octavionus Chandra のプロフィール写真',
      portraitLabel: '写真プレースホルダー',
      portraitHint: 'あとで写真をここに配置します',
    },
    services: {
      index: '01 / サービス',
      title: 'お手伝いできること',
      description:
        'Web やモバイルのチームがそのまま繋いで使える、堅実なバックエンド、整ったデータベース、扱いやすい API を構築します。',
      technologiesSuffix: 'の技術',
      items: [
        {
          id: 'api-backends',
          index: '01',
          title: 'API・バックエンド構築',
          description:
            'C# (.NET 8 / ASP.NET Core・.NET Framework)、Go、PHP (Laravel) を用い、Web・モバイル・ERP 向けのクリーンで信頼性の高い GET/POST エンドポイントを開発します。',
          tags: ['C# / .NET', 'Go', 'PHP (Laravel)', 'REST API'],
        },
        {
          id: 'database-architecture',
          index: '02',
          title: 'DB 設計・スキーマ更新',
          description:
            'SQL Server や PostgreSQL での新規テーブル・カラム設計から、仕様変更に伴う既存スキーマの安全なアップデートまで対応します。',
          tags: ['SQL Server', 'PostgreSQL', 'スキーマ設計', 'データ整合性'],
        },
        {
          id: 'enterprise-erp',
          index: '03',
          title: '業務フロー・ERP 自動化',
          description:
            '手作業が煩雑な業務を安定したバックエンド処理へ置き換えます（在庫価格計算、ディーラー管理、勤怠連携、契約請求など）。',
          tags: ['ERP 連携', 'Excel 自動化', '業務自動化', 'ビジネスロジック'],
        },
        {
          id: 'qa-reliability',
          index: '04',
          title: 'テスト・ドキュメント・不具合修正',
          description:
            'フロントエンド・モバイル・QA チームと連携して API を検証し、リリース前のバグ修正や分かりやすい仕様書・変更履歴の作成を行います。',
          tags: ['Swagger / Postman', '単体・シナリオテスト', 'Jenkins & SonarQube', '技術ドキュメント'],
        },
      ],
    },
    systems: {
      index: '02 / 開発実績',
      title: 'つくったシステム',
      description:
        '自動車ディーラー、質屋・リテール金融、流通、サポート現場向けに開発したバックエンド、テーブル設計、価格ルール、API の詳しい内容です。',
      filterGroupAria: '技術別にシステムを絞り込む',
      shippedBadge: '稼働中',
      architectureLabel: 'アーキテクチャ構成',
      stackSuffix: 'の技術スタック',
      filters: {
        all: 'すべて',
        dotnet: 'C# / .NET',
        laravel: 'PHP / Laravel',
        go: 'Go',
        operations: 'システム運用',
      },
      items: [
        {
          id: 'enterprise-dms-scm',
          title: 'Toyota ディーラー管理 & MPM (Honda) サプライチェーン',
          clientOrCompany: 'PT. Besmart Global Indonesia',
          domain: '自動車システム',
          category: 'dotnet',
          categoryLabel: 'C# / .NET',
          summary:
            'Toyota ディーラー管理システム (.NET Framework 4.8 / 4.5.2 / 4.5) と MPM (Honda) サプライチェーン管理 (.NET 8) という 2 つの大きな自動車向け基盤を支える C# (.NET 8 / ASP.NET Core・.NET Framework) Web バックエンドと SQL Server データベース。',
          metrics: [
            { value: '>80%', label: '10モジュールでのテスト網羅率' },
            { value: '-10ms', label: 'API 平均レスポンス時間を短縮' },
          ],
          deliverables: [
            {
              label: 'Web バックエンド',
              detail:
                'C# を使い、Toyota ディーラー管理システム向けには .NET Framework (4.8 / 4.5.2 / 4.5)、MPM (Honda) サプライチェーン管理向けには .NET 8 / ASP.NET Core で中心となるバックエンド機能を開発しました。',
            },
            {
              label: 'DB の追加・更新',
              detail:
                '新しい設計書やクライアントからの変更依頼が届くたびに、SQL Server のテーブル、カラム、DB 構造を追加・更新しました。',
            },
            {
              label: 'テストとバグ修正',
              detail:
                'フロントエンド担当と API をつなぎ、QA チームと一緒に単体テスト・機能テスト・シナリオテストを行ってリリース前にバグを直しました。',
            },
          ],
          stack: [
            'C#',
            '.NET 8 / ASP.NET Core',
            '.NET Framework',
            'SQL Server',
            'DB 設計',
            '単体・シナリオテスト',
            'API 連携',
          ],
        },
        {
          id: 'gadai-inventory-patrol',
          title: '在庫返却・店舗巡回・破損査定価格 API',
          clientOrCompany: 'Pusat Gadai Indonesia',
          domain: '質屋・リテール金融',
          category: 'laravel',
          categoryLabel: 'PHP / Laravel',
          summary:
            'PHP (Laravel) で組んだ社内 Web バックエンド、傷みに応じた自動価格計算ロジック、店舗向け Web 画面とモバイル巡回アプリの両方で使う REST API。',
          metrics: [{ value: '20+', label: 'システムを利用する店舗数' }],
          deliverables: [
            {
              label: '在庫返却と店舗巡回',
              detail:
                'PHP (Laravel) で返却商品をスムーズに在庫へ戻すワークフローと、各店舗の巡回チェックを記録する店舗巡回システムを構築しました。',
            },
            {
              label: '破損時の価格計算',
              detail:
                'カテゴリ基本価格・カテゴリ調整率・損傷率の 3 つから最終価格を自動算出する、傷みに応じた価格調整ロジックを実装しました。',
            },
            {
              label: 'テーブル & モバイル API',
              detail:
                '社内アプリ向けの新しいテーブルとカラムを用意し、店舗巡回 API をはじめとする REST API をモバイル・フロントエンド担当と一緒に組み込みました。',
            },
          ],
          stack: [
            'PHP',
            'Laravel',
            'REST API',
            '価格計算ロジック',
            'DB 設計',
            'モバイル API',
          ],
        },
        {
          id: 'sari-tirta-erp',
          title: '従業員セルフサービス & ERP 連携スイート',
          clientOrCompany: 'Sari Tirta Group',
          domain: '流通 & ERP',
          category: 'go',
          categoryLabel: 'Go',
          summary:
            '従業員セルフサービスアプリ、Sari Tirta Indonesia の ERP 契約請求、在庫・勤怠の自動同期を動かす Go バックエンド API と社内デスクトップツール。',
          metrics: [{ value: '約10時間/週', label: '手作業の工数削減' }],
          deliverables: [
            {
              label: 'ESS・ERP API',
              detail:
                '従業員セルフサービスアプリと Sari Tirta Indonesia の ERP 向けの Go API を開発し、勤怠データの入出力と勤務パターン取得を自動化しました。',
            },
            {
              label: '契約請求エンドポイント',
              detail:
                '顧客契約の管理、契約請求合計の自動計算、顧客情報の PostgreSQL への保存を行う GET / POST エンドポイントを実装しました。',
            },
            {
              label: '社内同期ツール',
              detail:
                'モール在庫を直接 PostgreSQL と Excel に取り込み、Excel の勤怠表を自動記入し、DB で顧客契約を作成・割り当てる社内デスクトップツールをつくりました。',
            },
          ],
          stack: [
            'Go',
            'PostgreSQL',
            'REST API',
            '契約請求計算',
            'Excel ツール',
            '技術ドキュメント',
          ],
        },
        {
          id: 'genesys-operations',
          title: 'Genesys 安定運用 & システム改修',
          clientOrCompany: 'Phintraco Consulting',
          domain: 'サポートシステム · インターン',
          category: 'operations',
          categoryLabel: 'システム運用',
          summary:
            '本番の Genesys コンタクトセンター環境が毎日安定して動くように保ち、利用者からのエラー調査とシステム更新を実施。',
          deliverables: [
            {
              label: '毎日の安定稼働',
              detail:
                'チームが毎日使う本番 Genesys 製品を、途切れなく安定した状態で保ちました。',
            },
            {
              label: 'エラー調査と更新',
              detail:
                '利用者から報告されたエラーやバグの原因を追って直し、要望に応じた Genesys の更新を確実に反映しました。',
            },
            {
              label: 'IT チームとの協力',
              detail:
                '社内 IT チームとすぐ隣で協力して修正を確認し、現場で使える実用的な改善を届けました。',
            },
          ],
          stack: [
            'Genesys',
            'バグ修正',
            '日常サポート',
            'システム更新',
            'IT 連携',
          ],
        },
      ],
    },
    experience: {
      index: '03 / 職務経歴',
      title: 'これまでの経歴',
      description:
        '各職場での日々の役割—仕様書からの開発、QA やモバイル担当とのテスト、既存アプリの保守やマニュアル執筆などの詳しい内容です。',
      focusSuffix: '担当領域',
      items: [
        {
          id: 'besmart',
          role: 'Junior Backend Developer',
          company: 'PT. Besmart Global Indonesia',
          domain: '自動車・サプライチェーン基盤',
          period: '2025年7月 – 2026年10月',
          duration: '1年4ヶ月',
          stackLabel: '担当',
          stack: ['C#', '.NET 8 / ASP.NET Core', '.NET Framework', 'QA・テスト'],
          highlights: [
            {
              lead: '仕様書に沿った実装',
              summary:
                'クライアントの設計書をもとに、C# (.NET 8 / ASP.NET Core および .NET Framework 4.8/4.5.2/4.5) で Toyota や MPM (Honda) 向けプラットフォームのバックエンド機能を開発',
            },
            {
              lead: '依頼に応じた DB 更新',
              summary:
                '仕様が変わったり変更依頼が入ったりするたびに、SQL Server のテーブル追加や構造の更新を実施',
            },
            {
              lead: 'QA・フロントとのテスト',
              summary:
                'API 結合、単体テスト、機能/シナリオテストの場面で QA テスターやフロントエンド担当と密に協力',
            },
            {
              lead: '納品前のバグ修正',
              summary:
                'テスト段階で見つかった担当モジュールのバックエンドの不具合を追跡して修正',
            },
          ],
        },
        {
          id: 'pusat-gadai',
          role: 'Backend Developer',
          company: 'Pusat Gadai Indonesia',
          domain: '金融・店舗向けシステム',
          period: '2024年12月 – 2025年3月',
          duration: '4ヶ月',
          stackLabel: '担当',
          stack: ['PHP', 'Laravel', 'テーブル設計', 'モバイル & Web API'],
          highlights: [
            {
              lead: '社内向け機能の開発',
              summary:
                '店舗の日々の業務やルールベースの価格計算を支える PHP (Laravel) バックエンド機能を構築',
            },
            {
              lead: 'テーブル・カラム設計',
              summary:
                '社内アプリのデータを見やすくきちんと保存できるよう、ゼロから DB テーブルとカラムを設計',
            },
            {
              lead: 'モバイル・Web との連携',
              summary:
                'モバイルアプリ担当やフロントエンド開発者と直接やり取りしながら、API の作成・接続・テストを実施',
            },
            {
              lead: '既存アプリの保守',
              summary:
                '店舗スタッフが毎日問題なく使えるよう、既存の社内アプリの保守とアップデートを継続',
            },
          ],
        },
        {
          id: 'sari-tirta',
          role: 'Software Engineer',
          company: 'Sari Tirta Group',
          domain: 'ERP・事務作業の自動化',
          period: '2024年5月 – 2024年11月',
          duration: '7ヶ月',
          stackLabel: '担当',
          stack: ['Go', 'PostgreSQL', '要件整理', 'ガイド・更新履歴'],
          highlights: [
            {
              lead: '要望のヒアリング',
              summary:
                'チームメンバーと直接話して要望を整理してから、Go バックエンドや社内デスクトップツールを作成',
            },
            {
              lead: '手作業の自動化',
              summary:
                'モール在庫、Excel 勤怠シート、PostgreSQL データ、契約割り当てにまたがる繰り返しの手作業を自動化',
            },
            {
              lead: '動いているアプリの保守',
              summary:
                '新機能をつくりながら既存の社内アプリも安定して動かせるよう保守し、毎日の業務をサポート',
            },
            {
              lead: '説明書・変更履歴の作成',
              summary:
                '開発者向けの技術ドキュメント、社員向けの分かりやすいユーザーガイド、更新履歴（リリースノート）を執筆',
            },
          ],
        },
        {
          id: 'phintraco',
          role: 'Technical Consultant (インターン)',
          company: 'Phintraco Consulting',
          domain: 'コンタクトセンター運用 · インターンシップ',
          period: '2022年2月 – 2023年2月',
          duration: '1年',
          stackLabel: '担当',
          stack: ['Genesys', 'トラブル対応', 'IT サポート'],
          highlights: [
            {
              lead: '日々の安定サポート',
              summary:
                'インターンとして本番 Genesys 環境をサポートし、利用者が毎日安心して使える安定性を維持',
            },
            {
              lead: 'エラー調査と反映',
              summary:
                'ユーザーから報告されたエラーや不具合を調べ、依頼された Genesys の更新適用を支援',
            },
            {
              lead: '社内 IT との共同作業',
              summary:
                '社内 IT チームと肩を並べて働き、利用者にとって実用的で分かりやすい解決策を形に',
            },
          ],
        },
      ],
    },
    skills: {
      index: '04 / 技術スタック',
      title: '使用している技術とツール',
      description:
        'システム構築やテストの現場で普段から手に取っている言語、フレームワーク、データベース、開発ツールです。',
      playLabel: '再生',
      pauseLabel: '一時停止',
      playAria: '技術スタックのカルーセルを再生',
      pauseAria: '技術スタックのカルーセルを一時停止',
      groupLabels: {
        'languages-frameworks': '言語・フレームワーク',
        databases: 'データベース',
        'tools-testing': 'ツール・テスト',
      },
    },
    contact: {
      index: '05 / お問い合わせ',
      title: 'バックエンドのご相談はありますか？',
      description:
        'API の新規構築、データベース整理、ERP 業務連携、なかなか直らないバックエンドの不調など、ぜひお気軽にご連絡ください。',
      emailCta: 'メールする',
      linkedinCta: 'LinkedIn',
      githubCta: 'GitHub',
      labels: {
        email: 'メール',
        location: '拠点',
        linkedin: 'LinkedIn',
        github: 'GitHub',
      },
      locationValue: 'インドネシア・ジャカルタ',
      copy: 'コピー',
      copied: 'コピー済み',
      copiedEmailAnnouncement: 'メールアドレスをクリップボードにコピーしました。',
    },
    footer: {
      dinoAlt: 'Google Chrome オフライン恐竜ランナーアニメーション',
      rights: 'All rights reserved.',
    },
};
