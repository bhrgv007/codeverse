import type { SupportedTeachingLocale } from "@/lib/locales";

export type ReviewStatus = "draft" | "native-review" | "published";

export interface LocalizedConceptPack {
  hook: string;
  analogy: string;
  commonMistakeBeforeRule: string;
  whereThisBreaks: string;
  status: ReviewStatus;
}

/**
 * Language-neutral Concept Card (from the target Content Pipeline architecture).
 * Each locale is authored natively from this shared structure rather than
 * literally translated word-for-word.
 */
export interface ConceptCard {
  id: string;
  domain: "fundamentals" | "oop" | "dsa" | "systems" | "ai";
  skillLevel: "Beginner" | "Intermediate" | "Advanced";
  minutes: number;
  usedInProduct: string;
  tryThisNext: string;
  code: string;
  expectedFirstLine: string;
  locales: Partial<Record<SupportedTeachingLocale, LocalizedConceptPack>>;
}

export const CONCEPT_CARDS: ConceptCard[] = [
  {
    id: "variables-upi-balance",
    domain: "fundamentals",
    skillLevel: "Beginner",
    minutes: 5,
    usedInProduct: "UPI apps (PhonePe / GPay)",
    tryThisNext: "Add a ₹100 cashback line and print the updated balance.",
    code: `balance = 1000\npaid = 250\nbalance = balance - paid\nprint(balance)`,
    expectedFirstLine: "750",
    locales: {
      en: {
        hook: "Your UPI app shows ₹1,000. You pay ₹250 for lunch. Where does the new number ₹750 come from?",
        analogy: "A variable is a labeled box. `balance = 1000` puts 1000 in the box; `balance = balance - paid` swaps it for 750.",
        commonMistakeBeforeRule: "Most people write `paid = balance - paid` by mistake and overwrite the bill instead of the wallet balance.",
        whereThisBreaks: "Plain variables disappear when the program stops — real UPI wallets persist balances in a database transaction.",
        status: "published",
      },
      te: {
        hook: "మీ UPI యాప్‌లో ₹1,000 ఉన్నాయి. ₹250 lunch కి pay చేశారు. కొత్త balance ₹750 ఎక్కడి నుండి వచ్చింది?",
        analogy: "Variable అంటే పేరు రాసిన చిన్న box లాంటిది. పాత number తీసి కొత్త number పెట్టడమే reassignment.",
        commonMistakeBeforeRule: "చాలామంది పొరపాటున `paid = balance - paid` రాసి, wallet balance కి బదులు bill value మార్చేస్తారు.",
        whereThisBreaks: "Program ఆగిపోతే variable పోతుంది. నిజమైన UPI యాప్‌లు database transaction లో save చేస్తాయి.",
        status: "native-review",
      },
      hi: {
        hook: "आपके UPI ऐप में ₹1,000 थे। आपने ₹250 का खाना pay किया। नया ₹750 कहाँ से आया?",
        analogy: "Variable एक नाम वाला डब्बा है। `balance = balance - paid` पुरानी रकम हटाकर नई रकम रख देता है।",
        commonMistakeBeforeRule: "अक्सर लोग गलती से `paid = balance - paid` लिखकर wallet की जगह bill बदल देते हैं।",
        whereThisBreaks: "Program बंद होते ही variable खत्म हो जाता है। असली UPI ऐप database transaction में data बचाते हैं।",
        status: "draft",
      },
      ta: {
        hook: "உங்கள் UPI ஆப்பில் ₹1,000 உள்ளது. ₹250 சாப்பாட்டுக்கு pay செய்தீர்கள். புதிய ₹750 எப்படி வந்தது?",
        analogy: "Variable என்பது பெயர் ஒட்டிய பெட்டி. பழைய மதிப்பை மாற்றி புதியதை வைப்பதுதான் reassignment.",
        commonMistakeBeforeRule: "பலர் தவறாக `paid = balance - paid` எழுதி wallet balance-க்கு பதில் bill-ஐ மாற்றிவிடுவார்கள்.",
        whereThisBreaks: "Program நின்றால் variable அழிந்துவிடும். நிஜ UPI ஆப்புகள் database transaction பயன்படுத்துகின்றன.",
        status: "draft",
      },
      kn: {
        hook: "ನಿಮ್ಮ UPI ಆಪ್‌ನಲ್ಲಿ ₹1,000 ಇತ್ತು. ₹250 ಊಟಕ್ಕೆ pay ಮಾಡಿದಿರಿ. ಹೊಸ ₹750 ಎಲ್ಲಿಂದ ಬಂತು?",
        analogy: "Variable ಅಂದರೆ ಹೆಸರಿಟ್ಟ ಡಬ್ಬಿ. ಹಳೆಯ ಸಂಖ್ಯೆ ತೆಗೆದು ಹೊಸ ಸಂಖ್ಯೆ ಇಡುವುದೇ reassignment.",
        commonMistakeBeforeRule: "ತುಂಬಾ ಜನ ತಪ್ಪಾಗಿ `paid = balance - paid` ಬರೆದು wallet ಬದಲು bill ಬದಲಾಯಿಸುತ್ತಾರೆ.",
        whereThisBreaks: "Program ನಿಂತರೆ variable ಹೋಗುತ್ತದೆ. ನಿಜವಾದ UPI ಆಪ್‌ಗಳು database transaction ನಲ್ಲಿ ಉಳಿಸುತ್ತವೆ.",
        status: "draft",
      },
      ml: {
        hook: "നിങ്ങളുടെ UPI ആപ്പിൽ ₹1,000 ഉണ്ടായിരുന്നു. ₹250 ഭക്ഷണത്തിന് pay ചെയ്തു. പുതിയ ₹750 എവിടെ നിന്ന് വന്നു?",
        analogy: "Variable എന്നാൽ പേരെഴുതിയ ഒരു പെട്ടി പോലെയാണ്. പഴയ സംഖ്യ മാറ്റി പുതിയത് വയ്ക്കലാണ് reassignment.",
        commonMistakeBeforeRule: "പലരും തെറ്റായി `paid = balance - paid` എഴുതി wallet-ന് പകരം bill മാറ്റിപ്പോകാറുണ്ട്.",
        whereThisBreaks: "Program നിന്നാൽ variable പോകും. യഥാർത്ഥ UPI ആപ്പുകൾ database transaction ഉപയോഗിക്കുന്നു.",
        status: "draft",
      },
    },
  },
];
