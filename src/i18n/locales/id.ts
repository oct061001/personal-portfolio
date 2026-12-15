import type { PortfolioTranslation } from '../translations';

export const idTranslation: PortfolioTranslation = {
    meta: {
      title: 'Octavionus Chandra | Backend Engineer',
    },
    header: {
      skipLink: 'Langsung ke konten utama',
      primaryNavAria: 'Navigasi utama',
      languageSelectLabel: 'Pilih bahasa',
      nav: {
        services: 'Layanan',
        systems: 'Sistem',
        experience: 'Pengalaman',
        skills: 'Keahlian',
        contact: 'Kontak',
      },
      cta: 'Hubungi Saya',
      themeSwitchToLight: 'Ganti ke tema terang',
      themeSwitchToDark: 'Ganti ke tema gelap',
    },
    hero: {
      eyebrowRole: 'Backend Engineer',
      location: 'Jakarta, Indonesia',
      headline: 'Saya membangun backend & API di balik aplikasi.',
      about:
        'Halo, saya Backend Engineer dengan 2,5 tahun pengalaman. Pengalaman saya mencakup platform manajemen dealer, supply chain, hingga otomasi ERP dan penagihan. Sehari-hari saya banyak membangun dengan C# (.NET 8 / ASP.NET Core & .NET Framework), Go, PHP (Laravel), SQL Server, dan PostgreSQL.',
      downloadCvCta: 'Unduh CV',
      secondaryCta: 'Lihat Hasil Kerja',
      portraitAriaLabel: 'Foto profil Octavionus Chandra',
      portraitLabel: 'Placeholder Foto',
      portraitHint: 'Pasang foto Anda di sini nanti',
    },
    services: {
      index: '01 / LAYANAN',
      title: 'Yang Bisa Saya Bangun',
      description:
        'Kode backend yang rapi, database terstruktur, dan API yang siap langsung dipakai tim web maupun mobile Anda.',
      technologiesSuffix: 'teknologi',
      items: [
        {
          id: 'api-backends',
          index: '01',
          title: 'API & Layanan Backend',
          description:
            'Endpoint GET/POST dan layanan backend yang rapi serta andal dengan C# (.NET 8 / ASP.NET Core & .NET Framework), Go, dan PHP (Laravel) untuk web, mobile, dan ERP.',
          tags: ['C# / .NET', 'Go', 'PHP (Laravel)', 'REST API'],
        },
        {
          id: 'database-architecture',
          index: '02',
          title: 'Desain & Pembaruan Database',
          description:
            'Merancang tabel, kolom, dan skema di SQL Server dan PostgreSQL dari nol—atau memperbarui struktur yang sudah ada dengan aman.',
          tags: ['SQL Server', 'PostgreSQL', 'Desain Skema', 'Integritas Data'],
        },
        {
          id: 'enterprise-erp',
          index: '03',
          title: 'Alur Bisnis & ERP',
          description:
            'Mengubah proses manual yang rumit menjadi alur backend yang solid—mulai dari perhitungan harga stok, manajemen dealer, sinkronisasi absensi, hingga penagihan kontrak.',
          tags: ['Integrasi ERP', 'Otomasi Excel', 'Otomasi Alur Kerja', 'Logika Bisnis'],
        },
        {
          id: 'qa-reliability',
          index: '04',
          title: 'Pengujian, Dokumentasi & Perbaikan Bug',
          description:
            'Bekerja erat dengan tim frontend, mobile, dan QA untuk menguji API, membereskan bug sebelum rilis, serta menulis dokumentasi dan changelog yang jelas.',
          tags: ['Swagger / Postman', 'Unit & Scenario Testing', 'Jenkins & SonarQube', 'Dokumentasi Teknis'],
        },
      ],
    },
    systems: {
      index: '02 / SISTEM',
      title: 'Sistem yang Pernah Saya Buat',
      description:
        'Penjelasan lebih detail soal backend, struktur database, hitungan harga, dan API yang saya buat untuk dealer mobil, pegadaian, distribusi, dan tim support.',
      filterGroupAria: 'Filter sistem berdasarkan teknologi',
      shippedBadge: 'DIRILIS',
      architectureLabel: 'Alur Arsitektur',
      stackSuffix: 'stack',
      filters: {
        all: 'Semua Sistem',
        dotnet: 'C# / .NET',
        laravel: 'PHP / Laravel',
        go: 'Go',
        operations: 'Operasional',
      },
      items: [
        {
          id: 'enterprise-dms-scm',
          title: 'Toyota Dealer Management & MPM (Honda) Supply Chain',
          clientOrCompany: 'PT. Besmart Global Indonesia',
          domain: 'Sistem Otomotif',
          category: 'dotnet',
          categoryLabel: 'C# / .NET',
          summary:
            'Backend web C# (.NET 8 / ASP.NET Core dan .NET Framework) serta database SQL Server untuk dua platform besar di dunia otomotif: Toyota Dealer Management System (.NET Framework 4.8, 4.5.2 & 4.5) dan MPM (Honda) Supply Chain Management (.NET 8).',
          metrics: [
            { value: '>80%', label: 'Cakupan tes di 10 modul' },
            { value: '-10ms', label: 'Rata-rata respons API lebih cepat' },
          ],
          deliverables: [
            {
              label: 'Backend Web',
              detail:
                'Membangun modul backend inti dengan C# — menggunakan .NET Framework (4.8, 4.5.2 & 4.5) untuk Toyota Dealer Management System dan .NET 8 / ASP.NET Core untuk MPM (Honda) Supply Chain Management.',
            },
            {
              label: 'Update Database',
              detail:
                'Membuat dan memperbarui tabel, kolom, dan struktur database SQL Server setiap kali ada dokumen desain baru atau permintaan perubahan.',
            },
            {
              label: 'Tes & Perbaikan Bug',
              detail:
                'Menyambungkan API bersama developer frontend dan bekerja bareng tim QA untuk unit test, tes fungsional, dan tes skenario agar bug beres sebelum rilis.',
            },
          ],
          stack: [
            'C#',
            '.NET 8 / ASP.NET Core',
            '.NET Framework',
            'SQL Server',
            'Desain Database',
            'Unit & Scenario Test',
            'Integrasi API',
          ],
        },
        {
          id: 'gadai-inventory-patrol',
          title: 'API Retur Stok, Patroli Cabang & Harga Kerusakan',
          clientOrCompany: 'Pusat Gadai Indonesia',
          domain: 'Gadai & Keuangan Ritel',
          category: 'laravel',
          categoryLabel: 'PHP / Laravel',
          summary:
            'Backend web internal PHP (Laravel), hitungan harga otomatis berdasarkan kerusakan barang, dan REST API yang dipakai dashboard web serta aplikasi patroli mobile.',
          metrics: [{ value: '20+', label: 'Cabang bergantung pada sistem' }],
          deliverables: [
            {
              label: 'Stok & Patroli Cabang',
              detail:
                'Membangun alur pengembalian barang ke inventaris agar stok langsung tercatat rapi, plus sistem patroli cabang untuk memantau pemeriksaan cabang dengan PHP (Laravel).',
            },
            {
              label: 'Hitungan Harga Kerusakan',
              detail:
                'Menulis logika penyesuaian harga barang rusak yang otomatis menghitung nilai akhir dari harga kategori, persentase kategori, dan persentase kerusakan.',
            },
            {
              label: 'Tabel & API Mobile',
              detail:
                'Menyiapkan tabel dan kolom database baru untuk aplikasi internal, lalu membuat serta menyambungkan REST API—termasuk API patroli cabang—bersama tim mobile dan frontend.',
            },
          ],
          stack: [
            'PHP',
            'Laravel',
            'REST API',
            'Logika Harga',
            'Desain Database',
            'API Mobile',
          ],
        },
        {
          id: 'sari-tirta-erp',
          title: 'Employee Self-Service & Integrasi ERP',
          clientOrCompany: 'Sari Tirta Group',
          domain: 'Distribusi & ERP',
          category: 'go',
          categoryLabel: 'Go',
          summary:
            'API backend Go dan utilitas desktop internal untuk menjalankan aplikasi Employee Self-Service, penagihan kontrak ERP Sari Tirta Indonesia, serta sinkronisasi stok dan absensi otomatis.',
          metrics: [{ value: '~10 jam/mgg', label: 'Jam kerja manual dihemat' }],
          deliverables: [
            {
              label: 'API ESS & ERP',
              detail:
                'Membangun API Go yang menjalankan aplikasi Employee Self-Service dan ERP Sari Tirta Indonesia—termasuk otomasi impor/ekspor data absensi dan penarikan pola kehadiran.',
            },
            {
              label: 'Endpoint Tagihan Kontrak',
              detail:
                'Membangun endpoint GET dan POST untuk mengurus kontrak pelanggan, otomatis menghitung total tagihan kontrak, dan menyimpan detail pelanggan ke PostgreSQL.',
            },
            {
              label: 'Tool Desktop Sinkronisasi',
              detail:
                'Membuat aplikasi desktop internal untuk memasukkan stok marketplace langsung ke PostgreSQL dan Excel, mengisi otomatis sheet absensi ke Excel, serta membuat dan menetapkan kontrak pelanggan.',
            },
          ],
          stack: [
            'Go',
            'PostgreSQL',
            'REST API',
            'Tagihan Kontrak',
            'Tool Excel',
            'Dokumentasi',
          ],
        },
        {
          id: 'genesys-operations',
          title: 'Stabilitas & Pembaruan Sistem Genesys',
          clientOrCompany: 'Phintraco Consulting',
          domain: 'Sistem Support · Magang',
          category: 'operations',
          categoryLabel: 'Operasional',
          summary:
            'Menjaga sistem contact-center Genesys tetap lancar setiap hari, menelusuri sumber error pengguna, dan menerapkan pembaruan sistem sesuai permintaan.',
          deliverables: [
            {
              label: 'Lancar Setiap Hari',
              detail:
                'Menjaga layanan Genesys yang aktif dipakai agar tetap stabil dan bisa diandalkan setiap hari oleh pengguna.',
            },
            {
              label: 'Lacak Error & Update',
              detail:
                'Menelusuri error dan bug yang dilaporkan pengguna, mencari sumber masalahnya, lalu menerapkan pembaruan sistem Genesys dengan rapi.',
            },
            {
              label: 'Kerja Bareng Tim IT',
              detail:
                'Bekerja langsung bersama tim IT internal untuk mengetes perbaikan dan menyiapkan solusi praktis bagi pengguna.',
            },
          ],
          stack: [
            'Genesys',
            'Perbaikan Bug',
            'Dukungan Harian',
            'Update Sistem',
            'Kerja Tim IT',
          ],
        },
      ],
    },
    experience: {
      index: '03 / PENGALAMAN',
      title: 'Riwayat Kerja',
      description:
        'Gambaran lebih lengkap soal kerja harian saya di tiap tempat—mulai dari mengerjakan desain spec, tes bareng QA dan tim mobile, merawat aplikasi berjalan, sampai menulis panduan.',
      focusSuffix: 'fokus',
      items: [
        {
          id: 'besmart',
          role: 'Junior Backend Developer',
          company: 'PT. Besmart Global Indonesia',
          domain: 'Aplikasi Dealer & Supply Chain',
          period: 'Juli 2025 – Oktober 2026',
          duration: '1 thn 4 bln',
          stackLabel: 'Fokus',
          stack: ['C#', '.NET 8 / ASP.NET Core', '.NET Framework', 'QA & Testing'],
          highlights: [
            {
              lead: 'Mengerjakan Sesuai Desain Klien',
              summary:
                'Membangun modul backend dengan C# (.NET 8 / ASP.NET Core dan .NET Framework 4.8/4.5.2/4.5) mengikuti dokumen desain klien untuk platform otomotif Toyota dan MPM (Honda)',
            },
            {
              lead: 'Menyesuaikan Database Saat Ada Perubahan',
              summary:
                'Menambah tabel SQL Server dan memperbarui struktur database setiap kali spesifikasi berubah atau ada change request baru',
            },
            {
              lead: 'Tes Bareng QA & Frontend',
              summary:
                'Bekerja rapat dengan QA dan developer frontend selama integrasi API, unit test, dan functional/scenario testing untuk fitur yang diminta',
            },
            {
              lead: 'Bereskan Bug Sebelum Rilis',
              summary:
                'Melacak dan memperbaiki bug backend yang ditemukan selama fase pengujian di berbagai modul terkait',
            },
          ],
        },
        {
          id: 'pusat-gadai',
          role: 'Backend Developer',
          company: 'Pusat Gadai Indonesia',
          domain: 'Keuangan & Aplikasi Cabang',
          period: 'Desember 2024 – Maret 2025',
          duration: '4 bln',
          stackLabel: 'Fokus',
          stack: ['PHP', 'Laravel', 'Desain Tabel', 'API Mobile & Web'],
          highlights: [
            {
              lead: 'Fitur Backend Internal',
              summary:
                'Membangun fitur backend baru dengan PHP (Laravel) untuk menopang aplikasi operasional cabang dan perhitungan berbasis aturan',
            },
            {
              lead: 'Merancang Tabel & Kolom',
              summary:
                'Merancang tabel dan kolom database dari awal agar data aplikasi internal tersimpan rapi dan terstruktur',
            },
            {
              lead: 'Integrasi Tim Mobile & Web',
              summary:
                'Bekerja sama dengan developer aplikasi mobile dan frontend untuk membuat, menyambungkan, dan mengetes endpoint API bersama',
            },
            {
              lead: 'Merawat Aplikasi Berjalan',
              summary:
                'Memelihara dan memperbarui aplikasi internal yang sudah ada supaya tim cabang tetap bisa memakainya tanpa hambatan',
            },
          ],
        },
        {
          id: 'sari-tirta',
          role: 'Software Engineer',
          company: 'Sari Tirta Group',
          domain: 'ERP & Otomasi Kantor',
          period: 'Mei 2024 – November 2024',
          duration: '7 bln',
          stackLabel: 'Fokus',
          stack: ['Go', 'PostgreSQL', 'Perencanaan', 'Panduan & Changelog'],
          highlights: [
            {
              lead: 'Mengumpulkan Kebutuhan',
              summary:
                'Berdiskusi langsung dengan tim terkait untuk mengumpulkan kebutuhan proyek sebelum membangun backend Go dan tool desktop',
            },
            {
              lead: 'Mengurangi Kerja Manual',
              summary:
                'Mengganti pekerjaan manual berulang seputar stok marketplace, sheet absensi Excel, data PostgreSQL, dan pembagian kontrak',
            },
            {
              lead: 'Menjaga Aplikasi Aktif',
              summary:
                'Memelihara aplikasi perusahaan yang sudah berjalan sambil menambah fitur baru agar kerja operasional kantor tetap lancar',
            },
            {
              lead: 'Menulis Dokumentasi & Changelog',
              summary:
                'Menulis dokumentasi teknis untuk developer, panduan pengguna yang jelas untuk staf, dan catatan rilis setiap pembaruan',
            },
          ],
        },
        {
          id: 'phintraco',
          role: 'Technical Consultant Intern',
          company: 'Phintraco Consulting',
          domain: 'Support Contact Center · Magang',
          period: 'Februari 2022 – Februari 2023',
          duration: '1 thn',
          stackLabel: 'Fokus',
          stack: ['Genesys', 'Troubleshooting', 'Support IT'],
          highlights: [
            {
              lead: 'Menjaga Sistem Harian',
              summary:
                'Mendukung sistem Genesys aktif selama magang agar layanan tetap stabil dan bisa diandalkan pengguna setiap hari',
            },
            {
              lead: 'Mengecek Error & Update',
              summary:
                'Menelusuri laporan error serta bug dari pengguna dan membantu memasang pembaruan sistem Genesys yang diminta',
            },
            {
              lead: 'Kerja Bareng IT Internal',
              summary:
                'Bekerja berdampingan dengan tim IT internal untuk menyiapkan perbaikan nyata bagi pengguna akhir',
            },
          ],
        },
      ],
    },
    skills: {
      index: '04 / STACK',
      title: 'Teknologi & Alat yang Saya Pakai',
      description:
        'Bahasa pemrograman, framework, database, serta alat pengujian yang biasa saya pakai saat membangun sistem.',
      playLabel: 'Putar',
      pauseLabel: 'Jeda',
      playAria: 'Putar karosel teknologi',
      pauseAria: 'Jeda karosel teknologi',
      groupLabels: {
        'languages-frameworks': 'Bahasa & Framework',
        databases: 'Database',
        'tools-testing': 'Alat & Pengujian',
      },
    },
    contact: {
      index: '05 / KONTAK',
      title: 'Punya Proyek Backend yang Ingin Dibangun?',
      description:
        'Butuh bantuan membuat API, merapikan database, menghubungkan alur ERP, atau membereskan backend yang bermasalah? Kirim pesan saja.',
      emailCta: 'Email Saya',
      linkedinCta: 'LinkedIn',
      githubCta: 'GitHub',
      labels: {
        email: 'Email',
        location: 'Lokasi',
        linkedin: 'LinkedIn',
        github: 'GitHub',
      },
      locationValue: 'Jakarta, Indonesia',
      copy: 'Salin',
      copied: 'Tersalin',
      copiedEmailAnnouncement: 'Alamat email disalin ke papan klip.',
    },
    footer: {
      dinoAlt: 'Animasi dinosaurus lari offline Google Chrome',
      rights: 'Hak cipta dilindungi.',
    },
};
