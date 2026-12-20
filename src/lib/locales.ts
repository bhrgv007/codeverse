/**
 * Pluggable native-language registry for CodeVerse.
 * Strict language separation keeps the UI, navigation, code keywords,
 * and interview definitions in English while swapping only explanation packs.
 */
export type SupportedTeachingLocale = "en" | "te" | "hi" | "ta" | "kn" | "ml";

export interface TeachingLocaleMeta {
  code: SupportedTeachingLocale;
  name: string;
  nativeName: string;
  ttsLocale: string;
  edgeVoiceFemale: string;
  edgeVoiceMale: string;
  status: "active" | "planned";
}

export const TEACHING_LOCALES: TeachingLocaleMeta[] = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    ttsLocale: "en-IN",
    edgeVoiceFemale: "en-IN-NeerjaNeural",
    edgeVoiceMale: "en-IN-PrabhatNeural",
    status: "active",
  },
  {
    code: "te",
    name: "Telugu",
    nativeName: "తెలుగు",
    ttsLocale: "te-IN",
    edgeVoiceFemale: "te-IN-ShrutiNeural",
    edgeVoiceMale: "te-IN-MohanNeural",
    status: "active",
  },
  {
    code: "hi",
    name: "Hindi",
    nativeName: "हिन्दी",
    ttsLocale: "hi-IN",
    edgeVoiceFemale: "hi-IN-SwaraNeural",
    edgeVoiceMale: "hi-IN-MadhurNeural",
    status: "planned",
  },
  {
    code: "ta",
    name: "Tamil",
    nativeName: "தமிழ்",
    ttsLocale: "ta-IN",
    edgeVoiceFemale: "ta-IN-PallaviNeural",
    edgeVoiceMale: "ta-IN-ValluvarNeural",
    status: "planned",
  },
  {
    code: "kn",
    name: "Kannada",
    nativeName: "ಕನ್ನಡ",
    ttsLocale: "kn-IN",
    edgeVoiceFemale: "kn-IN-SapnaNeural",
    edgeVoiceMale: "kn-IN-GaganNeural",
    status: "planned",
  },
  {
    code: "ml",
    name: "Malayalam",
    nativeName: "മലയാളം",
    ttsLocale: "ml-IN",
    edgeVoiceFemale: "ml-IN-SobhanaNeural",
    edgeVoiceMale: "ml-IN-MidhunNeural",
    status: "planned",
  },
];

export function getActiveLocale(): TeachingLocaleMeta {
  return TEACHING_LOCALES[0];
}
