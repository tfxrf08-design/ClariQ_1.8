const state = {
  lang: localStorage.getItem('pinq_lang') || 'ar',
  phones: [],
  compare: JSON.parse(localStorage.getItem('pinq_compare') || '[]'),
  visibleCount: 60,
  step: 60,
  status: 'Local DB (Offline)',
  online: true,
  rapid: true,
  chatModel: 'value',
  chatBusy: false
};

const i18n = {
  ar: {
    home: 'الرئيسية',
    ai: 'المساعد',
    phones: 'الموبايلات',
    compare: 'المقارنة',
    support: 'الدعم',
    eyebrow: 'مساعد ذكي غير متصل',
    heroTitle: 'مكتبة موبايلات كبيرة + 3 موديلات AI محلي + RapidAPI تفصيلي',
    heroText: 'المشروع يعمل بالكامل على الواجهة الأمامية (Front-End) أوفلاين مع محاكاة 3 موديلات ذكاء اصطناعي ومواصفات RapidAPI.',
    browse: 'تصفح الموبايلات',
    askAI: 'اسأل الـ AI',
    phonesInDb: 'موبايل في القاعدة',
    shownNow: 'ظاهر الآن',
    dataMode: 'وضع البيانات',
    aiStatusTitle: 'حالة الذكاء الاصطناعي',
    rapidStatusTitle: 'حالة RapidAPI',
    localStatusTitle: 'قاعدة البيانات المحلية',
    onlineStatus: 'نشط محلياً',
    offlineStatus: 'غير متصل',
    readyStatus: 'جاهزة أوفلاين',
    topPhonesTitle: 'ترشيحات الذكاء الاصطناعي',
    topPhonesText: 'أفضل الأجهزة المصنفة حسب القيمة والأداء والكاميرا.',
    seeAllPhones: 'شوف كل الموبايلات',
    bestChoice: 'أفضل اختيار',
    fetchRapidInside: 'جلب تفاصيل RapidAPI',
    rapidIdLabel: 'Custom ID من RapidAPI',
    realImageNote: 'يتم محاكاة جلب المواصفات والصورة الحقيقية للموبايل أوفلاين.',
    aiTitle: 'مساعد الموبايلات',
    aiText: 'اختر الموديل المناسب واسأله عن الأسعار أو المواصفات.',
    chatPlaceholder: 'اكتب سؤالك هنا...',
    send: 'إرسال',
    quickPrompts: 'اختيارات سريعة',
    phonesTitle: 'مكتبة الموبايلات',
    phonesText: 'الموبايلات بتظهر تدريجيًا علشان الأداء.',
    reload: 'تحديث',
    showAll: 'عرض الكل تدريجيًا',
    search: 'ابحث باسم الموبايل',
    sortScore: 'ترتيب حسب التقييم',
    sortPriceAsc: 'السعر من الأقل',
    sortPriceDesc: 'السعر من الأعلى',
    sortName: 'الاسم',
    loadMore: 'عرض المزيد',
    compareTitle: 'المقارنة',
    compareText: 'اختار من 2 إلى 4 موبايلات وقارن بينهم.',
    top4: 'أفضل 4',
    clear: 'مسح',
    supportTitle: 'الدعم والـ API',
    supportText: 'تشغيل أوفلاين بالكامل بدون خوادم مدفوعة.',
    rapidTitle: 'تفاصيل من RapidAPI',
    rapidText: 'أدخل أي رقم Custom ID لمحاكاة جلب المواصفات مباشرة.',
    rapidPlaceholder: 'مثال: 103693',
    rapidFetch: 'جلب التفاصيل',
    allBrands: 'كل الشركات',
    allTags: 'كل الاستخدامات',
    score: 'التقييم',
    price: 'السعر',
    chipset: 'المعالج',
    ram: 'الرام',
    storage: 'التخزين',
    display: 'الشاشة',
    camera: 'الكاميرا',
    battery: 'البطارية',
    charging: 'الشحن',
    details: 'تفاصيل',
    add: 'إضافة',
    remove: 'إزالة',
    budget: 'اقتصادي',
    cameraTag: 'كاميرا',
    balanced: 'متوازن',
    performance: 'أداء',
    gaming: 'ألعاب',
    iphone: 'آيفون',
    loading: 'جاري التحميل...',
    thinking: 'المساعد يكتب الآن...',
    emptyCompare: 'لسه مفيش موبايلات في المقارنة. اختار جهازين أو أكتر من مكتبة الموبايلات.',
    results: 'ظاهر {shown} من {total} نتيجة',
    welcome: 'أهلاً بك! أنا مساعد ClariQ الذكي أوفلاين. يمكنك اختيار أحد الموديلات الثلاثة من الأعلى لمساعدتك في ترشيح أنسب هاتف لك.',
    fallback: 'المساعد أوفلاين، يعرض ترشيحات ذكية من قاعدة البيانات.',
    faq1q: 'كيف يعمل هذا النظام أوفلاين؟',
    faq1a: 'تم تحويل النظام بالكامل ليعمل على الواجهة الأمامية فقط (Front-End) من خلال معالجة البيانات محلياً واستخدام محاكاة لموديلات الذكاء الاصطناعي لضمان السرعة والتكلفة الصفرية.',
    faq2q: 'ما هي موديلات الذكاء الاصطناعي الثلاثة؟',
    faq2a: '1) مساعد التوفير الذكي (Value-Saver AI): يركز على أفضل ميزانية وبطارية.\n2) مساعد الألعاب والأداء (Performance-Pro AI): يركز على قوة المعالجة ومعدل التحديث والرسوميات.\n3) مساعد التصوير (Lens-Master AI): يركز على الكاميرات والـ OIS والتفاصيل البصرية.',
    faq3q: 'كيف تعمل محاكاة RapidAPI؟',
    faq3a: 'عند إدخال أي Custom ID، يبحث النظام محلياً في قاعدة البيانات ويعرض المواصفات الكاملة والصورة المناسبة كأنها قادمة من الـ API الحقيقي.',
    faq4q: 'هل الأسعار نهائية؟',
    faq4a: 'لا، الأسعار تقريبية بالجنيه المصري (EGP) ومحدثة للمقارنة والترشيح فقط.'
  },
  en: {
    home: 'Home',
    ai: 'AI',
    phones: 'Phones',
    compare: 'Compare',
    support: 'Support',
    eyebrow: 'Offline AI Assistant',
    heroTitle: 'Large phone library + 3 local AI models + local specs',
    heroText: 'This graduation project runs completely on the front-end offline with mock AI responses and simulated RapidAPI specs.',
    browse: 'Browse phones',
    askAI: 'Ask AI',
    phonesInDb: 'Phones in DB',
    shownNow: 'Shown now',
    dataMode: 'Data mode',
    aiStatusTitle: 'AI Status',
    rapidStatusTitle: 'RapidAPI Status',
    localStatusTitle: 'Local Database',
    onlineStatus: 'Active Local',
    offlineStatus: 'Offline',
    readyStatus: 'Ready Offline',
    topPhonesTitle: 'AI Recommendations',
    topPhonesText: 'Best devices categorized by Value, Performance, and Camera capabilities.',
    seeAllPhones: 'See all phones',
    bestChoice: 'Best choice',
    fetchRapidInside: 'Fetch RapidAPI details',
    rapidIdLabel: 'RapidAPI Custom ID',
    realImageNote: 'Fetches specifications and real images offline via local simulator.',
    aiTitle: 'Phone Assistant',
    aiText: 'Choose the appropriate model and ask about prices or specifications.',
    chatPlaceholder: 'Type your question here...',
    send: 'Send',
    quickPrompts: 'Quick prompts',
    phonesTitle: 'Phone library',
    phonesText: 'Phones are rendered gradually for performance.',
    reload: 'Reload',
    showAll: 'Show all gradually',
    search: 'Search phone name',
    sortScore: 'Sort by score',
    sortPriceAsc: 'Price: low to high',
    sortPriceDesc: 'Price: high to low',
    sortName: 'Name',
    loadMore: 'Load more',
    compareTitle: 'Comparison',
    compareText: 'Choose 2 to 4 phones and compare them.',
    top4: 'Top 4',
    clear: 'Clear',
    supportTitle: 'Support & API',
    supportText: 'Running completely offline with zero server costs.',
    rapidTitle: 'RapidAPI Details',
    rapidText: 'Enter any Custom ID to simulate fetching phone specs directly.',
    rapidPlaceholder: 'Example: 103693',
    rapidFetch: 'Fetch Details',
    allBrands: 'All brands',
    allTags: 'All uses',
    score: 'Score',
    price: 'Price',
    chipset: 'Chipset',
    ram: 'RAM',
    storage: 'Storage',
    display: 'Display',
    camera: 'Camera',
    battery: 'Battery',
    charging: 'Charging',
    details: 'Details',
    add: 'Add',
    remove: 'Remove',
    budget: 'Budget',
    cameraTag: 'Camera',
    balanced: 'Balanced',
    performance: 'Performance',
    gaming: 'Gaming',
    iphone: 'iPhone',
    loading: 'Loading...',
    thinking: 'Assistant is thinking...',
    emptyCompare: 'No phones selected yet. Choose at least two from the phone library.',
    results: 'Showing {shown} of {total} results',
    welcome: 'Welcome! I am the offline ClariQ AI Assistant. You can switch between our three specialized models in the top bar to get targeted advice.',
    fallback: 'Assistant is offline, rendering recommendations directly from database.',
    faq1q: 'How does this work offline?',
    faq1a: 'The entire backend was migrated to run locally in the browser. AI and API calls are fully simulated using static JSON data structures to avoid recurring developer costs.',
    faq2q: 'What are the three AI models?',
    faq2a: '1) Value-Saver AI: Optimizes for the lowest budget, discounts, and battery life.\n2) Performance-Pro AI: Focuses on processing benchmarks, refresh rates, and gaming performance.\n3) Lens-Master AI: Prioritizes megapixels, optical zoom, lens apertures, and OIS.',
    faq3q: 'How does the RapidAPI tester work offline?',
    faq3a: 'Typing any Custom ID will parse the local phone database and generate a realistic, structured JSON spec payload and phone image instantly.',
    faq4q: 'Are phone prices final?',
    faq4a: 'No, prices are approximate in Egyptian Pounds (EGP) for comparative recommendation purposes.'
  }
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const txt = k => i18n[state.lang][k] || k;


const CLARIQ_LOGO_SRC = 'assets/clariq-logo.jpg';
const CHAT_STATE_KEY = 'clariq_chat_state_v2';
let phoneRenderFrame = null;
let chatSaveTimer = null;

function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, ' ')
    .trim();
}

