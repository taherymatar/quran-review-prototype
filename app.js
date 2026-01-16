let QuranData = null;

// Load Quran data from local JSON
async function loadLocalQuran() {
  if (QuranData) return QuranData;
  try {
    const response = await fetch('./data/quran-simple.json');
    QuranData = await response.json();
    return QuranData;
  } catch (error) {
    console.error('Error loading local Quran data:', error);
    return null;
  }
}

// Quran data and surah information
const surahNames = {
  1: 'الفاتحة', 2: 'البقرة', 3: 'آل عمران', 4: 'النساء', 5: 'المائدة',
  6: 'الأنعام', 7: 'الأعراف', 8: 'الأنفال', 9: 'التوبة', 10: 'يونس',
  11: 'هود', 12: 'يوسف', 13: 'الرعد', 14: 'إبراهيم', 15: 'الحجر',
  16: 'النحل', 17: 'الإسراء', 18: 'الكهف', 19: 'مريم', 20: 'طه',
  21: 'الأنبياء', 22: 'الحج', 23: 'المؤمنون', 24: 'النور', 25: 'الفرقان',
  26: 'الشعراء', 27: 'النمل', 28: 'القصص', 29: 'العنكبوت', 30: 'الروم',
  31: 'لقمان', 32: 'السجدة', 33: 'الأحزاب', 34: 'سبأ', 35: 'فاطر',
  36: 'يس', 37: 'الصافات', 38: 'ص', 39: 'الزمر', 40: 'غافر',
  41: 'فصلت', 42: 'الشورى', 43: 'الزخرف', 44: 'الدخان', 45: 'الجاثية',
  46: 'الأحقاف', 47: 'محمد', 48: 'الفتح', 49: 'الحجرات', 50: 'ق',
  51: 'الذاريات', 52: 'الطور', 53: 'النجم', 54: 'القمر', 55: 'الرحمن',
  56: 'الواقعة', 57: 'الحديد', 58: 'المجادلة', 59: 'الحشر', 60: 'الممتحنة',
  61: 'الصف', 62: 'الجمعة', 63: 'المنافقون', 64: 'التغابن', 65: 'الطلاق',
  66: 'التحريم', 67: 'الملك', 68: 'القلم', 69: 'الحاقة', 70: 'المعارج',
  71: 'نوح', 72: 'الجن', 73: 'المزمل', 74: 'المدثر', 75: 'القيامة',
  76: 'الإنسان', 77: 'المرسلات', 78: 'النبأ', 79: 'النازعات', 80: 'عبس',
  81: 'التكوير', 82: 'الانفطار', 83: 'المطففين', 84: 'الانشقاق', 85: 'البروج',
  86: 'الطارق', 87: 'الأعلى', 88: 'الغاشية', 89: 'الفجر', 90: 'البلد',
  91: 'الشمس', 92: 'الليل', 93: 'الضحى', 94: 'الشرح', 95: 'التين',
  96: 'العلق', 97: 'القدر', 98: 'البينة', 99: 'الزلزلة', 100: 'العاديات',
  101: 'القارعة', 102: 'التكاثر', 103: 'العصر', 104: 'الهمزة', 105: 'الفيل',
  106: 'قريش', 107: 'الماعون', 108: 'الكوثر', 109: 'الكافرون', 110: 'النصر',
  111: 'المسد', 112: 'الإخلاص', 113: 'الفلق', 114: 'الناس'
};

