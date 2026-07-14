/* ============================================================
   Portfolio – Main Script
   Author: Emir Özsucu
   Pattern: IIFE · Vanilla JS · ES6+
   ============================================================ */
;(function () {
  'use strict';

  /* ----------------------------------------------------------
     §1  DOM Helpers
  ---------------------------------------------------------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => c.querySelectorAll(s);

  /* ----------------------------------------------------------
     §2  Translations (TR / EN)
  ---------------------------------------------------------- */
  const translations = {
    en: {
      nav_home: 'Home',
      nav_about: 'About',
      nav_skills: 'Skills',
      nav_experience: 'Experience',
      nav_projects: 'Projects',
      nav_volunteer: 'Volunteer',
      nav_education: 'Education',
      nav_certificates: 'Certificates',
      nav_contact: 'Contact',
      hero_badge: "Hi, I'm",
      hero_desc: 'As an Android mobile developer, I build modern mobile apps with Kotlin, Jetpack Compose and MVVM architecture. Currently pursuing a Master\'s degree in MIS Engineering at Marmara University.',
      hero_btn_projects: 'View Projects',
      hero_btn_contact: 'Get in Touch',
      about_tag: 'About Me',
      about_title_1: 'Passionate About',
      about_title_2: 'Technology',
      about_text: 'I am a Management Information Systems graduate from Piri Reis University. I am currently pursuing my Master\'s degree in MIS Engineering at Marmara University. I develop mobile applications with Kotlin and Jetpack Compose, and I also work on web development and social media management. I am an AFAD volunteer and actively contribute to social responsibility projects.',
      about_stat_projects: 'Projects',
      about_stat_experience: 'Year Exp.',
      about_stat_volunteer: 'Volunteer',
      about_stat_tubitak: 'TÜBİTAK',
      skills_tag: 'Skills',
      skills_title_1: 'Technical',
      skills_title_2: 'Expertise',
      skills_tab_mobile: 'Mobile',
      skills_tab_backend: 'Backend',
      skills_tab_tools: 'Tools',
      skills_tab_design: 'Design',
      skills_tab_network: 'Network',
      exp_tag: 'Experience',
      exp_title_1: 'Professional',
      exp_title_2: 'Journey',
      exp_css_social_title: 'Social Media Manager',
      exp_css_social_date: 'Apr 2026 - Present',
      exp_css_social_desc: 'Creating creative content and visual designs for corporate social media accounts.',
      exp_css_web_title: 'Web Developer',
      exp_css_web_date: 'Mar 2026 - Apr 2026',
      exp_css_web_desc: 'Developed cssmarine.net website with UX-focused, fully mobile responsive digital architecture reflecting the company\'s services.',
      exp_kocsistem_title: 'Business Development & R&D Intern',
      exp_kocsistem_date: 'Jul 2024 - Aug 2024',
      exp_kocsistem_desc: 'Completed a 20-day mandatory internship at KoçSistem in Business Development and R&D departments. Gained hands-on experience with corporate project development processes and the R&D ecosystem.',
      proj_tag: 'Projects',
      proj_title_1: 'Featured',
      proj_title_2: 'Works',
      proj_marinatrack_title: 'MarinaTrack',
      proj_marinatrack_desc: 'Innovative mobile application for digitizing operational processes in the maritime sector. Ship stock management, maintenance tracking, and logistics optimization. Supported by TÜBİTAK 2209-A.',
      proj_ecommerce_title: 'E-Commerce App',
      proj_ecommerce_desc: 'Mobile e-commerce application developed with Kotlin during KoçSistem internship. Features include product listing, cart management and core e-commerce functionalities.',
      proj_askida_title: 'AskıdaPsikolog',
      proj_askida_desc: 'Mobile app providing free psychologist and dietitian support for students, developed for Google\'s UN Sustainable Development Goals challenge. Built with Java and Firebase.',
      proj_ford_title: 'Ford Otosan Financial Analysis',
      proj_ford_desc: 'Prepared and analyzed Ford Otomotiv\'s 5-year financial statements and created future projections as part of Financial Statements and Analysis course.',
      proj_cisco_title: 'Enterprise Network Architecture',
      proj_cisco_desc: 'End-to-end enterprise network infrastructure designed in Cisco Packet Tracer. Includes VLAN, OSPF, HSRP, IPSec VPN, ACLs and Port Security implementations.',
      vol_tag: 'Volunteer Work',
      vol_title_1: 'Social',
      vol_title_2: 'Impact',
      vol_afad_title: 'AFAD Support Volunteer',
      vol_afad_org: 'Ministry of Interior - AFAD',
      vol_afad_date: 'Apr 2024 - Present',
      vol_afad_desc: 'Trained in disaster awareness, basic first aid, and fire safety with theoretical and practical education modules.',
      vol_bak_title: 'Support Volunteer',
      vol_bak_org: 'Kadıköy Municipality Urban SAR Team',
      vol_bak_date: 'Sep 2023 - Present',
      vol_bak_desc: 'Participated in various training programs for disaster preparedness and response as a BAK Kadıköy volunteer.',
      vol_orman_title: 'Wildfire Response Volunteer',
      vol_orman_org: 'Ministry of Agriculture and Forestry',
      vol_orman_date: 'Apr 2026 - Present',
      vol_orman_desc: 'Active volunteer in wildfire prevention and response operations.',
      edu_tag: 'Education',
      edu_title_1: 'Academic',
      edu_title_2: 'Background',
      edu_marmara_degree: 'Master\'s - MIS Engineering',
      edu_marmara_date: 'Sep 2025 - Jun 2026',
      edu_piri_degree: 'Bachelor\'s - Management Information Systems',
      edu_piri_date: 'Oct 2020 - Jun 2025',
      edu_piri_desc: 'Gained technical competence in software development (Kotlin, Java), database management (SQL), and UI/UX design. Activities: İpresistible Future, Informatics Club, PRU-SAR',
      edu_lise_degree: 'High School - Science',
      edu_lise_date: 'Sep 2016 - Jun 2020',
      cert_tag: 'Certificates',
      cert_title_1: 'Certifications &',
      cert_title_2: 'Achievements',
      contact_tag: 'Contact',
      contact_title_1: 'Get in',
      contact_title_2: 'Touch',
      contact_subtitle: 'I\'m always open to new opportunities and collaborations. Feel free to reach out!',
      contact_name: 'Name',
      contact_email: 'Email',
      contact_message: 'Message',
      contact_send: 'Send Message',
      footer_text: 'Designed & Built by Emir Özsucu'
    },
    tr: {
      nav_home: 'Ana Sayfa',
      nav_about: 'Hakkımda',
      nav_skills: 'Yetenekler',
      nav_experience: 'Deneyim',
      nav_projects: 'Projeler',
      nav_volunteer: 'Gönüllülük',
      nav_education: 'Eğitim',
      nav_certificates: 'Sertifikalar',
      nav_contact: 'İletişim',
      hero_badge: 'Merhaba, ben',
      hero_desc: 'Android mobil geliştirici olarak Kotlin, Jetpack Compose ve MVVM mimarisiyle modern mobil uygulamalar geliştiriyorum. Marmara Üniversitesi YBS Mühendisliği yüksek lisans öğrencisiyim.',
      hero_btn_projects: 'Projelerimi Gör',
      hero_btn_contact: 'İletişime Geç',
      about_tag: 'Hakkımda',
      about_title_1: 'Teknolojiye',
      about_title_2: 'Tutkulu',
      about_text: 'Piri Reis Üniversitesi Yönetim Bilişim Sistemleri mezunuyum. Şu anda Marmara Üniversitesi YBS Mühendisliği yüksek lisans programına devam ediyorum. Kotlin ve Jetpack Compose ile mobil uygulama geliştiriyorum, aynı zamanda web geliştirme ve sosyal medya yönetimi alanlarında çalışıyorum. AFAD gönüllüsüyüm ve sosyal sorumluluk projelerine aktif katkı sağlıyorum.',
      about_stat_projects: 'Proje',
      about_stat_experience: 'Yıl Deneyim',
      about_stat_volunteer: 'Gönüllülük',
      about_stat_tubitak: 'TÜBİTAK',
      skills_tag: 'Yetenekler',
      skills_title_1: 'Teknik',
      skills_title_2: 'Uzmanlık',
      skills_tab_mobile: 'Mobil',
      skills_tab_backend: 'Backend',
      skills_tab_tools: 'Araçlar',
      skills_tab_design: 'Tasarım',
      skills_tab_network: 'Ağ',
      exp_tag: 'Deneyim',
      exp_title_1: 'Profesyonel',
      exp_title_2: 'Yolculuk',
      exp_css_social_title: 'Sosyal Medya Yöneticisi',
      exp_css_social_date: 'Nis 2026 - Devam Ediyor',
      exp_css_social_desc: 'Kurumsal sosyal medya hesapları için yaratıcı içerikler ve görsel tasarımlar üretiyorum.',
      exp_css_web_title: 'Web Geliştiricisi',
      exp_css_web_date: 'Mar 2026 - Nis 2026',
      exp_css_web_desc: 'cssmarine.net web sitesinin geliştirilme sürecinde, firmanın sunduğu hizmetleri yansıtan, UX odaklı ve tam mobil uyumlu dijital yapı oluşturdum.',
      exp_kocsistem_title: 'İş Geliştirme ve Arge Stajyeri',
      exp_kocsistem_date: 'Tem 2024 - Ağu 2024',
      exp_kocsistem_desc: 'KoçSistem bünyesinde İş Geliştirme ve Ar-Ge departmanlarında 20 günlük zorunlu staj sürecimi tamamladım. Kurumsal projelerin iş geliştirme aşamalarını ve Ar-Ge ekosistemini yakından deneyimledim.',
      proj_tag: 'Projeler',
      proj_title_1: 'Öne Çıkan',
      proj_title_2: 'Çalışmalar',
      proj_marinatrack_title: 'MarinaTrack',
      proj_marinatrack_desc: 'Denizcilik sektöründeki operasyonel süreçlerin dijitalleştirilmesine yönelik yenilikçi mobil uygulama. Gemi stok yönetimi, bakım-onarım takibi ve lojistik optimizasyonu. TÜBİTAK 2209-A destekli.',
      proj_ecommerce_title: 'E-Ticaret Uygulaması',
      proj_ecommerce_desc: 'KoçSistem stajı süresince Kotlin kullanarak geliştirilen mobil e-ticaret uygulaması. Ürün listeleme, sepet yönetimi ve temel e-ticaret işlevlerini içerir.',
      proj_askida_title: 'AskıdaPsikolog',
      proj_askida_desc: 'Google BM Sürdürülebilir Kalkınma Hedefleri kapsamında öğrencilere ücretsiz psikolog ve diyetisyen desteği sağlayan mobil uygulama. Java ve Firebase ile geliştirildi.',
      proj_ford_title: 'Ford Otosan Mali Analiz',
      proj_ford_desc: 'Ford Otomotiv\'in 5 yıllık mali tablolarının hazırlanması, analizi ve gelecek projeksiyonlarının oluşturulması.',
      proj_cisco_title: 'Kurumsal Ağ Mimarisi',
      proj_cisco_desc: 'Cisco Packet Tracer ortamında uçtan uca kurumsal ağ altyapısı tasarımı. VLAN, OSPF, HSRP, IPSec VPN, ACL ve Port Security uygulamaları.',
      vol_tag: 'Gönüllü Çalışma',
      vol_title_1: 'Sosyal',
      vol_title_2: 'Etki',
      vol_afad_title: 'AFAD Destek Gönüllüsü',
      vol_afad_org: 'T.C. İçişleri Bakanlığı - AFAD',
      vol_afad_date: 'Nis 2024 - Devam Ediyor',
      vol_afad_desc: 'Afet bilinci, temel ilk yardım ve yangın güvenliği konularında teorik ve uygulamalı eğitimlerden geçtim.',
      vol_bak_title: 'Destek Gönüllüsü',
      vol_bak_org: 'Kadıköy Belediyesi Kentsel Arama Kurtarma',
      vol_bak_date: 'Eyl 2023 - Devam Ediyor',
      vol_bak_desc: 'BAK Kadıköy gönüllüsü olarak afetlere hazırlık ve müdahale süreçlerine yönelik çeşitli eğitimlerden geçtim.',
      vol_orman_title: 'Orman Yangınlarıyla Mücadele Gönüllüsü',
      vol_orman_org: 'T.C. Tarım ve Orman Bakanlığı',
      vol_orman_date: 'Nis 2026 - Devam Ediyor',
      vol_orman_desc: 'Orman yangınlarının önlenmesi ve müdahale operasyonlarında aktif gönüllü.',
      edu_tag: 'Eğitim',
      edu_title_1: 'Akademik',
      edu_title_2: 'Geçmiş',
      edu_marmara_degree: 'Yüksek Lisans - YBS Mühendisliği',
      edu_marmara_date: 'Eyl 2025 - Haz 2026',
      edu_piri_degree: 'Lisans - Yönetim Bilişim Sistemleri',
      edu_piri_date: 'Eki 2020 - Haz 2025',
      edu_piri_desc: 'Yazılım geliştirme (Kotlin, Java), veritabanı yönetimi (SQL) ve UI/UX tasarımı alanlarında teknik yetkinlik kazandım. Topluluklar: İpresistible Future, Informatics Club, PRU-SAR',
      edu_lise_degree: 'Ortaöğretim - Sayısal',
      edu_lise_date: 'Eyl 2016 - Haz 2020',
      cert_tag: 'Sertifikalar',
      cert_title_1: 'Sertifikalar &',
      cert_title_2: 'Başarılar',
      contact_tag: 'İletişim',
      contact_title_1: 'İletişime',
      contact_title_2: 'Geçin',
      contact_subtitle: 'Yeni fırsatlara ve iş birliklerine her zaman açığım. Benimle iletişime geçmekten çekinmeyin!',
      contact_name: 'İsim',
      contact_email: 'E-posta',
      contact_message: 'Mesaj',
      contact_send: 'Mesaj Gönder',
      footer_text: 'Emir Özsucu tarafından tasarlandı & geliştirildi'
    }
  };

  /* ----------------------------------------------------------
     §3  Typed-text phrases per language
  ---------------------------------------------------------- */
  const typedPhrases = {
    tr: ['Android Geliştirici', 'Kotlin & Compose', 'Mobil Uygulama Tutkunu', 'YBS Yüksek Lisans'],
    en: ['Android Developer', 'Kotlin & Compose', 'Mobile App Enthusiast', 'MIS Graduate Student']
  };

  /* ----------------------------------------------------------
     §4  Project detail data (modal)
  ---------------------------------------------------------- */
  const projectData = {
    marinatrack: {
      title_tr: 'MarinaTrack',
      title_en: 'MarinaTrack',
      desc_tr: 'Denizcilik sektöründeki operasyonel süreçlerin dijitalleştirilmesine yönelik yenilikçi bir mobil uygulama. TÜBİTAK 2209-A Üniversite Öğrencileri Araştırma Projeleri Destekleme Programı kapsamında desteklendi. Gemi stok yönetimi, bakım-onarım taleplerinin takibi, lojistik süreçlerin planlanması ve mürettebat ihtiyaçlarının yönetimi sağlanır.',
      desc_en: 'An innovative mobile application for digitizing operational processes in the maritime sector. Supported by TÜBİTAK 2209-A University Students Research Projects Support Program. Manages ship stock, maintenance requests, logistics planning, and crew needs.',
      tech: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Firebase', 'Room DB'],
      icon: 'fas fa-ship'
    },
    ecommerce: {
      title_tr: 'E-Ticaret Uygulaması',
      title_en: 'E-Commerce App',
      desc_tr: 'KoçSistem stajı süresince mentör eşliğinde Kotlin kullanarak geliştirilen mobil e-ticaret uygulaması. Ürün listeleme, sepet yönetimi gibi temel e-ticaret işlevleri başarıyla entegre edildi.',
      desc_en: 'Mobile e-commerce application developed with Kotlin during KoçSistem internship under mentor guidance. Core e-commerce features including product listing and cart management were successfully integrated.',
      tech: ['Kotlin', 'Android SDK', 'XML Layouts', 'SQLite'],
      icon: 'fas fa-shopping-cart'
    },
    askida: {
      title_tr: 'AskıdaPsikolog',
      title_en: 'AskıdaPsikolog',
      desc_tr: 'Google\'ın BM Sürdürülebilir Kalkınma Hedefleri doğrultusunda \'Sağlıklı Yaşam\' temasıyla geliştirilen mobil uygulama. Öğrencilere ücretsiz psikolog ve diyetisyen desteği sunar. Frontend ve backend geliştirme Java ve Firebase ile yapıldı.',
      desc_en: 'Mobile app developed under Google\'s UN SDG initiative with the \'Healthy Living\' theme. Provides free psychologist and dietitian support for students. Frontend and backend built with Java and Firebase.',
      tech: ['Java', 'Firebase', 'Android SDK', 'XML'],
      icon: 'fas fa-heart'
    },
    ford: {
      title_tr: 'Ford Otosan 5 Yıllık Mali Tablo',
      title_en: 'Ford Otosan Financial Analysis',
      desc_tr: 'Yönetim Bilişim Sistemleri kapsamında altı kişilik ekiple Ford Otomotiv Sanayi A.Ş.\'nin son beş yıla ait mali tablolarının hazırlanması, analizi ve gelecek beş yıla ait mali tahminlerin oluşturulması.',
      desc_en: 'Preparation, analysis, and future projections of Ford Otomotiv\'s 5-year financial statements as a 6-person team in the MIS program.',
      tech: ['Excel', 'Financial Analysis', 'Data Modeling'],
      icon: 'fas fa-chart-line'
    },
    cisco: {
      title_tr: 'Kurumsal Ağ Mimarisi',
      title_en: 'Enterprise Network Architecture',
      desc_tr: 'Marmara Üniversitesi YL programında Cisco Packet Tracer ortamında uçtan uca güvenli, ölçeklenebilir ve yüksek erişilebilirlikli kurumsal ağ altyapısı tasarımı. VLAN, OSPF, HSRP, IPSec VPN, ACL ve Port Security uygulamaları.',
      desc_en: 'End-to-end secure, scalable and highly available enterprise network infrastructure designed in Cisco Packet Tracer for Marmara University graduate program. Features VLAN, OSPF, HSRP, IPSec VPN, ACLs and Port Security.',
      tech: ['Cisco Packet Tracer', 'OSPF', 'HSRP', 'IPSec VPN', 'VLAN'],
      icon: 'fas fa-network-wired'
    }
  };

  /* ----------------------------------------------------------
     §5  State
  ---------------------------------------------------------- */
  let currentLang = localStorage.getItem('portfolio-lang') || 'tr';
  let currentTheme = localStorage.getItem('portfolio-theme') || 'dark';
  let typingTimer = null; // reference kept so language switch can restart

  /* ----------------------------------------------------------
     §6  Cursor Glow  (pointer:fine only)
  ---------------------------------------------------------- */
  function initCursorGlow() {
    const glow = $('#cursor-glow');
    if (!glow) return;

    // Only enable on devices that have a fine pointer (mouse / trackpad)
    if (!window.matchMedia('(pointer: fine)').matches) return;

    document.addEventListener('mousemove', function (e) {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }

  /* ----------------------------------------------------------
     §7  Header Scroll
  ---------------------------------------------------------- */
  function handleHeaderScroll() {
    const header = $('#header');
    if (!header) return;
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  /* ----------------------------------------------------------
     §8  Mobile Menu
  ---------------------------------------------------------- */
  function initMobileMenu() {
    const toggle = $('#nav-toggle');
    const close = $('#nav-close');
    const menu = $('#nav-menu');

    if (!menu) return;

    if (toggle) {
      toggle.addEventListener('click', function () {
        menu.classList.add('show');
      });
    }

    if (close) {
      close.addEventListener('click', function () {
        menu.classList.remove('show');
      });
    }

    // Close when any nav link is clicked
    $$('.nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('show');
      });
    });
  }

  /* ----------------------------------------------------------
     §9  Active Nav on Scroll
  ---------------------------------------------------------- */
  function activateNavOnScroll() {
    var sections = $$('section[id]');
    var scrollY = window.scrollY + 200; // offset for header height

    sections.forEach(function (section) {
      var sectionTop = section.offsetTop;
      var sectionHeight = section.offsetHeight;
      var sectionId = section.getAttribute('id');
      var navLink = $('.nav__link[href*="' + sectionId + '"]');

      if (navLink) {
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  }

  /* ----------------------------------------------------------
     §10  Scroll-to-Top Button
  ---------------------------------------------------------- */
  function handleScrollTop() {
    var btn = $('#scroll-top');
    if (!btn) return;

    if (window.scrollY > 500) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  }

  function initScrollTopClick() {
    var btn = $('#scroll-top');
    if (!btn) return;

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ----------------------------------------------------------
     §11  Unified Scroll Listener (passive)
  ---------------------------------------------------------- */
  function initScrollListener() {
    window.addEventListener('scroll', function () {
      handleHeaderScroll();
      activateNavOnScroll();
      handleScrollTop();
    }, { passive: true });
  }

  /* ----------------------------------------------------------
     §12  Typing Effect
  ---------------------------------------------------------- */
  function startTypingEffect() {
    var el = $('#typed-text');
    if (!el) return;

    // Clear any previous timer when language changes
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }

    var phrases = typedPhrases[currentLang] || typedPhrases.tr;
    var phraseIndex = 0;
    var charIndex = 0;
    var isDeleting = false;

    var TYPE_SPEED = 80;
    var DELETE_SPEED = 40;
    var PAUSE_FULL = 2000;
    var PAUSE_EMPTY = 500;

    function tick() {
      var current = phrases[phraseIndex];
      var displayed;

      if (isDeleting) {
        charIndex--;
        displayed = current.substring(0, charIndex);
      } else {
        charIndex++;
        displayed = current.substring(0, charIndex);
      }

      el.textContent = displayed;

      var delay = isDeleting ? DELETE_SPEED : TYPE_SPEED;

      if (!isDeleting && charIndex === current.length) {
        // Finished typing – pause then start deleting
        delay = PAUSE_FULL;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        // Finished deleting – move to next phrase
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = PAUSE_EMPTY;
      }

      typingTimer = setTimeout(tick, delay);
    }

    tick();
  }

  /* ----------------------------------------------------------
     §13  Scroll Reveal (IntersectionObserver)
  ---------------------------------------------------------- */
  function initScrollReveal() {
    var elements = $$('[data-reveal]');
    if (!elements.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ----------------------------------------------------------
     §14  Counter Animation (IntersectionObserver)
  ---------------------------------------------------------- */
  function initCounterAnimation() {
    var counters = $$('[data-target]');
    if (!counters.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) {
      observer.observe(el);
    });
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    var duration = 1500; // ms
    var intervalTime = 30; // ms
    var totalSteps = Math.ceil(duration / intervalTime);
    var stepValue = target / totalSteps;
    var current = 0;

    var timer = setInterval(function () {
      current += stepValue;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current);
      }
    }, intervalTime);
  }

  /* ----------------------------------------------------------
     §15  Tabs (Skills section)
  ---------------------------------------------------------- */
  function initTabs() {
    var buttons = $$('.tabs__btn');
    if (!buttons.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tabId = this.getAttribute('data-tab');

        // Deactivate all buttons & panels
        $$('.tabs__btn').forEach(function (b) { b.classList.remove('active'); });
        $$('.tabs__panel').forEach(function (p) { p.classList.remove('active'); });

        // Activate clicked button and matching panel
        this.classList.add('active');
        var panel = $('#' + tabId);
        if (panel) panel.classList.add('active');
      });
    });
  }

  /* ----------------------------------------------------------
     §16  Theme Toggle (dark / light)
  ---------------------------------------------------------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    currentTheme = theme;
  }

  function initThemeToggle() {
    // Apply stored/default theme immediately
    applyTheme(currentTheme);

    var btn = $('#theme-toggle');
    if (!btn) return;

    btn.addEventListener('click', function () {
      var next = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ----------------------------------------------------------
     §17  Language Toggle (TR / EN) + i18n
  ---------------------------------------------------------- */
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('portfolio-lang', lang);

    // Update html lang attribute
    document.documentElement.lang = lang;

    // Walk every element with data-i18n and update text
    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var dict = translations[lang];
      if (dict && dict[key] !== undefined) {
        // Handle placeholder attributes for inputs
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    // Update toggle button to show the opposite language
    var btn = $('#lang-toggle');
    if (btn) {
      btn.textContent = lang === 'tr' ? 'EN' : 'TR';
    }

    // Restart typing effect with new language phrases
    startTypingEffect();
  }

  function initLanguageToggle() {
    // Apply stored/default language immediately
    applyLanguage(currentLang);

    var btn = $('#lang-toggle');
    if (!btn) return;

    btn.addEventListener('click', function () {
      var next = currentLang === 'tr' ? 'en' : 'tr';
      applyLanguage(next);
    });
  }

  /* ----------------------------------------------------------
     §18  Project Modal
  ---------------------------------------------------------- */
  function initProjectModal() {
    var modal = $('#project-modal');
    var closeBtn = $('#modal-close');
    if (!modal) return;

    // Open modal when a project card is clicked
    $$('.project-card[data-project]').forEach(function (card) {
      card.addEventListener('click', function () {
        var key = this.getAttribute('data-project');
        var data = projectData[key];
        if (!data) return;

        populateModal(data);
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // prevent background scroll
      });
    });

    // Close via ✕ button
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        closeModal(modal);
      });
    }

    // Close when clicking outside modal content (on the backdrop)
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeModal(modal);
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeModal(modal);
      }
    });
  }

  function populateModal(data) {
    var titleEl = $('#modal-title');
    var descEl = $('#modal-desc');
    var techEl = $('#modal-tech');
    var iconEl = $('#modal-icon');

    if (titleEl) {
      titleEl.textContent = currentLang === 'en' ? data.title_en : data.title_tr;
    }

    if (descEl) {
      descEl.textContent = currentLang === 'en' ? data.desc_en : data.desc_tr;
    }

    if (techEl) {
      techEl.innerHTML = '';
      data.tech.forEach(function (t) {
        var span = document.createElement('span');
        span.className = 'modal__tag';
        span.textContent = t;
        techEl.appendChild(span);
      });
    }

    if (iconEl) {
      iconEl.className = data.icon;
    }
  }

  function closeModal(modal) {
    modal.classList.remove('show');
    document.body.style.overflow = '';
  }

  /* ----------------------------------------------------------
     §19  Contact Form
  ---------------------------------------------------------- */
  function initContactForm() {
    var form = $('#contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic validation
      var name = $('[name="name"]', form);
      var email = $('[name="email"]', form);
      var message = $('[name="message"]', form);

      if (name && !name.value.trim()) {
        name.focus();
        return;
      }
      if (email && !email.value.trim()) {
        email.focus();
        return;
      }
      if (email && !isValidEmail(email.value.trim())) {
        email.focus();
        return;
      }
      if (message && !message.value.trim()) {
        message.focus();
        return;
      }

      // If the form has an action (e.g. Formspree), submit via fetch
      var action = form.getAttribute('action');
      if (action) {
        var formData = new FormData(form);
        fetch(action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        })
        .then(function (res) {
          if (res.ok) {
            showFormSuccess(form);
          } else {
            showFormError(form);
          }
        })
        .catch(function () {
          showFormError(form);
        });
      } else {
        // No action URL – just show local success
        showFormSuccess(form);
      }
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFormSuccess(form) {
    form.reset();

    var msg = document.createElement('div');
    msg.className = 'form__success';
    msg.textContent = currentLang === 'en'
      ? 'Message sent successfully!'
      : 'Mesajınız başarıyla gönderildi!';

    form.parentNode.insertBefore(msg, form.nextSibling);

    setTimeout(function () {
      if (msg.parentNode) msg.parentNode.removeChild(msg);
    }, 4000);
  }

  function showFormError(form) {
    var msg = document.createElement('div');
    msg.className = 'form__error';
    msg.textContent = currentLang === 'en'
      ? 'Something went wrong. Please try again.'
      : 'Bir hata oluştu. Lütfen tekrar deneyin.';

    form.parentNode.insertBefore(msg, form.nextSibling);

    setTimeout(function () {
      if (msg.parentNode) msg.parentNode.removeChild(msg);
    }, 4000);
  }

  /* ----------------------------------------------------------
     §20  Smooth Section Scrolling (anchor links)
  ---------------------------------------------------------- */
  function initSmoothScroll() {
    $$('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;

        var target = $(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* ----------------------------------------------------------
     §21  Boot – Wire everything on DOMContentLoaded
  ---------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    // Visual effects
    initCursorGlow();
    initScrollReveal();
    initCounterAnimation();

    // Navigation & layout
    initMobileMenu();
    initScrollTopClick();
    initScrollListener();
    initSmoothScroll();
    initTabs();

    // Preferences
    initThemeToggle();
    initLanguageToggle(); // also calls startTypingEffect()

    // Content features
    initProjectModal();
    initContactForm();
  });
})();
