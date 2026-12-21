import type { SupportedTeachingLocale } from "@/lib/locales";

export interface UIStrings {
  back: string;
  next: string;
  complete: string;
  nextLesson: string;
  allDone: string;
  completed: string;
  inThisLesson: string;
  stepOf: (step: number, total: number) => string;
  minBadge: (mins: number) => string;
  stepsCount: (count: number) => string;
  takeaway: string;
  inOneLine: string;
  backToDashboard: string;
  reelBtn: string;
  translating: string;
  reExplainNative: (lang: string) => string;
  insideTheBlock: (name: string) => string;
  nav: {
    dashboard: string;
    paths: string;
    certifications: string;
    learn: string;
    examples: string;
    explore: string;
    arcade: string;
    mistakes: string;
    reels: string;
    practice: string;
    interviews: string;
    playground: string;
    challenges: string;
    revision: string;
    aiTutor: string;
    projects: string;
    leaderboard: string;
    achievements: string;
    profile: string;
    portfolio: string;
    teacher: string;
    settings: string;
    admin: string;
  };
  mobile: {
    home: string;
    learn: string;
    reels: string;
    code: string;
    tutor: string;
  };
}

const EN: UIStrings = {
  back: "Back",
  next: "Next",
  complete: "Complete",
  nextLesson: "Next Lesson",
  allDone: "All Done!",
  completed: "Completed",
  inThisLesson: "IN THIS LESSON",
  stepOf: (s, t) => `STEP ${s} OF ${t}`,
  minBadge: (m) => `${m} min`,
  stepsCount: (c) => `${c} steps`,
  takeaway: "Remember this",
  inOneLine: "In 1 Line",
  backToDashboard: "Back to Dashboard",
  reelBtn: "60s Reel",
  translating: "Crafting native explanation...",
  reExplainNative: (l) => `Refresh ${l} explanation`,
  insideTheBlock: (n) => `INSIDE ${n.toUpperCase()}`,
  nav: {
    dashboard: "Dashboard",
    paths: "Career Paths",
    certifications: "Certifications",
    learn: "Learn Worlds",
    examples: "Real-World Lab",
    explore: "Explore India",
    arcade: "Code Arcade",
    mistakes: "Mistake Museum",
    reels: "Concept Reels",
    practice: "Practice",
    interviews: "Mock Interviews",
    playground: "Playground",
    challenges: "Boss Battles",
    revision: "Revision",
    aiTutor: "AI Tutor",
    projects: "Projects",
    leaderboard: "Leaderboard",
    achievements: "Achievements",
    profile: "Profile",
    portfolio: "Portfolio",
    teacher: "Teacher View",
    settings: "Settings",
    admin: "Admin CMS",
  },
  mobile: { home: "Home", learn: "Learn", reels: "Reels", code: "Code", tutor: "Tutor" },
};

const TE: UIStrings = {
  back: "వెనుకకు",
  next: "తర్వాత",
  complete: "పూర్తి చేయండి",
  nextLesson: "తర్వాత పాఠం",
  allDone: "అన్నీ పూర్తయ్యాయి!",
  completed: "పూర్తయింది",
  inThisLesson: "ఈ పాఠంలో",
  stepOf: (s, t) => `అడుగు ${s} / ${t}`,
  minBadge: (m) => `${m} నిమి`,
  stepsCount: (c) => `${c} అడుగులు`,
  takeaway: "ముఖ్యమైన మాట",
  inOneLine: "ఒక్క మాటలో",
  backToDashboard: "డ్యాష్‌బోర్డ్‌కు తిరిగి",
  reelBtn: "60సె రీల్",
  translating: "తెలుగులో సులువుగా రాస్తున్నాం...",
  reExplainNative: () => "తెలుగులో మళ్ళీ చూపించండి",
  insideTheBlock: (n) => `${n.toUpperCase()} లోపల ఏం జరుగుతుంది`,
  nav: {
    dashboard: "డ్యాష్‌బోర్డ్",
    paths: "కెరీర్ మార్గాలు",
    certifications: "సర్టిఫికేషన్లు",
    learn: "వరల్డ్స్ నేర్చుకోండి",
    examples: "రియల్-వరల్డ్ ల్యాబ్",
    explore: "ఇండియా ఎక్స్‌ప్లోర్",
    arcade: "కోడ్ ఆర్కేడ్",
    mistakes: "తప్పుల మ్యూజియం",
    reels: "కాన్సెప్ట్ రీల్స్",
    practice: "ప్రాక్టీస్",
    interviews: "మాక్ ఇంటర్వ్యూలు",
    playground: "ప్లేగ్రౌండ్",
    challenges: "బాస్ బ్యాటిల్స్",
    revision: "రివిజన్",
    aiTutor: "AI ట్యూటర్",
    projects: "ప్రాజెక్టులు",
    leaderboard: "లీడర్‌బోర్డ్",
    achievements: "సాధనలు",
    profile: "ప్రొఫైల్",
    portfolio: "పోర్ట్‌ఫోలియో",
    teacher: "టీచర్ వ్యూ",
    settings: "సెట్టింగ్‌లు",
    admin: "అడ్మిన్ CMS",
  },
  mobile: { home: "హోమ్", learn: "నేర్చుకో", reels: "రీల్స్", code: "కోడ్", tutor: "ట్యూటర్" },
};