// Juz information (surah:ayah ranges)
const juzRanges = {
  juz30: [
    {surah: 78, start: 1, end: 40}, // النبأ
    {surah: 79, start: 1, end: 46}, // النازعات
    {surah: 80, start: 1, end: 42}, // عبس
    {surah: 81, start: 1, end: 29}, // التكوير
    {surah: 82, start: 1, end: 19}, // الانفطار
    {surah: 83, start: 1, end: 36}, // المطففين
    {surah: 84, start: 1, end: 25}, // الانشقاق
    {surah: 85, start: 1, end: 22}, // البروج
    {surah: 86, start: 1, end: 17}, // الطارق
    {surah: 87, start: 1, end: 19}, // الأعلى
    {surah: 88, start: 1, end: 26}, // الغاشية
    {surah: 89, start: 1, end: 30}, // الفجر
    {surah: 90, start: 1, end: 20}, // البلد
    {surah: 91, start: 1, end: 15}, // الشمس
    {surah: 92, start: 1, end: 21}, // الليل
    {surah: 93, start: 1, end: 11}, // الضحى
    {surah: 94, start: 1, end: 8},  // الشرح
    {surah: 95, start: 1, end: 8},  // التين
    {surah: 96, start: 1, end: 19}, // العلق
    {surah: 97, start: 1, end: 5},  // القدر
    {surah: 98, start: 1, end: 8},  // البينة
    {surah: 99, start: 1, end: 8},  // الزلزلة
    {surah: 100, start: 1, end: 11}, // العاديات
    {surah: 101, start: 1, end: 11}, // القارعة
    {surah: 102, start: 1, end: 8},  // التكاثر
    {surah: 103, start: 1, end: 3},  // العصر
    {surah: 104, start: 1, end: 9},  // الهمزة
    {surah: 105, start: 1, end: 5},  // الفيل
    {surah: 106, start: 1, end: 4},  // قريش
    {surah: 107, start: 1, end: 7},  // الماعون
    {surah: 108, start: 1, end: 3},  // الكوثر
    {surah: 109, start: 1, end: 6},  // الكافرون
    {surah: 110, start: 1, end: 3},  // النصر
    {surah: 111, start: 1, end: 5},  // المسد
    {surah: 112, start: 1, end: 4},  // الإخلاص
    {surah: 113, start: 1, end: 5},  // الفلق
    {surah: 114, start: 1, end: 6}   // الناس
  ],
  'juz1-5': [
    {surah: 1, start: 1, end: 7},   // الفاتحة
    {surah: 2, start: 1, end: 286}, // البقرة
    {surah: 3, start: 1, end: 200}, // آل عمران
    {surah: 4, start: 1, end: 176}, // النساء
    {surah: 5, start: 1, end: 120}  // المائدة
  ],
  all: [
    {surah: 1, start: 1, end: 7},   // الفاتحة
    {surah: 2, start: 1, end: 286}, // البقرة
    {surah: 3, start: 1, end: 200}, // آل عمران
    {surah: 4, start: 1, end: 176}, // النساء
    {surah: 5, start: 1, end: 120}, // المائدة
    {surah: 6, start: 1, end: 165}, // الأنعام
    {surah: 7, start: 1, end: 206}, // الأعراف
    {surah: 8, start: 1, end: 75},  // الأنفال
    {surah: 9, start: 1, end: 129}, // التوبة
    {surah: 10, start: 1, end: 109}, // يونس
    {surah: 11, start: 1, end: 123}, // هود
    {surah: 12, start: 1, end: 111}, // يوسف
    {surah: 13, start: 1, end: 43},  // الرعد
    {surah: 14, start: 1, end: 52},  // إبراهيم
    {surah: 15, start: 1, end: 99},  // الحجر
    {surah: 16, start: 1, end: 128}, // النحل
    {surah: 17, start: 1, end: 111}, // الإسراء
    {surah: 18, start: 1, end: 110}, // الكهف
    {surah: 19, start: 1, end: 98},  // مريم
    {surah: 20, start: 1, end: 135}, // طه
    {surah: 21, start: 1, end: 112}, // الأنبياء
    {surah: 22, start: 1, end: 78},  // الحج
    {surah: 23, start: 1, end: 118}, // المؤمنون
    {surah: 24, start: 1, end: 64},  // النور
    {surah: 25, start: 1, end: 77},  // الفرقان
    {surah: 26, start: 1, end: 227}, // الشعراء
    {surah: 27, start: 1, end: 93},  // النمل
    {surah: 28, start: 1, end: 88},  // القصص
    {surah: 29, start: 1, end: 69},  // العنكبوت
    {surah: 30, start: 1, end: 60}, // الروم
    {surah: 31, start: 1, end: 34}, // لقمان
    {surah: 32, start: 1, end: 30}, // السجدة
    {surah: 33, start: 1, end: 73}, // الأحزاب
    {surah: 34, start: 1, end: 54}, // سبأ
    {surah: 35, start: 1, end: 45}, // فاطر
    {surah: 36, start: 1, end: 83}, // يس
    {surah: 37, start: 1, end: 182}, // الصافات
    {surah: 38, start: 1, end: 88}, // ص
    {surah: 39, start: 1, end: 75}, // الزمر
    {surah: 40, start: 1, end: 85}, // غافر
    {surah: 41, start: 1, end: 54}, // فصلت
    {surah: 42, start: 1, end: 53}, // الشورى
    {surah: 43, start: 1, end: 89}, // الزخرف
    {surah: 44, start: 1, end: 59}, // الدخان
    {surah: 45, start: 1, end: 37}, // الجاثية
    {surah: 46, start: 1, end: 35}, // الأحقاف
    {surah: 47, start: 1, end: 38}, // محمد
    {surah: 48, start: 1, end: 29}, // الفتح
    {surah: 49, start: 1, end: 18}, // الحجرات
    {surah: 50, start: 1, end: 45}, // ق
    {surah: 51, start: 1, end: 60}, // الذاريات
    {surah: 52, start: 1, end: 49}, // الطور
    {surah: 53, start: 1, end: 62}, // النجم
    {surah: 54, start: 1, end: 55}, // القمر
    {surah: 55, start: 1, end: 78}, // الرحمن
    {surah: 56, start: 1, end: 96}, // الواقعة
    {surah: 57, start: 1, end: 29}, // الحديد
    {surah: 58, start: 1, end: 22}, // المجادلة
    {surah: 59, start: 1, end: 24}, // الحشر
    {surah: 60, start: 1, end: 13}, // الممتحنة
    {surah: 61, start: 1, end: 14}, // الصف
    {surah: 62, start: 1, end: 11}, // الجمعة
    {surah: 63, start: 1, end: 11}, // المنافقون
    {surah: 64, start: 1, end: 18}, // التغابن
    {surah: 65, start: 1, end: 12}, // الطلاق
    {surah: 66, start: 1, end: 12}, // التحريم
    {surah: 67, start: 1, end: 30}, // الملك
    {surah: 68, start: 1, end: 52}, // القلم
    {surah: 69, start: 1, end: 52}, // الحاقة
    {surah: 70, start: 1, end: 44}, // المعارج
    {surah: 71, start: 1, end: 28}, // نوح
    {surah: 72, start: 1, end: 28}, // الجن
    {surah: 73, start: 1, end: 20}, // المزمل
    {surah: 74, start: 1, end: 56}, // المدثر
    {surah: 75, start: 1, end: 40}, // القيامة
    {surah: 76, start: 1, end: 31}, // الإنسان
    {surah: 77, start: 1, end: 50}, // المرسلات
    {surah: 78, start: 1, end: 40}, // النبأ
    {surah: 79, start: 1, end: 46}, // النازعات
    {surah: 80, start: 1, end: 42}, // عبس
    {surah: 81, start: 1, end: 29}, // التكوير
    {surah: 82, start: 1, end: 19}, // الانفطار
    {surah: 83, start: 1, end: 36}, // المطففين
    {surah: 84, start: 1, end: 25}, // الانشقاق
    {surah: 85, start: 1, end: 22}, // البروج
    {surah: 86, start: 1, end: 17}, // الطارق
    {surah: 87, start: 1, end: 19}, // الأعلى
    {surah: 88, start: 1, end: 26}, // الغاشية
    {surah: 89, start: 1, end: 30}, // الفجر
    {surah: 90, start: 1, end: 20}, // البلد
    {surah: 91, start: 1, end: 15}, // الشمس
    {surah: 92, start: 1, end: 21}, // الليل
    {surah: 93, start: 1, end: 11}, // الضحى
    {surah: 94, start: 1, end: 8},  // الشرح
    {surah: 95, start: 1, end: 8},  // التين
    {surah: 96, start: 1, end: 19}, // العلق
    {surah: 97, start: 1, end: 5},  // القدر
    {surah: 98, start: 1, end: 8},  // البينة
    {surah: 99, start: 1, end: 8},  // الزلزلة
    {surah: 100, start: 1, end: 11}, // العاديات
    {surah: 101, start: 1, end: 11}, // القارعة
    {surah: 102, start: 1, end: 8},  // التكاثر
    {surah: 103, start: 1, end: 3},  // العصر
    {surah: 104, start: 1, end: 9},  // الهمزة
    {surah: 105, start: 1, end: 5},  // الفيل
    {surah: 106, start: 1, end: 4},  // قريش
    {surah: 107, start: 1, end: 7},  // الماعون
    {surah: 108, start: 1, end: 3},  // الكوثر
    {surah: 109, start: 1, end: 6},  // الكافرون
    {surah: 110, start: 1, end: 3},  // النصر
    {surah: 111, start: 1, end: 5},  // المسد
    {surah: 112, start: 1, end: 4},  // الإخلاص
    {surah: 113, start: 1, end: 5},  // الفلق
    {surah: 114, start: 1, end: 6}   // الناس
  ]
};

