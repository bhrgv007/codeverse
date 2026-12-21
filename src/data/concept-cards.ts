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
  {
    id: "loops-cricket-scoreboard",
    domain: "fundamentals",
    skillLevel: "Beginner",
    minutes: 5,
    usedInProduct: "IPL / Cricbuzz live scoreboard",
    tryThisNext: "Skip dot balls (0) and count only scoring shots.",
    code: `runs = [4, 0, 1, 6, 2, 1]\ntotal = 0\nfor r in runs:\n    total += r\nprint(total)`,
    expectedFirstLine: "14",
    locales: {
      en: {
        hook: "An over has 6 balls: `[4, 0, 1, 6, 2, 1]`. How does the scoreboard add them without writing 6 separate lines?",
        analogy: "A `for` loop walks through each ball in the over one by one, updating the running total.",
        commonMistakeBeforeRule: "Most beginners write `total = r` instead of `total += r`, which throws away all previous runs.",
        whereThisBreaks: "A `for` loop is great for known lists. If you wait for an unknown stop event (like a wicket), use `while`.",
        status: "published",
      },
      te: {
        hook: "ఒక over లో 6 balls ఉన్నాయి: `[4, 0, 1, 6, 2, 1]`. 6 వేరే lines రాయకుండా total ఎలా వస్తుంది?",
        analogy: "`for` loop ప్రతి ball ని ఒకొక్కటిగా తీసుకుని running total లో కలుపుతుంది.",
        commonMistakeBeforeRule: "చాలామంది `total += r` బదులు `total = r` రాస్తారు — దాంతో పాత runs పోతాయి.",
        whereThisBreaks: "తెలిసిన list కి `for` బాగుంటుంది. ఎప్పుడు ఆగాలో తెలియని case లో `while` వాడాలి.",
        status: "draft",
      },
      hi: {
        hook: "एक over में 6 balls हैं: `[4, 0, 1, 6, 2, 1]`. बिना 6 अलग lines लिखे total कैसे निकलेगा?",
        analogy: "`for` loop हर ball को एक-एक करके देखता है और total में जोड़ता जाता है।",
        commonMistakeBeforeRule: "अक्सर beginners `total += r` की जगह `total = r` लिख देते हैं, जिससे पुराने runs मिट जाते हैं।",
        whereThisBreaks: "जब list पता हो तब `for` ठीक है; किसी unknown event तक चलाने के लिए `while` इस्तेमाल करें।",
        status: "draft",
      },
      ta: {
        hook: "ஒரு over-இல் 6 balls உள்ளன: `[4, 0, 1, 6, 2, 1]`. 6 தனி lines எழுதாமல் total எப்படி வரும்?",
        analogy: "`for` loop ஒவ்வொரு ball-ஆக எடுத்து running total-இல் கூட்டுகிறது.",
        commonMistakeBeforeRule: "பலர் `total += r` பதில் `total = r` எழுதுவதால் பழைய runs அழிந்துவிடும்.",
        whereThisBreaks: "தெரிந்த list-க்கு `for` நல்லது; எப்போது நிற்கும் என்று தெரியாதபோது `while` பயன்படுத்தவும்.",
        status: "draft",
      },
      kn: {
        hook: "ಒಂದು over ನಲ್ಲಿ 6 balls ಇವೆ: `[4, 0, 1, 6, 2, 1]`. 6 ಬೇರೆ lines ಬರೆಯದೆ total ಹೇಗೆ ಬರುತ್ತದೆ?",
        analogy: "`for` loop ಪ್ರತಿ ball ಅನ್ನು ಒಂದೊಂದಾಗಿ ತೆಗೆದುಕೊಂಡು running total ಗೆ ಸೇರಿಸುತ್ತದೆ.",
        commonMistakeBeforeRule: "ಹೆಚ್ಚಿನವರು `total += r` ಬದಲು `total = r` ಬರೆಯುತ್ತಾರೆ — ಆಗ ಹಳೆಯ runs ಹೋಗುತ್ತವೆ.",
        whereThisBreaks: "ಗೊತ್ತಿರುವ list ಗೆ `for` ಸರಿ; ಯಾವಾಗ ನಿಲ್ಲುತ್ತದೆ ಎಂದು ತಿಳಿಯದಿದ್ದರೆ `while` ಬಳಸಿ.",
        status: "draft",
      },
      ml: {
        hook: "ഒരു over-ൽ 6 balls ഉണ്ട്: `[4, 0, 1, 6, 2, 1]`. 6 വ്യത്യസ്ത lines എഴുതാതെ total എങ്ങനെ കിട്ടും?",
        analogy: "`for` loop ഓരോ ball ഉം എടുത്ത് running total-ലേക്ക് കൂട്ടുന്നു.",
        commonMistakeBeforeRule: "പലരും `total += r` പകരം `total = r` എഴുതുന്നത് കാരണം പഴയ runs നഷ്ടമാകും.",
        whereThisBreaks: "അറിയാവുന്ന list-ന് `for` നല്ലതാണ്; എപ്പോൾ നിൽക്കുമെന്ന് അറിയാത്തപ്പോൾ `while` ഉപയോഗിക്കുക.",
        status: "draft",
      },
    },
  },
  {
    id: "queues-irctc-waiting-list",
    domain: "dsa",
    skillLevel: "Intermediate",
    minutes: 5,
    usedInProduct: "IRCTC waiting list & ticket queues",
    tryThisNext: "Change `pop(0)` to `collections.deque.popleft()` for O(1) speed.",
    code: `wl = ["Ravi", "Anu", "Kiran"]\nconfirmed = wl.pop(0)\nprint(confirmed, wl)`,
    expectedFirstLine: "Ravi ['Anu', 'Kiran']",
    locales: {
      en: {
        hook: "Three passengers are on the IRCTC waiting list: Ravi, Anu, Kiran. One seat opens. Who gets it first?",
        analogy: "A Queue follows FIFO (First In, First Out) — the first person in line gets the first seat.",
        commonMistakeBeforeRule: "Using `pop()` without `0` removes the LAST person (Kiran) like a Stack — completely unfair!",
        whereThisBreaks: "Python `list.pop(0)` shifts every remaining item (`O(n)`). Production queues use `deque` or Redis/SQS.",
        status: "published",
      },
      te: {
        hook: "IRCTC waiting list లో Ravi, Anu, Kiran ఉన్నారు. ఒక seat cancel అయింది. ముందుగా ఎవరికి వస్తుంది?",
        analogy: "Queue అంటే FIFO (First In, First Out) — ముందు వచ్చిన వారికే ముందు seat.",
        commonMistakeBeforeRule: "`pop()` మాత్రమే వాడితే చివరి వ్యక్తి (Kiran) వస్తాడు — అది Stack అవుతుంది!",
        whereThisBreaks: "పెద్ద lists లో `list.pop(0)` slow (`O(n)`). Real apps `deque` లేదా SQS వాడతాయి.",
        status: "draft",
      },
    },
  },
  {
    id: "operators-canteen-bill",
    domain: "fundamentals",
    skillLevel: "Beginner",
    minutes: 4,
    usedInProduct: "Swiggy / Zomato / college canteen POS",
    tryThisNext: "Add a ₹20 coupon only if the subtotal is above ₹100.",
    code: `subtotal = 80 + 40\ngst = subtotal * 0.05\nprint(subtotal + gst)`,
    expectedFirstLine: "126.0",
    locales: {
      en: {
        hook: "Dosa is ₹80, chai is ₹40, and GST is 5%. What is the final canteen bill?",
        analogy: "Operators follow math precedence (BODMAS) — multiply for tax before adding to the bill.",
        commonMistakeBeforeRule: "Forgetting parentheses in `a + b * 0.05` applies GST only to `b`, not the whole bill!",
        whereThisBreaks: "Floating-point money math (`0.1 + 0.2`) causes tiny rounding errors — real checkout systems use integer paise or `Decimal`.",
        status: "published",
      },
    },
  },
];