const HI: UIStrings = {
  back: "पीछे",
  next: "आगे",
  complete: "पूरा करें",
  nextLesson: "अगला पाठ",
  allDone: "सब पूरा!",
  completed: "पूरा हुआ",
  inThisLesson: "इस पाठ में",
  stepOf: (s, t) => `चरण ${s} / ${t}`,
  minBadge: (m) => `${m} मिनट`,
  stepsCount: (c) => `${c} चरण`,
  takeaway: "मुख्य बात",
  inOneLine: "एक लाइन में",
  backToDashboard: "डैशबोर्ड पर लौटें",
  reelBtn: "60s रील",
  translating: "सरल हिंदी में समझा रहे हैं...",
  reExplainNative: () => "हिंदी में फिर से समझाएँ",
  insideTheBlock: (n) => `${n.toUpperCase()} के अंदर क्या होता है`,
  nav: {
    dashboard: "डैशबोर्ड",
    paths: "करियर पाथ",
    certifications: "सर्टिफिकेशन",
    learn: "लर्न वर्ल्ड्स",
    examples: "रियल-वर्ल्ड लैब",
    explore: "इंडिया एक्सप्लोर",
    arcade: "कोड आर्केड",
    mistakes: "गलती संग्रहालय",
    reels: "कॉन्सेप्ट रील्स",
    practice: "प्रैक्टिस",
    interviews: "मॉक इंटरव्यू",
    playground: "प्लेग्राउंड",
    challenges: "बॉस बैटल्स",
    revision: "रिवीज़न",
    aiTutor: "AI ट्यूटर",
    projects: "प्रोजेक्ट्स",
    leaderboard: "लीडरबोर्ड",
    achievements: "उपलब्धियाँ",
    profile: "प्रोफ़ाइल",
    portfolio: "पोर्टफोलियो",
    teacher: "टीचर व्यू",
    settings: "सेटिंग्स",
    admin: "एडमिन CMS",
  },
  mobile: { home: "होम", learn: "सीखें", reels: "रील्स", code: "कोड", tutor: "ट्यूटर" },
};