let currentQuestions = [];

// Generate ayah pool for scope
function getAyahPool(scope) {
  const ranges = juzRanges[scope] || juzRanges.juz30;
  const pool = [];
  
  for (const range of ranges) {
    for (let ayah = range.start; ayah <= range.end; ayah++) {
      // Skip Basmala (1:1) and first ayah of every surah except Al-Fatiha
      if (range.surah === 1 && ayah === 1) continue;
      if (range.surah !== 1 && ayah === 1) continue;
      
      pool.push({ surah: range.surah, ayah });
    }
  }
  
  return pool;
}

// Get random distinct ayahs from different surahs
function getRandomAyahs(pool, count = 3) {
  const selected = [];
  const usedSurahs = new Set();
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  
  for (const item of shuffled) {
    if (!usedSurahs.has(item.surah)) {
      selected.push(item);
      usedSurahs.add(item.surah);
      if (selected.length >= count) break;
    }
  }
  
  return selected;
}

// Get random surah names for options (excluding correct answer)
function getRandomSurahOptions(correctSurah, count, scopeSurahs) {
  const options = [correctSurah];
  
  while (options.length < count) {
    const random = scopeSurahs[Math.floor(Math.random() * scopeSurahs.length)];
    if (!options.includes(random)) {
      options.push(random);
    }
  }
  
  return options.sort(() => Math.random() - 0.5);
}

