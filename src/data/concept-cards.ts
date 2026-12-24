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
      hi: {
        hook: "IRCTC waiting list में Ravi, Anu, Kiran हैं। एक seat खाली हुई। सबसे पहले किसे मिलेगी?",
        analogy: "Queue का नियम है FIFO (First In, First Out) — जो पहले लाइन में है उसे पहली seat मिलती है।",
        commonMistakeBeforeRule: "`0` के बिना `pop()` चलाने से आखिरी व्यक्ति (Kiran) निकलता है, जो Stack जैसा व्यवहार है!",
        whereThisBreaks: "Python में `list.pop(0)` हर item को खिसकाता है (`O(n)`). बड़े apps `deque` या Redis/SQS यूज़ करते हैं।",
        status: "draft",
      },
      ta: {
        hook: "IRCTC waiting list-இல் Ravi, Anu, Kiran உள்ளனர். ஒரு seat காலியானால் முதலில் யாருக்கு கிடைக்கும்?",
        analogy: "Queue என்பது FIFO (First In, First Out) — வரிசையில் முதலில் வந்தவருக்கே முதல் இடம்.",
        commonMistakeBeforeRule: "`0` இல்லாமல் `pop()` பயன்படுத்தினால் கடைசி நபர் (Kiran) வருவார் — அது Stack ஆகும்!",
        whereThisBreaks: "Python `list.pop(0)` மற்ற எல்லா items-ஐயும் நகர்த்தும் (`O(n)`). பெரிய apps `deque` அல்லது SQS பயன்படுத்துகின்றன.",
        status: "draft",
      },
      kn: {
        hook: "IRCTC waiting list ನಲ್ಲಿ Ravi, Anu, Kiran ಇದ್ದಾರೆ. ಒಂದು seat ಖಾಲಿಯಾದರೆ ಮೊದಲು ಯಾರಿಗೆ ಸಿಗುತ್ತದೆ?",
        analogy: "Queue ಅಂದರೆ FIFO (First In, First Out) — ಸಾಲಿನಲ್ಲಿ ಮೊದಲು ಬಂದವರಿಗೆ ಮೊದಲ ಸೀಟು.",
        commonMistakeBeforeRule: "`0` ಇಲ್ಲದೆ `pop()` ಬಳಸಿದರೆ ಕೊನೆಯ ವ್ಯಕ್ತಿ (Kiran) ಬರುತ್ತಾರೆ — ಅದು Stack ಆಗುತ್ತದೆ!",
        whereThisBreaks: "Python `list.pop(0)` ಎಲ್ಲ items ಸರಿಸುತ್ತದೆ (`O(n)`). ನಿಜವಾದ apps `deque` ಅಥವಾ SQS ಬಳಸುತ್ತವೆ.",
        status: "draft",
      },
      ml: {
        hook: "IRCTC waiting list-ൽ Ravi, Anu, Kiran ഉണ്ട്. ഒരു seat ഒഴിവായാൽ ആദ്യം ആർക്കാണ് കിട്ടുക?",
        analogy: "Queue എന്നാൽ FIFO (First In, First Out) — ആദ്യം വന്ന ആളിന് ആദ്യ seat.",
        commonMistakeBeforeRule: "`0` ഇല്ലാതെ `pop()` ഉപയോഗിച്ചാൽ അവസാന ആളെ (Kiran) എടുക്കും — അത് Stack പോലെയാണ്!",
        whereThisBreaks: "Python `list.pop(0)` ബാക്കി items എല്ലാം നീക്കുന്നു (`O(n)`). Production apps `deque` അല്ലെങ്കിൽ SQS ഉപയോഗിക്കുന്നു.",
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
      te: {
        hook: "Dosa ₹80, chai ₹40, GST 5%. Final canteen bill ఎంత అవుతుంది?",
        analogy: "Operators maths rule (BODMAS) follow అవుతాయి — ముందు tax multiply చేసి తర్వాత bill కి add చేస్తాం.",
        commonMistakeBeforeRule: "`a + b * 0.05` లో brackets మర్చిపోతే GST కేవలం `b` పైనే పడుతుంది, మొత్తం bill పై కాదు!",
        whereThisBreaks: "Floating-point money math (`0.1 + 0.2`) చిన్న rounding errors ఇస్తుంది — real apps paise (integer) లేదా `Decimal` వాడతాయి.",
        status: "draft",
      },
      hi: {
        hook: "Dosa ₹80, chai ₹40, और GST 5% है। Final canteen bill कितना होगा?",
        analogy: "Operators maths precedence (BODMAS) फॉलो करते हैं — पहले tax गुणा होगा, फिर bill में जुड़ेगा।",
        commonMistakeBeforeRule: "`a + b * 0.05` में brackets भूल जाने पर GST सिर्फ `b` पर लगता है, पूरे bill पर नहीं!",
        whereThisBreaks: "Float money math (`0.1 + 0.2`) rounding error देता है — असली apps integer paise या `Decimal` यूज़ करते हैं।",
        status: "draft",
      },
      ta: {
        hook: "தோசை ₹80, டீ ₹40, GST 5%. மொத்த canteen bill எவ்வளவு?",
        analogy: "Operators maths precedence (BODMAS) பின்பற்றுகின்றன — முதலில் tax பெருக்கி பிறகு bill-இல் கூட்டுவோம்.",
        commonMistakeBeforeRule: "`a + b * 0.05`-இல் brackets மறந்தால் GST `b`-க்கு மட்டும் சேரும், முழு bill-க்கு அல்ல!",
        whereThisBreaks: "Float பணக் கணக்கில் (`0.1 + 0.2`) சிறிய rounding error வரும் — நிஜ apps integer paise அல்லது `Decimal` பயன்படுத்துகின்றன.",
        status: "draft",
      },
      kn: {
        hook: "ದೋಸೆ ₹80, ಚಹಾ ₹40, GST 5%. ಒಟ್ಟು canteen bill ಎಷ್ಟು?",
        analogy: "Operators ಗಣಿತದ BODMAS ನಿಯಮ ಪಾಲಿಸುತ್ತವೆ — ಮೊದಲು tax ಗುಣಿಸಿ ನಂತರ bill ಗೆ ಸೇರಿಸುತ್ತೇವೆ.",
        commonMistakeBeforeRule: "`a + b * 0.05` ನಲ್ಲಿ brackets ಮರೆತರೆ GST ಕೇವಲ `b` ಗೆ ಮಾತ್ರ ಬೀಳುತ್ತದೆ!",
        whereThisBreaks: "Float ಹಣದ ಲೆಕ್ಕದಲ್ಲಿ (`0.1 + 0.2`) ಸಣ್ಣ rounding error ಬರುತ್ತದೆ — ನಿಜವಾದ apps integer paise ಅಥವಾ `Decimal` ಬಳಸುತ್ತವೆ.",
        status: "draft",
      },
      ml: {
        hook: "ദോശ ₹80, ചായ ₹40, GST 5%. ആകെ canteen bill എത്രയാകും?",
        analogy: "Operators maths precedence (BODMAS) പാലിക്കുന്നു — ആദ്യം tax ഗുണിച്ച് പിന്നീട് bill-ൽ കൂട്ടുന്നു.",
        commonMistakeBeforeRule: "`a + b * 0.05`-ൽ brackets മറന്നാൽ GST `b`-ക്ക് മാത്രം ബാധിക്കും, മുഴുവൻ bill-നും അല്ല!",
        whereThisBreaks: "Float പണക്കണക്കിൽ (`0.1 + 0.2`) ചെറിയ rounding error വരും — യഥാർത്ഥ apps integer paise അല്ലെങ്കിൽ `Decimal` ഉപയോഗിക്കുന്നു.",
        status: "draft",
      },
    },
  },
  {
    id: "if-else-upi-pin",
    domain: "fundamentals",
    skillLevel: "Beginner",
    minutes: 4,
    usedInProduct: "UPI payment check (PIN & balance)",
    tryThisNext: "Add an `elif` branch for wrong PIN before checking balance.",
    code: `balance = 500\namount = 300\nif amount <= balance:\n    print("Paid")\nelse:\n    print("Low balance")`,
    expectedFirstLine: "Paid",
    locales: {
      en: {
        hook: "You try to pay ₹300 when your balance is ₹500. How does the app decide: Pay or Decline?",
        analogy: "`if / else` is a traffic gate — when the condition is True, take the green lane; otherwise take the red lane.",
        commonMistakeBeforeRule: "Writing `=` (assign) instead of `==` (compare), or using `<` when exact-balance payment should be allowed (`<=`).",
        whereThisBreaks: "Checking balance only in the phone app isn't safe — real banks re-check inside the server transaction so two taps can't overdraw.",
        status: "published",
      },
      te: {
        hook: "మీ balance ₹500 ఉన్నప్పుడు ₹300 pay చేస్తున్నారు. యాప్ Pay లేదా Decline అని ఎలా decide చేస్తుంది?",
        analogy: "`if / else` ఒక traffic gate లాంటిది — condition True అయితే ఒక దారి, False అయితే ఇంకో దారి.",
        commonMistakeBeforeRule: "`==` (compare) బదులు `=` రాయడం, లేదా exact balance payment కి `<` వాడి block చేయడం (`<=` వాడాలి).",
        whereThisBreaks: "Phone లో మాత్రమే check చేయడం safe కాదు — నిజమైన banks server transaction లో మళ్ళీ check చేస్తాయి.",
        status: "draft",
      },
      hi: {
        hook: "आपके पास ₹500 हैं और आप ₹300 pay कर रहे हैं। ऐप Pay या Decline कैसे तय करता है?",
        analogy: "`if / else` एक traffic gate है — शर्त True हो तो एक रास्ता, वरना दूसरा रास्ता।",
        commonMistakeBeforeRule: "`==` (तुलना) की जगह `=` लिखना, या exact balance के लिए `<` लिख देना (`<=` चाहिए)।",
        whereThisBreaks: "सिर्फ फोन पर check करना safe नहीं — असली बैंक server transaction में फिर से check करते हैं।",
        status: "draft",
      },
      ta: {
        hook: "உங்கள் balance ₹500 இருக்கும்போது ₹300 pay செய்கிறீர்கள். ஆப் Pay அல்லது Decline என்று எப்படி முடிவு செய்கிறது?",
        analogy: "`if / else` ஒரு traffic gate போன்றது — condition True என்றால் ஒரு வழி, இல்லையென்றால் மறு வழி.",
        commonMistakeBeforeRule: "`==` (ஒப்பீடு) பதில் `=` எழுதுவது, அல்லது சரியான balance-ஐ `<` மூலம் தடுப்பது (`<=` வேண்டும்).",
        whereThisBreaks: "மொபைல் ஆப்பில் மட்டும் சரிபார்ப்பது பாதுகாப்பானது அல்ல — வங்கிகள் server transaction-இல் மீண்டும் சரிபார்க்கின்றன.",
        status: "draft",
      },
      kn: {
        hook: "ನಿಮ್ಮ balance ₹500 ಇದ್ದಾಗ ₹300 pay ಮಾಡುತ್ತಿದ್ದೀರಿ. ಆಪ್ Pay ಅಥವಾ Decline ಎಂದು ಹೇಗೆ ನಿರ್ಧರಿಸುತ್ತದೆ?",
        analogy: "`if / else` ಒಂದು traffic gate ಇದ್ದಂತೆ — condition True ಆದರೆ ಒಂದು ದಾರಿ, ಇಲ್ಲದಿದ್ದರೆ ಇನ್ನೊಂದು ದಾರಿ.",
        commonMistakeBeforeRule: "`==` (ಹೋಲಿಕೆ) ಬದಲು `=` ಬರೆಯುವುದು, ಅಥವಾ ಸರಿಯಾದ balance ಗೆ `<` ಬಳಸಿ ತಡೆಯುವುದು (`<=` ಬೇಕು).",
        whereThisBreaks: "ಫೋನ್ ನಲ್ಲಿ ಮಾತ್ರ check ಮಾಡುವುದು ಸುರಕ್ಷಿತವಲ್ಲ — ಬ್ಯಾಂಕುಗಳು server transaction ನಲ್ಲಿ ಮತ್ತೆ check ಮಾಡುತ್ತವೆ.",
        status: "draft",
      },
      ml: {
        hook: "നിങ്ങളുടെ balance ₹500 ഉള്ളപ്പോൾ ₹300 pay ചെയ്യുന്നു. ആപ്പ് Pay അല്ലെങ്കിൽ Decline എന്ന് എങ്ങനെ തീരുമാനിക്കുന്നു?",
        analogy: "`if / else` ഒരു traffic gate പോലെയാണ് — condition True ആയാൽ ഒരു വഴി, അല്ലെങ്കിൽ മറ്റൊരു വഴി.",
        commonMistakeBeforeRule: "`==` (താരതമ്യം) പകരം `=` എഴുതുന്നത്, അല്ലെങ്കിൽ exact balance-ന് `<` ഉപയോഗിക്കുന്നത് (`<=` വേണം).",
        whereThisBreaks: "ഫോണിൽ മാത്രം check ചെയ്യുന്നത് സുരക്ഷിതമല്ല — ബാങ്കുകൾ server transaction-ൽ വീണ്ടും പരിശോധിക്കുന്നു.",
        status: "draft",
      },
    },
  },
  {
    id: "functions-chai-stall",
    domain: "fundamentals",
    skillLevel: "Beginner",
    minutes: 5,
    usedInProduct: "Reusable checkout & billing helpers",
    tryThisNext: "Add a default parameter `sugar=1` so calling `make_chai('ginger')` works.",
    code: `def total_bill(price, qty):\n    return price * qty\n\nprint(total_bill(15, 3))`,
    expectedFirstLine: "45",
    locales: {
      en: {
        hook: "If a chai stall calculates `price * qty` in 20 places, what happens when a festival discount changes?",
        analogy: "A function is a recipe card — write the steps once, pass in new ingredients (parameters), and get the result back (`return`).",
        commonMistakeBeforeRule: "Using `print()` inside the function instead of `return` — the answer shows on screen, but the rest of your code gets `None`!",
        whereThisBreaks: "Huge functions that do 5 jobs are hard to test. Keep each function focused on one clear job.",
        status: "published",
      },
      te: {
        hook: "ఒక chai stall లో `price * qty` ని 20 places లో రాస్తే, discount మారినప్పుడు అన్ని చోట్ల మార్చాలా?",
        analogy: "Function అంటే recipe card — ఒకసారి రాసి, కొత్త inputs (parameters) ఇచ్చి `return` తో result తీసుకుంటాం.",
        commonMistakeBeforeRule: "`return` బదులు function లోపల `print()` వాడటం — screen పై కనిపిస్తుంది కానీ code కి `None` వస్తుంది!",
        whereThisBreaks: "ఒకే function లో 5 పనులు పెడితే test చేయడం కష్టం — ప్రతి function కి ఒక clear పని ఇవ్వండి.",
        status: "draft",
      },
      hi: {
        hook: "अगर चाय की दुकान पर `price * qty` 20 जगह लिखा हो, तो discount बदलने पर क्या होगा?",
        analogy: "Function एक recipe card है — एक बार लिखो, नए inputs (parameters) भेजो और `return` से result लो।",
        commonMistakeBeforeRule: "`return` की जगह `print()` लिख देना — screen पर दिखता है पर code को `None` मिलता है!",
        whereThisBreaks: "एक ही function में 5 काम डालने से testing मुश्किल हो जाती है — हर function का एक साफ काम रखो।",
        status: "draft",
      },
      ta: {
        hook: "ஒரு டீ கடையில் `price * qty` 20 இடங்களில் எழுதியிருந்தால், discount மாறும்போது என்ன ஆகும்?",
        analogy: "Function என்பது ஒரு recipe card — ஒருமுறை எழுதி, புதிய inputs (parameters) கொடுத்து `return` மூலம் விடை பெறுவோம்.",
        commonMistakeBeforeRule: "`return` பதில் function உள்ளே `print()` போடுவது — திரையில் தெரியும் ஆனால் code-க்கு `None` கிடைக்கும்!",
        whereThisBreaks: "ஒரே function-இல் 5 வேலைகள் வைத்தால் test செய்வது கடினம் — ஒவ்வொரு function-க்கும் ஒரு தெளிவான வேலை கொடுங்கள்.",
        status: "draft",
      },
      kn: {
        hook: "ಒಂದು ಚಹಾ ಅಂಗಡಿಯಲ್ಲಿ `price * qty` 20 ಕಡೆ ಬರೆದಿದ್ದರೆ, discount ಬದಲಾದಾಗ ಏನಾಗುತ್ತದೆ?",
        analogy: "Function ಅಂದರೆ recipe card — ಒಮ್ಮೆ ಬರೆದು, ಹೊಸ inputs (parameters) ಕೊಟ್ಟು `return` ಮೂಲಕ ಉತ್ತರ ಪಡೆಯುತ್ತೇವೆ.",
        commonMistakeBeforeRule: "`return` ಬದಲು function ಒಳಗೆ `print()` ಹಾಕುವುದು — screen ಮೇಲೆ ಕಾಣುತ್ತದೆ ಆದರೆ code ಗೆ `None` ಸಿಗುತ್ತದೆ!",
        whereThisBreaks: "ಒಂದೇ function ನಲ್ಲಿ 5 ಕೆಲಸಗಳನ್ನು ಇಟ್ಟರೆ test ಮಾಡುವುದು ಕಷ್ಟ — ಪ್ರತಿ function ಗೂ ಒಂದು ಸ್ಪಷ್ಟ ಕೆಲಸ ಕೊಡಿ.",
        status: "draft",
      },
      ml: {
        hook: "ഒരു ചായക്കടയിൽ `price * qty` 20 ഇടത്ത് എഴുതിയാൽ, discount മാറുമ്പോൾ എന്ത് സംഭവിക്കും?",
        analogy: "Function ഒരു recipe card പോലെയാണ് — ഒരിക്കൽ എഴുതി, പുതിയ inputs (parameters) നൽകി `return` വഴി ഫലം എടുക്കാം.",
        commonMistakeBeforeRule: "`return` പകരം function-ൽ `print()` ഉപയോഗിക്കുന്നത് — screen-ൽ കാണും പക്ഷെ code-ന് `None` കിട്ടും!",
        whereThisBreaks: "ഒരേ function-ൽ 5 ജോലികൾ ചെയ്താൽ test ചെയ്യാൻ പ്രയാസമാണ് — ഓരോ function-നും ഒരു വ്യക്തമായ ജോലി നൽകുക.",
        status: "draft",
      },
    },
  },
];