const TA: UIStrings = {
  back: "பின்",
  next: "அடுத்து",
  complete: "முடிக்கவும்",
  nextLesson: "அடுத்த பாடம்",
  allDone: "முடிந்தது!",
  completed: "முடிந்தது",
  inThisLesson: "இந்தப் பாடத்தில்",
  stepOf: (s, t) => `படி ${s} / ${t}`,
  minBadge: (m) => `${m} நிமி`,
  stepsCount: (c) => `${c} படிகள்`,
  takeaway: "முக்கிய கருத்து",
  inOneLine: "ஒரே வரியில்",
  backToDashboard: "டாஷ்போர்டுக்குத் திரும்பு",
  reelBtn: "60வி ரீல்",
  translating: "தமிழில் எளிதாக விளக்குகிறோம்...",
  reExplainNative: () => "தமிழில் மீண்டும் காட்டு",
  insideTheBlock: (n) => `${n.toUpperCase()} உள்ளே என்ன நடக்கிறது`,
  nav: {
    dashboard: "டாஷ்போர்டு",
    paths: "பணி பாதைகள்",
    certifications: "சான்றிதழ்கள்",
    learn: "உலகங்கள்",
    examples: "ரியல்-வேர்ல்டு லேப்",
    explore: "இந்தியா எக்ஸ்ப்ளோர்",
    arcade: "கோட் ஆர்கேட்",
    mistakes: "தவறு அருங்காட்சியகம்",
    reels: "கான்செப்ட் ரீல்ஸ்",
    practice: "பயிற்சி",
    interviews: "நேர்காணல்கள்",
    playground: "ப்ளேகிரவுண்ட்",
    challenges: "பாஸ் பேட்டில்",
    revision: "மீள்பார்வை",
    aiTutor: "AI ஆசிரியர்",
    projects: "திட்டங்கள்",
    leaderboard: "முன்னிலை பட்டியல்",
    achievements: "சாதனைகள்",
    profile: "சுயவிவரம்",
    portfolio: "போர்ட்ஃபோலியோ",
    teacher: "ஆசிரியர் பார்வை",
    settings: "அமைப்புகள்",
    admin: "நிர்வாகம் CMS",
  },
  mobile: { home: "முகப்பு", learn: "கற்க", reels: "ரீல்ஸ்", code: "கோட்", tutor: "ஆசிரியர்" },
};

const KN: UIStrings = {
  back: "ಹಿಂದೆ",
  next: "ಮುಂದೆ",
  complete: "ಪೂರ್ಣಗೊಳಿಸಿ",
  nextLesson: "ಮುಂದಿನ ಪಾಠ",
  allDone: "ಎಲ್ಲ ಮುಗಿಯಿತು!",
  completed: "ಪೂರ್ಣ",
  inThisLesson: "ಈ ಪಾಠದಲ್ಲಿ",
  stepOf: (s, t) => `ಹಂತ ${s} / ${t}`,
  minBadge: (m) => `${m} ನಿಮಿ`,
  stepsCount: (c) => `${c} ಹಂತಗಳು`,
  takeaway: "ಮುಖ್ಯ ಅಂಶ",
  inOneLine: "ಒಂದು ಸಾಲಿನಲ್ಲಿ",
  backToDashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
  reelBtn: "60ಸೆ ರೀಲ್",
  translating: "ಸರಳ ಕನ್ನಡದಲ್ಲಿ ವಿವರಿಸುತ್ತಿದ್ದೇವೆ...",
  reExplainNative: () => "ಕನ್ನಡದಲ್ಲಿ ಮತ್ತೆ ತೋರಿಸಿ",
  insideTheBlock: (n) => `${n.toUpperCase()} ಒಳಗೆ ಏನಾಗುತ್ತದೆ`,
  nav: {
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    paths: "ಕರಿಯರ್ ಪಾತ್‌ಗಳು",
    certifications: "ಸರ್ಟಿಫಿಕೇಷನ್ಸ್",
    learn: "ಲರ್ನ್ ವರ್ಲ್ಡ್ಸ್",
    examples: "ರಿಯಲ್-ವರ್ಲ್ಡ್ ಲ್ಯಾಬ್",
    explore: "ಇಂಡಿಯಾ ಎಕ್ಸ್‌ಪ್ಲೋರ್",
    arcade: "ಕೋಡ್ ಆರ್ಕೇಡ್",
    mistakes: "ತಪ್ಪುಗಳ ಮ್ಯೂಸಿಯಂ",
    reels: "ಕಾನ್ಸೆಪ್ಟ್ ರೀಲ್ಸ್",
    practice: "ಅಭ್ಯಾಸ",
    interviews: "ಮಾಕ್ ಇಂಟರ್ವ್ಯೂ",
    playground: "ಪ್ಲೇಗ್ರೌಂಡ್",
    challenges: "ಬಾಸ್ ಬ್ಯಾಟಲ್",
    revision: "ಪುನರಾವರ್ತನೆ",
    aiTutor: "AI ಗುರು",
    projects: "ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು",
    leaderboard: "ಲೀಡರ್‌ಬೋರ್ಡ್",
    achievements: "ಸಾಧನೆಗಳು",
    profile: "ಪ್ರೊಫೈಲ್",
    portfolio: "ಪೋರ್ಟ್‌ಫೋಲಿಯೋ",
    teacher: "ಶಿಕ್ಷಕರ ವೀಕ್ಷಣೆ",
    settings: "ಸೆಟ್ಟಿಂಗ್ಸ್",
    admin: "ಅಡ್ಮಿನ್ CMS",
  },
  mobile: { home: "ಹೋಮ್", learn: "ಕಲಿ", reels: "ರೀಲ್ಸ್", code: "ಕೋಡ್", tutor: "ಗುರು" },
};

