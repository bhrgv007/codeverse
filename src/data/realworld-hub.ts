export interface LocalDataset {
  id: string;
  title: string;
  region: string;
  unit: string;
  rows: { label: string; value: number; extra: string }[];
  pythonSnippet: string;
  question: string;
}

export interface LocalCareerGuide {
  city: string;
  hubs: string[];
  roles: string[];
  commonStack: string[];
  juniorRange: string;
  first90Days: string[];
}

export interface RealIncident {
  id: string;
  title: string;
  impact: string;
  rootCause: string;
  badCode: string;
  fixedCode: string;
  lesson: string;
}

export interface BugBountyCase {
  id: string;
  title: string;
  rewardXp: number;
  hint: string;
  code: string;
  bugLine: number;
  explanation: string;
  fix: string;
}

export interface UnicodeScriptSample {
  locale: string;
  label: string;
  code: string;
  expectedOutput: string;
  note: string;
}

export const LOCAL_DATASETS: LocalDataset[] = [
  {
    id: "ts-rainfall",
    title: "Monsoon Rainfall by District (Sample)",
    region: "Telangana",
    unit: "mm",
    rows: [
      { label: "Mulugu", value: 1120, extra: "Normal: 980" },
      { label: "Warangal", value: 845, extra: "Normal: 810" },
      { label: "Hyderabad", value: 690, extra: "Normal: 675" },
      { label: "Khammam", value: 930, extra: "Normal: 890" },
    ],
    question: "Which district recorded rainfall above 900 mm?",
    pythonSnippet: `rainfall = {"Mulugu": 1120, "Warangal": 845, "Hyderabad": 690, "Khammam": 930}
above_900 = [d for d, mm in rainfall.items() if mm > 900]
print("Heavy rain:", above_900)
print("Average mm:", sum(rainfall.values()) / len(rainfall))`,
  },
  {
    id: "rtc-fares",
    title: "Intercity Express Bus Fares (Sample)",
    region: "Hyderabad Routes",
    unit: "INR",
    rows: [
      { label: "HYD → Warangal", value: 320, extra: "148 km" },
      { label: "HYD → Vijayawada", value: 540, extra: "275 km" },
      { label: "HYD → Tirupati", value: 920, extra: "560 km" },
      { label: "HYD → Karimnagar", value: 340, extra: "165 km" },
    ],
    question: "Compute the cheapest route per km using a loop.",
    pythonSnippet: `routes = [
    ("Warangal", 320, 148),
    ("Vijayawada", 540, 275),
    ("Tirupati", 920, 560),
    ("Karimnagar", 340, 165),
]
for city, fare, km in routes:
    print(city, round(fare / km, 2), "INR/km")`,
  },
  {
    id: "ipl-chase",
    title: "T20 Chase Required Run Rate (Sample)",
    region: "IPL Match Scenario",
    unit: "runs",
    rows: [
      { label: "Target", value: 186, extra: "20 overs" },
      { label: "After 12 overs", value: 102, extra: "3 wickets down" },
      { label: "Remaining", value: 84, extra: "8 overs left" },
      { label: "Required RR", value: 10.5, extra: "runs/over" },
    ],
    question: "Print whether the batting side is ahead of par.",
    pythonSnippet: `target = 186
scored = 102
overs_left = 8
needed = target - scored
rrr = needed / overs_left
print(f"Need {needed} in {overs_left} overs (RRR: {rrr:.2f})")`,
  },
  {
    id: "crop-prices",
    title: "Mandi Crop Modal Prices (Sample)",
    region: "Andhra & Telangana",
    unit: "INR/qtl",
    rows: [
      { label: "Cotton (Warangal)", value: 7150, extra: "Quintal" },
      { label: "Chilli (Guntur)", value: 16200, extra: "Quintal" },
      { label: "Turmeric (Nizamabad)", value: 13800, extra: "Quintal" },
      { label: "Paddy (Khammam)", value: 2320, extra: "Quintal" },
    ],
    question: "Find the highest modal price crop in the list.",
    pythonSnippet: `prices = {"Cotton": 7150, "Chilli": 16200, "Turmeric": 13800, "Paddy": 2320}
top = max(prices, key=prices.get)
print("Highest:", top, prices[top])`,
  },
];

