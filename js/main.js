/**
* @license
* SPDX-License-Identifier: Apache-2.0
*/
const THEME_STORAGE_KEY = 'malatya-theme';
const LANG_STORAGE_KEY = 'malatya-lang';
const CONTACT_EMAIL = 'mertcan1907kilic@gmail.com';
const CONTACT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
const EN_COPY = {
  title: 'General Information About Malatya Province',
  menu: 'Menu',
  menuOpenAria: 'Open side menu',
  close: 'Close',
  menuCloseAria: 'Close menu',
  coverAlt: 'Evening aerial view of Malatya city center',
  nav: {
    '#genel-bilgiler': 'General Info',
    '#tarihi': 'History',
    '#etnik-yapisi': 'Ethnic Structure',
    '#kayisi': 'Apricot',
  },
  drawer: {
    ilceler: 'Districts',
    galeri: 'Gallery',
    'unlu-isimler': 'Famous People of Malatya',
    iletisim: 'Contact',
  },
  home: {
    genelTitle: 'GENERAL INFORMATION ABOUT MALATYA PROVINCE',
    genelParagraph: '<strong>Malatya</strong> is a province located in the Eastern Anatolia region with metropolitan municipality status, a population of approximately 750,000 (over 800,000 before the 2023 earthquake), and an area of approximately 12,000 km². "The west of the east, the east of the west."',
    tarihiTitle: 'History',
    tarihiParagraph: 'The name <strong>Malatya</strong> is thought to derive from the Hittite word "melid", meaning "honey". Due to <strong>Malatya</strong>\'s location along the Euphrates River, its earliest settlements date back to very ancient times. This settlement, dating back to 6000 BCE, continues to the present day. Because the region lies on major trade routes (the Silk Road and the Royal Road), many wars were fought over it. Ruled by numerous states throughout history, <strong>Malatya</strong> was incorporated into the Ottoman Empire in 1515 by Yavuz Sultan Selim along with the entire Dulkadir Principality. Turks have lived in the region for approximately 950 years. Today, it lies within the borders of the <strong>Republic of Türkiye</strong>, the successor to the Ottoman Empire. It was granted metropolitan municipality status in 2012.',
    etnikTitle: 'Ethnic Structure',
    etnikParagraph: '<strong>Malatya</strong> has had a cosmopolitan structure throughout history. Today, Turks and Kurds live side by side in the region. The province has experienced almost none of the Turkish-Kurdish conflicts seen at times elsewhere. It is rare to see ethnic or sectarian conflict in <strong>Malatya</strong>. Of <strong>Malatya</strong>\'s 13 districts, 11 have a predominantly Turkish population and 2 have a predominantly Kurdish population. <strong>Malatya</strong> also has a significant Alevi population, concentrated particularly in the districts of Arguvan, Hekimhan, and Arapgir. Both Turkmen and Kurdish Alevis live throughout the province. Most Turks and Kurds in the region belong to the Hanafi school. Prior to the Armenian deportation, there was also a partial Armenian population in the region.',
    kayisiTitle: 'Apricot',
    kayisiParagraph1: 'Apricot production has been one of the primary livelihoods of the people of <strong>Malatya</strong> for generations.',
    kayisiParagraph2: 'Contrary to popular belief, Anatolia is the second homeland of the apricot. It was first cultivated around 3000 BCE in Turkestan and Western China. It later reached Anatolia through various expeditions and began to be grown there thanks to favorable climatic conditions. While Türkiye accounts for 13% of global fresh apricot production, Malatya supplies 55% of that output. In dried apricots, Türkiye produces 53% of the world\'s supply, and Malatya is Türkiye\'s leading province with a 90% share. (Figures are approximate.)',
  },
  mapTitle: 'Political Map of Malatya Districts',
  mapAria: 'Political map of Malatya districts',
  galleryTitle: 'Malatya Districts Gallery',
  notableTitle: 'Famous People of Malatya',
  notableSubtitles: {
    'ismet-inonu': 'Former President',
    'turgut-ozal': 'Former President',
    'kemal-sunal': 'Actor',
    'kenan-isik': 'Actor',
    'mehmet-topal': 'National Footballer',
    'belkis-akkale': 'Singer',
  },
  backHome: 'Back to Home Page',
  contact: {
    title: 'Contact',
    intro: 'Send me a message',
    nameLabel: 'Full Name',
    namePlaceholder: 'Your full name',
    emailLabel: 'Your Email Address',
    emailPlaceholder: 'name@example.com',
    subjectLabel: 'Subject',
    subjectPlaceholder: 'Message subject',
    messageLabel: 'Your Message',
    messagePlaceholder: 'Write your message here...',
    submit: 'Send',
    sending: 'Sending...',
    success: 'Your message has been sent successfully.',
    error: 'Message could not be sent right now. Please try again later.',
  },
  tooltip: {
    pop: 'Population',
    area: 'Area',
    alt: 'Altitude',
    dist: 'Distance to center',
    central: 'Central district',
  },
  lightboxPrev: 'Previous photo',
  lightboxNext: 'Next photo',
  lightboxCloseAria: 'Close fullscreen',
};
const DISTRICT_INFO = {
  Akçadağ: {
    population: '31.479',
    area: '1.118 km²',
    altitude: '1.045 m',
    distance: '38 km',
  },
  Arapgir: {
    population: '9.917',
    area: '987 km²',
    altitude: '1.169 m',
    distance: '110 km',
  },
  Arguvan: {
    population: '6.859',
    area: '1.096 km²',
    altitude: '1.171 m',
    distance: '64 km',
  },
  Battalgazi: {
    population: '274.563',
    area: '947 km²',
    altitude: '822 m',
    distance: 'Merkez ilçe',
  },
  Darende: {
    population: '24.806',
    area: '1.482 km²',
    altitude: '1.050 m',
    distance: '112 km',
  },
  Doğanşehir: {
    population: '36.037',
    area: '1.364 km²',
    altitude: '1.230 m',
    distance: '50 km',
  },
  Doğanyol: {
    population: '4.002',
    area: '177 km²',
    altitude: '921 m',
    distance: '91 km',
  },
  Hekimhan: {
    population: '17.116',
    area: '1.514 km²',
    altitude: '1.125 m',
    distance: '85 km',
  },
  Kale: {
    population: '7.462',
    area: '237 km²',
    altitude: '725 m',
    distance: '42 km',
  },
  Kuluncak: {
    population: '7.414',
    area: '681 km²',
    altitude: '1.270 m',
    distance: '110 km',
  },
  Pütürge: {
    population: '12.372',
    area: '1.181 km²',
    altitude: '1.250 m',
    distance: '73 km',
  },
  Yazıhan: {
    population: '13.937',
    area: '618 km²',
    altitude: '828 m',
    distance: '40 km',
  },
  Yeşilyurt: {
    population: '309.890',
    area: '955 km²',
    altitude: '998 m',
    distance: 'Merkez ilçe',
  },
};
function initNavigation() {
  const drawer = document.getElementById('side-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const toggleBtn = document.getElementById('drawer-toggle-btn');
  const toggleBtnLabel = toggleBtn?.querySelector('span') ?? null;
  const closeBtn = document.getElementById('drawer-close-btn');
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const langToggleBtn = document.getElementById('lang-toggle-btn');
  const pageMain = document.querySelector('.page-main');
  const homePage = document.getElementById('home-page');
  const ilcelerPage = document.getElementById('ilceler-page');
  const galeriPage = document.getElementById('galeri-page');
  const unluIsimlerPage = document.getElementById('unlu-isimler-page');
  const iletisimPage = document.getElementById('iletisim-page');
  const coverImage = document.querySelector('.cover-image');
  const politicalMap = document.getElementById('malatya-political-map');
  const mapFrame = document.querySelector('.map-frame');
  const tooltip = document.getElementById('district-tooltip');
  const tooltipTitle = document.getElementById('tooltip-title');
  const tooltipPop = document.getElementById('tooltip-pop');
  const tooltipArea = document.getElementById('tooltip-area');
  const tooltipAlt = document.getElementById('tooltip-alt');
  const tooltipDist = document.getElementById('tooltip-dist');
  const tooltipLabelPop = document.getElementById('tooltip-label-pop');
  const tooltipLabelArea = document.getElementById('tooltip-label-area');
  const tooltipLabelAlt = document.getElementById('tooltip-label-alt');
  const tooltipLabelDist = document.getElementById('tooltip-label-dist');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
  const lightboxNextBtn = document.getElementById('lightbox-next-btn');
  const genelTitleEl = document.querySelector('#genel-bilgiler .doc-title');
  const genelParaEl = document.querySelector('#genel-bilgiler p');
  const tarihiTitleEl = document.querySelector('#tarihi .section-title');
  const tarihiParaEl = document.querySelector('#tarihi p');
  const etnikTitleEl = document.querySelector('#etnik-yapisi .section-title');
  const etnikParaEl = document.querySelector('#etnik-yapisi p');
  const kayisiTitleEl = document.querySelector('#kayisi .section-title');
  const kayisiParas = Array.from(document.querySelectorAll('#kayisi p'));
  const mapTitleEl = document.querySelector('#ilceler .doc-title');
  const galleryTitleEl = document.querySelector('#galeri .doc-title');
  const notableTitleEl = document.querySelector('#unlu-isimler .doc-title');
  const contactTitleEl = document.querySelector('#iletisim .doc-title');
  const contactIntroEl = document.getElementById('contact-intro');
  const contactForm = document.getElementById('contact-form');
  const contactNameLabelEl = document.getElementById('contact-name-label');
  const contactNameInput = document.getElementById('contact-name');
  const contactEmailLabelEl = document.getElementById('contact-email-label');
  const contactEmailInput = document.getElementById('contact-email');
  const contactSubjectLabelEl = document.getElementById('contact-subject-label');
  const contactSubjectInput = document.getElementById('contact-subject');
  const contactMessageLabelEl = document.getElementById('contact-message-label');
  const contactMessageInput = document.getElementById('contact-message');
  const contactSubmitBtn = document.getElementById('contact-submit-btn');
  const contactStatusEl = document.getElementById('contact-status');
  const personCards = Array.from(document.querySelectorAll('#unlu-isimler .gallery-card[data-person]'));
  const backHomeLinks = Array.from(document.querySelectorAll('.back-home-link'));
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const drawerLinks = Array.from(document.querySelectorAll('.drawer-tab-link'));
  const pageLinks = Array.from(document.querySelectorAll('[data-page-link]'));
  const districtRegions = Array.from(document.querySelectorAll('.district-region[data-district]'));
  const sections = Array.from(document.querySelectorAll('#home-page section[id]'));
  const trSnapshot = {
    title: document.title,
    menu: toggleBtnLabel?.textContent ?? 'Menü',
    menuOpenAria: toggleBtn?.getAttribute('aria-label') ?? 'Sol menüyü aç',
    close: closeBtn?.textContent?.trim() ?? 'Kapat',
    menuCloseAria: closeBtn?.getAttribute('aria-label') ?? 'Menüyü kapat',
    coverAlt: coverImage?.alt ?? '',
    nav: navLinks.map((link) => ({
      href: link.getAttribute('href') ?? '',
      text: link.textContent?.trim() ?? '',
    })),
    drawer: drawerLinks.map((link) => ({
      page: link.dataset.pageLink ?? '',
      text: link.textContent?.trim() ?? '',
    })),
    genelTitle: genelTitleEl?.textContent ?? '',
    genelParagraph: genelParaEl?.innerHTML ?? '',
    tarihiTitle: tarihiTitleEl?.textContent ?? '',
    tarihiParagraph: tarihiParaEl?.innerHTML ?? '',
    etnikTitle: etnikTitleEl?.textContent ?? '',
    etnikParagraph: etnikParaEl?.innerHTML ?? '',
    kayisiTitle: kayisiTitleEl?.textContent ?? '',
    kayisiParagraph1: kayisiParas[0]?.innerHTML ?? '',
    kayisiParagraph2: kayisiParas[1]?.innerHTML ?? '',
    mapTitle: mapTitleEl?.textContent ?? '',
    mapAria: politicalMap?.getAttribute('aria-label') ?? '',
    galleryTitle: galleryTitleEl?.textContent ?? '',
    notableTitle: notableTitleEl?.textContent ?? '',
    contact: {
      title: contactTitleEl?.textContent ?? 'İletişim',
      intro: contactIntroEl?.textContent?.trim() ?? 'Bana mesaj gönder',
      nameLabel: contactNameLabelEl?.textContent?.trim() ?? 'Ad Soyad',
      namePlaceholder: contactNameInput?.placeholder ?? 'Adınız ve soyadınız',
      emailLabel: contactEmailLabelEl?.textContent?.trim() ?? 'E-posta Adresiniz',
      emailPlaceholder: contactEmailInput?.placeholder ?? 'ornek@eposta.com',
      subjectLabel: contactSubjectLabelEl?.textContent?.trim() ?? 'Konu',
      subjectPlaceholder: contactSubjectInput?.placeholder ?? 'Mesaj konusu',
      messageLabel: contactMessageLabelEl?.textContent?.trim() ?? 'Mesajınız',
      messagePlaceholder: contactMessageInput?.placeholder ?? 'Mesajınızı buraya yazın...',
      submit: contactSubmitBtn?.textContent?.trim() ?? 'Gönder',
      sending: 'Gönderiliyor...',
      success: 'Mesajınız başarıyla gönderildi.',
      error: 'Mesaj şu an gönderilemedi. Lütfen daha sonra tekrar deneyin.',
    },
    personSubtitles: personCards.reduce((acc, card) => {
      const key = card.dataset.person ?? '';
      if (key) {
        acc[key] = card.querySelector('.gallery-subtitle')?.textContent?.trim() ?? '';
      }
      return acc;
    }, {}),
    backHome: backHomeLinks[0]?.textContent?.trim() ?? 'İlk Sayfaya Dön',
    tooltipPop: tooltipLabelPop?.textContent ?? 'Nüfusu',
    tooltipArea: tooltipLabelArea?.textContent ?? 'Yüzölçümü',
    tooltipAlt: tooltipLabelAlt?.textContent ?? 'Rakımı',
    tooltipDist: tooltipLabelDist?.textContent ?? 'Merkeze uzaklığı',
    lightboxCloseAria: lightboxCloseBtn?.getAttribute('aria-label') ?? 'Tam ekranı kapat',
    lightboxPrev: lightboxPrevBtn?.getAttribute('aria-label') ?? 'Önceki fotoğraf',
    lightboxNext: lightboxNextBtn?.getAttribute('aria-label') ?? 'Sonraki fotoğraf',
  };
  // Hangi sayfada olduğumuzu <body data-page="..."> belirler
  let activePage = document.body.dataset.page || 'home';
  let currentLang = 'tr';
  let contactStatusState = null;
  let isSendingContact = false;
  const renderContactStatus = () => {
    if (!contactStatusEl)
      return;
    if (!contactStatusState) {
      contactStatusEl.hidden = true;
      contactStatusEl.textContent = '';
      contactStatusEl.classList.remove('is-success', 'is-error');
      return;
    }
    const copy = currentLang === 'en' ? EN_COPY.contact : trSnapshot.contact;
    contactStatusEl.hidden = false;
    contactStatusEl.classList.toggle('is-success', contactStatusState === 'success');
    contactStatusEl.classList.toggle('is-error', contactStatusState === 'error');
    contactStatusEl.textContent =
      contactStatusState === 'success' ? copy.success : copy.error;
  };
  const updateThemeButtonAria = (isDark) => {
    if (!themeToggleBtn)
      return;
    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    if (currentLang === 'en') {
      themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to day mode' : 'Enable night mode');
      themeToggleBtn.setAttribute('title', isDark ? 'Day mode' : 'Night mode');
    }
    else {
      themeToggleBtn.setAttribute('aria-label', isDark ? 'Gündüz moduna geç' : 'Gece modunu aç');
      themeToggleBtn.setAttribute('title', isDark ? 'Gündüz modu' : 'Gece modu');
    }
  };
  const applyTheme = (isDark) => {
    document.documentElement.classList.toggle('dark', isDark);
    updateThemeButtonAria(isDark);
  };
  const applyLanguage = (lang) => {
    currentLang = lang;
    const isEn = lang === 'en';
    document.documentElement.lang = lang;
    document.title = isEn ? EN_COPY.title : trSnapshot.title;
    if (langToggleBtn) {
      langToggleBtn.textContent = isEn ? 'TR' : 'eng';
      langToggleBtn.classList.toggle('is-active', isEn);
      langToggleBtn.setAttribute('aria-pressed', String(isEn));
      langToggleBtn.setAttribute('aria-label', isEn ? 'Siteyi Türkçe yap' : 'Switch site language to English');
      langToggleBtn.setAttribute('title', isEn ? 'Türkçe' : 'English');
    }
    if (toggleBtnLabel)
      toggleBtnLabel.textContent = isEn ? EN_COPY.menu : trSnapshot.menu;
    toggleBtn?.setAttribute('aria-label', isEn ? EN_COPY.menuOpenAria : trSnapshot.menuOpenAria);
    if (closeBtn) {
      closeBtn.textContent = isEn ? EN_COPY.close : trSnapshot.close;
      closeBtn.setAttribute('aria-label', isEn ? EN_COPY.menuCloseAria : trSnapshot.menuCloseAria);
    }
    if (coverImage)
      coverImage.alt = isEn ? EN_COPY.coverAlt : trSnapshot.coverAlt;
    navLinks.forEach((link, idx) => {
      const href = link.getAttribute('href') ?? '';
      link.textContent = isEn
        ? (EN_COPY.nav[href] ?? trSnapshot.nav[idx]?.text ?? '')
        : (trSnapshot.nav[idx]?.text ?? '');
    });
    drawerLinks.forEach((link, idx) => {
      const pageKey = link.dataset.pageLink ?? '';
      link.textContent = isEn
        ? (EN_COPY.drawer[pageKey] ?? trSnapshot.drawer[idx]?.text ?? '')
        : (trSnapshot.drawer[idx]?.text ?? '');
    });
    if (genelTitleEl)
      genelTitleEl.textContent = isEn ? EN_COPY.home.genelTitle : trSnapshot.genelTitle;
    if (genelParaEl)
      genelParaEl.innerHTML = isEn ? EN_COPY.home.genelParagraph : trSnapshot.genelParagraph;
    if (tarihiTitleEl)
      tarihiTitleEl.textContent = isEn ? EN_COPY.home.tarihiTitle : trSnapshot.tarihiTitle;
    if (tarihiParaEl)
      tarihiParaEl.innerHTML = isEn ? EN_COPY.home.tarihiParagraph : trSnapshot.tarihiParagraph;
    if (etnikTitleEl)
      etnikTitleEl.textContent = isEn ? EN_COPY.home.etnikTitle : trSnapshot.etnikTitle;
    if (etnikParaEl)
      etnikParaEl.innerHTML = isEn ? EN_COPY.home.etnikParagraph : trSnapshot.etnikParagraph;
    if (kayisiTitleEl)
      kayisiTitleEl.textContent = isEn ? EN_COPY.home.kayisiTitle : trSnapshot.kayisiTitle;
    if (kayisiParas[0])
      kayisiParas[0].innerHTML = isEn ? EN_COPY.home.kayisiParagraph1 : trSnapshot.kayisiParagraph1;
    if (kayisiParas[1])
      kayisiParas[1].innerHTML = isEn ? EN_COPY.home.kayisiParagraph2 : trSnapshot.kayisiParagraph2;
    if (mapTitleEl)
      mapTitleEl.textContent = isEn ? EN_COPY.mapTitle : trSnapshot.mapTitle;
    politicalMap?.setAttribute('aria-label', isEn ? EN_COPY.mapAria : trSnapshot.mapAria);
    if (galleryTitleEl)
      galleryTitleEl.textContent = isEn ? EN_COPY.galleryTitle : trSnapshot.galleryTitle;
    if (notableTitleEl)
      notableTitleEl.textContent = isEn ? EN_COPY.notableTitle : trSnapshot.notableTitle;
    const contactCopy = isEn ? EN_COPY.contact : trSnapshot.contact;
    if (contactTitleEl)
      contactTitleEl.textContent = contactCopy.title;
    if (contactIntroEl)
      contactIntroEl.textContent = contactCopy.intro;
    if (contactNameLabelEl)
      contactNameLabelEl.textContent = contactCopy.nameLabel;
    if (contactNameInput)
      contactNameInput.placeholder = contactCopy.namePlaceholder;
    if (contactEmailLabelEl)
      contactEmailLabelEl.textContent = contactCopy.emailLabel;
    if (contactEmailInput)
      contactEmailInput.placeholder = contactCopy.emailPlaceholder;
    if (contactSubjectLabelEl)
      contactSubjectLabelEl.textContent = contactCopy.subjectLabel;
    if (contactSubjectInput)
      contactSubjectInput.placeholder = contactCopy.subjectPlaceholder;
    if (contactMessageLabelEl)
      contactMessageLabelEl.textContent = contactCopy.messageLabel;
    if (contactMessageInput)
      contactMessageInput.placeholder = contactCopy.messagePlaceholder;
    if (contactSubmitBtn) {
      contactSubmitBtn.textContent = isSendingContact ? contactCopy.sending : contactCopy.submit;
    }
    renderContactStatus();
    personCards.forEach((card) => {
      const key = card.dataset.person ?? '';
      const subtitleEl = card.querySelector('.gallery-subtitle');
      if (subtitleEl && key) {
        subtitleEl.textContent = isEn
          ? (EN_COPY.notableSubtitles[key] ?? trSnapshot.personSubtitles[key] ?? '')
          : (trSnapshot.personSubtitles[key] ?? '');
      }
      const linkEl = card.querySelector('.gallery-caption-link');
      if (linkEl) {
        const href = linkEl.getAttribute('href') ?? '';
        linkEl.setAttribute('href', isEn
          ? href.replace('https://tr.wikipedia.org/', 'https://en.wikipedia.org/')
          : href.replace('https://en.wikipedia.org/', 'https://tr.wikipedia.org/'));
      }
    });
    backHomeLinks.forEach((link) => {
      link.textContent = isEn ? EN_COPY.backHome : trSnapshot.backHome;
    });
    if (tooltipLabelPop)
      tooltipLabelPop.textContent = isEn ? EN_COPY.tooltip.pop : trSnapshot.tooltipPop;
    if (tooltipLabelArea)
      tooltipLabelArea.textContent = isEn ? EN_COPY.tooltip.area : trSnapshot.tooltipArea;
    if (tooltipLabelAlt)
      tooltipLabelAlt.textContent = isEn ? EN_COPY.tooltip.alt : trSnapshot.tooltipAlt;
    if (tooltipLabelDist)
      tooltipLabelDist.textContent = isEn ? EN_COPY.tooltip.dist : trSnapshot.tooltipDist;
    if (lightboxCloseBtn) {
      lightboxCloseBtn.textContent = isEn ? EN_COPY.close : trSnapshot.close;
      lightboxCloseBtn.setAttribute('aria-label', isEn ? EN_COPY.lightboxCloseAria : trSnapshot.lightboxCloseAria);
    }
    lightboxPrevBtn?.setAttribute('aria-label', isEn ? EN_COPY.lightboxPrev : trSnapshot.lightboxPrev);
    lightboxNextBtn?.setAttribute('aria-label', isEn ? EN_COPY.lightboxNext : trSnapshot.lightboxNext);
    updateThemeButtonAria(document.documentElement.classList.contains('dark'));
  };
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    applyTheme(savedTheme === 'dark');
  }
  catch {
    applyTheme(false);
  }
  try {
    const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
    applyLanguage(savedLang === 'en' ? 'en' : 'tr');
  }
  catch {
    applyLanguage('tr');
  }
  themeToggleBtn?.addEventListener('click', () => {
    const nextDark = !document.documentElement.classList.contains('dark');
    applyTheme(nextDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextDark ? 'dark' : 'light');
    }
    catch {
      // Depolama erişimi kısıtlıysa yalnızca geçerli oturumda uygula
    }
  });
  langToggleBtn?.addEventListener('click', () => {
    const nextLang = currentLang === 'tr' ? 'en' : 'tr';
    applyLanguage(nextLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    }
    catch {
      // Depolama erişimi kısıtlıysa yalnızca geçerli oturumda uygula
    }
  });
  const setDrawerOpen = (open) => {
    if (!drawer || !backdrop || !toggleBtn)
      return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    toggleBtn.setAttribute('aria-expanded', String(open));
    backdrop.hidden = !open;
    if (open) {
      closeBtn?.focus();
    }
    else {
      toggleBtn.focus();
    }
  };
  toggleBtn?.addEventListener('click', () => {
    const isOpen = drawer?.classList.contains('is-open') ?? false;
    setDrawerOpen(!isOpen);
  });
  closeBtn?.addEventListener('click', () => setDrawerOpen(false));
  backdrop?.addEventListener('click', () => setDrawerOpen(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer?.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });
  const hideTooltip = () => {
    if (tooltip)
      tooltip.hidden = true;
  };
  const positionTooltip = (clientX, clientY) => {
    if (!tooltip || !mapFrame)
      return;
    const frameRect = mapFrame.getBoundingClientRect();
    const tipWidth = tooltip.offsetWidth || 230;
    const tipHeight = tooltip.offsetHeight || 130;
    const offset = 14;
    let x = clientX - frameRect.left + offset;
    let y = clientY - frameRect.top + offset;
    if (x + tipWidth > frameRect.width - 8) {
      x = clientX - frameRect.left - tipWidth - offset;
    }
    if (x < 8) {
      x = 8;
    }
    if (y + tipHeight > frameRect.height - 8) {
      y = clientY - frameRect.top - tipHeight - offset;
    }
    if (y < 8) {
      y = 8;
    }
    tooltip.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
  };
  const formatStat = (value) => {
    if (currentLang !== 'en')
      return value;
    if (value === 'Merkez ilçe')
      return EN_COPY.tooltip.central;
    return value.replace(/\./g, ',');
  };
  districtRegions.forEach((region) => {
    const showForRegion = (clientX, clientY) => {
      const name = region.dataset.district ?? '';
      const info = DISTRICT_INFO[name];
      if (!info || !tooltip)
        return;
      if (tooltipTitle)
        tooltipTitle.textContent = name;
      if (tooltipPop)
        tooltipPop.textContent = formatStat(info.population);
      if (tooltipArea)
        tooltipArea.textContent = formatStat(info.area);
      if (tooltipAlt)
        tooltipAlt.textContent = formatStat(info.altitude);
      if (tooltipDist)
        tooltipDist.textContent = formatStat(info.distance);
      tooltip.hidden = false;
      positionTooltip(clientX, clientY);
    };
    region.addEventListener('mouseenter', (event) => {
      showForRegion(event.clientX, event.clientY);
    });
    region.addEventListener('mousemove', (event) => {
      positionTooltip(event.clientX, event.clientY);
    });
    region.addEventListener('mouseleave', hideTooltip);
  });
  mapFrame?.addEventListener('mouseleave', hideTooltip);
  const showPage = (page, hash) => {
    activePage = page;
    hideTooltip();
    if (homePage)
      homePage.hidden = page !== 'home';
    if (ilcelerPage)
      ilcelerPage.hidden = page !== 'ilceler';
    if (galeriPage)
      galeriPage.hidden = page !== 'galeri';
    if (unluIsimlerPage)
      unluIsimlerPage.hidden = page !== 'unlu-isimler';
    if (iletisimPage)
      iletisimPage.hidden = page !== 'iletisim';
    if (pageMain)
      pageMain.classList.toggle('is-wide', page === 'galeri');
    drawerLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.pageLink === page);
    });
    if (page !== 'home') {
      navLinks.forEach((link) => link.classList.remove('is-active'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    else {
      if (hash && hash !== '#') {
        history.replaceState(null, '', hash);
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }
      updateActiveSection();
    }
  };
  const updateActiveSection = () => {
    if (activePage !== 'home')
      return;
    const scrollTop = window.scrollY;
    let currentId = sections[0]?.id ?? 'genel-bilgiler';
    for (const section of sections) {
      if (scrollTop >= section.offsetTop - 130) {
        currentId = section.id;
      }
    }
    navLinks.forEach((link) => {
      const target = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('is-active', target === currentId);
    });
  };
  pageLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = link.dataset.pageLink;
      const targetPage = target === 'ilceler'
        ? 'ilceler'
        : target === 'galeri'
          ? 'galeri'
          : target === 'unlu-isimler'
            ? 'unlu-isimler'
            : target === 'iletisim'
              ? 'iletisim'
              : 'home';
      const href = link.getAttribute('href') ?? undefined;
      // Başka bir sayfaya gidiyorsa tarayıcı normal şekilde o HTML dosyasını açsın
      if (targetPage !== activePage) return;
      event.preventDefault();
      showPage(targetPage, href);
      if (drawer?.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  });
  contactForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSendingContact)
      return;
    const name = contactNameInput?.value.trim() ?? '';
    const email = contactEmailInput?.value.trim() ?? '';
    const subject = contactSubjectInput?.value.trim() ?? '';
    const message = contactMessageInput?.value.trim() ?? '';
    if (!name || !email || !subject || !message) {
      contactForm.reportValidity();
      return;
    }
    isSendingContact = true;
    contactStatusState = null;
    renderContactStatus();
    const copy = currentLang === 'en' ? EN_COPY.contact : trSnapshot.contact;
    if (contactSubmitBtn) {
      contactSubmitBtn.disabled = true;
      contactSubmitBtn.textContent = copy.sending;
    }
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: subject,
          message,
          _template: 'table',
        }),
      });
      const result = await response.json().catch(() => null);
      const ok = response.ok &&
        result?.success !== 'false' &&
        result?.success !== false;
      if (!ok) {
        throw new Error('Form submission failed');
      }
      contactForm.reset();
      contactStatusState = 'success';
    }
    catch {
      contactStatusState = 'error';
    }
    finally {
      isSendingContact = false;
      const latestCopy = currentLang === 'en' ? EN_COPY.contact : trSnapshot.contact;
      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.textContent = latestCopy.submit;
      }
      renderContactStatus();
    }
  });
  window.addEventListener('scroll', updateActiveSection, { passive: true });
  updateActiveSection();
  initGallery();
}
function initGallery() {
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
  const lightboxNextBtn = document.getElementById('lightbox-next-btn');
  let lightboxItems = [];
  let lightboxTitle = '';
  let lightboxIndex = 0;
  let lastTriggerEl = null;
  const renderLightboxSlide = () => {
    const current = lightboxItems[lightboxIndex];
    if (!current || !lightboxImg)
      return;
    lightboxImg.src = current.src;
    lightboxImg.alt = current.alt;
    if (lightboxCaption) {
      lightboxCaption.textContent = lightboxTitle;
    }
    const multi = lightboxItems.length > 1;
    if (lightboxPrevBtn)
      lightboxPrevBtn.hidden = !multi;
    if (lightboxNextBtn)
      lightboxNextBtn.hidden = !multi;
  };
  const openLightbox = (items, title, startIndex, triggerEl) => {
    if (!lightbox || items.length === 0)
      return;
    lightboxItems = items;
    lightboxTitle = title;
    lightboxIndex = startIndex;
    lastTriggerEl = triggerEl;
    renderLightboxSlide();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxCloseBtn?.focus();
  };
  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden)
      return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lightboxImg)
      lightboxImg.src = '';
    lastTriggerEl?.focus();
    lastTriggerEl = null;
  };
  const stepLightbox = (delta) => {
    if (lightboxItems.length <= 1)
      return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    renderLightboxSlide();
  };
  lightboxCloseBtn?.addEventListener('click', closeLightbox);
  lightboxBackdrop?.addEventListener('click', closeLightbox);
  lightboxPrevBtn?.addEventListener('click', () => stepLightbox(-1));
  lightboxNextBtn?.addEventListener('click', () => stepLightbox(1));
  document.addEventListener('keydown', (event) => {
    if (!lightbox || lightbox.hidden)
      return;
    if (event.key === 'Escape') {
      closeLightbox();
    }
    else if (event.key === 'ArrowLeft') {
      stepLightbox(-1);
    }
    else if (event.key === 'ArrowRight') {
      stepLightbox(1);
    }
  });
  const cards = Array.from(document.querySelectorAll('.gallery-card'));
  cards.forEach((card) => {
    const media = card.querySelector('.gallery-media');
    const images = Array.from(card.querySelectorAll('.gallery-img'));
    const dotsContainer = card.querySelector('.gallery-dots');
    const districtTitle = card.querySelector('.gallery-caption-link')?.textContent?.trim() ??
      card.querySelector('.gallery-caption')?.textContent?.trim() ??
      '';
    if (!media || images.length === 0)
      return;
    let currentIndex = Math.max(0, images.findIndex((img) => img.classList.contains('is-active')));
    const dots = [];
    if (dotsContainer && images.length > 1) {
      dotsContainer.innerHTML = '';
      images.forEach((_, idx) => {
        const dot = document.createElement('span');
        dot.className = idx === currentIndex ? 'gallery-dot is-active' : 'gallery-dot';
        dotsContainer.appendChild(dot);
        dots.push(dot);
      });
    }
    const showSlide = (nextIndex) => {
      currentIndex = (nextIndex + images.length) % images.length;
      images.forEach((img, idx) => {
        img.classList.toggle('is-active', idx === currentIndex);
      });
      dots.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === currentIndex);
      });
    };
    if (images.length > 1) {
      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'gallery-nav-btn gallery-prev-btn';
      prevBtn.setAttribute('aria-label', `${districtTitle} önceki fotoğraf`);
      prevBtn.innerHTML = '&#8249;';
      prevBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        showSlide(currentIndex - 1);
      });
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'gallery-nav-btn gallery-next-btn';
      nextBtn.setAttribute('aria-label', `${districtTitle} sonraki fotoğraf`);
      nextBtn.innerHTML = '&#8250;';
      nextBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        showSlide(currentIndex + 1);
      });
      media.appendChild(prevBtn);
      media.appendChild(nextBtn);
    }
    const triggerFullscreen = () => {
      const items = images.map((img) => ({
        src: img.getAttribute('src') ?? img.src,
        alt: img.alt,
      }));
      openLightbox(items, districtTitle, currentIndex, media);
    };
    media.addEventListener('click', triggerFullscreen);
    media.addEventListener('keydown', (event) => {
      if (event.target !== media)
        return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        triggerFullscreen();
      }
      else if (event.key === 'ArrowLeft' && images.length > 1) {
        event.preventDefault();
        showSlide(currentIndex - 1);
      }
      else if (event.key === 'ArrowRight' && images.length > 1) {
        event.preventDefault();
        showSlide(currentIndex + 1);
      }
    });
  });
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initNavigation);
}
else {
  initNavigation();
}