function phoneSearchText(p) {
  if (p && p._searchText) return p._searchText;
  return normalizeText([
    p?.id, p?.name, p?.brand, p?.chipset, p?.ram, p?.storage,
    p?.display, p?.camera, p?.battery, p?.charging, p?.score,
    ...(Array.isArray(p?.tags) ? p.tags : [])
  ].join(' '));
}

function indexPhoneRecord(p, index = 0) {
  const phone = { ...p };
  phone._index = index;
  phone._brandKey = normalizeText(phone.brand);
  phone._tagKeys = (Array.isArray(phone.tags) ? phone.tags : []).map(normalizeText);
  phone._tagSet = new Set(phone._tagKeys);
  phone._priceValue = Number(phone.price || 0);
  phone._scoreValue = Number(phone.score || 0);
  phone._sortName = normalizeText(phone.name);
  phone._searchText = normalizeText([
    phone.id, phone.name, phone.brand, phone.chipset, phone.ram, phone.storage,
    phone.display, phone.camera, phone.battery, phone.charging, phone.score,
    ...(Array.isArray(phone.tags) ? phone.tags : [])
  ].join(' '));
  return phone;
}

function indexPhones(list) {
  return (Array.isArray(list) ? list : []).map(indexPhoneRecord);
}

function phoneMatchesTag(p, rawTag) {
  const tag = normalizeText(rawTag);
  if (!tag || tag === 'all') return true;

  const tags = p._tagSet || new Set((Array.isArray(p.tags) ? p.tags : []).map(normalizeText));
  const brand = p._brandKey || normalizeText(p.brand);
  const name = p._sortName || normalizeText(p.name);
  const chipset = normalizeText(p.chipset);
  const display = normalizeText(p.display);
  const camera = normalizeText(p.camera);
  const priceValue = Number(p._priceValue ?? p.price ?? 0);
  const scoreValue = Number(p._scoreValue ?? p.score ?? 0);

  const directAliases = {
    budget: ['budget', 'cheap', 'economy', 'value', 'student', 'اقتصادي', 'رخيص', 'طلاب'],
    balanced: ['balanced', 'all rounder', 'midrange', 'متوازن'],
    performance: ['performance', 'flagship', 'fast', 'power', 'اداء', 'أداء', 'معالج'],
    gaming: ['gaming', 'game', 'pubg', 'العاب', 'ألعاب', 'جيمينج'],
    camera: ['camera', 'photo', 'video', 'lens', 'ois', 'كاميرا', 'تصوير', 'فيديو'],
    iphone: ['iphone', 'ios', 'apple', 'ايفون', 'آيفون']
  };

  if (tags.has(tag)) return true;
  if ((directAliases[tag] || []).some(a => tags.has(normalizeText(a)))) return true;

  if (tag === 'budget') return priceValue > 0 && priceValue <= 15000;
  if (tag === 'balanced') return tags.has('balanced') || (scoreValue >= 8 && priceValue > 0 && priceValue <= 35000);
  if (tag === 'performance') return tags.has('performance') || scoreValue >= 9 || /snapdragon 8|a1[5-9]|dimensity 9|exynos 24/.test(chipset);
  if (tag === 'gaming') return tags.has('gaming') || tags.has('performance') || /120hz|144hz|165hz/.test(display);
  if (tag === 'camera') return tags.has('camera') || /ois|periscope|telephoto|108mp|200mp|50mp/.test(camera);
  if (tag === 'iphone') return brand === 'apple' || name.includes('iphone');

  return tags.has(tag);
}


function removeLegacyMascotElements() {
  // Remove the old legacy mascot/sticker/keychain visuals from every page.
  const heroMascot = document.getElementById('mascot-hero');
  if (heroMascot) {
    const shell = heroMascot.closest('.absolute') || heroMascot.parentElement;
    if (shell) shell.remove();
    else heroMascot.remove();
  }

  const dashboardMascot = document.getElementById('dashboard-mascot');
  if (dashboardMascot) {
    const shell = dashboardMascot.closest('.hidden') || dashboardMascot.parentElement;
    if (shell) shell.remove();
    else dashboardMascot.remove();
  }

  document.querySelectorAll('img[src*="pinq-mascot.svg"]').forEach(img => {
    if (img.id === 'bot-support-avatar') {
      img.src = CLARIQ_LOGO_SRC;
      img.alt = 'ClariQ logo';
      img.classList.add('clariq-logo-mini');
    } else {
      const shell = img.closest('.hidden, .absolute, .relative') || img.parentElement;
      if (shell) shell.remove();
      else img.remove();
    }
  });

  document.querySelectorAll('span, h1, h2, h3, p, div, footer').forEach(el => {
    if (el.childNodes.length === 1 && el.childNodes[0].nodeType === Node.TEXT_NODE) {
      el.textContent = el.textContent
        .replace(/ClariQ Honest Insight/g, 'ClariQ Honest Insight')
        .replace(/ClariQ Dashboard/g, 'ClariQ Dashboard')
        .replace(/ClariQ automated assistant/g, 'ClariQ automated assistant')
        .replace(/ClariQ/g, 'ClariQ');
    }
  });
}

function installClariQBranding() {
  removeLegacyMascotElements();
  document.title = 'ClariQ — Is the Clarity for you';

  const brandNames = document.querySelectorAll('#global-nav .logo-text, #breadcrumb span:first-child');
  brandNames.forEach(el => { el.textContent = 'ClariQ'; });

  const globalLogo = document.querySelector('#global-nav .logo-icon');
  if (globalLogo) {
    globalLogo.classList.add('clariq-logo-mini');
    globalLogo.innerHTML = `<img src="${CLARIQ_LOGO_SRC}" alt="ClariQ logo">`;
  }

  const langLogo = document.querySelector('#lang-overlay div[style*="width:64px"]');
  if (langLogo) {
    langLogo.classList.add('clariq-lang-logo');
    langLogo.innerHTML = `<img src="${CLARIQ_LOGO_SRC}" alt="ClariQ logo">`;
  }
  const langTitle = document.querySelector('#lang-overlay h2');
  if (langTitle) langTitle.textContent = 'ClariQ AI';

  const chatTitle = document.querySelector('#page-chat header h2');
  if (chatTitle) chatTitle.textContent = 'ClariQ AI';
  const chatAvatar = document.getElementById('chat-bot-avatar');
  if (chatAvatar) chatAvatar.src = CLARIQ_LOGO_SRC;

  document.querySelectorAll('span, h1, h2, h3, p, div').forEach(el => {
    if (el.childNodes.length === 1 && el.childNodes[0].nodeType === Node.TEXT_NODE) {
      el.textContent = el.textContent.replace(/\bPinQ\b/g, 'ClariQ');
    }
  });

  const heroSlot = document.querySelector('#page-home main .relative.flex.flex-col.items-center.justify-center.text-center');
  if (heroSlot && !document.getElementById('clariq-hero-logo')) {
    const logoBlock = document.createElement('div');
    logoBlock.id = 'clariq-hero-logo';
    logoBlock.className = 'clariq-3d-wrap reveal visible';
    logoBlock.innerHTML = `
      <div class="clariq-3d-logo" tabindex="0" aria-label="Interactive 3D ClariQ logo">
        <div class="clariq-logo-shadow"></div>
        <div class="clariq-backplate"></div>
        <div class="clariq-orbit clariq-orbit-a"></div>
        <div class="clariq-orbit clariq-orbit-b"></div>
        <div class="clariq-orbit clariq-orbit-c"></div>
        <div class="clariq-scan-ring"></div>
        <div class="clariq-logo-depth"></div>
        <div class="clariq-logo-face"><img src="${CLARIQ_LOGO_SRC}" alt="ClariQ logo"></div>
        <div class="clariq-core-dot"></div>
        <div class="clariq-reflection"></div>
      </div>
      <div class="clariq-slogan">Is the Clarity for you</div>
      <div class="clariq-process-line">
        <span>Customer #1</span><span>Filtration</span><span>Brainstorming</span>
      </div>
    `;
    heroSlot.insertBefore(logoBlock, heroSlot.firstChild);
  }

  document.querySelectorAll('.clariq-3d-logo').forEach(el => {
    if (el.dataset.ready === '1') return;
    el.dataset.ready = '1';
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', `${x * 28}deg`);
      el.style.setProperty('--rx', `${-y * 24}deg`);
      el.style.setProperty('--mx', `${50 + x * 42}%`);
      el.style.setProperty('--my', `${50 + y * 42}%`);
    });
    el.addEventListener('mouseleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--mx', '50%');
      el.style.setProperty('--my', '50%');
    });
  });
}

function init() {
  bind();
  installClariQBranding();
  wrapNavigationForChatState();
  bindFilterControls();
  applyLang();
  loadPhones();
  checkHealth();
}