export const LOCAL_CAREERS: LocalCareerGuide[] = [
  {
    city: "Hyderabad",
    hubs: ["HITEC City", "Gachibowli", "Madhapur", "Financial District"],
    roles: ["Backend Engineer (Python/Node)", "Data Engineer", "Cloud / SRE Associate", "AI Application Developer"],
    commonStack: ["Python", "FastAPI", "PostgreSQL", "AWS", "React/Next.js"],
    juniorRange: "₹4.5–9 LPA (typical entry-level product/services range; varies widely)",
    first90Days: [
      "Ship small bug fixes and unit tests inside an existing API service.",
      "Read SQL query plans and add missing indexes with senior review.",
      "Write clear PR descriptions and participate in on-call shadowing.",
    ],
  },
  {
    city: "Chennai",
    hubs: ["OMR IT Corridor", "Taramani", "Guindy", "Siruseri"],
    roles: ["Full-Stack Developer", "SaaS Support Engineer", "QA Automation", "Embedded / Systems Junior"],
    commonStack: ["TypeScript", "Java/Python", "MySQL/Postgres", "Docker", "Playwright"],
    juniorRange: "₹4–8.5 LPA (typical entry-level range; SaaS startups vary)",
    first90Days: [
      "Own one dashboard widget end-to-end from API schema to UI state.",
      "Automate critical checkout or login smoke tests in CI.",
      "Debug customer tickets by tracing logs and reproducing locally.",
    ],
  },
  {
    city: "Pune",
    hubs: ["Hinjewadi", "Magarpatta", "Baner", "Kharadi"],
    roles: ["Python/ML Junior", "Platform / DevOps Associate", "API Integration Engineer", "Security Analyst"],
    commonStack: ["Python", "Kubernetes", "Terraform", "PostgreSQL", "Airflow/dbt"],
    juniorRange: "₹4.2–8.8 LPA (typical entry-level range; depends on role & company)",
    first90Days: [
      "Containerize a batch script and document environment variables.",
      "Fix flaky ETL jobs and add row-count sanity checks.",
      "Review IAM permissions and remove hardcoded secrets from repos.",
    ],
  },
];

export const REAL_INCIDENTS: RealIncident[] = [
  {
    id: "bank-timeout",
    title: "Evening UPI Peak Outage (Unindexed Query Pattern)",
    impact: "Checkout API slowed from 40 ms to 12 s during evening rush, triggering retries that piled up.",
    rootCause: "A query filtered millions of rows on `status` + `created_at` without a composite index, causing full table scans under load.",
    badCode: `-- Scans entire table on every request
SELECT * FROM payments
WHERE user_id = 42 AND status = 'PENDING'
ORDER BY created_at DESC;`,
    fixedCode: `-- Add composite index matching filter + sort
CREATE INDEX idx_payments_user_status_created
ON payments (user_id, status, created_at DESC);`,
    lesson: "Always test queries on realistic row counts with EXPLAIN ANALYZE before shipping.",
  },
  {
    id: "bad-release-env",
    title: "Friday Deploy Outage (Missing Env Variable Default)",
    impact: "New release crashed every worker on startup when an optional feature-flag env var was unset in production.",
    rootCause: "Code assumed the variable always existed and threw during module initialization instead of validating config safely.",
    badCode: `# Crashes the entire app if FLAG_URL is missing
FLAG_URL = os.environ["FLAG_URL"]
client = connect(FLAG_URL)`,
    fixedCode: `# Fail safely with explicit default or startup check
FLAG_URL = os.environ.get("FLAG_URL", "")
if not FLAG_URL:
    print("Feature flags disabled — running with safe defaults")`,
    lesson: "Validate config early, keep safe fallbacks for optional services, and roll out gradually.",
  },
  {
    id: "cache-stampede",
    title: "Cricket Final Spike (Cache Expiry Stampede)",
    impact: "When a single popular scoreboard cache key expired at the exact same second, 50,000 requests hit the DB at once.",
    rootCause: "No request coalescing or TTL jitter — every server noticed the miss simultaneously.",
    badCode: `# Fixed 60s TTL causes all keys to expire together
cache.set("match:score", payload, ttl=60)`,
    fixedCode: `# Add random jitter so keys expire smoothly
import random
ttl = 60 + random.randint(-10, 15)
cache.set("match:score", payload, ttl=ttl)`,
    lesson: "Add TTL jitter and stale-while-revalidate on hot shared keys.",
  },
];