// Fetch ayah text from local JSON
async function fetchAyahText(surah, ayah) {
  if (!QuranData) await loadLocalQuran();
  if (!QuranData || !QuranData[surah - 1]) return '';
  
  const verses = QuranData[surah - 1].verses;
  return verses[ayah - 1] || '';
}

// Render assessment questions
async function renderQuestions() {
  console.log('renderQuestions called');
  const scope = els.targetScope.value;
  console.log('Scope:', scope);
  const pool = getAyahPool(scope);
  console.log('Pool size:', pool.length);
  const ayahs = getRandomAyahs(pool, 3);
  console.log('Selected ayahs:', ayahs);
  
  // Get surahs in current scope for options
  const scopeSurahs = [...new Set(pool.map(item => item.surah))];
  console.log('Scope surahs:', scopeSurahs);
  
  currentQuestions = [];
  
  for (let i = 0; i < 3; i++) {
    const { surah, ayah } = ayahs[i];
    const text = await fetchAyahText(surah, ayah);
    console.log(`Question ${i+1}: Surah ${surah}, Ayah ${ayah}, Text:`, text);
    const options = getRandomSurahOptions(surah, 3, scopeSurahs);
    console.log(`Options for question ${i+1}:`, options);
    
    currentQuestions.push({ surah, ayah, correctSurah: surah });
    
    // Update UI
    const ayahTextElement = document.getElementById(`ayah${i+1}Text`);
    const optionsContainer = document.getElementById(`ayah${i+1}Options`);
    
    if (!ayahTextElement) {
      console.error(`ayah${i+1}Text element not found`);
      continue;
    }
    if (!optionsContainer) {
      console.error(`ayah${i+1}Options element not found`);
      continue;
    }
    
    ayahTextElement.textContent = text;
    optionsContainer.innerHTML = '';
    
    options.forEach(optionSurah => {
      console.log(`Creating option for Surah ${optionSurah}: ${surahNames[optionSurah]}`);
      const label = document.createElement('label');
      label.className = 'flex items-center gap-2 cursor-pointer hover:bg-slate-50 p-1 rounded';
      
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = `question${i+1}`;
      radio.value = optionSurah;
      radio.className = 'text-emerald-600';
      
      const span = document.createElement('span');
      span.className = 'text-sm';
      span.textContent = surahNames[optionSurah];
      
      label.appendChild(radio);
      label.appendChild(span);
      optionsContainer.appendChild(label);
    });
    
    console.log(`Options container ${i+1} children:`, optionsContainer.children.length);
  }
}