function bind() {
  document.body.addEventListener('click', e => {
    const page = e.target.closest('[data-page]');
    if (page) setPage(page.dataset.page);

    const compare = e.target.closest('[data-compare]');
    if (compare) toggleCompare(compare.dataset.compare);

    const details = e.target.closest('[data-details]');
    if (details) openDetails(details.dataset.details);

    const quick = e.target.closest('.quick');
    if (quick) {
      const text = (quick.dataset.ar || quick.dataset.en || quick.textContent).trim();
      sendPrompt(state.lang === 'ar' ? (quick.dataset.ar || text) : (quick.dataset.en || text));
    }

    const faq = e.target.closest('.faq-q');
    if (faq) faq.parentElement.classList.toggle('open');
  });

  $('#langToggle')?.addEventListener('click', toggleLang);
  $('#menuToggle')?.addEventListener('click', () => $('#mobileNav')?.classList.toggle('open'));
  $('#searchInput')?.addEventListener('input', resetRender);
  $('#brandFilter')?.addEventListener('change', resetRender);
  $('#brandFilter')?.addEventListener('input', resetRender);
  $('#tagFilter')?.addEventListener('change', resetRender);
  $('#tagFilter')?.addEventListener('input', resetRender);
  $('#sortFilter')?.addEventListener('change', renderPhones);
  $('#sortFilter')?.addEventListener('input', renderPhones);
  $('#reloadPhones')?.addEventListener('click', loadPhones);
  $('#showAllBtn')?.addEventListener('click', showAllGradually);
  $('#loadMoreBtn')?.addEventListener('click', () => {
    state.visibleCount += state.step;
    renderPhones();
  });
  $('#top4Btn')?.addEventListener('click', addTop4);
  $('#clearCompareBtn')?.addEventListener('click', clearCompare);
  $('#closeModal')?.addEventListener('click', () => $('#modal')?.classList.add('hidden'));
  $('#modal')?.addEventListener('click', e => {
    if (e.target.id === 'modal') $('#modal')?.classList.add('hidden');
  });
  $('#chatForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const q = $('#chat-input')?.value.trim();
    if (q) sendPrompt(q);
  });

  const rf = $('#rapidForm');
  if (rf) rf.addEventListener('submit', fetchRapidDetails);
}

function setPage(p) {
  const target = p.startsWith('page-') ? p : 'page-' + p;
  $$('.page').forEach(x => x.classList.toggle('active', x.id === p || x.id === target));
  $$('.nav-link').forEach(x => x.classList.toggle('active', x.dataset.page === p || x.dataset.page === target));
  if ($('#mobileNav')) $('#mobileNav').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleLang() {
  state.lang = state.lang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('pinq_lang', state.lang);
  applyLang();
}

function applyLang() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  const langBtn = $('#langToggle');
  if (langBtn) langBtn.textContent = state.lang === 'ar' ? 'EN' : 'AR';
  $$('[data-i18n]').forEach(el => el.textContent = txt(el.dataset.i18n));
  $$('[data-i18n-placeholder]').forEach(el => el.placeholder = txt(el.dataset.i18nPlaceholder));
  
  // Update model switcher text based on language
  setChatModel(state.chatModel);

  renderFilters();
  renderPhones();
  renderCompare();
  renderDashboardSavedDevices();
  renderFaq();
  renderChatTools();
  updateStats();
  updateBadge();
}

function updateBadge() {
  const badge = $('#statusBadge');
  if (badge) badge.textContent = 'Active Offline';
}

function checkHealth() {
  state.online = true;
  state.rapid = true;
  state.status = 'Local DB (Offline)';
  updateServiceCards({ count: state.phones.length });
  updateBadge();
}

function updateServiceCards(data) {
  const aiCard = $('#aiServiceCard');
  const rapidCard = $('#rapidServiceCard');
  const aiText = $('#aiStatusText');
  const rapidText = $('#rapidStatusText');
  const localText = $('#localStatusText');

  if (aiCard) {
    aiCard.classList.add('ok');
    aiCard.classList.remove('bad');
  }
  if (rapidCard) {
    rapidCard.classList.add('ok');
    rapidCard.classList.remove('bad');
  }
  if (aiText) aiText.textContent = txt('onlineStatus');
  if (rapidText) rapidText.textContent = txt('onlineStatus');
  if (localText) localText.textContent = `${txt('readyStatus')} - ${data.count || state.phones.length || 0}`;
}

async function loadPhones() {
  try {
    if ($('#reloadPhones')) $('#reloadPhones').textContent = txt('loading');
    let d = Array.isArray(window.PINQ_PHONES_DB) ? window.PINQ_PHONES_DB : null;
    if (!d) {
      const r = await fetch('./data/phones-db.json');
      d = await r.json();
    }
    state.phones = indexPhones(Array.isArray(d) ? d : []);
    state.status = 'Local DB (Front-End Only)';
    state.visibleCount = 60;
    renderFilters();
    renderPhones();
    renderCompare();
    renderTopPhones();
    renderDashboardSavedDevices();
    updateStats();
  } catch (err) {
    console.error('Offline DB load failed', err);
    state.phones = [];
    state.status = 'Local DB failed';
    updateStats();
  } finally {
    if ($('#reloadPhones')) $('#reloadPhones').textContent = txt('reload');
  }
}

function renderFilters() {
  const brandEl = $('#brandFilter'), tagEl = $('#tagFilter');
  if (!brandEl || !tagEl) return;
  const currentBrand = brandEl.value || 'all';
  const currentTag = tagEl.value || 'all';
  const brands = ['all', ...[...new Set(state.phones.map(p => p.brand).filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b)))];
  brandEl.innerHTML = brands.map(b => `<option value="${esc(b)}">${b === 'all' ? txt('allBrands') : esc(b)}</option>`).join('');
  brandEl.value = brands.includes(currentBrand) ? currentBrand : 'all';
  const tags = ['all', 'budget', 'balanced', 'performance', 'gaming', 'camera', 'iphone'];
  tagEl.innerHTML = tags.map(t => `<option value="${t}">${t === 'all' ? txt('allTags') : (t === 'camera' ? txt('cameraTag') : txt(t))}</option>`).join('');
  tagEl.value = tags.includes(currentTag) ? currentTag : 'all';
  bindFilterControls();
}


function getFiltered() {
  const qRaw = (($('#searchInput') && $('#searchInput').value) || '').trim();
  const q = normalizeText(qRaw);
  const b = (($('#brandFilter') && $('#brandFilter').value) || 'all');
  const t = (($('#tagFilter') && $('#tagFilter').value) || 'all');
  const s = (($('#sortFilter') && $('#sortFilter').value) || 'score');
  const brandNeedle = normalizeText(b);
  const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

  let arr = state.phones.filter(p => {
    const text = phoneSearchText(p);
    const matchesQuery = !tokens.length || tokens.every(token => text.includes(token));
    const matchesBrand = brandNeedle === 'all' || (p._brandKey || normalizeText(p.brand)) === brandNeedle;
    const matchesTag = phoneMatchesTag(p, t);
    return matchesQuery && matchesBrand && matchesTag;
  });

  // A forgiving second pass for device lookup: if the user types a specific model but a filter is still active,
  // show the matching device instead of leaving the screen empty.
  if (!arr.length && tokens.length) {
    arr = state.phones.filter(p => tokens.every(token => phoneSearchText(p).includes(token)));
  }

  const byPrice = p => Number(p._priceValue ?? p.price ?? 0) || Number.MAX_SAFE_INTEGER;
  if (s === 'score') arr.sort((a, b) => (Number(b._scoreValue ?? b.score ?? 0) - Number(a._scoreValue ?? a.score ?? 0)) || (byPrice(a) - byPrice(b)));
  else if (s === 'priceAsc') arr.sort((a, b) => byPrice(a) - byPrice(b));
  else if (s === 'priceDesc') arr.sort((a, b) => byPrice(b) - byPrice(a));
  else arr.sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));

  return arr;
}

function bindFilterControls() {
  ['searchInput', 'brandFilter', 'tagFilter', 'sortFilter'].forEach(id => {
    const el = document.getElementById(id);
    if (!el || el.dataset.clariqFilterBound === '1') return;
    el.dataset.clariqFilterBound = '1';
    const eventName = id === 'searchInput' ? 'input' : 'change';
    el.addEventListener(eventName, () => {
      if (id !== 'sortFilter') state.visibleCount = 60;
      queuePhoneRender();
    }, { passive: true });
  });
}

function queuePhoneRender() {
  if (phoneRenderFrame) cancelAnimationFrame(phoneRenderFrame);
  phoneRenderFrame = requestAnimationFrame(() => {
    phoneRenderFrame = null;
    renderPhones();
  });
}

function resetRender() {
  state.visibleCount = 60;
  queuePhoneRender();
}

function renderPhones() {
  const grid = $('#phonesGrid');
  if (!grid) return;
  try {
    const arr = getFiltered();
    const visible = arr.slice(0, state.visibleCount);
    grid.innerHTML = visible.length
      ? visible.map(p => card(p)).join('')
      : `<div class="card empty-box"><strong>No devices found</strong><br><span>Try clearing the search or choosing All Brands / All Uses.</span><br><button class="primary" type="button" onclick="clearPhoneFilters()">Reset filters</button></div>`;
    if ($('#resultsInfo')) $('#resultsInfo').textContent = txt('results').replace('{shown}', Math.min(state.visibleCount, arr.length)).replace('{total}', arr.length);
    if ($('#loadMoreBtn')) $('#loadMoreBtn').style.display = state.visibleCount < arr.length ? 'inline-flex' : 'none';
    updateStats(arr);
  } catch (err) {
    console.error('Phone render failed', err);
    grid.innerHTML = `<div class="card empty-box">Rendering error. Please reload the local database.</div>`;
  }
}

window.clearPhoneFilters = function() {
  if ($('#searchInput')) $('#searchInput').value = '';
  if ($('#brandFilter')) $('#brandFilter').value = 'all';
  if ($('#tagFilter')) $('#tagFilter').value = 'all';
  state.visibleCount = 60;
  renderPhones();
};

function showAllGradually() {
  const total = getFiltered().length;
  const timer = setInterval(() => {
    if (state.visibleCount >= total) {
      clearInterval(timer);
      renderPhones();
      return;
    }
    state.visibleCount += state.step;
    renderPhones();
  }, 180);
}

