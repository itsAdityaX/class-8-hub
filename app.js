/* ==========================================================================
   Class 8 Hub — Pure Vanilla ES Module JavaScript (Zero React / Zero Build)
   Deploy directly on Cloudflare Pages (index.html + styles.css + app.js + images/)
   ========================================================================== */

const STORAGE_DATA_KEY = 'class8_hub_data_v1';
const STORAGE_MIGRATION_KEY = 'class8_hub_pixar9_individual_v5';
const STORAGE_FIREBASE_KEY = 'class8_hub_firebase_config_v1';
const STORAGE_THEME_KEY = 'class8_hub_royal_cyber_mode_v2';

// 2-Layer Admin Vault Credentials (verified strictly in Admin Gate)
const ADMIN_LAYER1_USER = 'Aditya2026';
const ADMIN_LAYER2_PASS = '967046';

const FIRESTORE_COLLECTION = 'class8hub';
const FIRESTORE_DOC_ID = 'liveData';

// Permanently active default Firebase Cloud Sync config for all Class 8 Hub visitors
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyBwkmoj9Imv58f4e58AdSVJUdUudt8fI-c',
  authDomain: 'class-8-hub.firebaseapp.com',
  projectId: 'class-8-hub',
  storageBucket: 'class-8-hub.firebasestorage.app',
  messagingSenderId: '555280889480',
  appId: '1:555280889480:web:3e97590b3ddc683dfb113d',
  measurementId: 'G-6LQ4WY5YTL',
};

const IMAGE_FILES = {
  amar: './images/pixar_amar_ansari_1796349835278.jpg',
  ananya: './images/pixar_ananya_tiwari_1796349838639.jpg',
  saket: './images/pixar_saket_mani_1796349835500.jpg',
  krishna: './images/pixar_krishna_mohan.jpg',
  nur: './images/pixar_nur_mohammed.jpg',
  shivanand: './images/pixar_shivanand.jpg',
  ansh: './images/pixar_ansh_chaudhary.jpg',
  riya: './images/pixar_riya_chauhan.jpg',
  sonali: './images/pixar_sonali_verma.jpg',
  rishiwarSir: './images/pixar_rishiwar_sir.jpg',
  chandraSir: './images/pixar_chandra_sir.jpg',
  adityaFounder: './images/pixar_aditya_founder.jpg',
};

const FOUNDER_PROFILE = {
  name: 'Aditya Patel ✔️',
  rawName: 'Aditya Patel',
  subtitle: 'Founder & Lead Creator • Studio By Aditya',
  title: 'Class 8 Ka Tech King 💻👑',
  bio: "Code likhna aur dosti nibhana dono inhi ke haath mein hai — 'Kaand chahe koi bhi kare, Class 8 Hub main hi banata hoon! 😎🔥'",
  vipId: 'C8H-00-2026',
  bgColor: '#0D2154',
};

// Legacy dummy/fake names to automatically purge from any old localStorage or Firestore cache
const FAKE_CLASSMATE_NAMES = new Set([
  'aarav verma',
  'priya mishra',
  'rohan yadav',
  'sneha gupta',
  'vikram singh',
  'kavya sharma',
  'harshvardhan dubey',
  'nandini rai',
  'ayush maurya',
  'shreya srivastava',
  'karan chauhan',
  'ishita pandey',
  'devansh shukla',
  'riya tripathi',
  'prashant patel',
  'tanvi jaiswal',
]);

// Legacy default titles & previous short names so existing localStorage & Firestore caches auto-upgrade once
const LEGACY_DEFAULT_TITLES = new Set([
  'Top 3 Silent Topper 🏆',
  'Creative Genius & Neat Notes Queen ✨',
  'Class Comedy King & Mastermind 😄',
  'Maths Wizard & Puzzle Solver 🧠',
  'Ultimate Laughter & Energy Star ⚡',
  'Coolest Tallest Chill Guy 😎',
  'Backbench Fun Boss & Sports Pro 🔥',
  'Sweetest Smile & Kind Heart 🌸',
  'Sunshine Girl & Quiz Champion ☀️',
]);

const LEGACY_SHORT_NAMES = new Set([
  'shivanand',
  'krishna mohan',
  'nur mohammed',
  'nur mohammad',
  'noor mohammed',
  'saket mani pande',
]);

const DEFAULT_STUDENTS = [
  {
    id: 'st-amar',
    name: 'Amar Ansari',
    gender: 'boy',
    funnyTitle: '"Bhai Kuch Nahi Padha" Scam ka CEO 🤫🏆',
    description:
      "Exam hall ke bahar aise rota hai jaise kal hi school mein admission liya ho, aur result ke din Top 3 mein aakar bolta hai — 'Arre yaar, tukka lag gaya!'",
    avatarImage: IMAGE_FILES.amar,
    avatarCrop: 'zoomTop',
    bgColor: '#BAE6FD',
    birthday: '',
  },
  {
    id: 'st-saket',
    name: 'Saket Mani Pandey',
    gender: 'boy',
    funnyTitle: 'Shuddh Shakahari Chehra, Khatarnak Khiladi 😇💣',
    description:
      "Chehra itna masoom ki koi bhi ₹10 udhaar de de aur bhool jaye, par andar se poora 'Mirzapur' ka mastermind! Kaand karke sabse pehle masoom shakal bana kar line mein khada ho jaata hai!",
    avatarImage: IMAGE_FILES.saket,
    avatarCrop: 'single',
    bgColor: '#A7F3D0',
    birthday: '02-01',
  },
  {
    id: 'st-ananya',
    name: 'Ananya Tiwari',
    gender: 'girl',
    funnyTitle: 'Google Ki Chhoti Behen 🧠👑',
    description:
      'Inke dimag mein Wi-Fi nahi seedha 5G chalta hai — teacher ko bhi darr lagta hai ki kahin yeh unse hi mushkil sawal na pooch lein!',
    avatarImage: IMAGE_FILES.ananya,
    avatarCrop: 'single',
    bgColor: '#DDD6FE',
    birthday: '',
  },
  {
    id: 'st-shivanand',
    name: 'Shivanand Gosai',
    gender: 'boy',
    funnyTitle: 'Class Ka Burj Khalifa & Sports King 🗼🏃‍♂️',
    description:
      'Padhai-likhai se inka door-door tak koi rishta nahi hai, par ground par utarte hi yeh Cheetah ban jaate hain — aur height itni ki ceiling fan bhi inse pooch kar chalta hai!',
    avatarImage: IMAGE_FILES.shivanand,
    avatarCrop: 'single',
    bgColor: '#99F6E4',
    birthday: '',
  },
  {
    id: 'st-ansh',
    name: 'Ansh Chaudhary',
    gender: 'boy',
    funnyTitle: 'Class Ka "Moosa Bhai" & Dictionary Master 🐭🤣',
    description:
      "Game mein 'Rabbit' ko seedha 'Moosa (Chuha)' bata kar inhone Angrezi ki nayi kitaab likh di — tabse poori class mein inka ek hi naam chalta hai: Moosa Bhai!",
    avatarImage: IMAGE_FILES.ansh,
    avatarCrop: 'single',
    bgColor: '#A5F3FC',
    birthday: '',
  },
  {
    id: 'st-krishna',
    name: 'Krishna Mohan Singh',
    gender: 'boy',
    funnyTitle: 'BrahMos Missile & Gita Gyaan King 🚀📖',
    description:
      'Padhai-likhai kam, par Bhagavad Gita ka gyaan aur BrahMos-Agni missiles ka poora control room inhi ke dimag mein chalta hai!',
    avatarImage: IMAGE_FILES.krishna,
    avatarCrop: 'single',
    bgColor: '#C7D2FE',
    birthday: '',
  },
  {
    id: 'st-nur',
    name: 'Noor Mohammad',
    gender: 'boy',
    funnyTitle: 'Mughal Empire Ka CEO & 10th Tension King 👑😱',
    description:
      "Babar, Humayun, Akbar ki poori history inhe aise yaad hai jaise khud unke darbar mein rahe hon, par 10th board ka naam sunte hi rona shuru — 'Aditya bhai tum toh pass ho jaoge, mera kya hoga?!'",
    avatarImage: IMAGE_FILES.nur,
    avatarCrop: 'single',
    bgColor: '#FED7AA',
    birthday: '',
  },
  {
    id: 'st-riya',
    name: 'Riya Chauhan',
    gender: 'girl',
    funnyTitle: 'Girls Gang Ki Captain & Brain Box 👩‍✈️🧠',
    description:
      'Padhai mein full intelligent aur girls team ki permanent captain — inki permission ke bina class mein girls side ka ek patta bhi nahi hilta!',
    avatarImage: IMAGE_FILES.riya,
    avatarCrop: 'single',
    bgColor: '#FBCFE8',
    birthday: '',
  },
  {
    id: 'st-sonali',
    name: 'Sonali Verma',
    gender: 'girl',
    funnyTitle: '2-3 Number Wali "Almost Topper" 🎯😅',
    description:
      'Padhai mein poori jaan laga deti hain, par har baar 2-3 number se Top 3 ki train chhoot jaati hai — agli baar inka topper banna 100% pakka hai!',
    avatarImage: IMAGE_FILES.sonali,
    avatarCrop: 'single',
    bgColor: '#FDE68A',
    birthday: '',
  },
];

const DEFAULT_QUIZ_QUESTIONS = [
  {
    id: 'q-1',
    category: 'Maths',
    question: 'If 3x + 7 = 28, what is the value of x?',
    options: ['5', '6', '7', '9'],
    correctIndex: 2,
  },
  {
    id: 'q-2',
    category: 'GK',
    question: 'Which planet in our solar system is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    correctIndex: 1,
  },
  {
    id: 'q-3',
    category: 'Maths',
    question: 'What is the square root of 225?',
    options: ['13', '14', '15', '16'],
    correctIndex: 2,
  },
  {
    id: 'q-4',
    category: 'GK',
    question: 'Who is known as the "Missile Man of India"?',
    options: [
      'Dr. A.P.J. Abdul Kalam',
      'Vikram Sarabhai',
      'C.V. Raman',
      'Homi J. Bhabha',
    ],
    correctIndex: 0,
  },
  {
    id: 'q-5',
    category: 'Maths',
    question: 'What is the sum of all interior angles of a quadrilateral?',
    options: ['180°', '270°', '360°', '540°'],
    correctIndex: 2,
  },
  {
    id: 'q-6',
    category: 'GK',
    question: 'Which gas do green plants absorb from the air for photosynthesis?',
    options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Argon'],
    correctIndex: 2,
  },
];

const FAMOUS_TEACHERS = [
  {
    id: 'rishiwar-sir',
    name: 'Rishiwar Gupta Sir',
    role: 'Legendary Classroom Dialogue',
    dialogue: 'Are badtameezon ke badtameez!',
    accent: '#F5C518',
    avatarImage: IMAGE_FILES.rishiwarSir,
    avatarCrop: 'single',
  },
  {
    id: 'chandra-sir',
    name: 'Chandra Sir',
    role: 'Iconic Instant Warning',
    dialogue: 'Kaat daloonga!',
    accent: '#00F5FF',
    avatarImage: IMAGE_FILES.chandraSir,
    avatarCrop: 'single',
  },
];

const MONTH_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