// Calculate assessment score
function calculateAssessmentScore() {
  let correct = 0;
  
  for (let i = 0; i < 3; i++) {
    const selected = document.querySelector(`input[name="question${i+1}"]:checked`);
    if (selected && parseInt(selected.value) === currentQuestions[i].correctSurah) {
      correct++;
    }
  }
  
  return (correct / 3) * 100; // Return percentage (0-100)
}
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

// Utilities
function todayKey() {
  const d = new Date();
  return d.toISOString().slice(0,10);
}

function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }

function similarityScore(a, b) {
  // Approximate token-based Jaccard similarity for Arabic text
  const norm = s => (s || '')
    .replace(/[\u0617-\u061A\u064B-\u0652]/g, '') // strip tashkeel
    .replace(/[.,;:!؟\-،\n\r\t]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const wa = new Set(norm(a).split(' ').filter(Boolean));
  const wb = new Set(norm(b).split(' ').filter(Boolean));
  if (wa.size === 0 && wb.size === 0) return 1;
  let inter = 0;
  for (const w of wa) if (wb.has(w)) inter++;
  const union = wa.size + wb.size - inter;
  return union ? inter / union : 0;
}

// Elements
const els = {
  assessmentForm: document.getElementById('assessmentForm'),
  dailyMinutes: document.getElementById('dailyMinutes'),
  targetScope: document.getElementById('targetScope'),
  shuffleQuestions: document.getElementById('shuffleQuestions'),
  assessmentResult: document.getElementById('assessmentResult'),

  dailyPages: document.getElementById('dailyPages'),
  reminderTime: document.getElementById('reminderTime'),
  savePlan: document.getElementById('savePlan'),
  requestNotify: document.getElementById('requestNotify'),
  planMsg: document.getElementById('planMsg'),

  todayPages: document.getElementById('todayPages'),
  markExcellent: document.getElementById('markExcellent'),
  markNeedsWork: document.getElementById('markNeedsWork'),
  skipToday: document.getElementById('skipToday'),
  reviewMsg: document.getElementById('reviewMsg'),

  referenceText: document.getElementById('referenceText'),
  startASR: document.getElementById('startASR'),
  stopASR: document.getElementById('stopASR'),
  asrStatus: document.getElementById('asrStatus'),
  recognizedText: document.getElementById('recognizedText'),
  scoreASR: document.getElementById('scoreASR'),
  asrScore: document.getElementById('asrScore'),

  streakDays: document.getElementById('streakDays'),
  totalPages: document.getElementById('totalPages'),
  excellentCount: document.getElementById('excellentCount'),
  needsWorkCount: document.getElementById('needsWorkCount'),
};

// Initial state
const state = store.get('qr_state', {
  plan: {
    dailyPages: 5,
    reminderTime: '', // HH:MM
  },
  stats: {
    streak: 0,
    lastDay: null,
    totalPages: 0,
    excellentDays: 0,
    needsWorkDays: 0,
  },
  logs: {
    // yyyy-mm-dd: { status: 'excellent'|'needs'|'skipped', pages: number }
  }
});

function saveState() { store.set('qr_state', state); }

// Assessment handler
els.assessmentForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const minutes = parseInt(els.dailyMinutes.value, 10);
  const percentage = calculateAssessmentScore();

  // Convert percentage to 1-5 scale for calculation
  const avg = (percentage / 100) * 5; // 0-100% -> 1-5 scale

  // Heuristic: base pages per 10 minutes scaled by proficiency
  const basePer10 = 1.2; // pages per 10 minutes baseline
  let pages = (minutes / 10) * basePer10 * (0.6 + 0.2 * avg); // 1..5 -> 0.8..1.6 factor
  pages = clamp(Math.round(pages), 1, 10);

  els.assessmentResult.textContent = `الاقتراح: ${pages} صفحات يوميًا (وفقًا للوقت ${minutes} دقيقة ومتوسط الاتقان ${percentage.toFixed(1)}%)`;
  els.dailyPages.value = pages;
});