function updateStats(filtered = null) {
  filtered = filtered || getFiltered();
  if ($('#phonesCount')) $('#phonesCount').textContent = state.phones.length;
  if ($('#shownCount')) $('#shownCount').textContent = Math.min(state.visibleCount, filtered.length);
  if ($('#browsePhonesCount')) $('#browsePhonesCount').textContent = `${filtered.length} ${state.lang === 'ar' ? 'متاح' : 'Available'}`;
  if ($('#dbMode')) $('#dbMode').textContent = state.status || 'Local DB';
  updateServiceCards({ count: state.phones.length });
}

function renderTopPhones() {
  const box = $('#topPhonesGrid');
  if (!box || !state.phones.length) return;
  
  // Local engine calculates recommendations dynamically
  const bestValue = state.phones
    .filter(p => p.price <= 15000 && p.price > 0)
    .sort((a,b) => (b.score || 0) - (a.score || 0))[0] || state.phones[0];
    
  const bestPerformance = state.phones
    .filter(p => p.tags && (p.tags.includes('performance') || p.tags.includes('gaming')))
    .sort((a,b) => (b.score || 0) - (a.score || 0))[0] || state.phones[0];
    
  const bestCamera = state.phones
    .filter(p => p.tags && p.tags.includes('camera'))
    .sort((a,b) => (b.score || 0) - (a.score || 0))[0] || state.phones[0];

  const recommendations = [
    { label: state.lang === 'ar' ? 'أفضل قيمة مقابل السعر' : 'Best Value', phone: bestValue, icon: '💰', desc: state.lang === 'ar' ? 'أعلى تقييم بأفضل سعر مناسب للميزانية الاقتصادية.' : 'Highest score with the best budget-friendly pricing.' },
    { label: state.lang === 'ar' ? 'أفضل أداء وألعاب' : 'Best Performance', phone: bestPerformance, icon: '⚡', desc: state.lang === 'ar' ? 'معالج رائد وشاشة سريعة لتجربة ألعاب فائقة.' : 'Flagship processor and high refresh rate screen.' },
    { label: state.lang === 'ar' ? 'أفضل كاميرا وتصوير' : 'Best Camera', phone: bestCamera, icon: '📸', desc: state.lang === 'ar' ? 'تصوير فائق الدقة مع ثبات بصري وعدسات تقريب ممتازة.' : 'Ultra-high resolution photography with optical stabilization.' }
  ];

  box.className = "grid grid-cols-1 md:grid-cols-3 gap-8 mb-24";
  box.innerHTML = recommendations.map((rec, i) => `
<div class="bg-[#111111] rounded-[32px] p-8 border border-white/5 shadow-2xl flex flex-col hover:border-[#8B0000]/30 transition-all group reveal relative">
  <div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#8B0000] text-white text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-1">
    <span>${rec.icon}</span> <span>${rec.label}</span>
  </div>
  <div class="relative aspect-[3/4] mb-8 bg-gradient-to-b from-[#1a1a1a] to-transparent rounded-2xl overflow-hidden mt-4">
    <img src="${phoneImage(rec.phone)}" class="w-full h-full object-contain p-6 transform group-hover:scale-105 transition-transform duration-500">
  </div>
  <div class="mb-6">
    <h3 class="text-2xl font-bold mb-1">${esc(rec.phone.name)}</h3>
    <p class="text-[#8B0000] font-bold text-xl">${price(rec.phone.price)}</p>
    <p class="text-xs text-slate-400 mt-2">${rec.desc}</p>
  </div>
  <div class="space-y-4 flex-grow border-t border-white/5 pt-4">
    <div class="grid grid-cols-2 gap-2 text-xs text-slate-300">
      <div>⚙️ CPU: ${esc(rec.phone.chipset)}</div>
      <div>💾 Storage: ${esc(rec.phone.storage)}GB</div>
      <div>🔋 Battery: ${esc(rec.phone.battery)}</div>
      <div>🔌 Charge: ${esc(rec.phone.charging)}</div>
      <div class="col-span-2">📸 Cam: ${esc(rec.phone.camera)}</div>
    </div>
  </div>
  <button onclick="openDetails('${rec.phone.id}')" class="mt-10 w-full py-4 bg-[#8B0000] hover:bg-[#a30000] text-white font-bold rounded-2xl shadow-[0_4px_20px_rgba(139,0,0,0.3)] transition-all active:scale-95"> View Details </button>
</div>
  `).join('');

  // Dynamically render the comparison table on page-recommendations
  const table = $('.compare-table') || $('#comparisonTable');
  if (table) {
    table.className = "w-full text-left border-collapse compare-table";
    table.innerHTML = `
      <thead>
        <tr class="border-b border-white/10">
          <th class="py-4 px-6 text-sm font-bold text-slate-500 uppercase tracking-wider">${state.lang === 'ar' ? 'الخاصية' : 'Feature'}</th>
          <th class="py-4 px-6 text-sm font-bold text-white">${esc(bestValue.name)} (Best Value)</th>
          <th class="py-4 px-6 text-sm font-bold text-white">${esc(bestPerformance.name)} (Best Performance)</th>
          <th class="py-4 px-6 text-sm font-bold text-white">${esc(bestCamera.name)} (Best Camera)</th>
        </tr>
      </thead>
      <tbody class="text-sm">
        <tr class="border-b border-white/5 hover:bg-white/5 transition-colors">
          <td class="py-6 px-6 font-medium text-slate-400">${state.lang === 'ar' ? 'السعر' : 'Price'}</td>
          <td class="py-6 px-6 font-bold text-[#2fd48a]">${price(bestValue.price)}</td>
          <td class="py-6 px-6 font-bold text-white">${price(bestPerformance.price)}</td>
          <td class="py-6 px-6 font-bold text-white">${price(bestCamera.price)}</td>
        </tr>
        <tr class="border-b border-white/5 hover:bg-white/5 transition-colors">
          <td class="py-6 px-6 font-medium text-slate-400">${state.lang === 'ar' ? 'المعالج' : 'Processor'}</td>
          <td class="py-6 px-6">${esc(bestValue.chipset)}</td>
          <td class="py-6 px-6 font-bold text-[#8b5cf6]">${esc(bestPerformance.chipset)}</td>
          <td class="py-6 px-6">${esc(bestCamera.chipset)}</td>
        </tr>
        <tr class="border-b border-white/5 hover:bg-white/5 transition-colors">
          <td class="py-6 px-6 font-medium text-slate-400">${state.lang === 'ar' ? 'الرام والتخزين' : 'RAM / Storage'}</td>
          <td class="py-6 px-6">${esc(bestValue.ram)} / ${esc(bestValue.storage)}GB</td>
          <td class="py-6 px-6">${esc(bestPerformance.ram)} / ${esc(bestPerformance.storage)}GB</td>
          <td class="py-6 px-6">${esc(bestCamera.ram)} / ${esc(bestCamera.storage)}GB</td>
        </tr>
        <tr class="border-b border-white/5 hover:bg-white/5 transition-colors">
          <td class="py-6 px-6 font-medium text-slate-400">${state.lang === 'ar' ? 'الشاشة' : 'Display'}</td>
          <td class="py-6 px-6">${esc(bestValue.display)}</td>
          <td class="py-6 px-6">${esc(bestPerformance.display)}</td>
          <td class="py-6 px-6">${esc(bestCamera.display)}</td>
        </tr>
        <tr class="border-b border-white/5 hover:bg-white/5 transition-colors">
          <td class="py-6 px-6 font-medium text-slate-400">${state.lang === 'ar' ? 'البطارية والشحن' : 'Battery / Charging'}</td>
          <td class="py-6 px-6">${esc(bestValue.battery)} (${esc(bestValue.charging)})</td>
          <td class="py-6 px-6">${esc(bestPerformance.battery)} (${esc(bestPerformance.charging)})</td>
          <td class="py-6 px-6">${esc(bestCamera.battery)} (${esc(bestCamera.charging)})</td>
        </tr>
        <tr class="border-b border-white/5 hover:bg-white/5 transition-colors">
          <td class="py-6 px-6 font-medium text-slate-400">${state.lang === 'ar' ? 'الكاميرا' : 'Camera'}</td>
          <td class="py-6 px-6">${esc(bestValue.camera)}</td>
          <td class="py-6 px-6">${esc(bestPerformance.camera)}</td>
          <td class="py-6 px-6 font-bold text-[#0d9488]">${esc(bestCamera.camera)}</td>
        </tr>
        <tr class="border-b border-white/5 hover:bg-white/5 transition-colors">
          <td class="py-6 px-6 font-medium text-slate-400">${state.lang === 'ar' ? 'تقييم الأمانة' : 'Honesty Score'}</td>
          <td class="py-6 px-6">${esc(bestValue.score)} / 10</td>
          <td class="py-6 px-6 font-bold">${esc(bestPerformance.score)} / 10</td>
          <td class="py-6 px-6 font-bold">${esc(bestCamera.score)} / 10</td>
        </tr>
      </tbody>
    `;
    if (state.lang === 'ar') {
      table.style.textAlign = 'right';
      table.style.direction = 'rtl';
    } else {
      table.style.textAlign = 'left';
      table.style.direction = 'ltr';
    }
  }
}

function svgPhone(p) {
  const c = p.color || '#c90019';
  return `<svg class="phone-svg" viewBox="0 0 120 180"><rect x="22" y="4" width="76" height="172" rx="22" fill="#101010" stroke="rgba(255,255,255,.34)" stroke-width="2"/><rect x="29" y="13" width="62" height="154" rx="16" fill="${c}"/><circle cx="60" cy="22" r="4" fill="rgba(0,0,0,.45)"/><rect x="40" y="130" width="40" height="8" rx="4" fill="rgba(255,255,255,.42)"/><rect x="39" y="145" width="42" height="5" rx="2.5" fill="rgba(255,255,255,.25)"/></svg>`;
}

