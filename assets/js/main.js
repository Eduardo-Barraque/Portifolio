/*
 * Eduardo Barraque Vitória — Portfólio
 *
 * Idioma:
 *   - Português é o idioma base: todo o texto em PT está no index.html.
 *   - Inglês vem do dicionário EN abaixo.
 *   - Ordem de escolha: ?lang= na URL > escolha manual salva > idioma do navegador > português.
 *   - Se o navegador não informar idioma, informar um idioma não suportado
 *     ou qualquer coisa falhar, o site fica em português.
 * Tema:
 *   - Ordem de escolha: escolha manual salva > preferência do sistema > claro.
 *
 * Este arquivo é carregado no <head> sem defer, para decidir idioma e tema antes
 * da primeira renderização e evitar qualquer "piscada" visual.
 */
(function () {
  'use strict';

  var SUPPORTED = ['pt', 'en'];
  var DEFAULT_LANG = 'pt';
  var STORAGE_KEY = 'portfolio-lang';
  var THEME_KEY = 'portfolio-theme';
  var THEME_COLORS = { light: '#f7f6f3', dark: '#11181e' };
  var HTML_LANG = { pt: 'pt-BR', en: 'en' };
  var root = document.documentElement;

  /* ------------------------------------------------------------------ */
  /* Textos em inglês (os textos em português são lidos do próprio HTML) */
  /* ------------------------------------------------------------------ */
  var EN = {
    'meta.title': 'Eduardo Barraque Vitória · QA Engineer',
    'meta.description': 'Portfolio of Eduardo Barraque Vitória, QA Engineer experienced in test automation with Cypress, API testing, performance testing with k6 and JMeter, Postman and SQL.',

    'nav.skip': 'Skip to content',
    'nav.label': 'Main navigation',
    'nav.menu': 'Open menu',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.skills': 'Skills',
    'nav.education': 'Education',
    'nav.contact': 'Contact',
    'lang.label': 'Language',

    'hero.location': 'Rio de Janeiro, Brazil',
    'hero.role': 'QA Engineer',
    'hero.lead': '5+ years of experience across software development, IT infrastructure and quality assurance, including 3+ years focused on software testing. Experience supporting critical systems in financial and data-driven environments.',
    'hero.tagsLabel': 'Main tools and areas',
    'hero.tag1': 'Test automation',
    'hero.tag2': 'API testing',
    'hero.ctaContact': 'Get in touch',
    'hero.ctaExperience': 'View experience',
    'hero.cardLabel': 'Current position',
    'hero.cardEyebrow': 'Currently',
    'hero.cardSince': 'Since',
    'hero.cardFocus': 'Focus',
    'hero.cardFocusValue': 'Data and Finance',
    'hero.cardLocation': 'Location',
    'hero.cardLocationValue': 'Juiz de Fora, MG',

    'stats.years': 'years across software development, infrastructure and QA',
    'stats.testing': 'years focused on software testing',
    'stats.rules': 'fewer issues caused by poorly defined business rules',
    'stats.cloud': 'reduction in cloud infrastructure costs',

    'about.title': 'About',
    'about.p1': 'I’m a Software Engineer and Quality Assurance Analyst with 5+ years of experience across software development, IT infrastructure, and quality assurance, including 3+ years focused on software testing. My work is driven by a commitment to software quality, reliability, and continuous improvement, with experience supporting critical systems in financial and data-driven environments.',
    'about.p2': 'My technical background includes test automation with Cypress, performance testing with k6 and JMeter, API testing with Postman, and database validation using SQL. I also leverage AI-assisted automation workflows with Playwright MCP to map application behavior and accelerate test automation development. Beyond testing tools, I work closely with Product Managers and Data leadership to define business rules, refine requirements, and identify potential inconsistencies before development begins.',
    'about.p3': 'I take end-to-end ownership of quality across a critical business area, acting as the sole QA responsible for its testing strategy and quality assurance processes. My work goes beyond test execution, covering requirement analysis, risk assessment, test planning, automation, regression, and validation throughout the development lifecycle. By actively participating in business rule discussions during planning and refinement, I have contributed to a <strong>67% reduction</strong> in issues caused by poorly defined business requirements, helping identify inconsistencies earlier and significantly reducing rework.',
    'about.p4': 'Beyond technical execution, I bring a strong sense of ownership, analytical thinking, problem-solving, and attention to detail. My experience across QA, DevOps, and IT operations allows me to approach challenges from different perspectives, collaborate effectively with cross-functional teams, and contribute to building more reliable and efficient software solutions.',

    'exp.title': 'Experience',
    'exp.toolsLabel': 'Tools',

    'exp.smartnx.role': 'Quality Assurance Analyst',
    'exp.smartnx.location': 'Juiz de Fora, Minas Gerais, Brazil',
    'exp.smartnx.b1': 'Led end-to-end quality assurance for critical Data and Finance business units as the sole QA responsible for these areas, applying risk-based testing strategies to prioritize high-impact business processes and ensure quality across software deliveries.',
    'exp.smartnx.b2': 'Designed, developed, and maintained automated test suites using Cypress (JavaScript), leveraging Playwright MCP to map application behavior and accelerate test automation development, improving test coverage and confidence in critical software releases.',
    'exp.smartnx.b3': 'Performed API, database, and financial workflow validation using Postman and SQL, investigating data inconsistencies and verifying business rules across critical processes.',
    'exp.smartnx.b4': 'Collaborated directly with Product Managers and Data leadership during planning and requirements refinement, applying Behavior-Driven Development (BDD) practices to validate business rules, contributing to a 67% reduction in issues caused by poorly defined business rules and minimizing development rework.',
    'exp.smartnx.b5': 'Executed functional, regression, exploratory, performance, and security testing, using k6 and JMeter to evaluate system performance and reliability.',

    'exp.dms.devops.role': 'DevOps Developer',
    'exp.dms.devops.location': 'Rio de Janeiro, Brazil',
    'exp.dms.devops.b1': 'Implemented Infrastructure as Code solutions using Terraform and AWS services, improving infrastructure management and reducing operational overhead.',
    'exp.dms.devops.b2': 'Optimized cloud infrastructure costs by 20% through infrastructure improvements while maintaining system performance and reliability.',

    'exp.dms.servicedesk.role': 'Service Desk Intern',
    'exp.dms.servicedesk.b1': 'Administered corporate accounts and access permissions using AWS IAM and Google Workspace Admin Console, troubleshooting technical and access-related issues to support operational continuity and secure access to corporate resources.',

    'exp.dms.intern.role': 'DevOps Intern',
    'exp.dms.intern.b1': 'Provisioned virtual machines and deployed containerized environments using Docker, assisting with infrastructure troubleshooting and researching infrastructure optimization opportunities.',

    'exp.pneuscar.role': 'IT Support Technician',
    'exp.pneuscar.location': 'Barra Mansa, Rio de Janeiro, Brazil',
    'exp.pneuscar.b1': 'Maintained legacy applications built with Visual FoxPro, managed corporate network infrastructure, and performed preventive and corrective computer maintenance, ensuring system availability and continuity of factory operations.',

    'skills.title': 'Skills',
    'skills.automation': 'Test automation',
    'skills.performance': 'Performance testing',
    'skills.api': 'APIs and data',
    'skills.infra': 'Infrastructure and DevOps',
    'skills.practices': 'Quality practices',
    'skills.p.risk': 'Risk-based testing',
    'skills.p.requirements': 'Requirement analysis',
    'skills.p.planning': 'Test planning',
    'skills.p.functional': 'Functional testing',
    'skills.p.regression': 'Regression testing',
    'skills.p.exploratory': 'Exploratory testing',
    'skills.p.security': 'Security testing',

    'edu.title': 'Education and languages',
    'edu.education': 'Education',
    'edu.degree': 'Engineering, Software Engineering',
    'edu.languages': 'Languages',
    'edu.pt': 'Portuguese',
    'edu.ptLevel': 'Native or bilingual',
    'edu.en': 'English',
    'edu.enLevel': 'Full professional proficiency',

    'contact.title': 'Contact',
    'contact.text': 'You can reach me by email or on LinkedIn.',
    'contact.copy': 'Copy email',

    'dialog.title': 'Get in touch',
    'dialog.close': 'Close',
    'dialog.desc': 'Choose how you prefer to send your message:',
    'dialog.gmail': 'Open in Gmail',
    'dialog.gmailSub': 'Opens a draft right in your browser',
    'dialog.outlook': 'Open in Outlook',
    'dialog.outlookSub': 'Opens a draft in Outlook Web',
    'dialog.copy': 'Copy email',
    'dialog.app': 'Default email app',
    'dialog.appSub': 'Uses the email app set up on your device',
    'dialog.linkedinSub': 'linkedin.com/in/eduardo-barraque-vitoria',

    'footer.top': 'Back to top'
  };

  /* Textos gerados pelo script (datas, durações, mensagens) */
  var UI = {
    pt: {
      months: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
      present: 'atual',
      year: function (n) { return n + (n === 1 ? ' ano' : ' anos'); },
      month: function (n) { return n + (n === 1 ? ' mês' : ' meses'); },
      joiner: ' e ',
      menuOpen: 'Abrir menu',
      menuClose: 'Fechar menu',
      themeToDark: 'Ativar tema escuro',
      themeToLight: 'Ativar tema claro',
      copied: 'Copiado!',
      copyOk: 'E-mail copiado para a área de transferência.',
      copyFail: 'Não foi possível copiar automaticamente. O e-mail é eduabarraque@gmail.com'
    },
    en: {
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      present: 'Present',
      year: function (n) { return n + (n === 1 ? ' year' : ' years'); },
      month: function (n) { return n + (n === 1 ? ' month' : ' months'); },
      joiner: ' ',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      themeToDark: 'Switch to dark theme',
      themeToLight: 'Switch to light theme',
      copied: 'Copied!',
      copyOk: 'Email copied to clipboard.',
      copyFail: 'Could not copy automatically. The email is eduabarraque@gmail.com'
    }
  };

  /* ------------------------------------------------------------------ */
  /* Detecção de idioma                                                  */
  /* ------------------------------------------------------------------ */

  /** "pt-BR" -> "pt", "en_US" -> "en", qualquer outro valor -> null */
  function normalizeLang(tag) {
    if (typeof tag !== 'string') return null;
    var base = tag.trim().toLowerCase().split(/[-_]/)[0];
    return SUPPORTED.indexOf(base) !== -1 ? base : null;
  }

  function langFromUrl() {
    try {
      var match = /[?&]lang=([^&#]*)/.exec(window.location.search || '');
      return match ? normalizeLang(decodeURIComponent(match[1])) : null;
    } catch (e) {
      return null;
    }
  }

  function langFromStorage() {
    try {
      return normalizeLang(window.localStorage.getItem(STORAGE_KEY));
    } catch (e) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* armazenamento indisponível (ex.: modo privado): ignora */ }
  }

  /** Percorre os idiomas do navegador na ordem de preferência e usa o primeiro suportado. */
  function langFromBrowser() {
    try {
      var nav = window.navigator || {};
      var list = [];
      if (nav.languages && nav.languages.length) {
        for (var i = 0; i < nav.languages.length; i++) list.push(nav.languages[i]);
      }
      list.push(nav.language, nav.userLanguage, nav.browserLanguage);
      for (var j = 0; j < list.length; j++) {
        var lang = normalizeLang(list[j]);
        if (lang) return lang;
      }
    } catch (e) { /* cai no padrão */ }
    return null;
  }

  function resolveInitialLang() {
    return langFromUrl() || langFromStorage() || langFromBrowser() || DEFAULT_LANG;
  }

  /* ------------------------------------------------------------------ */
  /* Datas e durações                                                    */
  /* ------------------------------------------------------------------ */

  function parseYearMonth(value) {
    if (value === 'present') {
      var now = new Date();
      return { y: now.getFullYear(), m: now.getMonth() + 1 };
    }
    var parts = String(value).split('-');
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    if (isNaN(y) || isNaN(m) || m < 1 || m > 12) return null;
    return { y: y, m: m };
  }

  /** Mesma contagem do LinkedIn: inclui o mês de início e o de fim. */
  function monthsBetween(start, end) {
    return (end.y - start.y) * 12 + (end.m - start.m) + 1;
  }

  function formatDuration(totalMonths, t) {
    var years = Math.floor(totalMonths / 12);
    var months = totalMonths % 12;
    var parts = [];
    if (years > 0) parts.push(t.year(years));
    if (months > 0 || years === 0) parts.push(t.month(Math.max(months, 1)));
    return parts.join(t.joiner);
  }

  function formatYearMonth(ym, t) {
    return t.months[ym.m - 1] + ' ' + ym.y;
  }

  function renderDates(lang) {
    var t = UI[lang];
    var i, el, start, end;

    var singles = document.querySelectorAll('.js-date');
    for (i = 0; i < singles.length; i++) {
      el = singles[i];
      start = parseYearMonth(el.getAttribute('data-date'));
      if (start) el.textContent = formatYearMonth(start, t);
    }

    var periods = document.querySelectorAll('.js-period');
    for (i = 0; i < periods.length; i++) {
      el = periods[i];
      start = parseYearMonth(el.getAttribute('data-start'));
      var endRaw = el.getAttribute('data-end');
      end = parseYearMonth(endRaw);
      if (!start || !end) continue;
      el.textContent = formatYearMonth(start, t) + ' – ' + (endRaw === 'present' ? t.present : formatYearMonth(end, t));
    }

    var durations = document.querySelectorAll('.js-duration');
    for (i = 0; i < durations.length; i++) {
      el = durations[i];
      start = parseYearMonth(el.getAttribute('data-start'));
      end = parseYearMonth(el.getAttribute('data-end'));
      if (!start || !end) continue;
      var total = monthsBetween(start, end);
      if (total > 0) el.textContent = formatDuration(total, t);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Aplicação do idioma                                                 */
  /* ------------------------------------------------------------------ */

  var originalText = {};   // key -> HTML em português
  var originalAttr = {};   // key -> valor de atributo em português
  var currentLang = DEFAULT_LANG;

  function parseAttrSpec(spec) {
    // "aria-label:nav.label; content:meta.description"
    var out = [];
    var pairs = (spec || '').split(';');
    for (var i = 0; i < pairs.length; i++) {
      var pair = pairs[i].split(':');
      if (pair.length === 2 && pair[0].trim() && pair[1].trim()) {
        out.push({ attr: pair[0].trim(), key: pair[1].trim() });
      }
    }
    return out;
  }

  function captureOriginals() {
    var i, el, key;
    var nodes = document.querySelectorAll('[data-i18n]');
    for (i = 0; i < nodes.length; i++) {
      el = nodes[i];
      key = el.getAttribute('data-i18n');
      if (!(key in originalText)) originalText[key] = el.innerHTML.trim();
    }
    var attrNodes = document.querySelectorAll('[data-i18n-attr]');
    for (i = 0; i < attrNodes.length; i++) {
      el = attrNodes[i];
      var specs = parseAttrSpec(el.getAttribute('data-i18n-attr'));
      for (var j = 0; j < specs.length; j++) {
        if (!(specs[j].key in originalAttr)) originalAttr[specs[j].key] = el.getAttribute(specs[j].attr) || '';
      }
    }
  }

  function textFor(key, lang) {
    if (lang === 'en' && Object.prototype.hasOwnProperty.call(EN, key)) return EN[key];
    return originalText[key];
  }

  function attrFor(key, lang) {
    if (lang === 'en' && Object.prototype.hasOwnProperty.call(EN, key)) return EN[key];
    return originalAttr[key];
  }

  function applyLanguage(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;
    currentLang = lang;
    root.setAttribute('lang', HTML_LANG[lang]);

    var i, el, value;
    var nodes = document.querySelectorAll('[data-i18n]');
    for (i = 0; i < nodes.length; i++) {
      el = nodes[i];
      value = textFor(el.getAttribute('data-i18n'), lang);
      if (typeof value !== 'string') continue;
      if (el.tagName === 'TITLE') {
        document.title = value;
      } else if (el.innerHTML !== value) {
        el.innerHTML = value;
      }
    }

    var attrNodes = document.querySelectorAll('[data-i18n-attr]');
    for (i = 0; i < attrNodes.length; i++) {
      el = attrNodes[i];
      var specs = parseAttrSpec(el.getAttribute('data-i18n-attr'));
      for (var j = 0; j < specs.length; j++) {
        value = attrFor(specs[j].key, lang);
        if (typeof value === 'string') el.setAttribute(specs[j].attr, value);
      }
    }

    renderDates(lang);

    var buttons = document.querySelectorAll('.lang-btn');
    for (i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-lang') === lang ? 'true' : 'false');
    }

    syncMenuLabel();
    syncThemeLabel();
    resetCopyFeedback();
  }

  function updateUrlLang(lang) {
    // Só mexe na URL se ela já tiver ?lang=, para o link continuar coerente.
    try {
      if (!langFromUrl() || !window.history || !window.history.replaceState) return;
      var search = window.location.search.replace(/([?&]lang=)[^&#]*/, '$1' + lang);
      window.history.replaceState(null, '', window.location.pathname + search + window.location.hash);
    } catch (e) { /* ignora */ }
  }

  /* ------------------------------------------------------------------ */
  /* Interface                                                           */
  /* ------------------------------------------------------------------ */

  var menuToggle, siteNav, copyBtn, copyStatus, copyTimer;

  function isMenuOpen() {
    return !!menuToggle && menuToggle.getAttribute('aria-expanded') === 'true';
  }

  function syncMenuLabel() {
    if (!menuToggle) return;
    menuToggle.setAttribute('aria-label', isMenuOpen() ? UI[currentLang].menuClose : UI[currentLang].menuOpen);
  }

  function setMenu(open) {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    siteNav.classList.toggle('is-open', open);
    syncMenuLabel();
  }

  function setupMenu() {
    menuToggle = document.getElementById('menu-toggle');
    siteNav = document.getElementById('site-nav');
    if (!menuToggle || !siteNav) return;

    menuToggle.addEventListener('click', function () { setMenu(!isMenuOpen()); });

    siteNav.addEventListener('click', function (event) {
      if (event.target && event.target.closest && event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if ((event.key === 'Escape' || event.key === 'Esc') && isMenuOpen()) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (!isMenuOpen()) return;
      var header = document.querySelector('.site-header');
      if (header && !header.contains(event.target)) setMenu(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && isMenuOpen()) setMenu(false);
    });
  }

  function setupLanguageButtons() {
    var buttons = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var lang = normalizeLang(this.getAttribute('data-lang')) || DEFAULT_LANG;
        if (lang === currentLang) return;
        applyLanguage(lang);
        saveLang(lang);
        updateUrlLang(lang);
      });
    }
  }

  function setupHeaderShadow() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var update = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  function setupActiveNav() {
    var links = document.querySelectorAll('.nav-list a[href^="#"]');
    if (!links.length || typeof window.IntersectionObserver !== 'function') return;

    var map = {};
    var sections = [];
    for (var i = 0; i < links.length; i++) {
      var id = links[i].getAttribute('href').slice(1);
      var section = document.getElementById(id);
      if (section) { map[id] = links[i]; sections.push(section); }
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        for (var key in map) {
          if (Object.prototype.hasOwnProperty.call(map, key)) {
            map[key].classList.toggle('is-active', key === entry.target.id);
          }
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (s) { observer.observe(s); });
  }

  function setupReveal() {
    var items = document.querySelectorAll('.reveal');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce || typeof window.IntersectionObserver !== 'function') {
      for (var i = 0; i < items.length; i++) items[i].classList.add('is-visible');
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    for (var j = 0; j < items.length; j++) observer.observe(items[j]);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(area);
        if (ok) { resolve(); } else { reject(new Error('copy command failed')); }
      } catch (e) {
        reject(e);
      }
    });
  }

  var modalCopyBtn, modalCopyStatus;

  function resetCopyFeedback() {
    if (copyTimer) { clearTimeout(copyTimer); copyTimer = null; }
    if (copyStatus) { copyStatus.textContent = ''; copyStatus.classList.remove('is-error'); }
    if (copyBtn) {
      var label = copyBtn.querySelector('.copy-label');
      var value = textFor('contact.copy', currentLang);
      if (label && typeof value === 'string') label.textContent = value;
    }
    if (modalCopyStatus) { modalCopyStatus.textContent = ''; modalCopyStatus.classList.remove('is-error'); }
    if (modalCopyBtn) {
      var mLabel = modalCopyBtn.querySelector('.modal-copy-label');
      var mValue = textFor('dialog.copy', currentLang);
      if (mLabel && typeof mValue === 'string') mLabel.textContent = mValue;
    }
  }

  function handleCopyClick(btn, labelSelector, statusEl) {
    var email = btn.getAttribute('data-email');
    var t = UI[currentLang];
    copyToClipboard(email).then(function () {
      resetCopyFeedback();
      var label = btn.querySelector(labelSelector);
      if (label) label.textContent = t.copied;
      if (statusEl) statusEl.textContent = t.copyOk;
      copyTimer = setTimeout(resetCopyFeedback, 2500);
    }, function () {
      resetCopyFeedback();
      if (statusEl) {
        statusEl.textContent = t.copyFail;
        statusEl.classList.add('is-error');
      }
    });
  }

  function setupCopy() {
    copyBtn = document.getElementById('copy-email');
    copyStatus = document.getElementById('copy-status');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        handleCopyClick(copyBtn, '.copy-label', copyStatus);
      });
    }
    modalCopyBtn = document.getElementById('modal-copy-email');
    modalCopyStatus = document.getElementById('modal-copy-status');
    if (modalCopyBtn) {
      modalCopyBtn.addEventListener('click', function () {
        handleCopyClick(modalCopyBtn, '.modal-copy-label', modalCopyStatus);
      });
    }
  }

  function setupContactDialog() {
    var dialog = document.getElementById('contact-dialog');
    if (!dialog) return;

    var triggers = document.querySelectorAll('[data-open-contact]');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function () {
        resetCopyFeedback();
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      });
    }

    var closeBtn = document.getElementById('contact-dialog-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        if (typeof dialog.close === 'function') dialog.close();
        else dialog.removeAttribute('open');
      });
    }

    // Fecha ao clicar fora do painel (no backdrop).
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) {
        if (typeof dialog.close === 'function') dialog.close();
        else dialog.removeAttribute('open');
      }
    });
  }

  function setYear() {
    var el = document.getElementById('year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------ */
  /* Tema (claro / escuro)                                               */
  /* ------------------------------------------------------------------ */

  var currentTheme = 'light';
  var themeToggle;

  function themeFromStorage() {
    try {
      var saved = window.localStorage.getItem(THEME_KEY);
      return saved === 'dark' || saved === 'light' ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch (e) { /* armazenamento indisponível: ignora */ }
  }

  function themeFromSystem() {
    try {
      if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch (e) { /* cai no padrão claro */ }
    return 'light';
  }

  function resolveInitialTheme() {
    return themeFromStorage() || themeFromSystem();
  }

  function syncThemeLabel() {
    if (!themeToggle) return;
    var label = currentTheme === 'dark' ? UI[currentLang].themeToLight : UI[currentLang].themeToDark;
    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('title', label);
  }

  function applyTheme(theme) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', currentTheme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLORS[currentTheme]);
    syncThemeLabel();
  }

  function setupTheme() {
    themeToggle = document.getElementById('theme-toggle');
    syncThemeLabel();
    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        var next = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        saveTheme(next);
      });
    }

    // Se o visitante ainda não escolheu manualmente, acompanha mudanças do sistema.
    try {
      if (typeof window.matchMedia === 'function') {
        var mq = window.matchMedia('(prefers-color-scheme: dark)');
        var onChange = function (e) {
          if (!themeFromStorage()) applyTheme(e.matches ? 'dark' : 'light');
        };
        if (typeof mq.addEventListener === 'function') {
          mq.addEventListener('change', onChange);
        } else if (typeof mq.addListener === 'function') {
          mq.addListener(onChange);
        }
      }
    } catch (e) { /* ignora */ }
  }

  /* ------------------------------------------------------------------ */
  /* Inicialização                                                       */
  /* ------------------------------------------------------------------ */

  var initialLang = DEFAULT_LANG;
  try {
    initialLang = resolveInitialLang();
  } catch (e) {
    initialLang = DEFAULT_LANG;
  }

  function removePending() {
    root.classList.remove('lang-pending');
  }

  root.classList.add('js');
  root.setAttribute('lang', HTML_LANG[initialLang]);
  applyTheme(resolveInitialTheme());
  if (initialLang !== DEFAULT_LANG) {
    root.classList.add('lang-pending');
    // Garantia: nunca deixa a página invisível, mesmo se algo der errado.
    setTimeout(removePending, 2500);
  }

  function logError(e) {
    if (window.console && console.error) console.error(e);
  }

  /** Executa um recurso secundário isoladamente: se falhar, não afeta o resto do site. */
  function safely(fn) {
    try { fn(); } catch (e) { logError(e); }
  }

  function init() {
    // 1) Idioma (essencial). Se falhar, o site fica no português do HTML.
    try {
      captureOriginals();
      safely(setupMenu);
      safely(setupTheme);
      applyLanguage(initialLang);
    } catch (e) {
      logError(e);
      try { applyLanguage(DEFAULT_LANG); } catch (ignored) { /* mantém o HTML original */ }
    } finally {
      removePending();
    }

    // 2) Recursos secundários, cada um isolado.
    safely(setupLanguageButtons);
    safely(setupHeaderShadow);
    safely(setupActiveNav);
    safely(setupCopy);
    safely(setupContactDialog);
    safely(setYear);
    try {
      setupReveal();
    } catch (e) {
      // Sem animação de entrada: garante que todo o conteúdo fique visível.
      root.classList.remove('js');
      logError(e);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Exposto apenas para testes automatizados.
  window.__portfolioI18n = {
    normalizeLang: normalizeLang,
    monthsBetween: monthsBetween,
    formatDuration: function (n, lang) { return formatDuration(n, UI[lang] || UI[DEFAULT_LANG]); },
    keys: function () { return Object.keys(EN); },
    current: function () { return currentLang; }
  };
  window.__portfolioTheme = {
    current: function () { return currentTheme; },
    apply: applyTheme
  };
})();