// Shuffle questions button
els.shuffleQuestions.addEventListener('click', renderQuestions);

// Target scope change handler
els.targetScope.addEventListener('change', renderQuestions);

// Plan persistence
function applyPlanUI() {
  els.dailyPages.value = state.plan.dailyPages;
  els.reminderTime.value = state.plan.reminderTime || '';
  els.todayPages.textContent = state.plan.dailyPages;
}

els.savePlan.addEventListener('click', () => {
  const pages = clamp(parseInt(els.dailyPages.value, 10) || 5, 1, 20);
  state.plan.dailyPages = pages;
  state.plan.reminderTime = els.reminderTime.value || '';
  saveState();
  els.todayPages.textContent = pages;
  els.planMsg.textContent = 'تم حفظ الخطة';
  setTimeout(() => els.planMsg.textContent = '', 2000);
});

// Notifications (mock scheduling while tab open)
els.requestNotify.addEventListener('click', async () => {
  if (!('Notification' in window)) {
    els.planMsg.textContent = 'المتصفح لا يدعم الإشعارات';
    return;
  }
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') {
    els.planMsg.textContent = 'لم يتم منح الإذن بالإشعارات';
    return;
  }
  els.planMsg.textContent = 'تم تفعيل الإشعارات (تذكير يعمل طالما الصفحة مفتوحة)';
  scheduleReminder();
  setTimeout(() => els.planMsg.textContent = '', 3000);
});

function scheduleReminder() {
  const time = state.plan.reminderTime;
  if (!time) return;
  const [hh, mm] = time.split(':').map(Number);
  const now = new Date();
  const next = new Date();
  next.setHours(hh, mm, 0, 0);
  if (next <= now) next.setDate(next.getDate() + 1);
  const delay = next - now;
  // Mock schedule
  setTimeout(() => {
    if (Notification.permission === 'granted') {
      new Notification('تذكير المراجعة', { body: `حان وقت مراجعة ${state.plan.dailyPages} صفحات اليوم.` });
    }
    // re-schedule next day
    scheduleReminder();
  }, Math.min(delay, 24*60*60*1000));
}