function phoneImage(p) {
  if (p && p._imageData) return p._imageData;
  const brand = esc(p?.brand || 'ClariQ');
  const name = esc((p?.name || 'Smartphone').replace(/\([^)]*\)/g, '').trim());
  const c = encodeURIComponent(p?.color || '#8B0000');
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 460">
    <defs>
      <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="${decodeURIComponent(c)}"/><stop offset="1" stop-color="#080808"/>
      </linearGradient>
      <radialGradient id="shine" cx="25%" cy="12%" r="80%"><stop stop-color="#ffffff" stop-opacity=".36"/><stop offset=".38" stop-color="#ffffff" stop-opacity=".06"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="360" height="460" rx="48" fill="#050505"/>
    <ellipse cx="180" cy="420" rx="100" ry="18" fill="#000" opacity=".45"/>
    <rect x="96" y="24" width="168" height="380" rx="38" fill="#111" stroke="#fff" stroke-opacity=".22" stroke-width="5"/>
    <rect x="110" y="42" width="140" height="342" rx="28" fill="url(#screen)"/>
    <rect x="110" y="42" width="140" height="342" rx="28" fill="url(#shine)"/>
    <circle cx="180" cy="58" r="6" fill="#050505" opacity=".7"/>
    <circle cx="146" cy="92" r="18" fill="#070707" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>
    <circle cx="194" cy="92" r="18" fill="#070707" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>
    <circle cx="146" cy="92" r="7" fill="#3b3b3b"/><circle cx="194" cy="92" r="7" fill="#3b3b3b"/>
    <text x="180" y="228" text-anchor="middle" fill="#fff" font-family="Arial, sans-serif" font-weight="900" font-size="26">${brand}</text>
    <text x="180" y="259" text-anchor="middle" fill="#fff" fill-opacity=".72" font-family="Arial, sans-serif" font-size="14">${name.slice(0,26)}</text>
  </svg>`;
  const dataUri = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  if (p) p._imageData = dataUri;
  return dataUri;
}

function botAvatar() {
  return CLARIQ_LOGO_SRC;
}

function priceLinks(p) {
  const q = encodeURIComponent(p.name + ' price Egypt');
  return [
    { name: 'Amazon', url: `https://www.amazon.eg/s?k=${q}` },
    { name: 'Noon', url: `https://www.noon.com/egypt-en/search?q=${q}` },
    { name: 'Google', url: `https://www.google.com/search?q=${q}` }
  ];
}

function card(p) {
  const active = state.compare.includes(p.id);
  return `
<div class="group bg-[#111111]/80 backdrop-blur-sm border border-white/5 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-[#8B0000]/30 transition-all mb-4">
  <div class="flex items-center gap-6 w-full md:w-auto">
    <div class="w-24 h-24 bg-black rounded-xl overflow-hidden p-2 flex items-center justify-center border border-white/5">
      <img src="${phoneImage(p)}" class="w-full h-full object-contain" alt="${esc(p.name)}">
    </div>
    <div>
      <h3 class="text-lg font-bold">${esc(p.name)}</h3>
      <p class="text-xs text-slate-500">${esc(p.brand)} • ${esc(p.chipset)}</p>
    </div>
  </div>
  <div class="flex items-center justify-between md:justify-end gap-12 w-full md:w-auto">
    <div class="text-right">
      <p class="text-[#8B0000] font-bold">${price(p.price)}</p>
      <p class="text-[10px] uppercase tracking-widest text-slate-500"> Score: ${esc(p.score)} </p>
    </div>
    <div class="flex items-center gap-4">
      <button onclick="openDetails('${p.id}')" class="flex items-center gap-2 text-xs font-medium text-slate-400 bg-white/5 px-4 py-2 rounded-lg border border-white/10 hover:text-white hover:bg-[#8B0000]/20 hover:border-[#8B0000]/40 transition-all">
         Details
      </button>
      <button onclick="toggleCompare('${p.id}')" class="p-3 bg-white/5 rounded-xl hover:bg-white/10 text-white transition-colors ${active ? 'border-[#8B0000]' : ''}"> 
         ${active ? '★' : '☆'}
      </button>
    </div>
  </div>
</div>
  `;
}

function toggleCompare(id) {
  if (state.compare.includes(id)) {
    state.compare = state.compare.filter(x => x !== id);
  } else {
    if (state.compare.length >= 4) state.compare.shift();
    state.compare.push(id);
  }
  localStorage.setItem('pinq_compare', JSON.stringify(state.compare));
  renderPhones();
  renderCompare();
  renderDashboardSavedDevices();
}