const ML: UIStrings = {
  back: "പിന്നിലേക്ക്",
  next: "അടുത്തത്",
  complete: "പൂർത്തിയാക്കുക",
  nextLesson: "അടുത്ത പാഠം",
  allDone: "എല്ലാം പൂർത്തിയായി!",
  completed: "പൂർത്തിയായി",
  inThisLesson: "ഈ പാഠത്തിൽ",
  stepOf: (s, t) => `ഘട്ടം ${s} / ${t}`,
  minBadge: (m) => `${m} മിനിറ്റ്`,
  stepsCount: (c) => `${c} ഘട്ടങ്ങൾ`,
  takeaway: "പ്രധാന ആശയം",
  inOneLine: "ഒരു വരിയിൽ",
  backToDashboard: "ഡാഷ്‌ബോർഡിലേക്ക്",
  reelBtn: "60സെ റീൽ",
  translating: "മലയാളത്തിൽ ലളിതമായി വിശദീകരിക്കുന്നു...",
  reExplainNative: () => "മലയാളത്തിൽ വീണ്ടും കാണിക്കുക",
  insideTheBlock: (n) => `${n.toUpperCase()} ഉള്ളിൽ എന്താണ് നടക്കുന്നത്`,
  nav: {
    dashboard: "ഡാഷ്‌ബോർഡ്",
    paths: "കരിയർ പാത്തുകൾ",
    certifications: "സർട്ടിഫിക്കേഷനുകൾ",
    learn: "വേൾഡ്സ് പഠിക്കാം",
    examples: "റിയൽ-വേൾഡ് ലാബ്",
    explore: "ഇന്ത്യ എക്സ്പ്ലോർ",
    arcade: "കോഡ് ആർക്കേഡ്",
    mistakes: "തെറ്റ് മ്യൂസിയം",
    reels: "കോൺസെപ്റ്റ് റീൽസ്",
    practice: "പ്രാക്ടീസ്",
    interviews: "മോക്ക് ഇന്റർവ്യൂ",
    playground: "പ്ലേഗ്രൗണ്ട്",
    challenges: "ബോസ് ബാറ്റിൽ",
    revision: "റിവിഷൻ",
    aiTutor: "AI ട്യൂട്ടർ",
    projects: "പ്രോജക്റ്റുകൾ",
    leaderboard: "ലീഡർബോർഡ്",
    achievements: "നേട്ടങ്ങൾ",
    profile: "പ്രൊഫൈൽ",
    portfolio: "പോർട്ട്‌ഫോളിയോ",
    teacher: "ടീച്ചർ വ്യൂ",
    settings: "സെറ്റിംഗ്സ്",
    admin: "അഡ്മിൻ CMS",
  },
  mobile: { home: "ഹോം", learn: "പഠിക്കാം", reels: "റീൽസ്", code: "കോഡ്", tutor: "ട്യൂട്ടർ" },
};

const DICT: Record<SupportedTeachingLocale, UIStrings> = {
  en: EN,
  te: TE,
  hi: HI,
  ta: TA,
  kn: KN,
  ml: ML,
};

export function getUIStrings(locale: SupportedTeachingLocale | undefined): UIStrings {
  return DICT[locale ?? "en"] ?? EN;
}