// ==========================================================================
// Helpers: Escaping, Normalization, SVG Avatars, Dates, VIP IDs
// ==========================================================================

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function remapLegacyImagePath(path) {
  if (!path || typeof path !== 'string') return '';
  const trimmed = path.trim();
  // Never allow flat SVG cartoon placeholders from old caches
  if (trimmed.startsWith('data:image/svg')) return '';
  // Reject legacy 2-person split filenames so they auto-upgrade to dedicated individual 1:1 portraits
  if (
    /pixar_(krishna_nur|shivanand_ansh|riya_sonali|teachers)_/i.test(trimmed)
  ) {
    return '';
  }
  if (trimmed.startsWith('data:image/') || trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  const match = trimmed.match(/(pixar_[a-z0-9_]+\.(?:jpg|jpeg|png|webp))$/i);
  if (match) {
    return `./images/${match[1]}`;
  }
  return '';
}

function getDefaultPixarAvatarForGender(gender) {
  if (gender === 'girl') {
    return { avatarImage: IMAGE_FILES.ananya, avatarCrop: 'single', bgColor: '#DDD6FE' };
  }
  return { avatarImage: IMAGE_FILES.amar, avatarCrop: 'zoomTop', bgColor: '#BAE6FD' };
}

function matchDefaultStudent(st) {
  const lower = String(st.name || '').trim().toLowerCase();
  if (lower === 'saket mani pande' || lower === 'saket mani pandey') {
    return DEFAULT_STUDENTS.find((d) => d.id === 'st-saket') || null;
  }
  if (lower === 'shivanand' || lower === 'shivanand gosai') {
    return DEFAULT_STUDENTS.find((d) => d.id === 'st-shivanand') || null;
  }
  if (lower === 'krishna mohan' || lower === 'krishna mohan singh') {
    return DEFAULT_STUDENTS.find((d) => d.id === 'st-krishna') || null;
  }
  if (
    lower === 'nur mohammed' ||
    lower === 'noor mohammad' ||
    lower === 'noor mohammed' ||
    lower === 'nur mohammad'
  ) {
    return DEFAULT_STUDENTS.find((d) => d.id === 'st-nur') || null;
  }
  return (
    DEFAULT_STUDENTS.find(
      (d) => d.id === st.id || d.name.toLowerCase() === lower
    ) || null
  );
}

function getDefaultData() {
  return {
    students: DEFAULT_STUDENTS.map((s) => ({ ...s })),
    quizQuestions: DEFAULT_QUIZ_QUESTIONS.map((q) => ({ ...q, options: [...q.options] })),
    galleryPhotos: [],
    doubts: [],
    flashAlert: null,
    founderPhoto: '',
  };
}

function normalizeClassData(raw) {
  const base = getDefaultData();
  if (!raw || typeof raw !== 'object') return base;

  let students = base.students;
  if (Array.isArray(raw.students) && raw.students.length > 0) {
    const hadFakeBatch = raw.students.some((s) =>
      FAKE_CLASSMATE_NAMES.has(String(s && s.name ? s.name : '').trim().toLowerCase())
    );

    const cleaned = [];
    const seenIds = new Set();
    let anyLegacyUpgraded = false;

    for (let idx = 0; idx < raw.students.length; idx += 1) {
      const st = raw.students[idx];
      if (!st || typeof st !== 'object') continue;
      const rawName = String(st.name || '').trim();
      const lowerName = rawName.toLowerCase();
      if (!rawName || FAKE_CLASSMATE_NAMES.has(lowerName)) continue;
      // Remove stale Aditya Patel student entry if injected alongside fake batch
      if (hadFakeBatch && lowerName === 'aditya patel') continue;

      const fallback = matchDefaultStudent(st);
      const customUploaded = remapLegacyImagePath(st.customPhoto || '');
      const existingMapped = remapLegacyImagePath(st.avatarImage || '');
      const isCustomRealPhoto = Boolean(
        customUploaded || (existingMapped && existingMapped.startsWith('data:image/'))
      );

      let avatarImage = '';
      let avatarCrop = 'single';
      if (isCustomRealPhoto) {
        avatarImage = customUploaded || existingMapped;
        avatarCrop = 'single';
      } else if (fallback) {
        avatarImage = fallback.avatarImage;
        avatarCrop = fallback.avatarCrop;
      } else if (existingMapped) {
        avatarImage = existingMapped;
        avatarCrop = st.avatarCrop || 'single';
      } else {
        const defPixar = getDefaultPixarAvatarForGender(st.gender);
        avatarImage = defPixar.avatarImage;
        avatarCrop = defPixar.avatarCrop;
      }

      const finalId = fallback ? fallback.id : (st.id || `st-${idx + 1}`);
      if (seenIds.has(finalId)) continue;
      seenIds.add(finalId);

      // Keep Saket Mani Pandey canonical spelling & 1 Feb (02-01) birthday; strip Aditya Patel birthday
      let birthday = typeof st.birthday === 'string' ? st.birthday.trim() : '';
      if (lowerName === 'aditya patel') {
        birthday = '';
      } else if (fallback && fallback.id === 'st-saket' && !/^\d{2}-\d{2}$/.test(birthday)) {
        birthday = '02-01';
      }

      const existingTitle = String(st.funnyTitle || st.title || '').trim();
      const shouldUpgradeProfile = Boolean(
        fallback &&
          (LEGACY_DEFAULT_TITLES.has(existingTitle) ||
            LEGACY_SHORT_NAMES.has(lowerName) ||
            !existingTitle)
      );
      if (shouldUpgradeProfile) {
        anyLegacyUpgraded = true;
      }

      cleaned.push({
        id: finalId,
        name: shouldUpgradeProfile
          ? fallback.name
          : (fallback && fallback.id === 'st-saket' ? 'Saket Mani Pandey' : rawName),
        gender: shouldUpgradeProfile
          ? fallback.gender
          : (st.gender === 'girl' ? 'girl' : (fallback ? fallback.gender : 'boy')),
        funnyTitle: shouldUpgradeProfile
          ? fallback.funnyTitle
          : String(existingTitle || (fallback ? fallback.funnyTitle : 'Class 8 Star ✨')),
        description: shouldUpgradeProfile
          ? fallback.description
          : String(st.description || st.bio || (fallback ? fallback.description : 'Proud member of Class 8 Hub!')),
        avatarImage,
        avatarCrop,
        bgColor: st.bgColor || (fallback ? fallback.bgColor : (st.gender === 'girl' ? '#FBCFE8' : '#BAE6FD')),
        birthday,
      });
    }

    // If stale fake batch or legacy default profiles were upgraded, keep exact canonical order for the 9 stars
    if (hadFakeBatch || anyLegacyUpgraded) {
      const byId = new Map(cleaned.map((s) => [s.id, s]));
      const ordered = DEFAULT_STUDENTS.map((def) => byId.get(def.id) || { ...def });
      const defaultIds = new Set(DEFAULT_STUDENTS.map((d) => d.id));
      for (const extra of cleaned) {
        if (!defaultIds.has(extra.id)) {
          ordered.push(extra);
        }
      }
      students = ordered;
    } else if (cleaned.length > 0) {
      students = cleaned;
    }
  }

  const quizQuestions = Array.isArray(raw.quizQuestions) && raw.quizQuestions.length > 0
    ? raw.quizQuestions.map((q, idx) => ({
        id: q.id || `q-${idx + 1}`,
        category: q.category === 'GK' ? 'GK' : 'Maths',
        question: String(q.question || ''),
        options: Array.isArray(q.options) && q.options.length === 4 ? q.options.map(String) : ['A', 'B', 'C', 'D'],
        correctIndex: Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < 4 ? q.correctIndex : 0,
      }))
    : base.quizQuestions;

  const galleryPhotos = Array.isArray(raw.galleryPhotos)
    ? raw.galleryPhotos.filter((p) => p && p.imageData).map((p, idx) => ({
        id: p.id || `gal-${idx + 1}`,
        imageData: String(p.imageData),
        caption: String(p.caption || 'Class 8 Memory 📸'),
        createdAt: p.createdAt || new Date().toISOString(),
      }))
    : [];

  const doubts = Array.isArray(raw.doubts)
    ? raw.doubts.map((d, idx) => ({
        id: d.id || `dbt-${idx + 1}`,
        studentName: String(d.studentName || 'Student'),
        subject: String(d.subject || 'General'),
        message: String(d.message || d.doubt || ''),
        timestamp: d.timestamp || d.createdAt || new Date().toISOString(),
        resolved: Boolean(d.resolved),
      }))
    : [];

  let flashAlert = null;
  if (raw.flashAlert && typeof raw.flashAlert === 'object' && String(raw.flashAlert.message || '').trim()) {
    flashAlert = {
      message: String(raw.flashAlert.message).trim(),
      updatedAt: raw.flashAlert.updatedAt || new Date().toISOString(),
    };
  } else if (typeof raw.flashAlert === 'string' && raw.flashAlert.trim()) {
    flashAlert = {
      message: raw.flashAlert.trim(),
      updatedAt: new Date().toISOString(),
    };
  }

  const rawFounderPhoto = typeof raw.founderPhoto === 'string' ? raw.founderPhoto.trim() : '';
  const founderPhoto =
    rawFounderPhoto.startsWith('data:image/') ||
    rawFounderPhoto.startsWith('https://') ||
    rawFounderPhoto.startsWith('http://')
      ? rawFounderPhoto
      : '';

  return { students, quizQuestions, galleryPhotos, doubts, flashAlert, founderPhoto };
}

function getFounderPhotoSrc() {
  return (state.data && state.data.founderPhoto) || IMAGE_FILES.adityaFounder;
}

function getFounderVipCardData() {
  return {
    name: FOUNDER_PROFILE.name,
    funnyTitle: FOUNDER_PROFILE.title,
    bio: FOUNDER_PROFILE.bio,
    bgColor: FOUNDER_PROFILE.bgColor,
    avatarSrc: getFounderPhotoSrc(),
    avatarCrop: 'single',
    vipId: FOUNDER_PROFILE.vipId,
  };
}

function getStudentAvatarSrc(student) {
  if (student && student.avatarImage) {
    const mapped = remapLegacyImagePath(student.avatarImage);
    if (mapped) return mapped;
  }
  return getDefaultPixarAvatarForGender(student ? student.gender : 'boy').avatarImage;
}

function getStudentAvatarCrop(student) {
  if (student && student.avatarImage) {
    const mapped = remapLegacyImagePath(student.avatarImage);
    if (mapped) return student.avatarCrop || 'single';
  }
  return getDefaultPixarAvatarForGender(student ? student.gender : 'boy').avatarCrop;
}

function formatMonthDayLabel(mmdd) {
  if (!mmdd || !/^\d{2}-\d{2}$/.test(mmdd)) return '';
  const [mStr, dStr] = mmdd.split('-');
  const m = parseInt(mStr, 10);
  const d = parseInt(dStr, 10);
  if (m < 1 || m > 12 || d < 1 || d > 31) return '';
  return `${d} ${MONTH_SHORT[m - 1]}`;
}

function getTodayMMDD() {
  const now = new Date();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${m}-${d}`;
}

function getBirthdayStatus(students) {
  const todayStr = getTodayMMDD();
  const withBirthdays = (students || []).filter(
    (s) =>
      /^\d{2}-\d{2}$/.test(s.birthday || '') &&
      String(s.name || '').trim().toLowerCase() !== 'aditya patel'
  );
  const todayMatches = withBirthdays.filter((s) => s.birthday === todayStr);

  if (todayMatches.length > 0) {
    return {
      isToday: true,
      todayStudents: todayMatches,
      upcomingStudent: null,
    };
  }

  if (withBirthdays.length === 0) {
    return {
      isToday: false,
      todayStudents: [],
      upcomingStudent: { name: 'Saket Mani Pandey', birthday: '02-01' },
    };
  }

  const now = new Date();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let best = null;
  let bestDays = Infinity;

  for (const st of withBirthdays) {
    const [mStr, dStr] = st.birthday.split('-');
    const m = parseInt(mStr, 10) - 1;
    const d = parseInt(dStr, 10);
    let candidate = new Date(now.getFullYear(), m, d);
    if (candidate < todayMid) {
      candidate = new Date(now.getFullYear() + 1, m, d);
    }
    const diff = Math.round((candidate.getTime() - todayMid.getTime()) / 86400000);
    if (diff < bestDays) {
      bestDays = diff;
      best = st;
    }
  }

  return {
    isToday: false,
    todayStudents: [],
    upcomingStudent: best || { name: 'Saket Mani Pandey', birthday: '02-01' },
  };
}

function computeVipIdNumber(name, index = 0) {
  const clean = String(name || 'Class 8 Star').trim().toLowerCase();
  let hash = 1337;
  for (let i = 0; i < clean.length; i += 1) {
    hash = (hash * 37 + clean.charCodeAt(i)) % 9000;
  }
  const suffix = String(1000 + hash).slice(0, 4);
  const slot = String((index % 99) + 1).padStart(2, '0');
  return `C8H-${slot}-${suffix}`;
}

function buildBarcodePattern(code) {
  const widths = [];
  for (let i = 0; i < code.length; i += 1) {
    const c = code.charCodeAt(i);
    widths.push((c % 3) + 1);
    widths.push(((c >> 2) % 2) + 1);
    widths.push(((c >> 4) % 3) + 1);
  }
  return widths.slice(0, 28);
}

function compressImageFile(file, maxSize = 900, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

// ==========================================================================
// Built-in Canvas Confetti Engine + Web Audio API + SpeechSynthesis
// ==========================================================================

const confettiParticles = [];
let confettiAnimId = null;
let confettiResizeBound = false;
const MAX_CONFETTI_PARTICLES = 340;

function pushParticle(p) {
  if (confettiParticles.length >= MAX_CONFETTI_PARTICLES) {
    confettiParticles.shift();
  }
  confettiParticles.push(p);
}

function drawStarShape(ctx, outerR, innerR, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const ang = (Math.PI / points) * i - Math.PI / 2;
    const x = Math.cos(ang) * r;
    const y = Math.sin(ang) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function ensureConfettiLoop() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  if (!confettiResizeBound) {
    confettiResizeBound = true;
    window.addEventListener('resize', resize, { passive: true });
  }
  if (confettiAnimId !== null) return;
  resize();

  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = confettiParticles.length - 1; i >= 0; i -= 1) {
      const p = confettiParticles[i];
      p.prevX = p.x;
      p.prevY = p.y;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= p.drag || 0.988;
      p.vy *= p.dragY || 0.996;
      p.rot += p.vRot;
      p.phase += 0.14;
      p.life -= 1;

      if (p.life <= 0 || p.y > canvas.height + 60) {
        confettiParticles.splice(i, 1);
        continue;
      }

      const fadeAlpha = Math.max(0, Math.min(1, p.life / (p.fadeOut || 36)));
      ctx.save();
      ctx.globalAlpha = p.twinkle ? fadeAlpha * (0.45 + 0.55 * Math.abs(Math.sin(p.phase))) : fadeAlpha;

      if (p.kind === 'firework') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.w;
        ctx.lineCap = 'round';
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(p.prevX, p.prevY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      } else if (p.kind === 'star') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        drawStarShape(ctx, p.w, p.w * 0.44, 5);
      } else if (p.kind === 'glitter') {
        ctx.translate(p.x, p.y);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(0, 0, p.w * 0.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'ribbon') {
        ctx.translate(p.x + Math.sin(p.phase) * 3, p.y);
        ctx.rotate(p.rot);
        const flutter = Math.max(0.25, Math.abs(Math.cos(p.phase)));
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, (-p.h * flutter) / 2, p.w, p.h * flutter);
      } else {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    }

    if (confettiParticles.length > 0) {
      confettiAnimId = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiAnimId = null;
    }
  };

  confettiAnimId = requestAnimationFrame(tick);
}

function spawnConfettiBurst(originXRatio, originYRatio, angleDeg, spreadDeg, count = 48, powerScale = 1) {
  const colors = ['#F5C518', '#00F5FF', '#F43F5E', '#A855F7', '#10B981', '#FDE047', '#38BDF8', '#FB7185'];
  const w = window.innerWidth;
  const h = window.innerHeight;
  const ox = w * originXRatio;
  const oy = h * originYRatio;
  const heightBoost = Math.max(0.88, Math.min(1.38, h / 760)) * powerScale;

  for (let i = 0; i < count; i += 1) {
    const angle = ((angleDeg + (Math.random() - 0.5) * spreadDeg) * Math.PI) / 180;
    const speed = (8.5 + Math.random() * 13) * heightBoost;
    const roll = Math.random();
    let kind = 'confetti';
    let pw = 7 + Math.random() * 6;
    let ph = 4 + Math.random() * 5;
    let gravity = 0.25 + Math.random() * 0.1;
    let twinkle = false;

    if (roll < 0.28) {
      kind = 'ribbon';
      pw = 13 + Math.random() * 9;
      ph = 4 + Math.random() * 3.5;
      gravity = 0.2 + Math.random() * 0.08;
    } else if (roll < 0.46) {
      kind = 'star';
      pw = 5.5 + Math.random() * 4;
      ph = pw;
      gravity = 0.22 + Math.random() * 0.08;
    } else if (roll < 0.66) {
      kind = 'glitter';
      pw = 4 + Math.random() * 4;
      ph = pw;
      gravity = 0.16 + Math.random() * 0.08;
      twinkle = true;
    }

    pushParticle({
      kind,
      x: ox,
      y: oy,
      prevX: ox,
      prevY: oy,
      vx: Math.cos(angle) * speed,
      vy: -Math.sin(angle) * speed,
      gravity,
      drag: 0.986,
      dragY: 0.996,
      w: pw,
      h: ph,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
      twinkle,
      color: kind === 'glitter' && Math.random() < 0.6
        ? '#FEF08A'
        : colors[Math.floor(Math.random() * colors.length)],
      life: 92 + Math.floor(Math.random() * 64),
      fadeOut: 34,
    });
  }
  ensureConfettiLoop();
}

function spawnFireworkBurst(xRatio, yRatio, count = 34) {
  const palettes = [
    ['#F5C518', '#FEF08A', '#FDE047', '#FFFFFF'],
    ['#00F5FF', '#38BDF8', '#A855F7', '#FDE047'],
    ['#F43F5E', '#FB7185', '#F5C518', '#FFFFFF'],
    ['#10B981', '#00F5FF', '#FEF08A', '#38BDF8'],
  ];
  const palette = palettes[Math.floor(Math.random() * palettes.length)];
  const ox = window.innerWidth * xRatio;
  const oy = window.innerHeight * yRatio;

  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
    const speed = 3.2 + Math.random() * 6.8;
    pushParticle({
      kind: 'firework',
      x: ox,
      y: oy,
      prevX: ox,
      prevY: oy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 0.09,
      drag: 0.96,
      dragY: 0.96,
      w: 2.4 + Math.random() * 1.6,
      h: 2.4,
      rot: 0,
      vRot: 0,
      phase: Math.random() * Math.PI * 2,
      twinkle: true,
      color: palette[Math.floor(Math.random() * palette.length)],
      life: 38 + Math.floor(Math.random() * 24),
      fadeOut: 22,
    });
  }
  ensureConfettiLoop();
}

function fireDualPartyPoppers() {
  // Powerful simultaneous Dual Side Party Popper Cannons (Bottom-Left + Bottom-Right)
  spawnConfettiBurst(0.02, 0.96, 58, 42, 68, 1.15);
  spawnConfettiBurst(0.98, 0.96, 122, 42, 68, 1.15);

  // Secondary high-arcing ribbon & golden glitter volley
  setTimeout(() => {
    spawnConfettiBurst(0.04, 0.9, 54, 46, 48, 1.05);
    spawnConfettiBurst(0.96, 0.9, 126, 46, 48, 1.05);
  }, 220);

  // Background Skyrocket Radial Firework Bursts
  setTimeout(() => spawnFireworkBurst(0.22, 0.24, 34), 120);
  setTimeout(() => spawnFireworkBurst(0.78, 0.22, 34), 280);
  setTimeout(() => spawnFireworkBurst(0.5, 0.16, 40), 480);
  setTimeout(() => spawnFireworkBurst(0.32, 0.34, 28), 700);
}

function fireQuickCelebration() {
  spawnConfettiBurst(0.5, 0.72, 90, 95, 52, 0.95);
}

function triggerPartyVibration() {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([80, 40, 120]);
    }
  } catch {
    // Vibration optional on unsupported devices
  }
}

let sharedAudioCtx = null;

function getAudioCtx() {
  if (sharedAudioCtx) return sharedAudioCtx;
  const AudioCtor = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
  if (!AudioCtor) return null;
  sharedAudioCtx = new AudioCtor();
  return sharedAudioCtx;
}

function playPopSound() {
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(980, ctx.currentTime + 0.11);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch {
    // Audio playback optional
  }
}

function playMegaCelebrationSound() {
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;

    // 1. Crisp Party Popper "POP!" thump + filtered burst
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = 'sine';
    popOsc.frequency.setValueAtTime(190, now);
    popOsc.frequency.exponentialRampToValueAtTime(48, now + 0.09);
    popGain.gain.setValueAtTime(0.32, now);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    popOsc.connect(popGain);
    popGain.connect(ctx.destination);
    popOsc.start(now);
    popOsc.stop(now + 0.12);

    const bufferSize = Math.floor(ctx.sampleRate * 0.08);
    const noiseBuf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.24, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.09);

    // 2. Joyful Celebratory Sparkle Chime Arpeggio (C5 -> E5 -> G5 -> C6)
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const start = now + 0.06 + idx * 0.075;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === notes.length - 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.15, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  } catch {
    // Audio playback optional
  }
}

function playWrongSound() {
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(240, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.2);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.23);
  } catch {
    // Audio playback optional
  }
}

function playDialogueSpeech(text) {
  try {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang && v.lang.toLowerCase().includes('hi-in')) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().includes('en-in')) ||
      voices[0];
    if (preferred) utter.voice = preferred;
    utter.lang = preferred && preferred.lang ? preferred.lang : 'hi-IN';
    utter.rate = 0.96;
    utter.pitch = 0.92;
    window.speechSynthesis.speak(utter);
  } catch {
    // Speech optional
  }
}

// ==========================================================================
// HTML5 Canvas Royal Navy Blue & Gold Luxury VIP Digital ID Card Exporter
// ==========================================================================

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapCanvasLines(ctx, text, maxWidth, maxLines = 2) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines = [];
  let current = words[0];

  for (let i = 1; i < words.length; i += 1) {
    const test = `${current} ${words[i]}`;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      lines.push(current);
      current = words[i];
      if (lines.length === maxLines - 1) {
        const rest = [current, ...words.slice(i + 1)].join(' ');
        let trimmed = rest;
        while (ctx.measureText(`${trimmed}…`).width > maxWidth && trimmed.length > 4) {
          trimmed = trimmed.slice(0, -1).trim();
        }
        lines.push(trimmed === rest ? rest : `${trimmed}…`);
        return lines;
      }
    }
  }
  lines.push(current);
  return lines.slice(0, maxLines);
}

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not load image'));
    img.src = src;
  });
}

async function downloadVipIdCardPng(card) {
  const W = 1080;
  const H = 1420;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Outer Royal Backdrop
  ctx.fillStyle = '#050B1C';
  ctx.fillRect(0, 0, W, H);

  // Outer Metallic Gold & Cyan Frame
  const outerGrad = ctx.createLinearGradient(0, 0, W, H);
  outerGrad.addColorStop(0, '#92400E');
  outerGrad.addColorStop(0.24, '#F5C518');
  outerGrad.addColorStop(0.52, '#FEF08A');
  outerGrad.addColorStop(0.78, '#D97706');
  outerGrad.addColorStop(1, '#00F5FF');

  drawRoundedRectPath(ctx, 28, 28, W - 56, H - 56, 54);
  ctx.fillStyle = outerGrad;
  ctx.fill();

  // Inner Royal Navy Blue Gradient Card
  const innerGrad = ctx.createLinearGradient(0, 42, W, H - 42);
  innerGrad.addColorStop(0, '#071436');
  innerGrad.addColorStop(0.45, '#0D2154');
  innerGrad.addColorStop(1, '#06102A');

  ctx.save();
  drawRoundedRectPath(ctx, 40, 40, W - 80, H - 80, 44);
  ctx.fillStyle = innerGrad;
  ctx.fill();
  ctx.clip();

  // Ambient Radial Gold & Cyan Glows
  const glowA = ctx.createRadialGradient(220, 260, 10, 220, 260, 420);
  glowA.addColorStop(0, 'rgba(245, 197, 24, 0.22)');
  glowA.addColorStop(1, 'rgba(245, 197, 24, 0)');
  ctx.fillStyle = glowA;
  ctx.fillRect(40, 40, W - 80, H - 80);

  const glowB = ctx.createRadialGradient(860, 980, 10, 860, 980, 460);
  glowB.addColorStop(0, 'rgba(0, 245, 255, 0.18)');
  glowB.addColorStop(1, 'rgba(0, 245, 255, 0)');
  ctx.fillStyle = glowB;
  ctx.fillRect(40, 40, W - 80, H - 80);

  // Subtle Hexagonal Tech Mesh
  ctx.strokeStyle = 'rgba(245, 197, 24, 0.12)';
  ctx.lineWidth = 1.5;
  const hexR = 44;
  const dx = hexR * 1.5;
  const dy = hexR * Math.sqrt(3);
  for (let col = 0; col < 18; col += 1) {
    for (let row = 0; row < 20; row += 1) {
      const cx = 40 + col * dx;
      const cy = 40 + row * dy + (col % 2 === 0 ? 0 : dy / 2);
      ctx.beginPath();
      for (let s = 0; s < 6; s += 1) {
        const ang = (Math.PI / 3) * s;
        const px = cx + hexR * Math.cos(ang);
        const py = cy + hexR * Math.sin(ang);
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }

  // Top Header Strip
  ctx.fillStyle = 'rgba(4, 11, 30, 0.72)';
  ctx.fillRect(40, 40, W - 80, 152);
  ctx.fillStyle = 'rgba(245, 197, 24, 0.5)';
  ctx.fillRect(40, 192, W - 80, 3);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#F5C518';
  ctx.font = '800 38px "Fredoka", sans-serif';
  ctx.fillText('👑 CLASS 8 HUB', 92, 112);

  ctx.fillStyle = '#93C5FD';
  ctx.font = '700 22px "JetBrains Mono", monospace';
  ctx.fillText('OFFICIAL ROYAL VIP ACCESS CARD', 96, 154);

  // Golden EMV Chip
  const chipX = W - 210;
  const chipY = 78;
  const chipGrad = ctx.createLinearGradient(chipX, chipY, chipX + 116, chipY + 82);
  chipGrad.addColorStop(0, '#FEF08A');
  chipGrad.addColorStop(0.5, '#F59E0B');
  chipGrad.addColorStop(1, '#B45309');
  drawRoundedRectPath(ctx, chipX, chipY, 116, 82, 16);
  ctx.fillStyle = chipGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(120, 53, 15, 0.72)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeRect(chipX + 26, chipY + 18, 64, 46);
  ctx.beginPath();
  ctx.moveTo(chipX, chipY + 41);
  ctx.lineTo(chipX + 26, chipY + 41);
  ctx.moveTo(chipX + 90, chipY + 41);
  ctx.lineTo(chipX + 116, chipY + 41);
  ctx.stroke();

  // Golden Geometric Corner Frames
  ctx.strokeStyle = '#F5C518';
  ctx.lineWidth = 5;
  const cf = 52;
  const m = 66;
  // TL
  ctx.beginPath();
  ctx.moveTo(m, m + cf);
  ctx.lineTo(m, m);
  ctx.lineTo(m + cf, m);
  ctx.stroke();
  // TR
  ctx.beginPath();
  ctx.moveTo(W - m - cf, m);
  ctx.lineTo(W - m, m);
  ctx.lineTo(W - m, m + cf);
  ctx.stroke();
  // BL
  ctx.beginPath();
  ctx.moveTo(m, H - m - cf);
  ctx.lineTo(m, H - m);
  ctx.lineTo(m + cf, H - m);
  ctx.stroke();
  // BR
  ctx.beginPath();
  ctx.moveTo(W - m - cf, H - m);
  ctx.lineTo(W - m, H - m);
  ctx.lineTo(W - m, H - m - cf);
  ctx.stroke();

  // Avatar Circle with Glowing Gold & Purple Ring
  const avX = W / 2;
  const avY = 420;
  const avR = 164;

  const ringGrad = ctx.createLinearGradient(avX - avR, avY - avR, avX + avR, avY + avR);
  ringGrad.addColorStop(0, '#FEF08A');
  ringGrad.addColorStop(0.5, '#F5C518');
  ringGrad.addColorStop(1, '#A855F7');

  ctx.save();
  ctx.shadowColor = 'rgba(245, 197, 24, 0.55)';
  ctx.shadowBlur = 38;
  ctx.beginPath();
  ctx.arc(avX, avY, avR + 14, 0, Math.PI * 2);
  ctx.fillStyle = ringGrad;
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.arc(avX, avY, avR + 5, 0, Math.PI * 2);
  ctx.fillStyle = '#0A173B';
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(avX, avY, avR, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = card.bgColor || '#BAE6FD';
  ctx.fillRect(avX - avR, avY - avR, avR * 2, avR * 2);

  try {
    const img = await loadImageElement(card.avatarSrc);
    const crop = card.avatarCrop || 'single';
    const dSize = avR * 2;
    if (crop === 'left') {
      const halfW = img.width * 0.49;
      const side = Math.min(halfW, img.height);
      const sx = (halfW - side) / 2;
      const sy = Math.max(0, (img.height - side) * 0.14);
      ctx.drawImage(img, sx, sy, side, side, avX - avR, avY - avR, dSize, dSize);
    } else if (crop === 'right') {
      const halfW = img.width * 0.49;
      const side = Math.min(halfW, img.height);
      const sx = img.width * 0.51 + (halfW - side) / 2;
      const sy = Math.max(0, (img.height - side) * 0.14);
      ctx.drawImage(img, sx, sy, side, side, avX - avR, avY - avR, dSize, dSize);
    } else if (crop === 'zoomTop') {
      const minSide = Math.min(img.width, img.height) * 0.72;
      const sx = (img.width - minSide) / 2;
      const sy = img.height * 0.03;
      ctx.drawImage(img, sx, sy, minSide, minSide, avX - avR, avY - avR, dSize, dSize);
    } else {
      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = Math.max(0, (img.height - minSide) * 0.18);
      ctx.drawImage(img, sx, sy, minSide, minSide, avX - avR, avY - avR, dSize, dSize);
    }
  } catch {
    // Fallback initials
    ctx.fillStyle = '#0D2154';
    ctx.font = '800 120px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText((card.name || 'C8').slice(0, 2).toUpperCase(), avX, avY + 42);
  }
  ctx.restore();

  // Verified Badge
  ctx.textAlign = 'center';
  drawRoundedRectPath(ctx, W / 2 - 245, 620, 490, 58, 29);
  ctx.fillStyle = 'rgba(245, 197, 24, 0.22)';
  ctx.fill();
  ctx.strokeStyle = '#FDE047';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#FEF08A';
  ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('✅ Verified Class 8 Member', W / 2, 659);

  // Student Name
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 68px "Fredoka", sans-serif';
  ctx.fillText(card.name || 'Class 8 Star', W / 2, 760, W - 180);

  // Funny Title Pill
  ctx.font = '700 30px "Fredoka", sans-serif';
  const titleText = card.funnyTitle || 'Class 8 Legend ⭐';
  const pillW = Math.min(W - 180, Math.max(380, ctx.measureText(titleText).width + 80));
  drawRoundedRectPath(ctx, W / 2 - pillW / 2, 796, pillW, 66, 33);
  const pillGrad = ctx.createLinearGradient(W / 2 - pillW / 2, 796, W / 2 + pillW / 2, 862);
  pillGrad.addColorStop(0, 'rgba(168, 85, 247, 0.42)');
  pillGrad.addColorStop(0.5, 'rgba(37, 99, 235, 0.45)');
  pillGrad.addColorStop(1, 'rgba(245, 197, 24, 0.36)');
  ctx.fillStyle = pillGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.78)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#FEF08A';
  ctx.fillText(titleText, W / 2, 839, pillW - 36);

  // Bio Box (supports full funny classmate descriptions cleanly inside the Royal Gold box)
  drawRoundedRectPath(ctx, 102, 894, W - 204, 136, 26);
  ctx.fillStyle = 'rgba(4, 11, 30, 0.72)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 197, 24, 0.36)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const bioText = card.bio || 'Proud Class 8 Hub member ready to shine every single day!';
  const isLongBio = bioText.length > 105;
  const bioFontSize = isLongBio ? 21 : 26;
  const bioLineHeight = isLongBio ? 27 : 38;
  ctx.fillStyle = '#E2E8F0';
  ctx.font = `600 ${bioFontSize}px "Plus Jakarta Sans", sans-serif`;
  const bioLines = wrapCanvasLines(ctx, bioText, W - 248, isLongBio ? 4 : 3);
  const totalBioH = bioLines.length * bioLineHeight;
  const bioStartY = 894 + (136 - totalBioH) / 2 + bioFontSize * 0.82;
  bioLines.forEach((line, i) => {
    ctx.fillText(line, W / 2, bioStartY + i * bioLineHeight);
  });

  // Barcode & Unique VIP ID Box
  drawRoundedRectPath(ctx, 102, 1054, W - 204, 152, 26);
  ctx.fillStyle = 'rgba(4, 10, 28, 0.86)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 197, 24, 0.56)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#93C5FD';
  ctx.font = '700 22px "JetBrains Mono", monospace';
  ctx.fillText('UNIQUE VIP ID NUMBER', 142, 1110);

  ctx.fillStyle = '#00F5FF';
  ctx.font = '800 42px "JetBrains Mono", monospace';
  ctx.fillText(card.vipId, 142, 1166);

  // Vector Barcode Bars
  const bars = buildBarcodePattern(card.vipId);
  let bx = W - 144 - bars.reduce((sum, bw) => sum + bw * 4 + 4, 0);
  bars.forEach((bw, idx) => {
    ctx.fillStyle = idx % 4 === 0 ? '#F5C518' : '#F8FAFC';
    ctx.fillRect(bx, 1086, bw * 4, 88);
    bx += bw * 4 + 4;
  });

  // Bottom Creator Credit Strip + Compact Official Stamp
  ctx.fillStyle = 'rgba(4, 10, 26, 0.94)';
  ctx.fillRect(40, H - 160, W - 80, 120);
  ctx.fillStyle = 'rgba(245, 197, 24, 0.45)';
  ctx.fillRect(40, H - 160, W - 80, 2.5);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#FDE047';
  ctx.font = '800 28px "Fredoka", sans-serif';
  ctx.fillText('👑 Aditya Patel • Head of the Website ⚡ | Class 8 Hub', W / 2, H - 110);

  // Official Stamp Pill: "⚡ Designed by Aditya Patel"
  const stampText = '⚡ Designed by Aditya Patel';
  ctx.font = '700 21px "JetBrains Mono", monospace';
  const stampW = Math.max(360, ctx.measureText(stampText).width + 52);
  drawRoundedRectPath(ctx, W / 2 - stampW / 2, H - 90, stampW, 38, 19);
  ctx.fillStyle = 'rgba(0, 245, 255, 0.12)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(0, 245, 255, 0.6)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#00F5FF';
  ctx.fillText(stampText, W / 2, H - 64);

  ctx.restore();

  // Trigger Download
  const slug = String(card.name || 'class8-vip')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = `Class8-VIP-${slug || 'member'}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

// ==========================================================================
// Dynamic Firebase Firestore Cloud Sync (Pure Browser CDN ESM + localStorage)
// ==========================================================================

const firebaseState = {
  connected: false,
  connecting: true,
  statusText: 'Connecting Cloud...',
  lastError: '',
  config: DEFAULT_FIREBASE_CONFIG,
  db: null,
  fsMod: null,
  unsubscribe: null,
  pendingPush: false,
};

function sanitizeForFirestore(data) {
  return JSON.parse(JSON.stringify(data));
}

function withTimeout(promise, ms, label) {
  let timer = null;
  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error(`${label} timed out after ${Math.round(ms / 1000)}s`));
    }, ms);
  });
  return Promise.race([promise, timeoutPromise]).finally(() => {
    if (timer) clearTimeout(timer);
  });
}