function renderCompare() {
  const selected = state.compare.map(id => state.phones.find(p => p.id === id)).filter(Boolean);
  if ($('#compareEmpty')) {
    $('#compareEmpty').style.display = selected.length ? 'none' : 'block';
    $('#compareEmpty').textContent = txt('emptyCompare');
  }
  if ($('#compareWrap')) {
    $('#compareWrap').style.display = selected.length ? 'block' : 'none';
    if (!selected.length) {
      $('#compareWrap').innerHTML = '';
      return;
    }
    const rows = [
      ['price', p => price(p.price)],
      ['chipset', p => p.chipset],
      ['ram', p => p.ram],
      ['storage', p => p.storage],
      ['display', p => p.display],
      ['camera', p => p.camera],
      ['battery', p => p.battery],
      ['charging', p => p.charging],
      ['score', p => (p.score || '-') + ' / 10']
    ];
    $('#compareWrap').innerHTML = `
      <table class="compare-table">
        <thead>
          <tr>
            <th></th>
            ${selected.map(p => `<th>${esc(p.name)}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `<tr><th>${txt(r[0])}</th>${selected.map(p => `<td>${esc(r[1](p) || '-')}</td>`).join('')}</tr>`).join('')}
          <tr>
            <th></th>
            ${selected.map(p => `<td><button class="action-btn active" data-compare="${p.id}">${txt('remove')}</button></td>`).join('')}
          </tr>
        </tbody>
      </table>`;
  }
}

function addTop4() {
  state.compare = [...state.phones].sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 4).map(p => p.id);
  localStorage.setItem('pinq_compare', JSON.stringify(state.compare));
  renderPhones();
  renderCompare();
  renderDashboardSavedDevices();
}

function clearCompare() {
  state.compare = [];
  localStorage.setItem('pinq_compare', '[]');
  renderPhones();
  renderCompare();
  renderDashboardSavedDevices();
}

function openDetails(id) {
  const key = normalizeText(id);
  const p = state.phones.find(x => x.id === id || normalizeText(x.id) === key || normalizeText(x.name) === key);
  if (!p) { console.warn('Device not found', id); return; }
  $('#modalBody').innerHTML = `
    <h2>${esc(p.name)}</h2>
    <div class="phone-media">
      <img src="${phoneImage(p)}" class="w-full h-full object-contain p-4 max-h-[200px]" alt="${esc(p.name)}">
    </div>
    <p class="price">${price(p.price)}</p>
    <ul class="specs">
      <li>${txt('chipset')}: ${esc(p.chipset)}</li>
      <li>${txt('ram')}: ${esc(p.ram)}</li>
      <li>${txt('storage')}: ${esc(p.storage)}GB</li>
      <li>${txt('display')}: ${esc(p.display)}</li>
      <li>${txt('camera')}: ${esc(p.camera)}</li>
      <li>${txt('battery')}: ${esc(p.battery)}</li>
      <li>${txt('charging')}: ${esc(p.charging)}</li>
      <li>${txt('score')}: ${esc(p.score)} / 10</li>
    </ul>
    <div class="actions">
      <button class="action-btn ${state.compare.includes(p.id) ? 'active' : ''}" data-compare="${p.id}">${state.compare.includes(p.id) ? txt('remove') : txt('add')}</button>
      ${priceLinks(p).map(x => `<a class="link-btn" href="${x.url}" target="_blank" rel="noopener">${x.name}</a>`).join('')}
    </div>
    <div class="rapid-modal-box">
      <strong>${txt('fetchRapidInside')}</strong>
      <p style="color:var(--muted);line-height:1.8">${txt('realImageNote')}</p>
      <form class="rapid-modal-form" id="modalRapidForm">
        <input id="modalRapidId" type="text" placeholder="${txt('rapidIdLabel')}">
        <button class="primary" type="submit">${txt('rapidFetch')}</button>
      </form>
      <div id="modalRapidImage"></div>
      <pre id="modalRapidResult" class="rapid-modal-result"></pre>
    </div>`;
  
  $('#modal').classList.remove('hidden');
  const form = $('#modalRapidForm');
  if (form) form.addEventListener('submit', fetchRapidDetailsFromModal);
}

// Simulated offline RapidAPI Spec fetching
async function fetchRapidDetailsFromModal(e) {
  e.preventDefault();
  const id = ($('#modalRapidId').value || '').trim();
  const result = $('#modalRapidResult');
  const imgBox = $('#modalRapidImage');
  if (!id) {
    result.textContent = state.lang === 'ar' ? 'اكتب Custom ID الأول' : 'Enter a Custom ID first';
    return;
  }
  result.textContent = txt('loading');
  imgBox.innerHTML = '';
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  try {
    let phone = state.phones.find(p => p.id === id || p.id.includes(id));
    if (!phone) {
      const index = Math.abs(id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % state.phones.length;
      phone = state.phones[index];
    }
    const data = {
      status: "success",
      id: id,
      source: "Mock Offline RapidAPI",
      phoneDetails: {
        brand: phone.brand,
        model: phone.name,
        specifications: {
          processor: phone.chipset,
          memory: phone.ram + " RAM / " + phone.storage + "GB Storage",
          display: phone.display,
          camera: phone.camera,
          battery: phone.battery,
          chargingSpeed: phone.charging,
          score: phone.score + " / 10",
          priceRange: price(phone.price)
        },
        image: phoneImage(phone)
      }
    };
    imgBox.innerHTML = `<img class="api-image" src="${phoneImage(phone)}" alt="RapidAPI phone image">`;
    result.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    result.textContent = err.message || 'Request failed';
  }
}


function getChatStatePayload() {
  try { return JSON.parse(localStorage.getItem(CHAT_STATE_KEY) || 'null'); }
  catch { return null; }
}

function saveChatState() {
  clearTimeout(chatSaveTimer);
  chatSaveTimer = setTimeout(() => {
    try {
      const messages = document.getElementById('chat-messages');
      const chips = document.getElementById('quick-chips');
      if (!messages) return;
      const clone = messages.cloneNode(true);
      clone.querySelectorAll('.typing-msg').forEach(el => el.remove());
      const payload = {
        lang: state.lang,
        model: state.chatModel || 'value',
        messagesHTML: clone.innerHTML,
        quickHTML: chips ? chips.innerHTML : '',
        ts: Date.now()
      };
      localStorage.setItem(CHAT_STATE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.warn('Chat state save skipped', err);
    }
  }, 60);
}

function restoreChatState(force = false) {
  const payload = getChatStatePayload();
  const messages = document.getElementById('chat-messages');
  const chips = document.getElementById('quick-chips');
  if (!payload || !messages) return false;
  if (payload.lang) state.lang = payload.lang;
  if (force || !messages.innerHTML.trim()) messages.innerHTML = payload.messagesHTML || '';
  if (chips && (force || !chips.innerHTML.trim())) chips.innerHTML = payload.quickHTML || chips.innerHTML;
  if (payload.model) setChatModel(payload.model);
  // Chat content should never depend on page scroll reveal; keep it visible when user returns.
  messages.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  return true;
}

function ensurePhonesLoaded() {
  if (state.phones && state.phones.length) return Promise.resolve();
  return loadPhones();
}

function ensureChatReady() {
  const overlay = document.getElementById('lang-overlay');
  const overlayVisible = overlay && overlay.style.display !== 'none';
  const messages = document.getElementById('chat-messages');
  if (!messages || overlayVisible) return;
  if (!restoreChatState(false) && !messages.innerHTML.trim()) renderWelcome();
  const chips = document.getElementById('quick-chips');
  if (chips && !chips.innerHTML.trim()) renderChatTools();
  saveChatState();
}

function wrapNavigationForChatState() {
  if (window._clariqChatStateWrapped || typeof window.navigate !== 'function') return;
  window._clariqChatStateWrapped = true;
  const originalNavigate = window.navigate;
  window.navigate = function(id) {
    saveChatState();
    const result = originalNavigate.apply(this, arguments);
    if (id === 'chat' || id === 'page-chat') setTimeout(ensureChatReady, 80);
    return result;
  };
}

function renderWelcome() {
  $('#chat-messages').innerHTML = '';
  addMsg('ai', txt('welcome'));
  renderChatTools();
  setChatModel('value');
  saveChatState();
}

function renderChatTools() {
  const tools = state.lang === 'ar' ? 
    [['💰 أرخص موبايل ممتاز', 'Cheapest excellent phone'], ['⚡ موبايل ألعاب جبار', 'Powerful gaming phone'], ['📸 أفضل هاتف للتصوير', 'Best camera phone'], ['⚖️ قارن بين أفضل الأجهزة', 'Compare best devices'], ['🔋 بطارية تدوم طويلاً', 'Long lasting battery'], ['🎓 موبايل مناسب للطلاب', 'Best student phone'], ['🎥 أفضل فيديو وسوشيال', 'Best video and social phone'], ['💸 أقل من 15000 جنيه', 'Phones under 15000 EGP']] : 
    [['💰 Cheap excellent phone', 'Cheap excellent phone'], ['⚡ High gaming specs', 'High gaming specs'], ['📸 Best camera quality', 'Best camera quality'], ['⚖️ Compare flagships', 'Compare flagships'], ['🔋 Big battery capacity', 'Big battery capacity'], ['🎓 Best student phone', 'Best student phone'], ['🎥 Best video/social phone', 'Best video and social phone'], ['💸 Under 15000 EGP', 'Phones under 15000 EGP']];
  
  const box = $('#chatTools') || $('#quick-chips');
  if (box) box.innerHTML = tools.map(([a, e]) => `<button class="quick" data-ar="${a}" data-en="${e}">${state.lang === 'ar' ? a : e}</button>`).join('');
  saveChatState();
}


// Selector for Chat Models
window.setChatModel = function(model) {
  state.chatModel = model;
  
  const btnValue = $('#btn-model-value');
  const btnPerf = $('#btn-model-perf');
  const btnLens = $('#btn-model-lens');
  const descEl = $('#activeModelDesc');
  const avatar = $('#chat-bot-avatar');
  
  if (btnValue) btnValue.className = "px-3 py-1.5 rounded-lg text-xs font-bold transition-all " + (model === 'value' ? "bg-[#8B0000] text-white" : "text-slate-400 hover:text-white");
  if (btnPerf) btnPerf.className = "px-3 py-1.5 rounded-lg text-xs font-bold transition-all " + (model === 'perf' ? "bg-[#8b5cf6] text-white" : "text-slate-400 hover:text-white");
  if (btnLens) btnLens.className = "px-3 py-1.5 rounded-lg text-xs font-bold transition-all " + (model === 'lens' ? "bg-[#0d9488] text-white" : "text-slate-400 hover:text-white");

  if (avatar) {
    avatar.className = "w-10 h-10 rounded-full object-cover border-2 transition-all duration-300 " + 
      (model === 'value' ? 'border-[#8B0000] shadow-[0_0_10px_rgba(139,0,0,0.5)]' :
       model === 'perf' ? 'border-[#8b5cf6] shadow-[0_0_10px_rgba(139,92,246,0.5)]' :
       'border-[#0d9488] shadow-[0_0_10px_rgba(13,148,136,0.5)]');
  }

  const subEl = $('#chat-status-sub');
  if (model === 'value') {
    if (descEl) descEl.textContent = state.lang === 'ar' ? 'يركز على الأسعار، الهواتف الاقتصادية، والبطارية.' : 'Focuses on best value, budget deals, and battery.';
    if (subEl) subEl.textContent = 'Value-Saver AI Active';
  } else if (model === 'perf') {
    if (descEl) descEl.textContent = state.lang === 'ar' ? 'يركز على قوة المعالج، الألعاب، والشاشات السريعة.' : 'Focuses on processing power, gaming, and fast screens.';
    if (subEl) subEl.textContent = 'Performance-Pro AI Active';
  } else {
    if (descEl) descEl.textContent = state.lang === 'ar' ? 'يركز على جودة الكاميرات، التقريب، والثبات البصري.' : 'Focuses on camera specs, optical zoom, and OIS stability.';
    if (subEl) subEl.textContent = 'Lens-Master AI Active';
  }
  saveChatState();
};

// Local simulation of 3 AI Models
function generateMockAIResponse(q, model, lang) {
  const query = String(q || '').toLowerCase();
  if (!state.phones.length) {
    return {
      replyText: lang === 'ar' ? 'قاعدة بيانات الهواتف لم تكتمل بعد. اضغط تحديث ثم جرّب مرة أخرى.' : 'The phone database is still loading. Please reload the local database and try again.',
      recommendedPhones: [],
      suggestions: []
    };
  }
  
  const priceMatches = query.match(/\b\d{4,6}\b/g);
  let maxPrice = null;
  if (priceMatches && priceMatches.length > 0) {
    maxPrice = parseInt(priceMatches[0], 10);
  }
  
  let isGaming = /game|gaming|pubg|ألعاب|العاب|معالج|أداء|performance/i.test(query);
  let isCamera = /camera|photo|zoom|video|lens|كاميرا|تصوير|صورة/i.test(query);
  let isBattery = /battery|charge|day|بطارية|شحن/i.test(query);
  
  let matchedBrand = null;
  const brandsList = ['samsung', 'apple', 'iphone', 'xiaomi', 'realme', 'oppo', 'vivo', 'honor', 'oneplus', 'nothing', 'pixel', 'google'];
  for (const b of brandsList) {
    if (query.includes(b)) {
      if (b === 'iphone') matchedBrand = 'Apple';
      else if (b === 'pixel') matchedBrand = 'Google';
      else matchedBrand = b.charAt(0).toUpperCase() + b.slice(1);
      break;
    }
  }
  
  let activeModel = model;
  if (isGaming) {
    activeModel = 'perf';
  } else if (isCamera) {
    activeModel = 'lens';
  } else if (maxPrice || isBattery) {
    activeModel = 'value';
  }
  
  // Synchronize selector tab widget state if overridden
  if (activeModel !== model) {
    setChatModel(activeModel);
  }
  
  let filtered = [...state.phones];
  if (matchedBrand) {
    filtered = filtered.filter(p => p.brand.toLowerCase() === matchedBrand.toLowerCase());
  }
  if (maxPrice) {
    filtered = filtered.filter(p => p.price <= maxPrice);
  }
  
  if (filtered.length === 0) {
    filtered = [...state.phones];
  }
  
  if (activeModel === 'value') {
    filtered.sort((a, b) => {
      if (a.price !== b.price) return a.price - b.price;
      return (b.score || 0) - (a.score || 0);
    });
  } else if (activeModel === 'perf') {
    filtered = filtered.filter(p => p.tags && (p.tags.includes('performance') || p.tags.includes('gaming') || p.tags.includes('balanced')));
    filtered.sort((a, b) => (b.score || 0) - (a.score || 0));
  } else if (activeModel === 'lens') {
    filtered = filtered.filter(p => p.tags && p.tags.includes('camera'));
    filtered.sort((a, b) => (b.score || 0) - (a.score || 0));
  }
  
  const topMatches = filtered.slice(0, 3);
  if (topMatches.length === 0) {
    topMatches.push(...state.phones.slice(0, 2));
  }
  
  let replyText = '';
  const modelName = activeModel === 'value' ? 'Value-Saver (GPT-4o mini)' : activeModel === 'perf' ? 'Performance-Pro (Claude 3.5 Sonnet)' : 'Lens-Master (Gemini 1.5 Pro)';
  
  if (lang === 'ar') {
    replyText = `أنا مساعدك الذكي **${modelName}**. بناءً على سؤالك "${q}"، إليك الحقيقة الكاملة والصادقة عن أفضل الخيارات المتاحة:\n\n`;
    
    topMatches.forEach((p, idx) => {
      replyText += `**${idx + 1}) ${p.name}**\n`;
      replyText += `• السعر التقريبي: ${price(p.price)}\n`;
      replyText += `• المعالج: ${p.chipset} | الرام: ${p.ram} | البطارية: ${p.battery}\n`;
      
      if (activeModel === 'value') {
        replyText += `✅ **المميزات**: ميزانية ممتازة جداً، أداء يومي مستقر، وعمر بطارية طويل يدوم طوال اليوم.\n`;
        replyText += `❌ **العيوب الصادقة**: خامات بلاستيكية بالكامل، شاحن بطيء، ولا يصلح للألعاب الثقيلة.\n\n`;
      } else if (activeModel === 'perf') {
        replyText += `✅ **المميزات**: معالج قوي جداً لتشغيل ألعاب مثل PUBG بسلاسة، ومعدل تحديث سريع للشاشة.\n`;
        replyText += `❌ **العيوب الصادقة**: استهلاك البطارية مرتفع، ويسخن الهاتف قليلاً تحت الضغط الطويل.\n\n`;
      } else {
        replyText += `✅ **المميزات**: كاميرا ممتازة بدقة عالية وتدعم التثبيت البصري (OIS) لتصوير ليلي رائع وفيديو ثابت.\n`;
        replyText += `❌ **العيوب الصادقة**: بروز الكاميرا الخلفية كبير، ومساحة التخزين قد تمتلئ سريعاً بسبب دقة الصور العالية.\n\n`;
      }
    });
    
    replyText += `⚠️ الأسعار المعروضة هي أسعار تقريبية في السوق المصري.`;
  } else {
    replyText = `I am your **${modelName}** Assistant. Based on your query "${q}", here is the honest, unfiltered truth about the best options:\n\n`;
    
    topMatches.forEach((p, idx) => {
      replyText += `**${idx + 1}) ${p.name}**\n`;
      replyText += `• Approximate Price: ${price(p.price)}\n`;
      replyText += `• CPU: ${p.chipset} | RAM: ${p.ram} | Battery: ${p.battery}\n`;
      
      if (activeModel === 'value') {
        replyText += `✅ **Pros**: Budget-friendly, reliable daily performance, and great battery life.\n`;
        replyText += `❌ **Honest Cons**: All-plastic build, slow charging speed, and weak graphical power.\n\n`;
      } else if (activeModel === 'perf') {
        replyText += `✅ **Pros**: High-end processor for smooth gaming benchmarks, high refresh rate display.\n`;
        replyText += `❌ **Honest Cons**: Heavy battery drain, heat throttling under extended loads.\n\n`;
      } else {
        replyText += `✅ **Pros**: Excellent camera sensor size, optical image stabilization (OIS), sharp zoom detail.\n`;
        replyText += `❌ **Honest Cons**: Bulky camera bump, slow shutter speeds in ultra dark scenes.\n\n`;
      }
    });
    
    replyText += `⚠️ Prices are approximate and based on local retail averages.`;
  }
  
  let suggestions = [];
  if (isCamera || activeModel === 'lens') {
    suggestions = lang === 'ar' ? 
      ["قارن كاميرات الهواتف الرائدة", "هل يدعم التثبيت البصري OIS؟", "أفضل كاميرا هاتف تحت 20000 جنيه", "أفضل فيديو ليلي", "كاميرا أمامية قوية للسوشيال", "أقل هاتف ببروز كاميرا"] : 
      ["Compare camera specs of top flagships", "Does it support OIS camera stabilization?", "Best camera phone under 20k EGP", "Best night video phone", "Strong selfie camera for social media", "Smallest camera bump option"];
  } else if (isGaming || activeModel === 'perf') {
    suggestions = lang === 'ar' ? 
      ["أيها أفضل لتشغيل لعبة PUBG؟", "قارن أداء معالج Snapdragon و Dimensity", "هواتف بشاشات 120Hz رخيصة", "أقل سخونة في اللعب الطويل", "أفضل بطارية مع الألعاب", "أرخص موبايل جيمينج"] : 
      ["Which one is better for PUBG at high FPS?", "Compare Snapdragon vs Dimensity chips", "Cheap phones with 120Hz display", "Coolest phone for long gaming", "Best battery while gaming", "Cheapest gaming phone"];
  } else if (maxPrice || activeModel === 'value') {
    suggestions = lang === 'ar' ? 
      ["قارن هذه الخيارات الاقتصادية معاً", "ما هو الهاتف ذو البطارية الأكبر؟", "هواتف أقل من 10000 جنيه", "أفضل موبايل طالب", "أرخص اختيار لا يهنج", "أفضل قيمة تحت 15000"] : 
      ["Compare these budget models side-by-side", "Which one has the largest battery capacity?", "Show me phones under 10k EGP", "Best student phone", "Cheapest non-laggy option", "Best value under 15k"];
  } else {
    suggestions = lang === 'ar' ? 
      ["ما هو أفضل هاتف للألعاب حالياً؟", "أريد هاتفاً بكاميرا ممتازة وسعر متوسط", "هل الأسعار نهائية في مصر؟", "رشحلي 3 اختيارات", "قارن سامسونج مع شاومي", "أفضل موبايل بطارية"] : 
      ["What is the absolute best gaming phone?", "I want a mid-range phone with a great camera", "Are these retail prices final in Egypt?", "Recommend 3 options", "Compare Samsung vs Xiaomi", "Best battery phone"];
  }
  
  return {
    replyText,
    recommendedPhones: topMatches,
    suggestions
  };
}

function chatPhoneCard(p) {
  const isSaved = state.compare.includes(p.id);
  return `
