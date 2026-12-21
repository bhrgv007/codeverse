import type { SupportedTeachingLocale } from "@/lib/locales";

export interface NativeErrorExplanation {
  errorType: string;
  pattern: RegExp;
  meaning: Record<SupportedTeachingLocale, string>;
  fixHint: Record<SupportedTeachingLocale, string>;
}

/**
 * Friendly native-language explanations layered BELOW the real Python error
 * (so learners still recognize standard English errors everywhere).
 */
export const NATIVE_ERRORS: NativeErrorExplanation[] = [
  {
    errorType: "NameError",
    pattern: /NameError/i,
    meaning: {
      en: "You used a variable or function name that was never created yet.",
      te: "మీరు వాడిన పేరు ఎక్కడా తయారు చేయలేదు లేదా స్పెల్లింగ్ తప్పుగా ఉంది.",
      hi: "आपने जो नाम लिखा है वह पहले कहीं बनाया नहीं गया है या spelling गलत है।",
      ta: "நீங்கள் பயன்படுத்திய பெயர் இன்னும் உருவாக்கப்படவில்லை அல்லது spelling தவறு.",
      kn: "ನೀವು ಬಳಸಿದ ಹೆಸರನ್ನು ಮೊದಲು ರಚಿಸಿಲ್ಲ ಅಥವಾ spelling ತಪ್ಪಾಗಿದೆ.",
      ml: "നിങ്ങൾ ഉപയോഗിച്ച പേര് ഇതുവരെ ഉണ്ടാക്കിയിട്ടില്ല അല്ലെങ്കിൽ spelling തെറ്റാണ്.",
    },
    fixHint: {
      en: "Check spelling and make sure you assign the variable before reading it.",
      te: "స్పెల్లింగ్ చూసి, వాడే ముందు variable కి value ఇవ్వండి.",
      hi: "Spelling जांचें और इस्तेमाल से पहले variable को value दें।",
      ta: "Spelling சரிபார்த்து, பயன்படுத்துவதற்கு முன் variable-ஐ உருவாக்கவும்.",
      kn: "Spelling ನೋಡಿ, ಬಳಸುವ ಮೊದಲು variable ಗೆ value ಕೊಡಿ.",
      ml: "Spelling പരിശോധിച്ച് ഉപയോഗിക്കുന്നതിന് മുൻപ് variable ഉണ്ടാക്കുക.",
    },
  },
  {
    errorType: "ZeroDivisionError",
    pattern: /ZeroDivisionError|division by zero/i,
    meaning: {
      en: "You tried to divide a number by zero.",
      te: "ఒక number ని 0 తో divide చేయడానికి ప్రయత్నించారు — maths లో అది సాధ్యం కాదు.",
      hi: "आपने किसी संख्या को 0 से divide करने की कोशिश की।",
      ta: "ஒரு எண்ணை 0-ஆல் வகுக்க முயற்சித்தீர்கள்.",
      kn: "ಒಂದು ಸಂಖ್ಯೆಯನ್ನು 0 ಯಿಂದ ಭಾಗಿಸಲು ಪ್ರಯತ್ನಿಸಿದಿರಿ.",
      ml: "ഒരു സംഖ്യയെ 0 കൊണ്ട് ഹരിക്കാൻ ശ്രമിച്ചു.",
    },
    fixHint: {
      en: "Check `if divisor != 0:` before dividing.",
      te: "Divide చేసే ముందు `if divisor != 0:` అని చెక్ చేయండి.",
      hi: "Divide करने से पहले `if divisor != 0:` जांचें।",
      ta: "வகுக்கும் முன் `if divisor != 0:` என்று சரிபார்க்கவும்.",
      kn: "ಭಾಗಿಸುವ ಮೊದಲು `if divisor != 0:` ಎಂದು ಪರೀಕ್ಷಿಸಿ.",
      ml: "ഹരിക്കുന്നതിന് മുൻപ് `if divisor != 0:` എന്ന് പരിശോധിക്കുക.",
    },
  },
  {
    errorType: "TypeError",
    pattern: /TypeError/i,
    meaning: {
      en: "You mixed incompatible types (like adding text directly to a number).",
      te: "రెండు వేరు types ని కలిపారు (ఉదాహరణకి text మరియు number ని నేరుగా add చేయడం).",
      hi: "आपने दो अलग types को मिलाने की कोशिश की (जैसे text और number को जोड़ना)।",
      ta: "வேறுபட்ட types-ஐ இணைக்க முயற்சித்தீர்கள் (எ.கா. text மற்றும் number).",
      kn: "ಎರಡು ಬೇರೆ types ಅನ್ನು ಸೇರಿಸಲು ಪ್ರಯತ್ನಿಸಿದಿರಿ.",
      ml: "വ്യത്യസ്ത types കൂട്ടിച്ചേർക്കാൻ ശ്രമിച്ചു.",
    },
    fixHint: {
      en: "Convert first using `int(...)` or `str(...)`.",
      te: "ముందుగా `int(...)` లేదా `str(...)` తో convert చేయండి.",
      hi: "पहले `int(...)` या `str(...)` से convert करें।",
      ta: "முதலில் `int(...)` அல்லது `str(...)` மூலம் மாற்றவும்.",
      kn: "ಮೊದಲು `int(...)` ಅಥವಾ `str(...)` ಬಳಸಿ convert ಮಾಡಿ.",
      ml: "ആദ്യം `int(...)` അല്ലെങ്കിൽ `str(...)` ഉപയോഗിച്ച് മാറ്റുക.",
    },
  },
  {
    errorType: "SyntaxError",
    pattern: /SyntaxError/i,
    meaning: {
      en: "Python couldn't read the sentence — usually a missing colon, quote, or bracket.",
      te: "ఈ line లో punctuation తప్పు ఉంది — colon `:`, quote `\"`, లేదా bracket మిస్ అయింది.",
      hi: "इस line में कोई colon `:`, quote `\"` या bracket छूटा हुआ है।",
      ta: "இந்த line-இல் colon `:`, quote `\"` அல்லது bracket விடுபட்டுள்ளது.",
      kn: "ಈ line ನಲ್ಲಿ colon `:`, quote `\"` ಅಥವಾ bracket ಬಿಟ್ಟುಹೋಗಿದೆ.",
      ml: "ഈ വരിയിൽ colon `:`, quote `\"` അല്ലെങ്കിൽ bracket വിട്ടുപോയി.",
    },
    fixHint: {
      en: "Check the end of the previous line and make sure quotes/brackets are paired.",
      te: "ముందు line చివర `:` ఉందో లేదో, brackets అన్నీ మూశారో లేదో చూడండి.",
      hi: "पिछली line के अंत में `:` और सभी brackets के जोड़े देखें।",
      ta: "முந்தைய line இறுதியில் `:` மற்றும் brackets ஜோடியாக உள்ளதா என்று பாருங்கள்.",
      kn: "ಹಿಂದಿನ line ಕೊನೆಯಲ್ಲಿ `:` ಮತ್ತು brackets ಸರಿಯಾಗಿ ಮುಚ್ಚಿದೆಯೇ ನೋಡಿ.",
      ml: "മുൻപത്തെ വരിയുടെ അവസാനം `:` ഉണ്ടോ, brackets അടച്ചിട്ടുണ്ടോ എന്ന് നോക്കുക.",
    },
  },
  {
    errorType: "IndexError",
    pattern: /IndexError/i,
    meaning: {
      en: "You asked for a position past the end of the list.",
      te: "List లో ఉన్న items కంటే పెద్ద index number అడిగారు.",
      hi: "आपने list के आकार से बड़ा index नंबर माँग लिया।",
      ta: "List-இல் உள்ள எண்ணிக்கையை விட பெரிய index கேட்டீர்கள்.",
      kn: "List ನಲ್ಲಿ ಇರುವುದಕ್ಕಿಂತ ದೊಡ್ಡ index ಕೇಳಿದಿರಿ.",
      ml: "List-ലുള്ള എണ്ണത്തേക്കാൾ വലിയ index ചോദിച്ചു.",
    },
    fixHint: {
      en: "Remember Python lists start at index 0 and end at `len(items) - 1`.",
      te: "Python lists `0` దగ్గర మొదలై `len(items) - 1` దగ్గర ముగుస్తాయి.",
      hi: "Python lists `0` से शुरू होकर `len(items) - 1` पर खत्म होती हैं।",
      ta: "Python lists `0`-இல் தொடங்கி `len(items) - 1`-இல் முடிகின்றன.",
      kn: "Python lists `0` ಇಂದ ಆರಂಭವಾಗಿ `len(items) - 1` ನಲ್ಲಿ ಮುಗಿಯುತ್ತವೆ.",
      ml: "Python lists `0`-ൽ തുടങ്ങി `len(items) - 1`-ൽ അവസാനിക്കുന്നു.",
    },
  },
  {
    errorType: "KeyError",
    pattern: /KeyError/i,
    meaning: {
      en: "That key does not exist in the dictionary.",
      te: "ఆ key dictionary లో లేదు.",
      hi: "यह key dictionary में मौजूद नहीं है।",
      ta: "அந்த key dictionary-இல் இல்லை.",
      kn: "ಆ key dictionary ನಲ್ಲಿ ಇಲ್ಲ.",
      ml: "ആ key dictionary-ൽ ഇല്ല.",
    },
    fixHint: {
      en: "Use `data.get(key, default)` to avoid crashing when a key is missing.",
      te: "Key లేకపోతే crash అవ్వకుండా `data.get(key, default)` వాడండి.",
      hi: "Crash से बचने के लिए `data.get(key, default)` इस्तेमाल करें।",
      ta: "Crash ஆகாமல் இருக்க `data.get(key, default)` பயன்படுத்தவும்.",
      kn: "Crash ಆಗದಂತೆ `data.get(key, default)` ಬಳಸಿ.",
      ml: "Crash ആകാതിരിക്കാൻ `data.get(key, default)` ഉപയോഗിക്കുക.",
    },
  },
  {
    errorType: "ValueError",
    pattern: /ValueError/i,
    meaning: {
      en: "The value has the right type, but its contents cannot be converted (like `int('abc')`).",
      te: "Value format సరిపోలేదు (ఉదాహరణకి `int('abc')`).",
      hi: "Value का format सही नहीं है (जैसे `int('abc')`)।",
      ta: "Value-இன் format சரியில்லை (எ.கா. `int('abc')`).",
      kn: "Value ನ format ಸರಿಯಿಲ್ಲ (ಉದಾ: `int('abc')`).",
      ml: "Value-ന്റെ format ശരിയല്ല (ഉദാ: `int('abc')`).",
    },
    fixHint: {
      en: "Check the input string before converting to `int` or `float`.",
      te: "`int` లేదా `float` కి మార్చే ముందు input string లో digits మాత్రమే ఉన్నాయో చూడండి.",
      hi: "`int` या `float` में बदलने से पहले input जांचें।",
      ta: "`int` அல்லது `float`-க்கு மாற்றும் முன் input-ஐ சரிபார்க்கவும்.",
      kn: "`int` ಅಥವಾ `float` ಗೆ ಬದಲಿಸುವ ಮೊದಲು input ಪರಿಶೀಲಿಸಿ.",
      ml: "`int` അല്ലെങ്കിൽ `float`-ലേക്ക് മാറ്റുന്നതിന് മുൻപ് input പരിശോധിക്കുക.",
    },
  },
  {
    errorType: "IndentationError",
    pattern: /IndentationError|expected an indented block/i,
    meaning: {
      en: "The leading spaces at the start of a line do not match Python's block rules.",
      te: "Line మొదట్లో ఇచ్చిన spaces తప్పుగా ఉన్నాయి. Python లో indentation చాలా ముఖ్యం.",
      hi: "Line की शुरुआत में spaces गलत हैं। Python में indentation ज़रूरी है।",
      ta: "Line தொடக்கத்தில் spaces தவறாக உள்ளன. Python-இல் indentation முக்கியம்.",
      kn: "Line ಆರಂಭದಲ್ಲಿನ spaces ತಪ್ಪಾಗಿದೆ. Python ನಲ್ಲಿ indentation ಮುಖ್ಯ.",
      ml: "വരിയുടെ തുടക്കത്തിലെ spaces തെറ്റാണ്. Python-ൽ indentation പ്രധാനമാണ്.",
    },
    fixHint: {
      en: "Use 4 spaces consistently inside `if`, `for`, `while`, and `def` blocks.",
      te: "`if`, `for`, `while`, `def` లోపల ఎప్పుడూ 4 spaces వాడండి.",
      hi: "`if`, `for`, `while`, `def` के अंदर हमेशा 4 spaces दें।",
      ta: "`if`, `for`, `while`, `def` உள்ளே 4 spaces பயன்படுத்தவும்.",
      kn: "`if`, `for`, `while`, `def` ಒಳಗೆ 4 spaces ಬಳಸಿ.",
      ml: "`if`, `for`, `while`, `def` ഉള്ളിൽ 4 spaces നൽകുക.",
    },
  },
  {
    errorType: "AttributeError",
    pattern: /AttributeError/i,
    meaning: {
      en: "That object does not have the method or property you called.",
      te: "ఆ object కి మీరు పిలిచిన method లేదా property లేదు.",
      hi: "उस object के पास वह method या property नहीं है।",
      ta: "அந்த object-க்கு அந்த method அல்லது property இல்லை.",
      kn: "ಆ object ನಲ್ಲಿ ಆ method ಅಥವಾ property ಇಲ್ಲ.",
      ml: "ആ object-ന് ആ method അല്ലെങ്കിൽ property ഇല്ല.",
    },
    fixHint: {
      en: "Check the type with `print(type(x))` and confirm the method spelling.",
      te: "`print(type(x))` తో type చెక్ చేసి, method spelling సరిచూసుకోండి.",
      hi: "`print(type(x))` से type देखें और method की spelling जांचें।",
      ta: "`print(type(x))` மூலம் type-ஐ சரிபார்க்கவும்.",
      kn: "`print(type(x))` ಮೂಲಕ type ಪರಿಶೀಲಿಸಿ.",
      ml: "`print(type(x))` ഉപയോഗിച്ച് type പരിശോധിക്കുക.",
    },
  },
  {
    errorType: "RecursionError",
    pattern: /RecursionError|maximum recursion depth/i,
    meaning: {
      en: "A function kept calling itself forever without stopping.",
      te: "Function ఆగకుండా తనని తానే call చేసుకుంటూనే ఉంది.",
      hi: "Function बिना रुके खुद को बार-बार call कर रहा है।",
      ta: "Function நிற்காமல் தன்னைத்தானே call செய்கிறது.",
      kn: "Function ನಿಲ್ಲದೆ ತನ್ನನ್ನೇ ತಾನು call ಮಾಡುತ್ತಿದೆ.",
      ml: "Function നിർത്താതെ സ്വയം call ചെയ്യുകയാണ്.",
    },
    fixHint: {
      en: "Add a clear base case (`if n <= 0: return`) that stops recursion.",
      te: "ఆపడానికి ఒక clear base case (`if n <= 0: return`) add చేయండి.",
      hi: "रोकने के लिए एक साफ base case (`if n <= 0: return`) जोड़ें।",
      ta: "நிறுத்த ஒரு base case (`if n <= 0: return`) சேர்க்கவும்.",
      kn: "ನಿಲ್ಲಿಸಲು ಒಂದು base case (`if n <= 0: return`) ಸೇರಿಸಿ.",
      ml: "നിർത്താൻ ഒരു base case (`if n <= 0: return`) ചേർക്കുക.",
    },
  },
  {
    errorType: "BlockedImport",
    pattern: /ImportError|ModuleNotFoundError|Blocked import/i,
    meaning: {
      en: "That module is not available or is blocked in the safe browser sandbox.",
      te: "ఆ module ఈ browser sandbox లో లేదు లేదా safety కోసం block చేయబడింది.",
      hi: "यह module इस browser sandbox में उपलब्ध नहीं है या सुरक्षित कारणों से बंद है।",
      ta: "இந்த module இந்த browser sandbox-இல் இல்லை அல்லது தடுக்கப்பட்டுள்ளது.",
      kn: "ಈ module ಈ browser sandbox ನಲ್ಲಿ ಇಲ್ಲ ಅಥವಾ block ಮಾಡಲಾಗಿದೆ.",
      ml: "ഈ module ഈ browser sandbox-ൽ ലഭ്യമല്ല അല്ലെങ്കിൽ block ചെയ്തിരിക്കുന്നു.",
    },
    fixHint: {
      en: "Stick to standard safe Python modules like `math`, `json`, `collections`, or `datetime`.",
      te: "`math`, `json`, `collections`, `datetime` లాంటి safe modules వాడండి.",
      hi: "`math`, `json`, `collections`, या `datetime` जैसे safe modules का उपयोग करें।",
      ta: "`math`, `json`, `collections`, `datetime` போன்ற safe modules பயன்படுத்தவும்.",
      kn: "`math`, `json`, `collections`, `datetime` ಮುಂತಾದ safe modules ಬಳಸಿ.",
      ml: "`math`, `json`, `collections`, `datetime` പോലുള്ള safe modules ഉപയോഗിക്കുക.",
    },
  },
];

export function explainErrorInLocale(
  rawError: string,
  locale: SupportedTeachingLocale
): { meaning: string; fixHint: string } | null {
  const match = NATIVE_ERRORS.find((e) => e.pattern.test(rawError));
  if (!match) return null;
  return {
    meaning: match.meaning[locale] ?? match.meaning.en,
    fixHint: match.fixHint[locale] ?? match.fixHint.en,
  };
}