function formatFirebaseError(err, step = 'Firestore sync') {
  const code = err && typeof err === 'object' && 'code' in err && err.code ? String(err.code) : '';
  const rawMsg =
    err instanceof Error
      ? err.message
      : err && typeof err === 'object' && 'message' in err
        ? String(err.message)
        : String(err || 'Unknown error');
  const cleanMsg = rawMsg.replace(/^FirebaseError:\s*/i, '').trim();
  const shortMsg = cleanMsg.length > 220 ? `${cleanMsg.slice(0, 217)}...` : cleanMsg;
  if (code && !shortMsg.toLowerCase().includes(code.toLowerCase())) {
    return `${step} (${code}): ${shortMsg}`;
  }
  return `${step}: ${shortMsg}`;
}

function refreshFirebaseAdminUi() {
  if (state.view === 'admin' && state.adminStage === 'unlocked') {
    const activeEl = document.activeElement;
    const isTyping =
      activeEl &&
      (activeEl.tagName === 'INPUT' ||
        activeEl.tagName === 'TEXTAREA' ||
        activeEl.tagName === 'SELECT');
    if (!isTyping || state.adminTab === 'firebase') {
      renderCurrentView();
    }
  }
}

function parseFirebaseConfigInput(rawText) {
  const text = String(rawText || '').trim();
  if (!text) return null;
  // Try direct JSON first
  try {
    const parsed = JSON.parse(text);
    if (parsed && parsed.apiKey && parsed.projectId) return parsed;
  } catch {
    // Fall through to JS object literal extraction
  }

  const braceStart = text.indexOf('{');
  const braceEnd = text.lastIndexOf('}');
  if (braceStart === -1 || braceEnd <= braceStart) return null;
  let objStr = text.slice(braceStart, braceEnd + 1);
  // Quote unquoted keys & normalize single quotes
  objStr = objStr
    .replace(/\/\/.*$/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/,\s*}/g, '}')
    .replace(/(['"])?([a-zA-Z0-9_]+)\1\s*:/g, '"$2":')
    .replace(/:\s*'([^']*)'/g, ': "$1"');
  try {
    const parsed = JSON.parse(objStr);
    if (parsed && parsed.apiKey && parsed.projectId) return parsed;
  } catch {
    return null;
  }
  return null;
}

async function connectFirebaseCloud(config, { saveConfig = false, showNotice = false } = {}) {
  const effectiveConfig =
    config && config.apiKey && config.projectId ? config : DEFAULT_FIREBASE_CONFIG;

  firebaseState.connecting = true;
  firebaseState.lastError = '';
  firebaseState.statusText = 'Connecting Cloud...';
  if (showNotice) {
    refreshFirebaseAdminUi();
  }

  let currentStep = 'Firebase init';
  try {
    const appUrl = 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
    const fsUrl = 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
    const appMod = await import(/* @vite-ignore */ appUrl);
    const fsMod = await import(/* @vite-ignore */ fsUrl);

    if (firebaseState.unsubscribe) {
      firebaseState.unsubscribe();
      firebaseState.unsubscribe = null;
    }

    const appName = `class8-hub-${effectiveConfig.projectId}`;
    let existing = appMod.getApps().find((a) => a.name === appName);
    if (
      existing &&
      (!firebaseState.connected ||
        existing.options.apiKey !== effectiveConfig.apiKey ||
        existing.options.projectId !== effectiveConfig.projectId ||
        existing.options.appId !== effectiveConfig.appId)
    ) {
      try {
        if (firebaseState.db && typeof fsMod.terminate === 'function') {
          await fsMod.terminate(firebaseState.db);
        }
      } catch {
        // Ignore terminate errors on stale instances
      }
      firebaseState.db = null;
      await appMod.deleteApp(existing);
      existing = undefined;
    }

    const fbApp = existing || appMod.initializeApp(effectiveConfig, appName);

    // Initialize Firestore with experimentalForceLongPolling: true on the Standard "(default)" database
    let db;
    try {
      db = fsMod.initializeFirestore(fbApp, { experimentalForceLongPolling: true });
    } catch {
      db = fsMod.getFirestore(fbApp);
    }

    const ref = fsMod.doc(db, FIRESTORE_COLLECTION, FIRESTORE_DOC_ID);
    currentStep = 'Firestore read';
    const snap = await withTimeout(fsMod.getDoc(ref), 35000, 'Firestore read');

    if (snap.exists()) {
      const rawCloud = snap.data();
      const cloudData = normalizeClassData(rawCloud);
      const rawStudents = Array.isArray(rawCloud && rawCloud.students) ? rawCloud.students : [];
      const hadDirtyCloud = rawStudents.some((s) => {
        const nm = String(s && s.name ? s.name : '').trim().toLowerCase();
        const ttl = String(s && (s.funnyTitle || s.title) ? (s.funnyTitle || s.title) : '').trim();
        const img = String(s && s.avatarImage ? s.avatarImage : '').trim();
        return (
          FAKE_CLASSMATE_NAMES.has(nm) ||
          LEGACY_SHORT_NAMES.has(nm) ||
          LEGACY_DEFAULT_TITLES.has(ttl) ||
          img.startsWith('data:image/svg') ||
          /pixar_(krishna_nur|shivanand_ansh|riya_sonali)_/i.test(img)
        );
      });

      // If visitor submitted a doubt or edit before Firestore finished connecting, merge it first
      if (firebaseState.pendingPush) {
        const mergedDoubts = [...state.data.doubts];
        for (const cd of cloudData.doubts) {
          if (!mergedDoubts.some((d) => d.id === cd.id)) {
            mergedDoubts.push(cd);
          }
        }
        cloudData.doubts = mergedDoubts;
        if (state.data.founderPhoto && !cloudData.founderPhoto) {
          cloudData.founderPhoto = state.data.founderPhoto;
        }
        firebaseState.pendingPush = false;
        state.data = cloudData;
        saveLocalDataOnly(cloudData);
        currentStep = 'Firestore write';
        await withTimeout(
          fsMod.setDoc(ref, sanitizeForFirestore(cloudData)),
          35000,
          'Firestore write'
        );
      } else {
        state.data = cloudData;
        saveLocalDataOnly(cloudData);
        if (hadDirtyCloud) {
          currentStep = 'Firestore write';
          await withTimeout(
            fsMod.setDoc(ref, sanitizeForFirestore(cloudData)),
            35000,
            'Firestore write'
          );
        }
      }
    } else {
      firebaseState.pendingPush = false;
      currentStep = 'Firestore write';
      await withTimeout(
        fsMod.setDoc(ref, sanitizeForFirestore(state.data)),
        35000,
        'Firestore write'
      );
    }

    firebaseState.connected = true;
    firebaseState.connecting = false;
    firebaseState.lastError = '';
    firebaseState.statusText = 'Live Cloud Synced';
    firebaseState.config = effectiveConfig;
    firebaseState.db = db;
    firebaseState.fsMod = fsMod;

    if (saveConfig) {
      try {
        localStorage.setItem(STORAGE_FIREBASE_KEY, JSON.stringify(effectiveConfig));
      } catch {
        // Ignore quota issues
      }
    }

    let firstSnapshot = true;
    firebaseState.unsubscribe = fsMod.onSnapshot(
      ref,
      (docSnap) => {
        if (!docSnap.exists()) return;
        const incoming = normalizeClassData(docSnap.data());
        const prevSerialized = JSON.stringify(state.data);
        const nextSerialized = JSON.stringify(incoming);
        const changed = prevSerialized !== nextSerialized;

        firebaseState.connected = true;
        firebaseState.connecting = false;
        firebaseState.lastError = '';
        firebaseState.statusText = 'Live Cloud Synced';

        state.data = incoming;
        saveLocalDataOnly(incoming);
        renderTopBanners();

        // Fire Mega Birthday Celebration if synced cloud birthdays match today on initial load
        if (firstSnapshot) {
          firstSnapshot = false;
          const bdayInfo = getBirthdayStatus(state.data.students);
          if (bdayInfo.isToday && !state.autoCelebratedOnLoad) {
            state.autoCelebratedOnLoad = true;
            setTimeout(() => triggerMegaBirthdayCelebration({ showPopup: true, fromAuto: true }), 320);
          }
        }

        // Avoid interrupting active typing inside form inputs while still syncing live views
        const activeEl = document.activeElement;
        const isTypingInForm =
          activeEl &&
          (activeEl.tagName === 'INPUT' ||
            activeEl.tagName === 'TEXTAREA' ||
            activeEl.tagName === 'SELECT');
        if (changed && !isTypingInForm) {
          renderCurrentView();
        }
      },
      (snapErr) => {
        firebaseState.connected = false;
        firebaseState.connecting = false;
        firebaseState.lastError = formatFirebaseError(snapErr, 'Firestore listener error');
        firebaseState.statusText = 'Cloud Sync Error';
        refreshFirebaseAdminUi();
      }
    );

    if (showNotice) {
      showToast('🟢 Live Cloud Synced!');
    }
    renderTopBanners();
    renderCurrentView();
    return true;
  } catch (err) {
    const errMsg = formatFirebaseError(err, currentStep);
    firebaseState.connected = false;
    firebaseState.connecting = false;
    firebaseState.lastError = errMsg;
    firebaseState.statusText = 'Cloud Sync Error';
    if (showNotice) {
      showToast(`⚠️ ${errMsg}`);
    }
    refreshFirebaseAdminUi();
    return false;
  }
}

async function pushStateToFirebase() {
  if (!firebaseState.connected || !firebaseState.db || !firebaseState.fsMod) {
    firebaseState.pendingPush = true;
    return false;
  }
  try {
    const ref = firebaseState.fsMod.doc(firebaseState.db, FIRESTORE_COLLECTION, FIRESTORE_DOC_ID);
    await withTimeout(
      firebaseState.fsMod.setDoc(ref, sanitizeForFirestore(state.data)),
      35000,
      'Firestore write'
    );
    firebaseState.pendingPush = false;
    firebaseState.lastError = '';
    return true;
  } catch (err) {
    firebaseState.lastError = formatFirebaseError(err, 'Firestore write');
    refreshFirebaseAdminUi();
    return false;
  }
}

async function pullStateFromFirebase() {
  if (!firebaseState.connected || !firebaseState.db || !firebaseState.fsMod) return false;
  try {
    const ref = firebaseState.fsMod.doc(firebaseState.db, FIRESTORE_COLLECTION, FIRESTORE_DOC_ID);
    const snap = await withTimeout(firebaseState.fsMod.getDoc(ref), 35000, 'Firestore read');
    if (snap.exists()) {
      state.data = normalizeClassData(snap.data());
      saveLocalDataOnly(state.data);
      firebaseState.lastError = '';
      renderTopBanners();
      renderCurrentView();
      return true;
    }
    firebaseState.lastError = `Firestore read: Document ${FIRESTORE_COLLECTION}/${FIRESTORE_DOC_ID} does not exist yet.`;
    refreshFirebaseAdminUi();
    return false;
  } catch (err) {
    firebaseState.lastError = formatFirebaseError(err, 'Firestore read');
    refreshFirebaseAdminUi();
    return false;
  }
}

function disconnectFirebaseCloud() {
  if (firebaseState.unsubscribe) {
    firebaseState.unsubscribe();
    firebaseState.unsubscribe = null;
  }
  firebaseState.connected = false;
  firebaseState.connecting = false;
  firebaseState.lastError = '';
  firebaseState.statusText = 'Local Browser Mode';
  firebaseState.config = DEFAULT_FIREBASE_CONFIG;
  firebaseState.db = null;
  firebaseState.fsMod = null;
  try {
    localStorage.removeItem(STORAGE_FIREBASE_KEY);
  } catch {
    // Ignore
  }
  showToast('🟡 Switched to Local Browser Mode');
  renderCurrentView();
}

// ==========================================================================
// Application State & Persistence
// ==========================================================================

function loadLocalData() {
  try {
    const raw = localStorage.getItem(STORAGE_DATA_KEY);
    const migrated = localStorage.getItem(STORAGE_MIGRATION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const normalized = normalizeClassData(parsed);
      if (!migrated) {
        // One-time clean restoration: preserve gallery, private doubts & flash alert,
        // and restore exact 9 real Pixar 3D classmates + Saket Mani Pandey (02-01) + clean 6-Q Quiz
        const restored = {
          students: DEFAULT_STUDENTS.map((s) => ({ ...s })),
          quizQuestions: DEFAULT_QUIZ_QUESTIONS.map((q) => ({ ...q, options: [...q.options] })),
          galleryPhotos: normalized.galleryPhotos,
          doubts: normalized.doubts,
          flashAlert: normalized.flashAlert,
          founderPhoto: normalized.founderPhoto,
        };
        saveLocalDataOnly(restored);
        localStorage.setItem(STORAGE_MIGRATION_KEY, 'done');
        return restored;
      }
      if (JSON.stringify(parsed.students || []) !== JSON.stringify(normalized.students)) {
        saveLocalDataOnly(normalized);
      }
      return normalized;
    }
    localStorage.setItem(STORAGE_MIGRATION_KEY, 'done');
  } catch {
    // Ignore malformed localStorage
  }
  return getDefaultData();
}

function saveLocalDataOnly(data) {
  try {
    localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota issues
  }
}

function loadThemePref() {
  try {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'light' || saved === 'false') return false;
  } catch {
    // Ignore
  }
  return true; // Default: High-Graphic Dark Royal & Cyber Mode (#060918)
}