<div class="chat-phone-card bg-black/40 border border-white/10 rounded-2xl p-3 flex items-center gap-4 hover:border-[#8B0000]/40 transition-all w-full mt-3">
  <div class="w-16 h-16 bg-black/60 rounded-xl overflow-hidden p-1 flex-shrink-0 flex items-center justify-center border border-white/5">
    <img src="${phoneImage(p)}" class="w-full h-full object-contain" alt="${esc(p.name)}">
  </div>
  <div class="flex-grow min-w-0">
    <h4 class="text-sm font-bold text-white truncate">${esc(p.name)}</h4>
    <p class="text-[11px] text-slate-400 truncate">${esc(p.chipset)} • ${esc(p.ram)} RAM • ${esc(p.battery)}</p>
    <div class="flex items-center justify-between mt-1">
      <span class="text-xs font-extrabold text-[#8B0000]">${price(p.price)}</span>
      <span class="text-[9px] uppercase tracking-wider text-slate-500 font-bold">Score: ${p.score}</span>
    </div>
  </div>
  <div class="flex flex-col gap-1.5 flex-shrink-0">
    <button onclick="openDetails('${p.id}')" class="px-3 py-1.5 bg-[#8B0000] hover:bg-[#a30000] text-white text-[10px] font-bold rounded-lg transition-colors">Details</button>
    <button onclick="toggleCompare('${p.id}')" class="px-2 py-1.5 bg-white/5 hover:bg-white/10 text-[10px] rounded-lg border border-white/10 text-white font-medium">${isSaved ? '★ Saved' : '☆ Save'}</button>
  </div>