export const BUG_BOUNTY_CASES: BugBountyCase[] = [
  {
    id: "bb-discount",
    title: "Canteen Discount Double-Charge",
    rewardXp: 40,
    hint: "Look closely at the math operator inside the discount calculation.",
    code: `def apply_discount(total, percent):
    discount = total * (percent / 100)
    return total + discount

print(apply_discount(200, 10))  # Should print 180.0`,
    bugLine: 3,
    explanation: "The function adds the discount instead of subtracting it, charging 220 instead of 180!",
    fix: "return total - discount",
  },
  {
    id: "bb-loop-sum",
    title: "Missing Last Day in Attendance Count",
    rewardXp: 40,
    hint: "Python range(start, stop) stops BEFORE stop.",
    code: `def count_days(n):
    total = 0
    for day in range(1, n):
        total += 1
    return total

print(count_days(5))  # Should print 5`,
    bugLine: 3,
    explanation: "range(1, 5) produces 1, 2, 3, 4 — missing day 5.",
    fix: "for day in range(1, n + 1):",
  },
  {
    id: "bb-div-zero",
    title: "Crash When Cart Is Empty",
    rewardXp: 50,
    hint: "What happens if prices is []?",
    code: `def average_price(prices):
    return sum(prices) / len(prices)

print(average_price([]))`,
    bugLine: 2,
    explanation: "Dividing by len([]) = 0 raises ZeroDivisionError.",
    fix: "if not prices:\n    return 0\nreturn sum(prices) / len(prices)",
  },
];

export const UNICODE_SCRIPT_SAMPLES: UnicodeScriptSample[] = [
  {
    locale: "te",
    label: "Telugu (తెలుగు)",
    code: `వయసు = 20
పేరు = "అనన్య"
print(f"{పేరు} వయసు {వయసు}")`,
    expectedOutput: "అనన్య వయసు 20",
    note: "Python 3 supports Unicode variable names — fun proof that programming isn't English-only.",
  },
  {
    locale: "hi",
    label: "Hindi (हिन्दी)",
    code: `उम्र = 21
शहर = "हैदराबाद"
print(f"{शहर} में उम्र: {उम्र}")`,
    expectedOutput: "हैदराबाद में उम्र: 21",
    note: "Great classroom demo; stick to ASCII identifiers when collaborating on global codebases.",
  },
  {
    locale: "ta",
    label: "Tamil (தமிழ்)",
    code: `மதிப்பெண் = 92
print("Result:", மதிப்பெண் >= 50)`,
    expectedOutput: "Result: True",
    note: "Keywords like `if`, `for`, `print` stay English, while identifiers can be Unicode.",
  },
  {
    locale: "kn",
    label: "Kannada (ಕನ್ನಡ)",
    code: `ಬೆಲೆ = 150
ಪ್ರಮಾಣ = 3
print("Total:", ಬೆಲೆ * ಪ್ರಮಾಣ)`,
    expectedOutput: "Total: 450",
    note: "Experiment safely in the sandbox, then practice standard English names for team projects.",
  },
  {
    locale: "ml",
    label: "Malayalam (മലയാളം)",
    code: `വേഗത = 60
സമയം = 2
print("Distance:", വേഗത * സമയം)`,
    expectedOutput: "Distance: 120",
    note: "Shows beginners immediately that variable names are just human labels.",
  },
];