const state = {
  data: loadLocalData(),
  isDark: loadThemePref(),
  view: 'home', // 'home' | 'stars' | 'admin'
  quizIndex: 0,
  quizScore: 0,
  quizSelected: null,
  quizFinished: false,
  activeTeacherId: null,
  doubtJustSent: false,

  // Modals
  selectedStudentId: null,
  profileShowVip: false,
  vipModalOpen: false,
  vipMode: 'classmate', // 'classmate' | 'custom'
  vipSelectedStudentId: 'st-amar',
  vipCustom: {
    name: '',
    title: 'Class 8 VIP Legend ⭐',
    bio: 'Always bringing energy, smart ideas, and awesome vibes to Class 8 Hub!',
    gender: 'boy',
    photo: '',
  },
  galleryModalOpen: false,
  lightboxIndex: null,
  founderModalOpen: false,
  founderShowVip: false,
  celebrationModalOpen: false,
  autoCelebratedOnLoad: false,

  // Secret 5-Tap Crown Counter
  crownTaps: 0,
  crownTimer: null,

  // Secret 2-Layer Admin Vault
  adminStage: 'layer1', // 'layer1' | 'layer2' | 'unlocked'
  adminError: '',
  adminTab: 'students', // 'students' | 'gallery' | 'alert' | 'quiz' | 'doubts' | 'firebase'
  editingStudentId: null,
  studentForm: {
    name: '',
    gender: 'boy',
    funnyTitle: '',
    description: '',
    birthday: '',
    customPhoto: '',
  },
  galleryDraftPhoto: '',
  galleryDraftCaption: '',
};

let toastTimer = null;

function showToast(msg) {
  const el = document.getElementById('toast-box');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add('hidden');
  }, 3200);
}

function updateData(mutator, { toastMsg = '' } = {}) {
  const draft = normalizeClassData(state.data);
  mutator(draft);
  state.data = draft;
  saveLocalDataOnly(draft);
  void pushStateToFirebase();
  renderTopBanners();
  renderCurrentView();
  if (toastMsg) showToast(toastMsg);
}

// ==========================================================================
// Theme, Header & Top Banners
// ==========================================================================

function applyTheme() {
  document.documentElement.classList.toggle('dark', state.isDark);
  const toggleBtn = document.getElementById('neon-toggle-btn');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', String(state.isDark));
    toggleBtn.textContent = state.isDark ? '⚡ Neon Mode' : '☀️ Daylight Mode';
  }
  try {
    localStorage.setItem(STORAGE_THEME_KEY, state.isDark ? 'dark' : 'light');
  } catch {
    // Ignore
  }
}

function renderTopBanners() {
  // 1. Urgent Flash Alert Banner
  const alertSlot = document.getElementById('flash-alert-slot');
  if (alertSlot) {
    if (state.data.flashAlert && state.data.flashAlert.message) {
      alertSlot.innerHTML = `
        <div class="flash-alert-banner" role="alert">
          <p class="flash-alert-text">🚨 FLASH ALERT: ${escapeHtml(state.data.flashAlert.message)}</p>
        </div>
      `;
    } else {
      alertSlot.innerHTML = '';
    }
  }

  // 2. 100% Public Birthday Banner
  const bdayText = document.getElementById('birthday-banner-text');
  if (bdayText) {
    const info = getBirthdayStatus(state.data.students);
    if (info.isToday) {
      const names = info.todayStudents.map((s) => s.name).join(' & ');
      bdayText.textContent = `🎉 Happy Birthday ${names}! 🎂`;
    } else {
      const up = info.upcomingStudent || { name: 'Saket Mani Pandey', birthday: '02-01' };
      const dateStr = formatMonthDayLabel(up.birthday) || '1 Feb';
      bdayText.textContent = `Class 8 Hub • Welcome Classmates! (Upcoming Birthday: ${up.name} - ${dateStr} 🎂)`;
    }
  }

  // 3. Header Home Button Visibility
  const homeBtn = document.getElementById('header-home-btn');
  if (homeBtn) {
    homeBtn.classList.toggle('hidden', state.view === 'home');
  }
}

// ==========================================================================
// Reusable Render Snippets (Avatar, Royal Navy & Gold VIP Card)
// ==========================================================================

function renderAvatarHtml(student, { size = 112, animate = true, delaySec = 0 } = {}) {
  const src = getStudentAvatarSrc(student);
  const crop = getStudentAvatarCrop(student);
  const bg = student.bgColor || (student.gender === 'girl' ? '#FBCFE8' : '#BAE6FD');
  const animCls = animate ? 'animate' : '';

  return `
    <div class="student-avatar-wrap" style="width:${size}px;height:${size}px;">
      <div class="student-avatar-halo ${animCls}" style="background:radial-gradient(circle, ${escapeHtml(bg)} 0%, transparent 70%);animation-delay:${delaySec}s;"></div>
      <div class="student-avatar-ring ${animCls}" style="animation-delay:${delaySec}s;">
        <div class="student-avatar-clip" style="background:${escapeHtml(bg)};">
          <img src="${escapeHtml(src)}" alt="${escapeHtml(student.name)}" class="avatar-crop-${escapeHtml(crop)}" />
        </div>
      </div>
    </div>
  `;
}