</div>
  `;
}

function addTypingIndicator() {
  const msgs = $('#chat-messages');
  if (!msgs) return null;
  const d = document.createElement('div');
  d.className = 'pinq-msg flex items-start gap-3 w-full max-w-2xl typing-msg';
  const BOT_AVT = botAvatar();
  d.innerHTML = `
    <div class="w-8 h-8 rounded-full bg-[#8B0000] flex-shrink-0 overflow-hidden"><img src="${BOT_AVT}" class="w-full h-full object-cover"></div>
    <div class="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none max-w-[85%] text-sm leading-relaxed text-slate-200">
      <div class="typing-indicator flex items-center gap-1.5 py-1">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>
  `;
  msgs.appendChild(d);
  msgs.scrollTop = msgs.scrollHeight;
  saveChatState();
  return d;
}

window.sendSuggestedQuery = function(btn) {
  const query = btn.textContent.trim();
  btn.parentElement.remove();
  saveChatState();
  sendPrompt(query);
};

async function sendPrompt(q) {
  q = String(q || '').trim();
  if (!q || state.chatBusy) return;
  state.chatBusy = true;
  const input = $('#chat-input');
  if (input) input.value = '';
  $$('.suggestion-container').forEach(el => el.remove());
  addMsg('user', q);

  const indicator = addTypingIndicator();
  try {
    await ensurePhonesLoaded();
    await new Promise(resolve => setTimeout(resolve, 650));
    if (indicator) indicator.remove();

    const lang = state.lang;
    const model = state.chatModel || 'value';
    const result = generateMockAIResponse(q, model, lang);

    addMsg('ai', result.replyText);

    const msgs = $('#chat-messages');
    if (msgs && result.recommendedPhones && result.recommendedPhones.length > 0) {
      const cardContainer = document.createElement('div');
      cardContainer.className = lang === 'ar'
        ? 'w-full max-w-[85%] mt-2 pr-[44px] flex flex-col gap-2'
        : 'w-full max-w-[85%] mt-2 pl-[44px] flex flex-col gap-2';
      cardContainer.innerHTML = result.recommendedPhones.filter(Boolean).map(p => chatPhoneCard(p)).join('');
      msgs.appendChild(cardContainer);
    }

    if (msgs && result.suggestions && result.suggestions.length > 0) {
      $$('.suggestion-container').forEach(el => el.remove());
      const sugContainer = document.createElement('div');
      sugContainer.className = 'suggestion-container';
      sugContainer.innerHTML = result.suggestions.map(s => `
        <button onclick="sendSuggestedQuery(this)" class="suggestion-bubble font-semibold transition-all">${esc(s)}</button>
      `).join('');
      msgs.appendChild(sugContainer);
    }

    if (msgs) msgs.scrollTop = msgs.scrollHeight;
  } catch (err) {
    console.error('AI chat failed', err);
    if (indicator) indicator.remove();
    addMsg('ai', state.lang === 'ar' ? 'حدث خطأ مؤقت في الشات. جرّب السؤال مرة أخرى.' : 'A temporary chat error happened. Please try the question again.', true);
  } finally {
    state.chatBusy = false;
    saveChatState();
  }
}

async function fetchRapidDetails(e) {
  e.preventDefault();
  const input = $('#rapidIdInput');
  const result = $('#rapidResult');
  const id = (input.value || '').trim();
  if (!id) {
    result.textContent = state.lang === 'ar' ? 'اكتب Custom ID الأول' : 'Enter a Custom ID first';
    return;
  }
  result.textContent = txt('loading');
  
  await new Promise(resolve => setTimeout(resolve, 800));
  
  try {
    let phone = state.phones.find(p => p.id === id || p.id.includes(id));
    if (!phone) {
      const index = Math.abs(id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % state.phones.length;
      phone = state.phones[index];
    }
    const data = {
      status: "success",
      id: id,
      source: "Mock Offline RapidAPI",
      phoneDetails: {
        brand: phone.brand,
        model: phone.name,
        specifications: {
          processor: phone.chipset,
          memory: phone.ram + " RAM / " + phone.storage + "GB Storage",
          display: phone.display,
          camera: phone.camera,
          battery: phone.battery,
          chargingSpeed: phone.charging,
          score: phone.score + " / 10"
        },
        image: phoneImage(phone)
      }
    };
    result.textContent = 'IMAGE: local generated phone SVG\n\n' + JSON.stringify(data, null, 2);
  } catch (err) {
    result.textContent = err.message || 'Request failed';
  }
}

function formatChatText(text) {
  return esc(text).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
}

function addMsg(role, text, error = false) {
  const msgs = $('#chat-messages');
  if (!msgs) return;
  const d = document.createElement('div');
  d.className = role === 'user' ?
    'pinq-msg flex items-start justify-end gap-3 w-full max-w-2xl' :
    'pinq-msg flex items-start gap-3 w-full max-w-2xl';

  if (role === 'user') {
    d.innerHTML = `<div class="bg-[#8B0000] p-4 rounded-2xl rounded-tr-none max-w-[85%] text-sm leading-relaxed text-white font-medium shadow-[0_4px_20px_rgba(139,0,0,0.3)]">${formatChatText(text)}</div><div class="w-8 h-8 rounded-full bg-slate-800 flex-shrink-0 flex items-center justify-center border border-white/10">U</div>`;
  } else {
    const BOT_AVT = botAvatar();
    d.innerHTML = `<div class="w-8 h-8 rounded-full bg-[#8B0000] flex-shrink-0 overflow-hidden"><img src="${BOT_AVT}" class="w-full h-full object-cover"></div><div class="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none max-w-[85%] text-sm leading-relaxed text-slate-200 ${error ? 'text-red-400' : ''}">${formatChatText(text)}</div>`;
  }
  msgs.appendChild(d);
  msgs.scrollTop = msgs.scrollHeight;
  saveChatState();
  return d;
}

window.sendMsg = function() {
  const inp = $('#chat-input');
  if (!inp) return;
  const q = inp.value.trim();
  if (q) sendPrompt(q);
};

function renderFaq() {
  const items = [
    [txt('faq1q'), txt('faq1a')],
    [txt('faq2q'), txt('faq2a')],
    [txt('faq3q'), txt('faq3a')],
    [txt('faq4q'), txt('faq4a')]
  ];
  if ($('#faqList')) $('#faqList').innerHTML = items.map(([q, a]) => `<div class="card faq-item"><button class="faq-q">${q}</button><div class="faq-a">${a}</div></div>`).join('');
}

function price(n) {
  return new Intl.NumberFormat(state.lang === 'ar' ? 'ar-EG' : 'en-EG').format(Number(n || 0)) + (state.lang === 'ar' ? ' جنيه' : ' EGP');
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m]));
}

window.startChat = function(lang) {
  state.lang = lang;
  localStorage.setItem('pinq_lang', lang);
  const overlay = document.getElementById('lang-overlay');
  if (overlay) overlay.style.display = 'none';
  applyLang();
  renderWelcome();
  saveChatState();
};

window.resetChat = function() {
  const messages = document.getElementById('chat-messages');
  if (messages) messages.innerHTML = '';
  const chips = document.getElementById('quick-chips');
  if (chips) chips.innerHTML = '';
  localStorage.removeItem(CHAT_STATE_KEY);
  const overlay = document.getElementById('lang-overlay');
  if (overlay) overlay.style.display = 'flex';
};

window.renderDashboardSavedDevices = function() {
  const grid = $('#dashboardSavedGrid');
  const countBadge = $('#dashboardSavedCount');
  if (!grid) return;
  
  const savedIds = state.compare; // state.compare holds the saved device IDs
  const savedPhones = savedIds.map(id => state.phones.find(p => p.id === id)).filter(Boolean);
  
  if (countBadge) {
    countBadge.textContent = savedPhones.length.toString().padStart(2, '0');
  }
  
  if (savedPhones.length === 0) {
    grid.innerHTML = `
      <div class="col-span-2 text-center py-12 text-slate-500 bg-[#111111] rounded-[32px] border border-white/5">
        ${state.lang === 'ar' ? 'لا يوجد أجهزة محفوظة بعد.' : 'No saved devices yet.'}
      </div>
    `;
    return;
  }
  
  grid.innerHTML = savedPhones.map(p => `
    <div class="bg-[#111111] p-6 rounded-[32px] border border-white/5 relative group">
      <button onclick="toggleCompare('${p.id}')" class="absolute top-6 right-6 text-slate-600 hover:text-[#8B0000] transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
      </button>
      <div class="w-full aspect-square bg-black rounded-2xl flex items-center justify-center p-6 mb-6 border border-white/5">
        <img src="${phoneImage(p)}" class="w-full h-full object-contain" alt="${esc(p.name)}">
      </div>
      <h3 class="text-lg font-bold">${esc(p.name)}</h3>
      <p class="text-[#8B0000] font-bold mb-4">${price(p.price)}</p>
      <button onclick="navigate('compare')" class="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#8B0000] hover:text-white transition-all">
        ${state.lang === 'ar' ? 'قارن الآن' : 'Compare Now'}
      </button>
    </div>
  `).join('');
  
  if (window.lucide) lucide.createIcons();
};

window.handleSupportContactSubmit = function() {
  const name = $('#supportContactForm input[type="text"]')?.value || 'User';
  alert(state.lang === 'ar' ? `شكراً لك يا ${name}! تم استلام طلبك بنجاح (محاكاة أوفلاين).` : `Thank you, ${name}! Your request has been simulated and received successfully.`);
  $('#supportContactForm')?.reset();
};

window.sendSupportMsg = async function() {
  const inp = $('#support-chat-input');
  const msgs = $('#support-chat-messages');
  if (!inp || !msgs) return;
  const q = inp.value.trim();
  if (!q) return;
  
  // Clear input
  inp.value = '';
  
  // Append user message
  const userDiv = document.createElement('div');
  userDiv.className = 'flex justify-end';
  userDiv.innerHTML = `<div class="bg-[#8B0000] p-4 rounded-2xl rounded-tr-none max-w-[80%] text-sm leading-relaxed text-white font-medium">${esc(q)}</div>`;
  msgs.appendChild(userDiv);
  msgs.scrollTop = msgs.scrollHeight;
  
  // Append typing indicator
  const botDiv = document.createElement('div');
  botDiv.className = 'flex justify-start';
  botDiv.innerHTML = `
    <div class="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none max-w-[80%] text-sm leading-relaxed text-slate-300">
      <div class="typing-indicator flex items-center gap-1.5 py-1">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>
  `;
  msgs.appendChild(botDiv);
  msgs.scrollTop = msgs.scrollHeight;
  
  // Delay for thinking animation
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Generate response
  let answer = '';
  const query = q.toLowerCase();
  
  if (query.includes('hello') || query.includes('hi') || query.includes('أهلاً') || query.includes('اهلا')) {
    answer = state.lang === 'ar' ? 'أهلاً بك! أنا المساعد الذكي للدعم الفني. كيف يمكنني مساعدتك اليوم بصدق؟' : 'Hello! I am the support AI assistant. How can I help you today honestly?';
  } else if (query.includes('battery') || query.includes('بطارية') || query.includes('شحن')) {
    answer = state.lang === 'ar' ? 'نقوم بقياس عمر البطارية بناءً على سيناريوهات استخدام حقيقية تشمل التصفح والألعاب ومشاهدة الفيديو، دون الاعتماد على أرقام الشركات التسويقية.' : 'We measure battery life based on real-world usage scenarios including browsing, gaming, and video playback, ignoring inflated marketing claims.';
  } else if (query.includes('price') || query.includes('سعر') || query.includes('أسعار')) {
    answer = state.lang === 'ar' ? 'الأسعار في مصر متقلبة، لذلك نقوم بتحديثها بشكل دوري ومقرب بناءً على متوسط أسعار المتاجر الكبرى مثل أمازون ونون.' : 'Prices in Egypt fluctuate frequently. We update them periodically based on average retail listings from Amazon, Noon, and local shops.';
  } else if (query.includes('model') || query.includes('ai') || query.includes('ذكاء')) {
    answer = state.lang === 'ar' ? 'لدينا ثلاثة نماذج متخصصة: Value-Saver للميزانيات، Performance-Pro للألعاب والأداء، و Lens-Master للكاميرات والتصوير.' : 'We have three specialized models: Value-Saver for budgets, Performance-Pro for gaming/perf, and Lens-Master for camera quality.';
  } else {
    answer = state.lang === 'ar' ? 'شكراً لسؤالك! هذا النظام يعمل بالكامل أوفلاين كنسخة عرض MVP. سيتم مراجعة استفسارك وتحديث البيانات قريباً.' : 'Thank you for your question! Since this is an offline MVP demo, your query is simulated. We will store it for updates.';
  }
  
  botDiv.innerHTML = `<div class="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none max-w-[80%] text-sm leading-relaxed text-slate-300">${answer}</div>`;
  msgs.scrollTop = msgs.scrollHeight;
};

init();