// Review logging and streaks
function updateStatsUI() {
  els.streakDays.textContent = state.stats.streak;
  els.totalPages.textContent = state.stats.totalPages;
  els.excellentCount.textContent = state.stats.excellentDays;
  els.needsWorkCount.textContent = state.stats.needsWorkDays;
}

function markDay(status) {
  const key = todayKey();
  const already = state.logs[key];
  if (already) {
    els.reviewMsg.textContent = 'تم تسجيل حالة اليوم مسبقًا.';
    setTimeout(() => els.reviewMsg.textContent = '', 2000);
    return;
  }
  let deltaStreak = 0;
  const last = state.stats.lastDay ? new Date(state.stats.lastDay) : null;
  const today = new Date(key);
  const yesterday = new Date(today); yesterday.setDate(today.getDate() - 1);

  const didMaintain = last && last.toISOString().slice(0,10) === yesterday.toISOString().slice(0,10);
  if (status === 'skipped') {
    state.stats.streak = 0; // break streak
  } else if (!state.stats.lastDay) {
    state.stats.streak = 1;
  } else if (didMaintain) {
    state.stats.streak += 1;
  } else {
    state.stats.streak = 1;
  }

  state.stats.lastDay = key;

  const pages = state.plan.dailyPages;
  state.logs[key] = { status, pages };
  if (status === 'excellent') {
    state.stats.excellentDays += 1;
    state.stats.totalPages += pages;
  } else if (status === 'needs') {
    state.stats.needsWorkDays += 1;
    state.stats.totalPages += Math.max(0, Math.round(pages * 0.7));
  }
  saveState();
  updateStatsUI();
  els.reviewMsg.textContent = 'تم تسجيل تقييم اليوم';
  setTimeout(() => els.reviewMsg.textContent = '', 2000);
}

els.markExcellent.addEventListener('click', () => markDay('excellent'));
els.markNeedsWork.addEventListener('click', () => markDay('needs'));
els.skipToday.addEventListener('click', () => markDay('skipped'));

// ASR Demo using Web Speech API
let recognition = null;
let recognizing = false;
function ensureASR() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  const rec = new SR();
  rec.lang = 'ar-EG'; // Arabic
  rec.interimResults = true;
  rec.maxAlternatives = 1;
  return rec;
}

function startASR() {
  if (recognizing) return;
  recognition = ensureASR();
  if (!recognition) {
    els.asrStatus.textContent = 'التعرف على الصوت غير مدعوم في هذا المتصفح';
    return;
  }
  els.recognizedText.value = '';
  els.asrStatus.textContent = 'جارٍ الاستماع...';
  els.startASR.disabled = true;
  els.stopASR.disabled = false;
  recognizing = true;

  recognition.onresult = (event) => {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; ++i) {
      transcript += event.results[i][0].transcript + ' ';
    }
    els.recognizedText.value = transcript.trim();
  };
  recognition.onerror = (e) => {
    els.asrStatus.textContent = 'خطأ: ' + (e.error || 'غير معروف');
  };
  recognition.onend = () => {
    recognizing = false;
    els.startASR.disabled = false;
    els.stopASR.disabled = true;
    els.asrStatus.textContent = 'متوقف';
  };
  try { recognition.start(); } catch {}
}

function stopASR() {
  if (recognition && recognizing) {
    try { recognition.stop(); } catch {}
  }
}

els.startASR.addEventListener('click', startASR);
els.stopASR.addEventListener('click', stopASR);

els.scoreASR.addEventListener('click', () => {
  const ref = els.referenceText.value;
  const hyp = els.recognizedText.value;
  const score = similarityScore(ref, hyp);
  const pct = Math.round(score * 100);
  els.asrScore.textContent = `تقدير تقريبي للاتقان: ${pct}%`;
});

// Init
(async function init() {
  await renderQuestions();
  applyPlanUI();
  updateStatsUI();
  scheduleReminder();
})();