function renderRoyalVipCardHtml(card) {
  const bars = buildBarcodePattern(card.vipId);
  const barsHtml = bars
    .map(
      (bw, idx) =>
        `<span style="width:${bw * 2}px;background:${idx % 4 === 0 ? '#F5C518' : '#F8FAFC'};border-radius:1px;"></span>`
    )
    .join('');

  return `
    <div class="vip-stage" data-vip-tilt-stage>
      <div class="vip-gold-luxury-border" data-vip-tilt-card>
        <div class="vip-card-inner">
          <svg class="vip-hex-mesh" aria-hidden="true">
            <defs>
              <pattern id="vipHexPattern" width="36" height="31.17" patternUnits="userSpaceOnUse">
                <path d="M18 0 L36 10.39 L36 20.78 L18 31.17 L0 20.78 L0 10.39 Z" fill="none" stroke="#F5C518" stroke-width="0.9" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#vipHexPattern)" />
          </svg>
          <div class="vip-holo-sheen" aria-hidden="true"></div>
          <span class="vip-corner tl" aria-hidden="true"></span>
          <span class="vip-corner tr" aria-hidden="true"></span>
          <span class="vip-corner bl" aria-hidden="true"></span>
          <span class="vip-corner br" aria-hidden="true"></span>

          <div class="vip-top-bar">
            <div style="text-align:left;">
              <div style="font-family:var(--font-display);font-weight:700;font-size:0.94rem;color:#F5C518;letter-spacing:0.04em;">
                👑 CLASS 8 HUB
              </div>
              <div style="font-family:var(--font-mono);font-size:0.62rem;font-weight:700;color:#93C5FD;letter-spacing:0.12em;">
                ROYAL VIP ACCESS CARD
              </div>
            </div>
            <div class="vip-emv-chip" aria-hidden="true"></div>
          </div>

          <div class="vip-body">
            <div class="vip-avatar-outer">
              <div class="vip-avatar-inner">
                <div class="student-avatar-clip" style="width:108px;height:108px;background:${escapeHtml(card.bgColor || '#BAE6FD')};">
                  <img src="${escapeHtml(card.avatarSrc)}" alt="${escapeHtml(card.name)}" class="avatar-crop-${escapeHtml(card.avatarCrop || 'single')}" />
                </div>
              </div>
            </div>

            <div class="vip-verified-badge">✅ Verified Class 8 Member</div>

            <h3 style="font-size:1.52rem;font-weight:700;color:#ffffff;line-height:1.15;">
              ${escapeHtml(card.name || 'Class 8 Star')}
            </h3>

            <div class="vip-title-pill">${escapeHtml(card.funnyTitle || 'Class 8 Legend ⭐')}</div>

            <div class="vip-bio-box">
              ${escapeHtml(card.bio || 'Proud Class 8 Hub member ready to shine every single day!')}
            </div>

            <div class="vip-barcode-box">
              <div>
                <div style="font-family:var(--font-mono);font-size:0.58rem;font-weight:700;color:#93C5FD;letter-spacing:0.1em;">
                  VIP ID NUMBER
                </div>
                <div style="font-family:var(--font-mono);font-size:0.98rem;font-weight:800;color:#00F5FF;margin-top:2px;">
                  ${escapeHtml(card.vipId)}
                </div>
              </div>
              <div class="vip-barcode-bars" aria-hidden="true">${barsHtml}</div>
            </div>
          </div>

          <div class="vip-footer-strip">
            <div class="vip-credit-line">👑 Aditya Patel • Head of the Website ⚡ | Class 8 Hub</div>
            <div class="vip-official-stamp">⚡ Designed by Aditya Patel</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function getActiveVipCardData() {
  if (state.vipMode === 'classmate') {
    const students = state.data.students;
    const idx = Math.max(0, students.findIndex((s) => s.id === state.vipSelectedStudentId));
    const st = students[idx] || students[0];
    return {
      name: st.name,
      funnyTitle: st.funnyTitle,
      bio: st.description,
      bgColor: st.bgColor,
      avatarSrc: getStudentAvatarSrc(st),
      avatarCrop: getStudentAvatarCrop(st),
      vipId: computeVipIdNumber(st.name, idx),
    };
  }

  const name = state.vipCustom.name.trim() || 'Class 8 VIP Star';
  const hasPhoto = Boolean(state.vipCustom.photo);
  const defPixar = getDefaultPixarAvatarForGender(state.vipCustom.gender);
  return {
    name,
    funnyTitle: state.vipCustom.title.trim() || 'Class 8 VIP Legend ⭐',
    bio:
      state.vipCustom.bio.trim() ||
      'Always bringing energy, smart ideas, and awesome vibes to Class 8 Hub!',
    bgColor: defPixar.bgColor,
    avatarSrc: hasPhoto ? state.vipCustom.photo : defPixar.avatarImage,
    avatarCrop: hasPhoto ? 'single' : defPixar.avatarCrop,
    vipId: computeVipIdNumber(name, 88),
  };
}

// ==========================================================================
// Main Views: Home, Stars, Secret 2-Layer Admin Vault
// ==========================================================================

function renderHomeView() {
  const studentsCount = state.data.students.length;
  const photos = state.data.galleryPhotos;
  const latestPhoto = photos.length > 0 ? photos[0] : null;
  const questions = state.data.quizQuestions;
  const qIndex = Math.min(state.quizIndex, Math.max(0, questions.length - 1));
  const currentQ = questions[qIndex];

  const letters = ['A', 'B', 'C', 'D'];
  let quizInnerHtml = '';

  if (!currentQ) {
    quizInnerHtml = `
      <div style="text-align:center;padding:26px 12px;">
        <p style="color:var(--text-muted);font-weight:600;">No quiz questions available yet.</p>
      </div>
    `;
  } else if (state.quizFinished) {
    quizInnerHtml = `
      <div style="text-align:center;padding:24px 12px;display:flex;flex-direction:column;align-items:center;gap:14px;">
        <div style="font-size:3rem;">🏆</div>
        <h3 style="font-size:1.65rem;">Quiz Completed!</h3>
        <p style="font-size:1.05rem;font-weight:700;color:var(--text-muted);">
          You scored <span style="color:var(--gold);font-size:1.3rem;">${state.quizScore} / ${questions.length}</span>!
        </p>
        <button type="button" class="btn-primary" data-action="quiz-restart">
          🔄 Play Again
        </button>
      </div>
    `;
  } else {
    const optsHtml = currentQ.options
      .map((opt, idx) => {
        let cls = 'quiz-option-btn';
        let icon = '';
        if (state.quizSelected !== null) {
          if (idx === currentQ.correctIndex) {
            cls += ' correct';
            icon = '✅';
          } else if (idx === state.quizSelected) {
            cls += ' wrong';
            icon = '❌';
          } else {
            cls += ' dimmed';
          }
        }
        return `
          <button
            type="button"
            class="${cls}"
            data-action="quiz-answer"
            data-index="${idx}"
            ${state.quizSelected !== null ? 'disabled' : ''}
          >
            <span class="quiz-opt-left">
              <span class="quiz-opt-letter">${letters[idx]}</span>
              <span>${escapeHtml(opt)}</span>
            </span>
            <span>${icon}</span>
          </button>
        `;
      })
      .join('');

    quizInnerHtml = `
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="quiz-question-box">
          <div style="font-size:0.72rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:var(--gold);margin-bottom:6px;">
            ${escapeHtml(currentQ.category)} Challenge
          </div>
          <p class="quiz-question-text">${escapeHtml(currentQ.question)}</p>
        </div>
        <div class="quiz-options-grid">${optsHtml}</div>
      </div>
      <div class="quiz-footer">
        <div style="font-size:0.86rem;font-weight:700;color:var(--text-muted);">
          Score: <span class="tabular-nums" style="color:var(--text-main);">${state.quizScore} / ${questions.length}</span>
        </div>
        ${
          state.quizSelected !== null
            ? `<button type="button" class="btn-primary" data-action="quiz-next">
                ${qIndex + 1 >= questions.length ? 'Finish Quiz 🏆' : 'Next Question →'}
               </button>`
            : `<span style="font-size:0.8rem;font-weight:600;color:var(--text-muted);">Tap an option to answer</span>`
        }
      </div>
    `;
  }

  const galleryPreviewHtml = latestPhoto
    ? `
      <button type="button" class="gallery-preview-btn" data-action="open-gallery">
        <img src="${escapeHtml(latestPhoto.imageData)}" alt="${escapeHtml(latestPhoto.caption)}" />
        <div class="gallery-preview-caption">${escapeHtml(latestPhoto.caption)}</div>
      </button>
    `
    : `
      <div class="gallery-empty-box">
        <div style="font-size:2.3rem;margin-bottom:8px;">📸✨</div>
        <p style="font-family:var(--font-display);font-weight:700;font-size:1.02rem;">
          School &amp; Classmates Moments
        </p>
        <p style="font-size:0.82rem;color:var(--text-muted);margin-top:4px;">
          Tap Open Gallery to browse all uploaded Class 8 photos.
        </p>
      </div>
    `;

  const teachersHtml = FAMOUS_TEACHERS.map((teacher) => {
    const isActive = state.activeTeacherId === teacher.id;
    return `
      <div class="dialogue-col">
        <div class="speech-bubble-slot">
          ${
            isActive
              ? `<div class="speech-bubble">“${escapeHtml(teacher.dialogue)}”</div>`
              : `<div style="font-size:0.82rem;font-weight:700;color:rgba(255,255,255,0.68);padding-bottom:8px;">Tap card to hear dialogue 🔊</div>`
          }
        </div>
        <button type="button" class="teacher-card-btn" data-action="speak-teacher" data-id="${escapeHtml(teacher.id)}">
          <div style="display:flex;align-items:center;gap:14px;min-width:0;">
            <div class="student-avatar-clip" style="width:68px;height:68px;border:2.5px solid ${teacher.accent};flex-shrink:0;background:#FEF3C7;">
              <img
                src="${escapeHtml(teacher.avatarImage)}"
                alt="${escapeHtml(teacher.name)}"
                class="avatar-crop-${escapeHtml(teacher.avatarCrop)}"
              />
            </div>
            <div style="min-width:0;">
              <h3 style="font-size:1.15rem;line-height:1.2;">${escapeHtml(teacher.name)}</h3>
              <p style="font-size:0.8rem;font-weight:600;color:var(--text-muted);margin-top:3px;">
                ${escapeHtml(teacher.role)}
              </p>
            </div>
          </div>
          <span class="speaker-badge" aria-hidden="true">🔊</span>
        </button>
      </div>
    `;
  }).join('');

  return `
    <div class="home-stack">
      <!-- 1. Modern 2x3 Mobile App Icon Grid (NO Admin button on main screen) -->
      <section aria-label="Class 8 Hub Launcher">
        <div class="launcher-head">
          <div>
            <h1 class="launcher-title">Class 8 Hub Command Center</h1>
            <p class="launcher-sub">Tap any app icon below to explore our class universe</p>
          </div>
          <span class="launcher-edition">ROYAL CYBER EDITION</span>
        </div>

        <div class="app-icon-grid">
          <button type="button" class="app-tile" data-action="nav-stars">
            <span class="app-tile-corner" aria-hidden="true"></span>
            <div class="app-tile-top">
              <div class="app-tile-medallion medallion-gold">🌟</div>
              <span class="app-tile-arrow" aria-hidden="true">›</span>
            </div>
            <div>
              <div class="app-tile-title">Our Stars</div>
              <div class="app-tile-sub">${studentsCount} 3D Classmates</div>
            </div>
          </button>

          <button type="button" class="app-tile" data-action="open-vip">
            <span class="app-tile-corner" aria-hidden="true"></span>
            <div class="app-tile-top">
              <div class="app-tile-medallion medallion-cyan">🪪</div>
              <span class="app-tile-arrow" aria-hidden="true">›</span>
            </div>
            <div>
              <div class="app-tile-title">VIP Pass</div>
              <div class="app-tile-sub">Royal Gold ID Card</div>
            </div>
          </button>

          <button type="button" class="app-tile" data-action="scroll-to" data-target="maths-gk-zone">
            <span class="app-tile-corner" aria-hidden="true"></span>
            <div class="app-tile-top">
              <div class="app-tile-medallion medallion-purple">🧠</div>
              <span class="app-tile-arrow" aria-hidden="true">›</span>
            </div>
            <div>
              <div class="app-tile-title">Maths &amp; GK Quiz</div>
              <div class="app-tile-sub">${questions.length} Brain Challenges</div>
            </div>
          </button>

          <button type="button" class="app-tile" data-action="open-gallery">
            <span class="app-tile-corner" aria-hidden="true"></span>
            <div class="app-tile-top">
              <div class="app-tile-medallion medallion-teal">📸</div>
              <span class="app-tile-arrow" aria-hidden="true">›</span>
            </div>
            <div>
              <div class="app-tile-title">Class Gallery</div>
              <div class="app-tile-sub">${photos.length} Saved Photos</div>
            </div>
          </button>

          <button type="button" class="app-tile" data-action="scroll-to" data-target="student-doubt-box">
            <span class="app-tile-corner" aria-hidden="true"></span>
            <div class="app-tile-top">
              <div class="app-tile-medallion medallion-rose">💌</div>
              <span class="app-tile-arrow" aria-hidden="true">›</span>
            </div>
            <div>
              <div class="app-tile-title">Doubt Box</div>
              <div class="app-tile-sub">100% Private Inbox</div>
            </div>
          </button>

          <button type="button" class="app-tile" data-action="scroll-to" data-target="famous-dialogues">
            <span class="app-tile-corner" aria-hidden="true"></span>
            <div class="app-tile-top">
              <div class="app-tile-medallion medallion-amber">🎙️</div>
              <span class="app-tile-arrow" aria-hidden="true">›</span>
            </div>
            <div>
              <div class="app-tile-title">Famous Dialogues</div>
              <div class="app-tile-sub">Teachers Chalkboard</div>
            </div>
          </button>
        </div>
      </section>

      <!-- 2. Maths & GK Quiz + Class ki Gallery Hero Row -->
      <section id="maths-gk-zone" class="quiz-gallery-grid">
        <div class="glass-card quiz-card">
          <div class="quiz-header">
            <div class="quiz-header-left">
              <div class="quiz-icon-box">🧠</div>
              <div>
                <h2 style="font-size:1.3rem;">Maths &amp; GK Quiz</h2>
                <p style="font-size:0.78rem;color:#BFDBFE;margin-top:2px;">
                  Test your Class 8 brainpower &amp; win confetti!
                </p>
              </div>
            </div>
            <span class="quiz-counter tabular-nums">
              Q ${questions.length ? qIndex + 1 : 0} / ${questions.length}
            </span>
          </div>
          <div class="quiz-body">${quizInnerHtml}</div>
        </div>

        <div class="glass-card gallery-hero-card">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
              <div>
                <h2 style="font-size:1.42rem;">Class ki Gallery 📸</h2>
                <p style="font-size:0.84rem;color:var(--text-muted);margin-top:2px;">
                  Best school memories &amp; classmates snapshots
                </p>
              </div>
              <span class="quiz-counter tabular-nums">${photos.length} Photos</span>
            </div>
            ${galleryPreviewHtml}
          </div>

          <button type="button" class="btn-cyan" style="width:100%;" data-action="open-gallery">
            📸 Open Gallery
          </button>
        </div>
      </section>

      <!-- 3. 100% Private Student Doubt Box (NEVER displayed publicly) -->
      <section id="student-doubt-box" class="glass-card doubt-card">
        <div class="doubt-head">
          <div>
            <h2 style="font-size:1.45rem;">💌 Student Doubt Box</h2>
            <p style="font-size:0.85rem;color:var(--text-muted);margin-top:3px;">
              Ask any Maths, Science, or school question — sent straight &amp; privately to the Teacher/Admin.
            </p>
          </div>
          <span class="private-badge">🔒 100% Private • Admin Only</span>
        </div>

        <form id="doubt-form" autocomplete="off">
          <div class="doubt-form-grid">
            <div>
              <label class="field-label" for="doubt-student-name">Your Name</label>
              <input
                id="doubt-student-name"
                name="studentName"
                type="text"
                class="field-input"
                placeholder="Enter your name"
                required
              />
            </div>
            <div>
              <label class="field-label" for="doubt-subject">Subject</label>
              <select id="doubt-subject" name="subject" class="field-select">
                <option value="Maths">Maths</option>
                <option value="Science">Science</option>
                <option value="English">English</option>
                <option value="GK">GK</option>
                <option value="Social Science">Social Science</option>
                <option value="Computer">Computer</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div style="margin-bottom:16px;">
            <label class="field-label" for="doubt-message">Write Your Doubt Privately</label>
            <textarea
              id="doubt-message"
              name="message"
              class="field-textarea"
              placeholder="Explain your question or doubt here..."
              required
            ></textarea>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
            <button type="submit" class="btn-primary">
              🔒 Send Privately to Teacher/Admin
            </button>
            ${
              state.doubtJustSent
                ? `<div class="doubt-sent-notice">✅ Your doubt has been sent privately to the Teacher/Admin!</div>`
                : ''
            }
          </div>
        </form>
      </section>

      <!-- 4. Wooden-Framed Dark-Green Chalkboard (Rishiwar Gupta Sir & Chandra Sir ONLY) -->
      <section id="famous-dialogues" aria-label="Famous Teachers Chalkboard">
        <div class="chalkboard-wood">
          <div class="chalkboard-green">
            <div style="text-align:center;margin-bottom:20px;">
              <h2 style="font-size:clamp(1.45rem,3.4vw,1.95rem);color:#ffffff;letter-spacing:0.01em;">
                🎙️ Famous Teachers Chalkboard
              </h2>
              <p style="font-size:0.88rem;color:rgba(255,255,255,0.78);margin-top:4px;">
                Tap Rishiwar Gupta Sir or Chandra Sir to hear their iconic Class 8 dialogue!
              </p>
            </div>

            <div class="chalkboard-grid">
              ${teachersHtml}
            </div>
          </div>

          <div class="chalk-tray" aria-hidden="true">
            <div style="display:flex;gap:8px;align-items:center;">
              <span style="width:42px;height:7px;border-radius:4px;background:#ffffff;opacity:0.9;"></span>
              <span style="width:28px;height:7px;border-radius:4px;background:#FDE047;opacity:0.88;"></span>
            </div>
            <span style="width:66px;height:14px;border-radius:4px;background:#3F1D08;border-bottom:4px solid #CBD5E1;"></span>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderStarsView() {
  const cardsHtml = state.data.students
    .map((student, idx) => {
      const delaySec = ((idx % 5) * 0.35).toFixed(2);
      return `
        <button
          type="button"
          class="star-card-btn"
          data-action="open-student"
          data-id="${escapeHtml(student.id)}"
        >
          ${renderAvatarHtml(student, { size: 120, animate: true, delaySec })}
          <div class="star-card-name">${escapeHtml(student.name)}</div>
        </button>
      `;
    })
    .join('');

  return `
    <section aria-label="Hamare Class ke Stars">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
        <div>
          <h1 style="font-size:clamp(1.75rem,4vw,2.4rem);">🌟 Hamare Class ke Stars</h1>
          <p style="font-size:0.92rem;color:var(--text-muted);margin-top:4px;">
            Tap any classmate to open their huge 3D profile &amp; Royal VIP Pass!
          </p>
        </div>
        <button type="button" class="btn-outline" data-action="open-vip">
          🪪 Create VIP Pass
        </button>
      </div>

      <div class="stars-grid">
        ${cardsHtml}
      </div>
    </section>
  `;
}

function renderAdminGateHtml() {
  const isLayer2 = state.adminStage === 'layer2';
  return `
    <section style="max-width:460px;margin:24px auto;">
      <div class="glass-card" style="padding:30px 26px;">
        <div style="text-align:center;margin-bottom:22px;">
          <div style="width:64px;height:64px;margin:0 auto 12px;border-radius:20px;background:linear-gradient(135deg,#0D2154,#1B3A8A);border:1.5px solid rgba(245,197,24,0.8);display:flex;align-items:center;justify-content:center;font-size:1.85rem;box-shadow:0 0 24px rgba(245,197,24,0.35);">
            ${isLayer2 ? '🔐' : '🛡️'}
          </div>
          <h1 style="font-size:1.55rem;">Admin Security Vault</h1>
          <p style="font-size:0.84rem;color:var(--text-muted);margin-top:4px;">
            ${isLayer2 ? 'Layer 2 of 2 — Enter Access Password' : 'Layer 1 of 2 — Verify Admin Username'}
          </p>
        </div>

        <form id="admin-gate-form" autocomplete="off">
          ${
            !isLayer2
              ? `
                <div style="margin-bottom:16px;">
                  <label class="field-label" for="admin-username-input">Layer 1: Username</label>
                  <input
                    id="admin-username-input"
                    name="username"
                    type="text"
                    class="field-input"
                    placeholder="Enter admin username"
                    autocomplete="off"
                    required
                  />
                </div>
              `
              : `
                <div style="margin-bottom:14px;padding:10px 14px;border-radius:14px;background:rgba(16,185,129,0.14);border:1px solid rgba(16,185,129,0.45);font-size:0.82rem;font-weight:700;color:#34D399;">
                  ✅ Layer 1 Verified — Proceed to Layer 2
                </div>
                <div style="margin-bottom:16px;">
                  <label class="field-label" for="admin-password-input">Layer 2: Password</label>
                  <input
                    id="admin-password-input"
                    name="password"
                    type="password"
                    class="field-input"
                    placeholder="Enter admin password"
                    autocomplete="off"
                    required
                  />
                </div>
              `
          }

          ${
            state.adminError
              ? `<p style="color:#FB7185;font-size:0.84rem;font-weight:700;margin-bottom:14px;">⚠️ ${escapeHtml(state.adminError)}</p>`
              : ''
          }

          <div style="display:flex;gap:10px;align-items:center;">
            ${
              isLayer2
                ? `<button type="button" class="btn-outline" data-action="admin-gate-back">← Back</button>`
                : ''
            }
            <button type="submit" class="btn-primary" style="flex:1;">
              ${isLayer2 ? '🔓 Unlock Admin Vault' : 'Continue to Layer 2 →'}
            </button>
          </div>
        </form>
      </div>
    </section>
  `;
}

function renderAdminStudentsTab() {
  const f = state.studentForm;
  const listHtml = state.data.students
    .map((st) => {
      const bdayLabel = st.birthday ? `🎂 ${formatMonthDayLabel(st.birthday)} (${st.birthday})` : 'No birthday set';
      return `
        <div class="admin-list-item">
          <div style="display:flex;align-items:center;gap:12px;min-width:0;">
            ${renderAvatarHtml(st, { size: 52, animate: false })}
            <div style="min-width:0;">
              <div style="font-family:var(--font-display);font-weight:700;font-size:1rem;">
                ${escapeHtml(st.name)}
                <span style="font-size:0.74rem;color:var(--text-muted);font-family:var(--font-sans);">(${st.gender === 'girl' ? 'Girl' : 'Boy'})</span>
              </div>
              <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">
                ${escapeHtml(st.funnyTitle)} • ${escapeHtml(bdayLabel)}
              </div>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-shrink:0;">
            <button type="button" class="btn-outline" style="padding:7px 12px;font-size:0.76rem;" data-action="admin-edit-student" data-id="${escapeHtml(st.id)}">
              Edit
            </button>
            <button type="button" class="btn-danger" data-action="admin-delete-student" data-id="${escapeHtml(st.id)}">
              Delete
            </button>
          </div>
        </div>
      `;
    })
    .join('');

  return `
    <div class="admin-split">
      <div class="glass-card" style="padding:20px;">
        <h3 style="font-size:1.22rem;margin-bottom:14px;">
          ${state.editingStudentId ? '✏️ Edit Classmate' : '➕ Add New Classmate'}
        </h3>
        <form id="admin-student-form" style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <label class="field-label" for="adm-st-name">Student Name</label>
            <input id="adm-st-name" name="name" class="field-input" value="${escapeHtml(f.name)}" placeholder="e.g., Rohan Kumar" required />
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div>
              <label class="field-label" for="adm-st-gender">Gender (Avatar)</label>
              <select id="adm-st-gender" name="gender" class="field-select">
                <option value="boy" ${f.gender === 'boy' ? 'selected' : ''}>Boy</option>
                <option value="girl" ${f.gender === 'girl' ? 'selected' : ''}>Girl</option>
              </select>
            </div>
            <div>
              <label class="field-label" for="adm-st-bday">Public Birthday (MM-DD)</label>
              <input id="adm-st-bday" name="birthday" class="field-input" value="${escapeHtml(f.birthday)}" placeholder="e.g., 02-01" />
            </div>
          </div>
          <div>
            <label class="field-label" for="adm-st-title">Funny Title</label>
            <input id="adm-st-title" name="funnyTitle" class="field-input" value="${escapeHtml(f.funnyTitle)}" placeholder="e.g., Top 3 Silent Topper 🏆" required />
          </div>
          <div>
            <label class="field-label" for="adm-st-bio">2-Line Bio / Description</label>
            <textarea id="adm-st-bio" name="description" class="field-textarea" placeholder="Short fun personality bio..." required>${escapeHtml(f.description)}</textarea>
          </div>
          <div>
            <label class="field-label" for="adm-st-photo">Upload Custom Photo (Optional)</label>
            <input id="adm-st-photo" type="file" accept="image/*" class="field-input" style="padding:9px;" />
            ${
              f.customPhoto
                ? `<div style="margin-top:8px;display:flex;align-items:center;gap:10px;">
                     <img src="${escapeHtml(f.customPhoto)}" alt="Preview" style="width:46px;height:46px;border-radius:999px;object-fit:cover;border:2px solid var(--gold);" />
                     <button type="button" class="btn-outline" style="padding:5px 10px;font-size:0.74rem;" data-action="admin-clear-student-photo">Remove Photo</button>
                   </div>`
                : ''
            }
          </div>
          <div style="display:flex;gap:10px;margin-top:4px;">
            <button type="submit" class="btn-primary" style="flex:1;">
              ${state.editingStudentId ? '💾 Save Changes' : '➕ Add Classmate'}
            </button>
            ${
              state.editingStudentId
                ? `<button type="button" class="btn-outline" data-action="admin-cancel-student-edit">Cancel</button>`
                : ''
            }
          </div>
        </form>
      </div>

      <div class="glass-card" style="padding:20px;">
        <h3 style="font-size:1.22rem;margin-bottom:14px;">Class 8 Students (${state.data.students.length})</h3>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${listHtml}
        </div>
      </div>
    </div>
  `;
}

function renderAdminGalleryTab() {
  const photosHtml = state.data.galleryPhotos.length
    ? state.data.galleryPhotos
        .map(
          (p) => `
            <div class="admin-list-item">
              <div style="display:flex;align-items:center;gap:12px;min-width:0;">
                <img src="${escapeHtml(p.imageData)}" alt="${escapeHtml(p.caption)}" style="width:68px;height:52px;border-radius:10px;object-fit:cover;flex-shrink:0;" />
                <div style="min-width:0;">
                  <div style="font-weight:700;font-size:0.9rem;">${escapeHtml(p.caption)}</div>
                  <div style="font-size:0.74rem;color:var(--text-muted);">${new Date(p.createdAt).toLocaleDateString()}</div>
                </div>
              </div>
              <button type="button" class="btn-danger" data-action="admin-delete-photo" data-id="${escapeHtml(p.id)}">
                Delete
              </button>
            </div>
          `
        )
        .join('')
    : `<p style="color:var(--text-muted);font-size:0.88rem;">No gallery photos uploaded yet.</p>`;

  return `
    <div class="admin-split">
      <div class="glass-card" style="padding:20px;">
        <h3 style="font-size:1.22rem;margin-bottom:14px;">📸 Class ki Gallery Manager</h3>
        <form id="admin-gallery-form" style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <label class="field-label" for="adm-gal-file">Upload Photo (Auto-Compressed)</label>
            <input id="adm-gal-file" type="file" accept="image/*" class="field-input" style="padding:9px;" />
          </div>
          ${
            state.galleryDraftPhoto
              ? `<img src="${escapeHtml(state.galleryDraftPhoto)}" alt="Draft preview" style="width:100%;max-height:180px;object-fit:cover;border-radius:14px;border:1.5px solid var(--gold);" />`
              : ''
          }
          <div>
            <label class="field-label" for="adm-gal-caption">Photo Caption</label>
            <input id="adm-gal-caption" name="caption" class="field-input" value="${escapeHtml(state.galleryDraftCaption)}" placeholder="e.g., Annual Function Group Photo 🎉" required />
          </div>
          <button type="submit" class="btn-primary">📤 Add to Class ki Gallery</button>
        </form>
      </div>

      <div class="glass-card" style="padding:20px;">
        <h3 style="font-size:1.22rem;margin-bottom:14px;">Uploaded Photos (${state.data.galleryPhotos.length})</h3>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${photosHtml}
        </div>
      </div>
    </div>
  `;
}

function renderAdminAlertTab() {
  const activeMsg = state.data.flashAlert ? state.data.flashAlert.message : '';
  return `
    <div class="glass-card" style="padding:24px;margin-top:22px;max-width:720px;">
      <h3 style="font-size:1.3rem;margin-bottom:6px;">🚨 Send Flash Alert</h3>
      <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:16px;">
        Broadcast a glowing Neon Alert Banner at the very top of the homepage for all classmates in real time.
      </p>
      <form id="admin-alert-form" style="display:flex;flex-direction:column;gap:14px;">
        <div>
          <label class="field-label" for="adm-alert-msg">Flash Alert Message</label>
          <input
            id="adm-alert-msg"
            name="message"
            class="field-input"
            value="${escapeHtml(activeMsg)}"
            placeholder="e.g., Tomorrow Maths Test at 10 AM — Revise Chapter 4!"
          />
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="submit" class="btn-primary">🚨 Broadcast Now</button>
          <button type="button" class="btn-danger" data-action="admin-clear-alert">Clear Alert</button>
        </div>
      </form>
    </div>
  `;
}

function renderAdminQuizTab() {
  const listHtml = state.data.quizQuestions
    .map(
      (q, i) => `
        <div class="admin-list-item">
          <div style="min-width:0;">
            <div style="font-size:0.74rem;font-weight:800;color:var(--gold);">${escapeHtml(q.category)} • Q${i + 1}</div>
            <div style="font-weight:700;font-size:0.9rem;margin-top:2px;">${escapeHtml(q.question)}</div>
            <div style="font-size:0.76rem;color:var(--text-muted);margin-top:3px;">
              Answer: ${escapeHtml(q.options[q.correctIndex] || '')}
            </div>
          </div>
          <button type="button" class="btn-danger" data-action="admin-delete-quiz" data-id="${escapeHtml(q.id)}">
            Delete
          </button>
        </div>
      `
    )
    .join('');

  return `
    <div class="admin-split">
      <div class="glass-card" style="padding:20px;">
        <h3 style="font-size:1.22rem;margin-bottom:14px;">➕ Add Quiz Question</h3>
        <form id="admin-quiz-form" style="display:flex;flex-direction:column;gap:11px;">
          <div>
            <label class="field-label" for="adm-q-cat">Category</label>
            <select id="adm-q-cat" name="category" class="field-select">
              <option value="Maths">Maths</option>
              <option value="GK">GK</option>
            </select>
          </div>
          <div>
            <label class="field-label" for="adm-q-text">Question</label>
            <input id="adm-q-text" name="question" class="field-input" placeholder="Enter question..." required />
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <input name="opt0" class="field-input" placeholder="Option A" required />
            <input name="opt1" class="field-input" placeholder="Option B" required />
            <input name="opt2" class="field-input" placeholder="Option C" required />
            <input name="opt3" class="field-input" placeholder="Option D" required />
          </div>
          <div>
            <label class="field-label" for="adm-q-ans">Correct Option</label>
            <select id="adm-q-ans" name="correctIndex" class="field-select">
              <option value="0">Option A</option>
              <option value="1">Option B</option>
              <option value="2">Option C</option>
              <option value="3">Option D</option>
            </select>
          </div>
          <button type="submit" class="btn-primary">➕ Save Question</button>
        </form>
      </div>

      <div class="glass-card" style="padding:20px;">
        <h3 style="font-size:1.22rem;margin-bottom:14px;">All Quiz Questions (${state.data.quizQuestions.length})</h3>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${listHtml}
        </div>
      </div>
    </div>
  `;
}

function renderAdminDoubtsTab() {
  const listHtml = state.data.doubts.length
    ? state.data.doubts
        .map(
          (d) => `
            <div class="admin-list-item" style="flex-direction:column;align-items:stretch;gap:10px;">
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
                <div>
                  <span style="font-family:var(--font-display);font-weight:700;font-size:1rem;">${escapeHtml(d.studentName)}</span>
                  <span style="margin-left:8px;padding:3px 10px;border-radius:999px;font-size:0.74rem;font-weight:700;background:rgba(0,245,255,0.16);color:#00F5FF;">
                    ${escapeHtml(d.subject)}
                  </span>
                  ${
                    d.resolved
                      ? `<span style="margin-left:6px;font-size:0.74rem;font-weight:700;color:#34D399;">✅ Resolved</span>`
                      : ''
                  }
                </div>
                <span style="font-size:0.75rem;color:var(--text-muted);">
                  ${new Date(d.timestamp).toLocaleString()}
                </span>
              </div>
              <p style="font-size:0.9rem;line-height:1.5;">${escapeHtml(d.message)}</p>
              <div style="display:flex;gap:8px;justify-content:flex-end;">
                <button type="button" class="btn-outline" style="padding:6px 12px;font-size:0.76rem;" data-action="admin-toggle-doubt" data-id="${escapeHtml(d.id)}">
                  ${d.resolved ? 'Mark Unresolved' : 'Mark Resolved'}
                </button>
                <button type="button" class="btn-danger" data-action="admin-delete-doubt" data-id="${escapeHtml(d.id)}">
                  Delete
                </button>
              </div>
            </div>
          `
        )
        .join('')
    : `<p style="color:var(--text-muted);font-size:0.9rem;">No private student doubts submitted yet.</p>`;

  return `
    <div class="glass-card" style="padding:22px;margin-top:22px;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:16px;">
        <div>
          <h3 style="font-size:1.3rem;">💌 Student Doubts (100% Private Inbox)</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);margin-top:2px;">
            Visible strictly inside this password-protected Admin Vault — never shown on the public website.
          </p>
        </div>
        <span class="private-badge">${state.data.doubts.length} Total</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${listHtml}
      </div>
    </div>
  `;
}

function renderAdminFirebaseTab() {
  const activeCfg = firebaseState.config || DEFAULT_FIREBASE_CONFIG;
  const savedConfigStr = JSON.stringify(activeCfg, null, 2);
  const hasErr = Boolean(!firebaseState.connected && firebaseState.lastError);
  const badgeLabel = firebaseState.connected
    ? '🟢 Live Cloud Synced'
    : firebaseState.connecting
      ? '🟡 Connecting Cloud...'
      : hasErr
        ? '🔴 Cloud Sync Error'
        : '🟡 Local Browser Mode';
  const badgeBg = firebaseState.connected
    ? 'rgba(16,185,129,0.16)'
    : hasErr
      ? 'rgba(244,63,94,0.18)'
      : 'rgba(245,197,24,0.16)';
  const badgeColor = firebaseState.connected ? '#34D399' : hasErr ? '#FB7185' : '#F5C518';
  const badgeBorder = firebaseState.connected
    ? 'rgba(16,185,129,0.5)'
    : hasErr
      ? 'rgba(244,63,94,0.55)'
      : 'rgba(245,197,24,0.5)';

  return `
    <div class="glass-card" style="padding:24px;margin-top:22px;max-width:780px;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
        <div>
          <h3 style="font-size:1.3rem;">☁️ Firebase Cloud Sync Settings</h3>
          <p style="font-size:0.84rem;color:var(--text-muted);margin-top:3px;">
            Synced to Firestore <code>(default)</code> → <code>${FIRESTORE_COLLECTION}/${FIRESTORE_DOC_ID}</code> in real time.
          </p>
        </div>
        <span id="admin-fb-status-badge" style="padding:6px 14px;border-radius:999px;font-size:0.8rem;font-weight:800;background:${badgeBg};color:${badgeColor};border:1px solid ${badgeBorder};">
          ${badgeLabel}
        </span>
      </div>

      <form id="admin-firebase-form" style="display:flex;flex-direction:column;gap:14px;">
        <div>
          <label class="field-label" for="adm-fb-config">Paste Firebase Config JSON</label>
          <textarea
            id="adm-fb-config"
            name="config"
            class="field-textarea"
            style="min-height:150px;font-family:var(--font-mono);font-size:0.8rem;"
            placeholder='{ "apiKey": "...", "authDomain": "...", "projectId": "...", "storageBucket": "...", "messagingSenderId": "...", "appId": "..." }'
          >${escapeHtml(savedConfigStr)}</textarea>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="submit" class="btn-primary" ${firebaseState.connecting ? 'disabled' : ''}>
            ${firebaseState.connecting ? '⏳ Connecting...' : '☁️ Connect &amp; Sync Cloud'}
          </button>
          ${
            firebaseState.connected
              ? `
                <button type="button" class="btn-outline" data-action="admin-fb-push">⬆️ Push Local</button>
                <button type="button" class="btn-outline" data-action="admin-fb-pull">⬇️ Pull Cloud</button>
                <button type="button" class="btn-danger" data-action="admin-fb-disconnect">Disconnect</button>
              `
              : ''
          }
        </div>
        ${
          firebaseState.lastError
            ? `
              <div id="admin-fb-error-box" role="alert" style="padding:12px 14px;border-radius:14px;background:rgba(244,63,94,0.14);border:1.5px solid rgba(244,63,94,0.55);color:#FDA4AF;font-size:0.82rem;font-weight:700;line-height:1.45;word-break:break-word;">
                ⚠️ ${escapeHtml(firebaseState.lastError)}
              </div>
            `
            : ''
        }
      </form>
    </div>
  `;
}

function renderAdminView() {
  if (state.adminStage !== 'unlocked') {
    return renderAdminGateHtml();
  }

  const tabs = [
    { id: 'students', label: `🌟 Students (${state.data.students.length})` },
    { id: 'gallery', label: `📸 Class ki Gallery (${state.data.galleryPhotos.length})` },
    { id: 'alert', label: '🚨 Flash Alert' },
    { id: 'quiz', label: `🧠 Quiz (${state.data.quizQuestions.length})` },
    { id: 'doubts', label: `💌 Student Doubts (${state.data.doubts.length})` },
    { id: 'firebase', label: '☁️ Firebase Sync' },
  ];

  const tabsHtml = tabs
    .map(
      (t) => `
        <button
          type="button"
          class="admin-tab-btn ${state.adminTab === t.id ? 'active' : ''}"
          data-action="admin-tab"
          data-tab="${t.id}"
        >
          ${t.label}
        </button>
      `
    )
    .join('');

  let tabBody = '';
  if (state.adminTab === 'students') tabBody = renderAdminStudentsTab();
  else if (state.adminTab === 'gallery') tabBody = renderAdminGalleryTab();
  else if (state.adminTab === 'alert') tabBody = renderAdminAlertTab();
  else if (state.adminTab === 'quiz') tabBody = renderAdminQuizTab();
  else if (state.adminTab === 'doubts') tabBody = renderAdminDoubtsTab();
  else tabBody = renderAdminFirebaseTab();

  return `
    <section aria-label="Teacher Admin Vault">
      <div class="glass-card" style="padding:22px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="font-size:clamp(1.45rem,3.4vw,1.9rem);">🔐 Admin Command Vault</h1>
            <p style="font-size:0.84rem;color:var(--text-muted);margin-top:3px;">
              ${
                firebaseState.connected
                  ? '🟢 Live Cloud Synced'
                  : firebaseState.connecting
                    ? '🟡 Connecting Cloud...'
                    : firebaseState.lastError
                      ? '🔴 Cloud Sync Error (see Firebase Sync tab)'
                      : '🟡 Local Browser Mode'
              }
            </p>
          </div>
          <div style="display:flex;gap:10px;">
            <button type="button" class="btn-outline" data-action="admin-lock">🔒 Lock Vault</button>
            <button type="button" class="btn-outline" data-action="nav-home">🏠 Exit</button>
          </div>
        </div>
        <div class="admin-founder-card">
          <div style="display:flex;align-items:center;gap:12px;min-width:0;">
            <img
              src="${escapeHtml(getFounderPhotoSrc())}"
              alt="Aditya Patel Founder Photo"
              class="admin-founder-avatar"
              referrerpolicy="no-referrer"
            />
            <div style="min-width:0;">
              <div style="font-family:var(--font-display);font-weight:700;font-size:0.98rem;color:#FDE047;">
                👑 Founder Profile Photo (Aditya Patel)
              </div>
              <div style="font-size:0.76rem;color:var(--text-muted);margin-top:2px;">
                ${state.data.founderPhoto ? 'Real photo active &amp; synced live to Firestore' : 'Using default 3D Developer Crown Avatar'}
              </div>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <input id="adm-founder-photo-input" type="file" accept="image/*" class="hidden" />
            <button type="button" class="btn-primary" style="padding:8px 14px;font-size:0.82rem;" data-action="admin-trigger-founder-upload">
              📸 Upload Founder Photo
            </button>
            ${
              state.data.founderPhoto
                ? `<button type="button" class="btn-outline" style="padding:8px 12px;font-size:0.78rem;" data-action="admin-reset-founder-photo">Reset 3D Avatar</button>`
                : ''
            }
          </div>
        </div>
        <div class="admin-tabs">${tabsHtml}</div>
      </div>

      ${tabBody}
    </section>
  `;
}

// ==========================================================================
// Modals & Full-Screen Lightbox
// ==========================================================================

function renderModals() {
  const modalRoot = document.getElementById('modal-root');
  const lightboxRoot = document.getElementById('lightbox-root');
  if (!modalRoot || !lightboxRoot) return;

  // 0. Royal Dark-Mode Founder & Creator Profile Modal (Aditya Patel)
  if (state.founderModalOpen) {
    const founderVipCard = getFounderVipCardData();
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modals-backdrop">
        <div class="modal-panel founder-modal-panel">
          <button type="button" id="close-founder-modal" class="modal-close-btn founder-modal-close" data-action="close-modals" aria-label="Close founder profile">✕</button>
          <div class="founder-modal-body">
            ${
              state.founderShowVip
                ? `
                  <div class="founder-modal-kicker">👑 ADITYA PATEL • ROYAL VIP CARD 👑</div>
                  ${renderRoyalVipCardHtml(founderVipCard)}
                  <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:4px;width:100%;">
                    <button type="button" class="btn-primary" data-action="download-founder-vip">
                      📥 Download VIP Card
                    </button>
                    <button type="button" class="btn-outline" style="color:#FDE047;border-color:rgba(245,197,24,0.55);" data-action="toggle-founder-vip">
                      ← Back to Founder Profile
                    </button>
                  </div>
                `
                : `
                  <div class="founder-modal-kicker">👑 FOUNDER &amp; CREATOR PROFILE 👑</div>
                  <div class="founder-photo-ring">
                    <div class="founder-photo-frame">
                      <img src="${escapeHtml(getFounderPhotoSrc())}" alt="Aditya Patel" referrerpolicy="no-referrer" />
                    </div>
                  </div>
                  <div>
                    <h2 class="founder-modal-name">${escapeHtml(FOUNDER_PROFILE.name)}</h2>
                    <div class="founder-modal-subtitle">${escapeHtml(FOUNDER_PROFILE.subtitle)}</div>
                  </div>
                  <div class="founder-title-pill">${escapeHtml(FOUNDER_PROFILE.title)}</div>
                  <div class="founder-bio-card">${escapeHtml(FOUNDER_PROFILE.bio)}</div>
                  <button type="button" class="founder-vip-cta" data-action="toggle-founder-vip">
                    🎫 View My Royal VIP Card
                  </button>
                `
            }
          </div>
        </div>
      </div>
    `;
    bindVipCardTilt();
    lightboxRoot.innerHTML = '';
    return;
  }

  // 1. Huge 92% x 80% Student Profile Modal (with built-in VIP Pass toggle)
  if (state.selectedStudentId) {
    const idx = state.data.students.findIndex((s) => s.id === state.selectedStudentId);
    const student = state.data.students[idx];
    if (student) {
      const bdayLabel = formatMonthDayLabel(student.birthday);
      const vipCard = {
        name: student.name,
        funnyTitle: student.funnyTitle,
        bio: student.description,
        bgColor: student.bgColor,
        avatarSrc: getStudentAvatarSrc(student),
        avatarCrop: getStudentAvatarCrop(student),
        vipId: computeVipIdNumber(student.name, Math.max(0, idx)),
      };

      modalRoot.innerHTML = `
        <div class="modal-backdrop" data-action="close-modals-backdrop">
          <div class="modal-panel profile-modal-panel">
            <button type="button" class="modal-close-btn" data-action="close-modals" aria-label="Close modal">✕</button>

            <div style="padding:26px 24px 30px;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:16px;">
              ${
                state.profileShowVip
                  ? `
                    ${renderRoyalVipCardHtml(vipCard)}
                    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:6px;">
                      <button type="button" class="btn-primary" data-action="download-profile-vip">
                        📥 Download VIP Card
                      </button>
                      <button type="button" class="btn-outline" data-action="toggle-profile-vip">
                        ← Back to Profile
                      </button>
                    </div>
                  `
                  : `
                    ${renderAvatarHtml(student, { size: 150, animate: true })}
                    <h2 style="font-size:30px;line-height:1.2;">${escapeHtml(student.name)}</h2>
                    <div style="font-family:var(--font-display);font-weight:700;font-size:22px;color:var(--gold);line-height:1.3;">
                      ${escapeHtml(student.funnyTitle)}
                    </div>
                    ${
                      bdayLabel
                        ? `<div style="font-size:0.86rem;font-weight:700;color:var(--cyan);">🎂 Birthday: ${escapeHtml(bdayLabel)}</div>`
                        : ''
                    }
                    <p style="font-size:20px;line-height:1.55;max-width:660px;color:var(--text-main);opacity:0.92;">
                      ${escapeHtml(student.description)}
                    </p>
                    <div style="margin-top:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
                      <button type="button" class="btn-primary" data-action="toggle-profile-vip">
                        🪪 View &amp; Download VIP Pass
                      </button>
                    </div>
                  `
              }
            </div>
          </div>
        </div>
      `;
      bindVipCardTilt();
      lightboxRoot.innerHTML = '';
      return;
    }
  }

  // 2. Royal Navy Blue & Gold Luxury VIP Digital ID Card Modal
  if (state.vipModalOpen) {
    const activeCard = getActiveVipCardData();
    const chipsHtml = state.data.students
      .map(
        (st) => `
          <button
            type="button"
            class="chip-btn ${state.vipSelectedStudentId === st.id ? 'active' : ''}"
            data-action="vip-pick-student"
            data-id="${escapeHtml(st.id)}"
          >
            ${escapeHtml(st.name)}
          </button>
        `
      )
      .join('');

    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modals-backdrop">
        <div class="modal-panel">
          <button type="button" id="close-vip-modal" class="modal-close-btn" data-action="close-modals" aria-label="Close VIP Pass modal">✕</button>

          <div class="vip-modal-grid">
            <div style="display:flex;flex-direction:column;gap:16px;">
              <div>
                <h2 style="font-size:1.58rem;">🪪 Class 8 Royal VIP Pass</h2>
                <p style="font-size:0.84rem;color:var(--text-muted);margin-top:3px;">
                  Select any classmate or enter a custom name to download your HD Royal Gold VIP ID Card!
                </p>
              </div>

              <div class="segmented-group">
                <button
                  type="button"
                  class="segmented-btn ${state.vipMode === 'classmate' ? 'active' : ''}"
                  data-action="vip-mode"
                  data-mode="classmate"
                >
                  🌟 Pick Classmate
                </button>
                <button
                  type="button"
                  class="segmented-btn ${state.vipMode === 'custom' ? 'active' : ''}"
                  data-action="vip-mode"
                  data-mode="custom"
                >
                  ✏️ Custom Name
                </button>
              </div>

              ${
                state.vipMode === 'classmate'
                  ? `
                    <div>
                      <label class="field-label">Select Classmate</label>
                      <div id="vip-classmate-pills" style="display:flex;flex-wrap:wrap;gap:7px;">${chipsHtml}</div>
                    </div>
                  `
                  : `
                    <div style="display:flex;flex-direction:column;gap:10px;">
                      <div>
                        <label class="field-label" for="vip-custom-name">Your Name</label>
                        <input id="vip-custom-name" class="field-input" value="${escapeHtml(state.vipCustom.name)}" placeholder="Enter your name" />
                      </div>
                      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                        <div>
                          <label class="field-label" for="vip-custom-title">VIP Title</label>
                          <input id="vip-custom-title" class="field-input" value="${escapeHtml(state.vipCustom.title)}" placeholder="Class 8 Legend ⭐" />
                        </div>
                        <div>
                          <label class="field-label" for="vip-custom-gender">3D Avatar Style</label>
                          <select id="vip-custom-gender" class="field-select">
                            <option value="boy" ${state.vipCustom.gender === 'boy' ? 'selected' : ''}>Boy</option>
                            <option value="girl" ${state.vipCustom.gender === 'girl' ? 'selected' : ''}>Girl</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label class="field-label" for="vip-custom-bio">2-Line Bio</label>
                        <input id="vip-custom-bio" class="field-input" value="${escapeHtml(state.vipCustom.bio)}" placeholder="Short fun bio for your card..." />
                      </div>
                      <div>
                        <label class="field-label" for="vip-custom-photo">Optional Photo Upload</label>
                        <input id="vip-custom-photo" type="file" accept="image/*" class="field-input" style="padding:8px;" />
                      </div>
                    </div>
                  `
              }

              <button type="button" id="download-vip-btn" class="btn-primary" style="width:100%;" data-action="download-vip">
                📥 Download VIP Card
              </button>
            </div>

            <div id="vip-live-preview-slot">
              ${renderRoyalVipCardHtml(activeCard)}
            </div>
          </div>
        </div>
      </div>
    `;
    bindVipCardTilt();
    bindVipModalControls();
    bindVipCustomInputs();
    lightboxRoot.innerHTML = '';
    return;
  }

  // 3. Class ki Gallery 2-Column Modal
  if (state.galleryModalOpen) {
    const photos = state.data.galleryPhotos;
    const gridHtml = photos.length
      ? `
        <div class="gallery-modal-grid">
          ${photos
            .map(
              (p, idx) => `
                <button type="button" class="gallery-photo-card" data-action="open-lightbox" data-index="${idx}">
                  <img src="${escapeHtml(p.imageData)}" alt="${escapeHtml(p.caption)}" loading="lazy" />
                  <div style="padding:10px 12px;font-size:0.84rem;font-weight:700;color:var(--text-main);">
                    ${escapeHtml(p.caption)}
                  </div>
                </button>
              `
            )
            .join('')}
        </div>
      `
      : `
        <div class="gallery-empty-box" style="padding:44px 18px;">
          <div style="font-size:2.8rem;margin-bottom:8px;">📸</div>
          <h3 style="font-size:1.25rem;">Gallery is Waiting for Photos!</h3>
          <p style="font-size:0.86rem;color:var(--text-muted);margin-top:6px;">
            Class photos uploaded by the Admin will appear here in real time.
          </p>
        </div>
      `;

    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modals-backdrop">
        <div class="modal-panel" style="padding:26px;">
          <button type="button" class="modal-close-btn" data-action="close-modals" aria-label="Close gallery">✕</button>
          <div style="margin-bottom:18px;padding-right:42px;">
            <h2 style="font-size:1.6rem;">📸 Class ki Gallery</h2>
            <p style="font-size:0.85rem;color:var(--text-muted);margin-top:3px;">
              Tap any photo to zoom in full screen (${photos.length} photos)
            </p>
          </div>
          ${gridHtml}
        </div>
      </div>
    `;

    // Full-Screen Photo Lightbox
    if (state.lightboxIndex !== null && photos[state.lightboxIndex]) {
      const p = photos[state.lightboxIndex];
      lightboxRoot.innerHTML = `
        <div class="lightbox-backdrop" data-action="close-lightbox-backdrop">
          <button type="button" class="modal-close-btn" style="top:18px;right:18px;background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3);" data-action="close-lightbox" aria-label="Close lightbox">✕</button>
          ${
            photos.length > 1
              ? `<button type="button" class="lightbox-nav-btn" style="left:16px;" data-action="lightbox-prev" aria-label="Previous photo">‹</button>`
              : ''
          }
          <img src="${escapeHtml(p.imageData)}" alt="${escapeHtml(p.caption)}" class="lightbox-img" />
          <p style="color:#ffffff;font-family:var(--font-display);font-weight:700;font-size:1.05rem;margin-top:14px;text-align:center;">
            ${escapeHtml(p.caption)} <span style="opacity:0.7;font-size:0.84rem;">(${state.lightboxIndex + 1} / ${photos.length})</span>
          </p>
          ${
            photos.length > 1
              ? `<button type="button" class="lightbox-nav-btn" style="right:16px;" data-action="lightbox-next" aria-label="Next photo">›</button>`
              : ''
          }
        </div>
      `;
    } else {
      lightboxRoot.innerHTML = '';
    }
    return;
  }

  modalRoot.innerHTML = '';
  lightboxRoot.innerHTML = '';
}

function getBirthdayCelebrationContent() {
  const info = getBirthdayStatus(state.data.students);
  if (info.isToday && info.todayStudents.length > 0) {
    const names = info.todayStudents.map((s) => s.name).join(' & ');
    return {
      isToday: true,
      nameUpper: names.toUpperCase(),
      kicker: '🎂 OFFICIAL CLASS 8 BIRTHDAY BLAST',
      subtitle: `Wishing ${names} an epic year full of top marks, fun, and Class 8 memories! ✨`,
    };
  }
  const up = info.upcomingStudent || { name: 'Saket Mani Pandey', birthday: '02-01' };
  const dateLabel = formatMonthDayLabel(up.birthday) || '1 Feb';
  return {
    isToday: false,
    nameUpper: String(up.name || 'CLASS 8 STAR').toUpperCase(),
    kicker: `🎉 UPCOMING STAR • ${dateLabel.toUpperCase()}`,
    subtitle: `Pre-party blast for ${up.name}'s upcoming birthday on ${dateLabel}! Tap Blast Again for more fireworks! 🎆`,
  };
}

function renderCelebrationOverlay() {
  const root = document.getElementById('celebration-root');
  if (!root) return;
  if (!state.celebrationModalOpen) {
    root.innerHTML = '';
    return;
  }
  const info = getBirthdayCelebrationContent();
  root.innerHTML = `
    <div
      class="bday-overlay-backdrop"
      data-action="close-celebration-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Birthday Celebration Popup"
    >
      <div class="bday-overlay-card" data-action="celebration-card-noop">
        <div class="bday-emoji-stage" aria-hidden="true">
          <span class="bday-bounce-emoji">👑</span>
          <span class="bday-bounce-emoji delay">🎂</span>
          <span class="bday-bounce-emoji delay-2">🥳</span>
        </div>
        <div class="bday-kicker">${escapeHtml(info.kicker)}</div>
        <h2 class="bday-hero-title">🎉 HAPPY BIRTHDAY ${escapeHtml(info.nameUpper)}! 🎉</h2>
        <p class="bday-hero-sub">${escapeHtml(info.subtitle)}</p>
        <div class="bday-actions-row">
          <button type="button" class="bday-blast-btn" data-action="blast-again">
            💥 Blast Again!
          </button>
        </div>
        <div>
          <button type="button" class="bday-close-hint-btn" data-action="close-celebration">
            Tap anywhere to close ✕
          </button>
        </div>
      </div>
    </div>
  `;
}

function triggerMegaBirthdayCelebration({ showPopup = true, fromAuto = false } = {}) {
  fireDualPartyPoppers();
  if (!fromAuto) {
    triggerPartyVibration();
    playMegaCelebrationSound();
  } else {
    try {
      playMegaCelebrationSound();
    } catch {
      // Optional before user gesture
    }
  }
  if (showPopup) {
    state.celebrationModalOpen = true;
    renderCelebrationOverlay();
  }
}

function bindVipCardTilt() {
  const stage = document.querySelector('[data-vip-tilt-stage]');
  const card = document.querySelector('[data-vip-tilt-card]');
  if (!stage || !card) return;
  stage.addEventListener('pointermove', (e) => {
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg)`;
  });
  stage.addEventListener('pointerleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
}

function refreshVipLivePreviewOnly() {
  const slot = document.getElementById('vip-live-preview-slot');
  if (!slot) return;
  slot.innerHTML = renderRoyalVipCardHtml(getActiveVipCardData());
  bindVipCardTilt();
}

function bindVipModalControls() {
  const pillsContainer = document.getElementById('vip-classmate-pills');
  if (pillsContainer) {
    pillsContainer.addEventListener('click', (e) => {
      const pill = e.target instanceof Element ? e.target.closest('[data-action="vip-pick-student"]') : null;
      if (!pill) return;
      e.stopPropagation();
      const id = pill.getAttribute('data-id') || '';
      if (!id) return;
      state.vipSelectedStudentId = id;
      pillsContainer.querySelectorAll('.chip-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-id') === id);
      });
      refreshVipLivePreviewOnly();
    });
  }
}

function bindVipCustomInputs() {
  const nameInput = document.getElementById('vip-custom-name');
  const titleInput = document.getElementById('vip-custom-title');
  const bioInput = document.getElementById('vip-custom-bio');
  const genderSelect = document.getElementById('vip-custom-gender');
  const photoInput = document.getElementById('vip-custom-photo');

  if (nameInput) {
    nameInput.addEventListener('input', () => {
      state.vipCustom.name = nameInput.value;
      refreshVipLivePreviewOnly();
    });
  }
  if (titleInput) {
    titleInput.addEventListener('input', () => {
      state.vipCustom.title = titleInput.value;
      refreshVipLivePreviewOnly();
    });
  }
  if (bioInput) {
    bioInput.addEventListener('input', () => {
      state.vipCustom.bio = bioInput.value;
      refreshVipLivePreviewOnly();
    });
  }
  if (genderSelect) {
    genderSelect.addEventListener('change', () => {
      state.vipCustom.gender = genderSelect.value === 'girl' ? 'girl' : 'boy';
      refreshVipLivePreviewOnly();
    });
  }
  if (photoInput) {
    photoInput.addEventListener('change', async () => {
      const file = photoInput.files && photoInput.files[0];
      if (!file) return;
      try {
        state.vipCustom.photo = await compressImageFile(file, 640, 0.82);
        refreshVipLivePreviewOnly();
      } catch {
        showToast('Could not process selected photo.');
      }
    });
  }
}

// ==========================================================================
// Central Render & Event Wiring
// ==========================================================================

function renderCurrentView() {
  const main = document.getElementById('app-main');
  if (!main) return;

  main.classList.toggle('wide', state.view === 'stars');
  if (state.view === 'home') {
    main.innerHTML = renderHomeView();
  } else if (state.view === 'stars') {
    main.innerHTML = renderStarsView();
  } else {
    main.innerHTML = renderAdminView();
  }

  renderTopBanners();
  renderModals();
  bindDynamicFormListeners();
}

function bindDynamicFormListeners() {
  // 1. Private Student Doubt Form
  const doubtForm = document.getElementById('doubt-form');
  if (doubtForm) {
    doubtForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(doubtForm);
      const studentName = String(fd.get('studentName') || '').trim();
      const subject = String(fd.get('subject') || 'Maths').trim();
      const message = String(fd.get('message') || '').trim();
      if (!studentName || !message) return;

      state.doubtJustSent = true;
      updateData(
        (d) => {
          d.doubts.unshift({
            id: `dbt-${Date.now()}`,
            studentName,
            subject,
            message,
            timestamp: new Date().toISOString(),
            resolved: false,
          });
        },
        { toastMsg: 'Your doubt has been sent privately to the Teacher/Admin!' }
      );
      playPopSound();
    });
  }

  // 2. Secret 2-Layer Admin Security Gate
  const gateForm = document.getElementById('admin-gate-form');
  if (gateForm) {
    gateForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(gateForm);
      if (state.adminStage === 'layer1') {
        const username = String(fd.get('username') || '').trim();
        if (username === ADMIN_LAYER1_USER) {
          state.adminStage = 'layer2';
          state.adminError = '';
          playPopSound();
          renderCurrentView();
          const passInput = document.getElementById('admin-password-input');
          if (passInput) passInput.focus();
        } else {
          state.adminError = 'Invalid username. Access denied.';
          playWrongSound();
          renderCurrentView();
        }
      } else if (state.adminStage === 'layer2') {
        const password = String(fd.get('password') || '').trim();
        if (password === ADMIN_LAYER2_PASS) {
          state.adminStage = 'unlocked';
          state.adminError = '';
          playPopSound();
          showToast('🔓 Admin Vault Unlocked');
          renderCurrentView();
        } else {
          state.adminError = 'Invalid password. Access denied.';
          playWrongSound();
          renderCurrentView();
        }
      }
    });
  }

  // 3. Admin Add/Edit Student Form
  const studentForm = document.getElementById('admin-student-form');
  if (studentForm) {
    const photoInput = document.getElementById('adm-st-photo');
    if (photoInput) {
      photoInput.addEventListener('change', async () => {
        const file = photoInput.files && photoInput.files[0];
        if (!file) return;
        try {
          state.studentForm.customPhoto = await compressImageFile(file, 640, 0.82);
          renderCurrentView();
        } catch {
          showToast('Could not compress selected image.');
        }
      });
    }

    studentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(studentForm);
      const name = String(fd.get('name') || '').trim();
      const gender = fd.get('gender') === 'girl' ? 'girl' : 'boy';
      const funnyTitle = String(fd.get('funnyTitle') || '').trim();
      const description = String(fd.get('description') || '').trim();
      const birthday = String(fd.get('birthday') || '').trim();
      if (!name || !funnyTitle || !description) return;

      const customPhoto = state.studentForm.customPhoto;
      const editId = state.editingStudentId;

      state.editingStudentId = null;
      state.studentForm = {
        name: '',
        gender: 'boy',
        funnyTitle: '',
        description: '',
        birthday: '',
        customPhoto: '',
      };

      updateData(
        (d) => {
          if (editId) {
            const target = d.students.find((s) => s.id === editId);
            if (target) {
              target.name = name;
              target.gender = gender;
              target.funnyTitle = funnyTitle;
              target.description = description;
              target.birthday = birthday;
              if (customPhoto) {
                target.avatarImage = customPhoto;
                target.avatarCrop = 'single';
              }
            }
          } else {
            d.students.push({
              id: `st-${Date.now()}`,
              name,
              gender,
              funnyTitle,
              description,
              birthday,
              avatarImage: customPhoto || '',
              avatarCrop: 'single',
              bgColor: gender === 'girl' ? '#FBCFE8' : '#BAE6FD',
            });
          }
        },
        { toastMsg: editId ? '✅ Student updated!' : '✅ New classmate added!' }
      );
    });
  }

  // 4. Admin Class ki Gallery Upload Form
  const galleryForm = document.getElementById('admin-gallery-form');
  if (galleryForm) {
    const fileInput = document.getElementById('adm-gal-file');
    if (fileInput) {
      fileInput.addEventListener('change', async () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        try {
          state.galleryDraftPhoto = await compressImageFile(file, 960, 0.78);
          renderCurrentView();
        } catch {
          showToast('Could not read selected photo.');
        }
      });
    }

    galleryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(galleryForm);
      const caption = String(fd.get('caption') || '').trim();
      if (!state.galleryDraftPhoto) {
        showToast('Please pick a photo first!');
        return;
      }
      const imgData = state.galleryDraftPhoto;
      state.galleryDraftPhoto = '';
      state.galleryDraftCaption = '';
      updateData(
        (d) => {
          d.galleryPhotos.unshift({
            id: `gal-${Date.now()}`,
            imageData: imgData,
            caption: caption || 'Class 8 Memory 📸',
            createdAt: new Date().toISOString(),
          });
        },
        { toastMsg: '📸 Photo added to Class ki Gallery!' }
      );
    });
  }

  // 5. Admin Send Flash Alert Form
  const alertForm = document.getElementById('admin-alert-form');
  if (alertForm) {
    alertForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(alertForm);
      const message = String(fd.get('message') || '').trim();
      if (!message) {
        showToast('Enter an alert message first!');
        return;
      }
      updateData(
        (d) => {
          d.flashAlert = { message, updatedAt: new Date().toISOString() };
        },
        { toastMsg: '🚨 Flash Alert Broadcasted Live!' }
      );
    });
  }

  // 6. Admin Quiz Question Form
  const quizForm = document.getElementById('admin-quiz-form');
  if (quizForm) {
    quizForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(quizForm);
      const category = fd.get('category') === 'GK' ? 'GK' : 'Maths';
      const question = String(fd.get('question') || '').trim();
      const options = [
        String(fd.get('opt0') || '').trim(),
        String(fd.get('opt1') || '').trim(),
        String(fd.get('opt2') || '').trim(),
        String(fd.get('opt3') || '').trim(),
      ];
      const correctIndex = parseInt(String(fd.get('correctIndex') || '0'), 10) || 0;
      if (!question || options.some((o) => !o)) return;

      updateData(
        (d) => {
          d.quizQuestions.push({
            id: `q-${Date.now()}`,
            category,
            question,
            options,
            correctIndex,
          });
        },
        { toastMsg: '🧠 Quiz question added!' }
      );
    });
  }

  // 7. Admin Firebase Cloud Sync Form
  const fbForm = document.getElementById('admin-firebase-form');
  if (fbForm) {
    fbForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(fbForm);
      const raw = String(fd.get('config') || '');
      const parsed = parseFirebaseConfigInput(raw);
      if (!parsed) {
        firebaseState.lastError = 'Invalid Firebase config JSON — must include apiKey and projectId.';
        showToast(firebaseState.lastError);
        refreshFirebaseAdminUi();
        return;
      }
      await connectFirebaseCloud(parsed, { saveConfig: true, showNotice: true });
    });
  }

  // 8. Admin Founder Photo Upload (Compressed & Synced Live via Firestore class8hub/liveData)
  const founderPhotoInput = document.getElementById('adm-founder-photo-input');
  if (founderPhotoInput) {
    founderPhotoInput.addEventListener('change', async () => {
      const file = founderPhotoInput.files && founderPhotoInput.files[0];
      if (!file) return;
      try {
        const compressed = await compressImageFile(file, 480, 0.78);
        updateData(
          (d) => {
            d.founderPhoto = compressed;
          },
          { toastMsg: '📸 Founder Photo uploaded & synced live!' }
        );
        playPopSound();
      } catch {
        showToast('Could not process selected photo.');
      } finally {
        founderPhotoInput.value = '';
      }
    });
  }
}

// ==========================================================================
// Global Click & Keyboard Delegation
// ==========================================================================

document.addEventListener('click', (e) => {
  const target = e.target instanceof Element ? e.target.closest('[data-action]') : null;
  if (!target) return;

  const action = target.getAttribute('data-action');
  if (!action) return;

  if (action === 'nav-home') {
    state.view = 'home';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderCurrentView();
    return;
  }

  if (action === 'nav-stars') {
    state.view = 'stars';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderCurrentView();
    return;
  }

  if (action === 'scroll-to') {
    const id = target.getAttribute('data-target');
    if (state.view !== 'home') {
      state.view = 'home';
      renderCurrentView();
    }
    setTimeout(() => {
      const el = id ? document.getElementById(id) : null;
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
    return;
  }

  if (action === 'open-founder-modal') {
    state.selectedStudentId = null;
    state.profileShowVip = false;
    state.vipModalOpen = false;
    state.galleryModalOpen = false;
    state.lightboxIndex = null;
    state.founderModalOpen = true;
    state.founderShowVip = false;
    playPopSound();
    renderModals();
    return;
  }

  if (action === 'toggle-founder-vip') {
    state.founderShowVip = !state.founderShowVip;
    playPopSound();
    renderModals();
    return;
  }

  if (action === 'download-founder-vip') {
    void downloadVipIdCardPng(getFounderVipCardData()).then(() => {
      fireQuickCelebration();
      playPopSound();
      showToast('📥 Founder Royal VIP Card Downloaded!');
    });
    return;
  }

  if (action === 'open-vip') {
    state.selectedStudentId = null;
    state.galleryModalOpen = false;
    state.founderModalOpen = false;
    state.founderShowVip = false;
    state.vipModalOpen = true;
    if (!state.data.students.some((s) => s.id === state.vipSelectedStudentId) && state.data.students[0]) {
      state.vipSelectedStudentId = state.data.students[0].id;
    }
    renderModals();
    return;
  }

  if (action === 'open-gallery') {
    state.selectedStudentId = null;
    state.vipModalOpen = false;
    state.founderModalOpen = false;
    state.founderShowVip = false;
    state.galleryModalOpen = true;
    state.lightboxIndex = null;
    renderModals();
    return;
  }

  if (action === 'open-student') {
    state.selectedStudentId = target.getAttribute('data-id');
    state.profileShowVip = false;
    playPopSound();
    renderModals();
    return;
  }

  if (action === 'toggle-profile-vip') {
    state.profileShowVip = !state.profileShowVip;
    renderModals();
    return;
  }

  if (action === 'download-profile-vip') {
    const idx = state.data.students.findIndex((s) => s.id === state.selectedStudentId);
    const st = state.data.students[idx];
    if (!st) return;
    void downloadVipIdCardPng({
      name: st.name,
      funnyTitle: st.funnyTitle,
      bio: st.description,
      bgColor: st.bgColor,
      avatarSrc: getStudentAvatarSrc(st),
      avatarCrop: getStudentAvatarCrop(st),
      vipId: computeVipIdNumber(st.name, Math.max(0, idx)),
    }).then(() => {
      fireQuickCelebration();
      playPopSound();
      showToast('📥 Royal VIP Card Downloaded!');
    });
    return;
  }

  if (action === 'vip-mode') {
    state.vipMode = target.getAttribute('data-mode') === 'custom' ? 'custom' : 'classmate';
    renderModals();
    return;
  }

  if (action === 'vip-pick-student') {
    const id = target.getAttribute('data-id') || '';
    if (!id) return;
    state.vipSelectedStudentId = id;
    const pillsContainer = document.getElementById('vip-classmate-pills');
    if (pillsContainer) {
      pillsContainer.querySelectorAll('.chip-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-id') === id);
      });
      refreshVipLivePreviewOnly();
    } else {
      renderModals();
    }
    return;
  }

  if (action === 'download-vip') {
    const card = getActiveVipCardData();
    void downloadVipIdCardPng(card).then(() => {
      fireQuickCelebration();
      playPopSound();
      showToast('📥 Royal VIP Card Downloaded!');
    });
    return;
  }

  if (action === 'open-lightbox') {
    state.lightboxIndex = parseInt(target.getAttribute('data-index') || '0', 10) || 0;
    renderModals();
    return;
  }

  if (action === 'close-lightbox-backdrop') {
    if (e.target !== target) return;
    state.lightboxIndex = null;
    renderModals();
    return;
  }

  if (action === 'close-lightbox') {
    state.lightboxIndex = null;
    renderModals();
    return;
  }

  if (action === 'lightbox-prev') {
    const len = state.data.galleryPhotos.length;
    if (len > 0 && state.lightboxIndex !== null) {
      state.lightboxIndex = (state.lightboxIndex - 1 + len) % len;
      renderModals();
    }
    return;
  }

  if (action === 'lightbox-next') {
    const len = state.data.galleryPhotos.length;
    if (len > 0 && state.lightboxIndex !== null) {
      state.lightboxIndex = (state.lightboxIndex + 1) % len;
      renderModals();
    }
    return;
  }

  if (action === 'close-modals-backdrop') {
    if (e.target !== target) return;
    state.selectedStudentId = null;
    state.profileShowVip = false;
    state.vipModalOpen = false;
    state.galleryModalOpen = false;
    state.founderModalOpen = false;
    state.founderShowVip = false;
    state.lightboxIndex = null;
    renderModals();
    return;
  }

  if (action === 'close-modals') {
    state.selectedStudentId = null;
    state.profileShowVip = false;
    state.vipModalOpen = false;
    state.galleryModalOpen = false;
    state.founderModalOpen = false;
    state.founderShowVip = false;
    state.lightboxIndex = null;
    renderModals();
    return;
  }

  // Quiz Actions
  if (action === 'quiz-answer') {
    if (state.quizSelected !== null) return;
    const idx = parseInt(target.getAttribute('data-index') || '0', 10);
    const q = state.data.quizQuestions[state.quizIndex];
    if (!q) return;
    state.quizSelected = idx;
    if (idx === q.correctIndex) {
      state.quizScore += 1;
      playPopSound();
      fireQuickCelebration();
    } else {
      playWrongSound();
    }
    renderCurrentView();
    return;
  }

  if (action === 'quiz-next') {
    if (state.quizIndex + 1 >= state.data.quizQuestions.length) {
      state.quizFinished = true;
      fireDualPartyPoppers();
      playPopSound();
    } else {
      state.quizIndex += 1;
      state.quizSelected = null;
    }
    renderCurrentView();
    return;
  }

  if (action === 'quiz-restart') {
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizSelected = null;
    state.quizFinished = false;
    renderCurrentView();
    return;
  }

  // Famous Teachers Chalkboard
  if (action === 'speak-teacher') {
    const id = target.getAttribute('data-id');
    const teacher = FAMOUS_TEACHERS.find((t) => t.id === id);
    if (!teacher) return;
    state.activeTeacherId = teacher.id;
    playDialogueSpeech(teacher.dialogue);
    renderCurrentView();
    return;
  }

  // Admin Vault Actions
  if (action === 'admin-gate-back') {
    state.adminStage = 'layer1';
    state.adminError = '';
    renderCurrentView();
    return;
  }

  if (action === 'admin-lock') {
    state.adminStage = 'layer1';
    state.adminError = '';
    renderCurrentView();
    return;
  }

  if (action === 'admin-tab') {
    state.adminTab = target.getAttribute('data-tab') || 'students';
    renderCurrentView();
    return;
  }

  if (action === 'admin-edit-student') {
    const id = target.getAttribute('data-id');
    const st = state.data.students.find((s) => s.id === id);
    if (!st) return;
    state.editingStudentId = st.id;
    state.studentForm = {
      name: st.name,
      gender: st.gender,
      funnyTitle: st.funnyTitle,
      description: st.description,
      birthday: st.birthday || '',
      customPhoto: '',
    };
    renderCurrentView();
    return;
  }

  if (action === 'admin-cancel-student-edit') {
    state.editingStudentId = null;
    state.studentForm = { name: '', gender: 'boy', funnyTitle: '', description: '', birthday: '', customPhoto: '' };
    renderCurrentView();
    return;
  }

  if (action === 'admin-clear-student-photo') {
    state.studentForm.customPhoto = '';
    renderCurrentView();
    return;
  }

  if (action === 'admin-delete-student') {
    const id = target.getAttribute('data-id');
    if (state.data.students.length <= 1) {
      showToast('At least one classmate must remain.');
      return;
    }
    updateData(
      (d) => {
        d.students = d.students.filter((s) => s.id !== id);
      },
      { toastMsg: '🗑️ Classmate removed.' }
    );
    return;
  }

  if (action === 'admin-delete-photo') {
    const id = target.getAttribute('data-id');
    updateData(
      (d) => {
        d.galleryPhotos = d.galleryPhotos.filter((p) => p.id !== id);
      },
      { toastMsg: '🗑️ Photo removed from gallery.' }
    );
    return;
  }

  if (action === 'admin-clear-alert') {
    updateData(
      (d) => {
        d.flashAlert = null;
      },
      { toastMsg: '✅ Flash Alert cleared.' }
    );
    return;
  }

  if (action === 'admin-delete-quiz') {
    const id = target.getAttribute('data-id');
    updateData(
      (d) => {
        d.quizQuestions = d.quizQuestions.filter((q) => q.id !== id);
      },
      { toastMsg: '🗑️ Quiz question deleted.' }
    );
    return;
  }

  if (action === 'admin-toggle-doubt') {
    const id = target.getAttribute('data-id');
    updateData((d) => {
      const dbt = d.doubts.find((item) => item.id === id);
      if (dbt) dbt.resolved = !dbt.resolved;
    });
    return;
  }

  if (action === 'admin-delete-doubt') {
    const id = target.getAttribute('data-id');
    updateData(
      (d) => {
        d.doubts = d.doubts.filter((item) => item.id !== id);
      },
      { toastMsg: '🗑️ Private doubt deleted.' }
    );
    return;
  }

  if (action === 'admin-fb-push') {
    void pushStateToFirebase().then((ok) => {
      showToast(
        ok
          ? '⬆️ Local data pushed to Firebase Cloud!'
          : `⚠️ ${firebaseState.lastError || 'Firestore write failed.'}`
      );
    });
    return;
  }

  if (action === 'admin-fb-pull') {
    void pullStateFromFirebase().then((ok) => {
      showToast(
        ok
          ? '⬇️ Latest data pulled from Firebase Cloud!'
          : `⚠️ ${firebaseState.lastError || 'Firestore read failed.'}`
      );
    });
    return;
  }

  if (action === 'admin-trigger-founder-upload') {
    const input = document.getElementById('adm-founder-photo-input');
    if (input) input.click();
    return;
  }

  if (action === 'admin-reset-founder-photo') {
    updateData(
      (d) => {
        d.founderPhoto = '';
      },
      { toastMsg: '👑 Restored default 3D Founder Avatar!' }
    );
    return;
  }

  if (action === 'blast-again') {
    e.stopPropagation();
    triggerMegaBirthdayCelebration({ showPopup: true, fromAuto: false });
    return;
  }

  if (action === 'close-celebration') {
    e.stopPropagation();
    state.celebrationModalOpen = false;
    renderCelebrationOverlay();
    return;
  }

  if (action === 'close-celebration-backdrop') {
    state.celebrationModalOpen = false;
    renderCelebrationOverlay();
    return;
  }

  if (action === 'celebration-card-noop') {
    return;
  }

  if (action === 'admin-fb-disconnect') {
    disconnectFirebaseCloud();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (state.celebrationModalOpen) {
      state.celebrationModalOpen = false;
      renderCelebrationOverlay();
    } else if (state.lightboxIndex !== null) {
      state.lightboxIndex = null;
      renderModals();
    } else if (
      state.selectedStudentId ||
      state.vipModalOpen ||
      state.galleryModalOpen ||
      state.founderModalOpen
    ) {
      state.selectedStudentId = null;
      state.profileShowVip = false;
      state.vipModalOpen = false;
      state.galleryModalOpen = false;
      state.founderModalOpen = false;
      state.founderShowVip = false;
      renderModals();
    }
  }
});

// ==========================================================================
// Bootstrap: Header Controls, Secret 5-Tap Crown, Birthday Auto-Confetti, Firebase
// ==========================================================================

function bootstrapApp() {
  applyTheme();

  const celebrateBtn = document.getElementById('celebrate-btn');
  if (celebrateBtn) {
    celebrateBtn.addEventListener('click', () => {
      triggerMegaBirthdayCelebration({ showPopup: true, fromAuto: false });
    });
  }

  const brandBtn = document.getElementById('brand-home-btn');
  if (brandBtn) {
    brandBtn.addEventListener('click', () => {
      state.view = 'home';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      renderCurrentView();
    });
  }

  const headerHomeBtn = document.getElementById('header-home-btn');
  if (headerHomeBtn) {
    headerHomeBtn.addEventListener('click', () => {
      state.view = 'home';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      renderCurrentView();
    });
  }

  const neonToggleBtn = document.getElementById('neon-toggle-btn');
  if (neonToggleBtn) {
    neonToggleBtn.addEventListener('click', () => {
      state.isDark = !state.isDark;
      applyTheme();
      playPopSound();
    });
  }

  // Secret 5-Tap Crown Trigger (stops propagation so tapping 👑 5x unlocks Admin Vault without opening Founder Modal)
  const secretCrownBtn = document.getElementById('secret-crown-btn');
  if (secretCrownBtn) {
    secretCrownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.crownTaps += 1;
      if (state.crownTimer) clearTimeout(state.crownTimer);
      state.crownTimer = setTimeout(() => {
        state.crownTaps = 0;
      }, 3500);

      if (state.crownTaps >= 5) {
        state.crownTaps = 0;
        if (state.crownTimer) clearTimeout(state.crownTimer);
        state.founderModalOpen = false;
        state.founderShowVip = false;
        state.view = 'admin';
        state.adminError = '';
        if (state.adminStage !== 'unlocked') {
          state.adminStage = 'layer1';
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderCurrentView();
      }
    });
  }

  // Keyboard support (Enter / Space) on the clickable VIP Founder Badge
  const founderVipBadge = document.getElementById('founder-vip-badge');
  if (founderVipBadge) {
    founderVipBadge.addEventListener('keydown', (e) => {
      if (e.target === secretCrownBtn) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        state.selectedStudentId = null;
        state.profileShowVip = false;
        state.vipModalOpen = false;
        state.galleryModalOpen = false;
        state.lightboxIndex = null;
        state.founderModalOpen = true;
        state.founderShowVip = false;
        playPopSound();
        renderModals();
      }
    });
  }

  renderCurrentView();

  // Auto-fire Mega Birthday Celebration if today matches any student's public birthday
  const bdayInfo = getBirthdayStatus(state.data.students);
  if (bdayInfo.isToday && !state.autoCelebratedOnLoad) {
    state.autoCelebratedOnLoad = true;
    setTimeout(() => {
      triggerMegaBirthdayCelebration({ showPopup: true, fromAuto: true });
    }, 450);
  }

  // Permanently auto-connect to Firebase Cloud Sync (class-8-hub -> (default) -> class8hub/liveData) on load
  void connectFirebaseCloud(DEFAULT_FIREBASE_CONFIG, { saveConfig: false, showNotice: false });

  // Register lightweight PWA service worker & install prompt support
  initPwaSupport();
}

function initPwaSupport() {
  const installBtn = document.getElementById('pwa-install-btn');
  const guideRoot = document.getElementById('pwa-install-root');
  const offlineBadge = document.getElementById('offline-badge');

  const isStandalone = () =>
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;

  const isIosSafari = () => {
    const ua = window.navigator.userAgent || '';
    const isIos = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isSafari = /safari/i.test(ua) && !/crios|fxios|edgios|opios/i.test(ua);
    return isIos && isSafari;
  };

  let deferredInstallPrompt = null;

  const closeIosGuide = () => {
    if (guideRoot) guideRoot.innerHTML = '';
  };

  const openIosGuide = () => {
    if (!guideRoot) return;
    guideRoot.innerHTML = `
      <div class="pwa-guide-backdrop" id="pwa-guide-backdrop" role="dialog" aria-modal="true" aria-labelledby="pwa-guide-title">
        <div class="pwa-guide-card">
          <button type="button" class="pwa-guide-close" id="pwa-guide-close" aria-label="Close install instructions">✕</button>
          <img src="./apple-touch-icon.png" alt="Class 8 Hub icon" class="pwa-guide-icon" />
          <h3 id="pwa-guide-title" class="pwa-guide-title">Install Class 8 Hub</h3>
          <p class="pwa-guide-text">
            Tap the <strong>Share</strong> button in Safari, then choose <strong>Add to Home Screen</strong> to launch Class 8 Hub like a native app.
          </p>
          <button type="button" class="pwa-guide-ok" id="pwa-guide-ok">Got It</button>
        </div>
      </div>
    `;
    const backdrop = document.getElementById('pwa-guide-backdrop');
    const closeBtn = document.getElementById('pwa-guide-close');
    const okBtn = document.getElementById('pwa-guide-ok');
    if (closeBtn) closeBtn.addEventListener('click', closeIosGuide);
    if (okBtn) okBtn.addEventListener('click', closeIosGuide);
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeIosGuide();
      });
    }
  };

  const syncInstallButton = () => {
    if (!installBtn) return;
    if (isStandalone()) {
      installBtn.classList.add('hidden');
      return;
    }
    if (deferredInstallPrompt || isIosSafari()) {
      installBtn.classList.remove('hidden');
    } else {
      installBtn.classList.add('hidden');
    }
  };

  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      if (deferredInstallPrompt) {
        try {
          deferredInstallPrompt.prompt();
          const result = await deferredInstallPrompt.userChoice;
          if (result && result.outcome === 'accepted') {
            showToast('📲 Class 8 Hub installed!');
          }
        } catch {
          // Ignore cancelled/unsupported prompt errors
        } finally {
          deferredInstallPrompt = null;
          syncInstallButton();
        }
        return;
      }
      if (isIosSafari() && !isStandalone()) {
        openIosGuide();
      }
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    syncInstallButton();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    closeIosGuide();
    syncInstallButton();
    showToast('✅ Class 8 Hub added to Home Screen!');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && guideRoot && guideRoot.innerHTML) {
      closeIosGuide();
    }
  });

  const syncOfflineBadge = () => {
    if (!offlineBadge) return;
    offlineBadge.classList.toggle('hidden', navigator.onLine !== false);
  };
  window.addEventListener('online', syncOfflineBadge);
  window.addEventListener('offline', syncOfflineBadge);
  syncOfflineBadge();
  syncInstallButton();

  // Register basic lightweight service worker (skips Firebase/external requests)
  if ('serviceWorker' in navigator) {
    const registerSw = () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Silently ignore registration issues on unsupported/restricted origins
      });
    };
    if (document.readyState === 'complete') {
      registerSw();
    } else {
      window.addEventListener('load', registerSw, { once: true });
    }
  }
}

bootstrapApp();
