import type { Lesson } from "@/types/codeverse";

export const REALWORLD_LESSONS: Lesson[] = [
  {
    id: "l-nflx-1",
    worldSlug: "how-netflix-works",
    moduleTitle: "Module 1: Streaming Architecture",
    order: 1,
    title: "How Netflix Streams Without Buffering (CDN & ABR)",
    slug: "how-netflix-streams-without-buffering",
    level: "Intermediate",
    durationMinutes: 6,
    xpReward: 70,
    objectives: [
      "Understand how Open Connect CDN brings video chunks physically close to your ISP.",
      "Learn how Adaptive Bitrate Streaming (ABR) switches 360p/720p/4K automatically.",
      "Trace a single play-button click across control plane vs data plane.",
    ],
    teluguExplanationParagraphs: [
      "మీరు Netflix లో Play నొక్కగానే USA లోని main server నుండి movie రాదు! అలా వస్తే India లో ఉన్న users అందరికీ continuous buffering వస్తుంది.",
      "బదులుగా Netflix మీ city లోని ISP (Jio, Airtel, ACT) దగ్గర **Open Connect CDN** అనే cache servers పెడుతుంది. రాత్రి పూట traffic తక్కువగా ఉన్నప్పుడు hit movies ని అక్కడికి ముందుగానే copy చేసి ఉంచుతుంది.",
      "Video ని ఒకే పెద్ద file గా కాకుండా 2–4 seconds **chunks** గా ముక్కలు చేసి, ప్రతి chunk ని 360p, 720p, 1080p, 4K versions లో encode చేసి పెడుతుంది. దీనినే **Adaptive Bitrate (ABR)** అంటారు.",
      "మీ internet speed sudden గా పడిపోతే (lift లేదా train లో), player తర్వాతి 2-second chunk ని 1080p బదులు 360p లో download చేస్తుంది — video ఆగదు!",
    ],
    englishDefinition:
      "Netflix separates the Control Plane (metadata, auth, recommendations in AWS) from the Data Plane (video bytes served via Open Connect CDN appliances). Adaptive Bitrate Streaming (ABR) splits video into short segments encoded at multiple bitrates so the client dynamically selects quality based on real-time bandwidth and buffer health.",
    realLifeAnalogy: {
      title: "Neighborhood Kirana vs Central Warehouse",
      teluguStory:
        "ప్రతి రోజూ పాల ప్యాకెట్ కోసం Hyderabad main dairy factory కి వెళ్తే time waste అవుతుంది. కాబట్టి factory వాళ్ళు రాత్రే మీ వీధిలోని kirana shop (CDN Edge) లో stock పెడతారు. Crowd ఎక్కువైతే small bottle (360p), खालीగా ఉంటే full litre (4K) ఇస్తారు!",
      mapping: [
        { realWorld: "Street kirana shop", programming: "Open Connect CDN Edge Server" },
        { realWorld: "Overnight milk delivery", programming: "Off-peak content pre-positioning" },
        { realWorld: "Small / medium / large bottle", programming: "360p / 720p / 4K video chunks" },
        { realWorld: "Switching size in a rush", programming: "Adaptive Bitrate (ABR) algorithm" },
      ],
    },
    diagramType: "netflix-stream",
    stepByStep: [
      { step: 1, title: "Click Play (Control Plane)", telugu: "Phone app AWS API కి 'nenu ee movie play cheyali' అని metadata + auth request పంపుతుంది." },
      { step: 2, title: "Pick Nearest CDN", telugu: "AWS మీ IP/ISP ఆధారంగా అత్యంత దగ్గరగా ఉన్న Open Connect CDN server URLs list పంపుతుంది." },
      { step: 3, title: "Chunked Encoding", telugu: "Movie 2-second chunks గా 360p, 720p, 1080p, 4K ladder లో already store చేసి ఉంటుంది." },
      { step: 4, title: "ABR Speed Check", telugu: "ప్రతి chunk తర్వాత player మీ Mbps speed + buffer level check చేసి, next chunk quality smooth గా switch చేస్తుంది." },
    ],
    codeExample: {
      language: "python",
      code: `# Simplified Adaptive Bitrate (ABR) selector
def pick_video_quality(speed_mbps, buffer_sec):
    if buffer_sec < 2:
        return "360p (save playback!)"
    if speed_mbps >= 15:
        return "4K"
    if speed_mbps >= 5:
        return "1080p"
    if speed_mbps >= 2.5:
        return "720p"
    return "360p"

for speed, buf in [(18.0, 8), (4.0, 6), (1.2, 1)]:
    print(f"{speed} Mbps, buffer {buf}s -> {pick_video_quality(speed, buf)}")`,
      output: "18.0 Mbps, buffer 8s -> 4K\n4.0 Mbps, buffer 6s -> 720p\n1.2 Mbps, buffer 1s -> 360p (save playback!)",
    },
    lineByLine: [
      { line: "2-4", code: "if buffer_sec < 2: return '360p'", telugu: "Buffer ఖాళీ అవ్వకముందే తక్షణమే small chunk తెచ్చి freeze అవ్వకుండా కాపాడుతుంది." },
      { line: "5-10", code: "if speed_mbps >= ...", telugu: "Current internet bandwidth తగ్గట్టు highest safe quality choose చేస్తుంది." },
      { line: "12-13", code: "for speed, buf in ...", telugu: "Fiber → 4G → weak signal situations simulate చేసి switch ఎలా జరుగుతుందో చూపిస్తున్నాం." },
    ],
    commonMistakes: [
      {
        title: "Streaming one huge MP4 file",
        wrongCode: "# Serving a single 4GB movie.mp4 from 1 server",
        rightCode: "# Splitting into 2s HLS/DASH chunks across edge CDNs",
        teluguWhy: "ఒకే 4GB file అయితే quality mid-video switch చేయడం impossible; chunks వల్ల network fluctuations handle అవుతాయి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Control Plane = AWS (brain), Data Plane = ISP CDN (fast local shelves), ABR = smart quality switch.",
      keyPoints: ["CDN cuts latency from 200ms to ~10ms", "ABR prevents re-buffering", "Videos are stored as 2–4s chunks"],
      memoryTrick: "Play smooth కావాలంటే: Close (CDN) + Chunks + Change quality (ABR).",
    },
    quickRevision: [
      "Open Connect CDN caches popular videos near ISPs.",
      "ABR switches chunk bitrate based on throughput & buffer.",
      "Control plane handles auth/catalog; data plane streams bytes.",
    ],
    codingChallenge: {
      title: "Buffer Health Guard",
      instructions: "Given speed_mbps = 20 and buffer_sec = 1, print 360p because buffer is critically low.",
      teluguHint: "buffer_sec < 2 condition ని speed checks కంటే ముందే check చేయండి.",
      starterCode: `def pick_quality(speed_mbps, buffer_sec):\n    # Write your ABR logic\n    return "4K"\n\nprint(pick_quality(20, 1))\n`,
      solutionCode: `def pick_quality(speed_mbps, buffer_sec):\n    if buffer_sec < 2:\n        return "360p"\n    if speed_mbps >= 15:\n        return "4K"\n    return "720p"\n\nprint(pick_quality(20, 1))`,
      expectedOutput: "360p",
    },
    interviewQuestions: [
      {
        question: "Why does Netflix separate its control plane from its data plane?",
        englishAnswer: "The control plane handles low-bandwidth stateful APIs (auth, profiles, recommendations) on AWS, while the data plane handles massive video egress via Open Connect CDN appliances placed directly inside ISPs to minimize latency and bandwidth cost.",
        teluguTip: "Metadata = light traffic (AWS); Video bytes = heavy traffic (Edge CDN) అని crisp గా split చేసి చెప్పండి.",
      },
    ],
    practicalApplication: {
      title: "Live Sports & Reels Platforms",
      telugu: "Hotstar cricket live streams, YouTube, Instagram Reels అన్నీ ఇదే chunked ABR + CDN pattern వాడతాయి.",
      examples: ["YouTube / Hotstar HLS & DASH streaming", "Instagram Reels prefetching", "Cloudflare / CloudFront edge caching"],
    },
    quizQuestionIds: ["q-nflx-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-nflx-2",
    worldSlug: "how-netflix-works",
    moduleTitle: "Module 2: Recommendation Engine",
    order: 2,
    title: "How Netflix Recommends Your Next Show",
    slug: "how-netflix-recommends-shows",
    level: "Intermediate",
    durationMinutes: 6,
    xpReward: 70,
    objectives: [
      "Differentiate Content-Based vs Collaborative Filtering.",
      "Compute simple Cosine Similarity / dot product between user taste vectors.",
      "Understand how DSA (Heaps / Top-K) returns the top 10 shows fast.",
    ],
    teluguExplanationParagraphs: [
      "Netflix home screen లో 80% watches users search చేసి కాదు — recommendation rows నుండే వస్తాయి! ఇందులో రెండు main algorithms వాడతారు.",
      "**Content-Based Filtering**: మీరు Action + Telugu hero + Thriller movie చూస్తే, అదే tags ఉన్న movies suggest చేస్తుంది.",
      "**Collaborative Filtering**: మీకు & Ravi కి ఒకే 5 movies నచ్చాయి అనుకోండి. Ravi నిన్న కొత్త sci-fi series చూసి 5-star ఇచ్చాడు. So మీకూ అది నచ్చే chance ఎక్కువ అని predict చేస్తుంది!",
      "ప్రతి user ని numbers list (vector) గా convert చేసి, **Cosine Similarity** తో ఎవరి taste ఎంత close గా ఉందో measure చేసి, **Top-K Heap** తో best 10 recommendations fast గా pick చేస్తారు.",
    ],
    englishDefinition:
      "Collaborative Filtering recommends items by finding users or items with similar interaction vectors (using cosine similarity or matrix factorization). Ranking combines similarity scores with watch completion signals and selects top-K items using efficient sorting or min-heaps.",
    realLifeAnalogy: {
      title: "Movie-Buff Friend Analogy",
      teluguStory:
        "మీకు & మీ friend కి ఒకే 10 movies super నచ్చాయనుకోండి. రేపు ఆ friend 'ఈ new movie must watch!' అని చెప్తే మీరు trailer చూడకుండానే trust చేసి చూస్తారు. అదే Collaborative Filtering!",
      mapping: [
        { realWorld: "Friend with same movie taste", programming: "High Cosine Similarity user vector" },
        { realWorld: "Friend's new favorite movie", programming: "Unseen item recommendation" },
        { realWorld: "Picking top 5 suggestions", programming: "Top-K Ranking / Min-Heap" },
      ],
    },
    diagramType: "netflix-stream",
    stepByStep: [
      { step: 1, title: "Capture Signals", telugu: "Watch time, pause, skip, like అన్నీ user taste vector గా store అవుతాయి." },
      { step: 2, title: "Measure Similarity", telugu: "Cosine Similarity లేదా dot product తో similar users/movies ని score చేస్తారు." },
      { step: 3, title: "Candidate Generation", telugu: "వేల movies నుండి త్వరగా top 200 candidates filter చేస్తారు." },
      { step: 4, title: "Top-K Rank & Serve", telugu: "Personalization model reorder చేసి మీ homepage rows లో చూపిస్తుంది." },
    ],
    codeExample: {
      language: "python",
      code: `# Simple Collaborative Filtering using dot-product overlap
me = {"RRR", "KGF", "Kalki", "Eega"}
users = {
    "Ravi": {"RRR", "KGF", "Kalki", "Hi Nanna"},
    "Anu": {"Friends", "Office", "Hi Nanna"},
}

best_friend = max(users, key=lambda u: len(me & users[u]))
recs = users[best_friend] - me
print("Closest taste:", best_friend)
print("Recommended:", sorted(recs))`,
      output: "Closest taste: Ravi\nRecommended: ['Hi Nanna']",
    },
    lineByLine: [
      { line: "2", code: "me = {'RRR', 'KGF', ...}", telugu: "Python `set` వల్ల common movies check చేయడం super fast (`O(1)` lookup)." },
      { line: "8", code: "len(me & users[u])", telugu: "Set intersection (`&`) తో ఎంతమంది common movies ఉన్నాయో count చేస్తున్నాం." },
      { line: "9", code: "users[best_friend] - me", telugu: "Set difference (`-`) తో మీకు ఇంకా చూడని movies recommend అవుతాయి." },
    ],
    commonMistakes: [
      {
        title: "Ignoring Cold Start",
        wrongCode: "# Recommending only from empty watch history",
        rightCode: "# Fallback to trending/regional hits for brand-new users",
        teluguWhy: "కొత్త user join అయినప్పుడు history ఉండదు — దీన్ని Cold Start Problem అంటారు.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Similar taste friends + Top-K ranking = Netflix magic row.",
      keyPoints: ["Content-based = item tags", "Collaborative = similar users", "Set / Hash lookup makes overlap fast"],
      memoryTrick: "Collaborative = Co-watchers decide what you watch next.",
    },
    quickRevision: [
      "Collaborative filtering uses overlapping user-item behavior.",
      "Cold start happens when a new user or show has zero history.",
      "Min-heap finds Top-K recommendations in O(N log K).",
    ],
    codingChallenge: {
      title: "Recommend Unwatched Shows",
      instructions: "Given me = {'A', 'B'} and friend = {'B', 'C', 'D'}, print the sorted list of unwatched shows.",
      teluguHint: "sorted(friend - me) use చేయండి.",
      starterCode: `me = {"A", "B"}\nfriend = {"B", "C", "D"}\n# Print sorted recommendations\n`,
      solutionCode: `me = {"A", "B"}\nfriend = {"B", "C", "D"}\nprint(sorted(friend - me))`,
      expectedOutput: "['C', 'D']",
    },
    interviewQuestions: [
      {
        question: "What is the cold start problem in recommendation systems?",
        englishAnswer: "It occurs when a new user has no interaction history or a new item has no ratings, so collaborative filtering lacks signal. Systems solve it with onboarding preferences, trending regional items, and content-based metadata.",
        teluguTip: "No history -> fallback to popular/content tags అని straight గా చెప్పండి.",
      },
    ],
    practicalApplication: {
      title: "Every Feed & Store",
      telugu: "Spotify Discover Weekly, Amazon 'Customers also bought', మరియు Instagram Explore అన్నీ ఈ concept నే వాడతాయి.",
      examples: ["Spotify weekly playlists", "Amazon related items", "YouTube Up Next"],
    },
    quizQuestionIds: ["q-nflx-2"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-amzn-1",
    worldSlug: "how-amazon-works",
    moduleTitle: "Module 1: Search at Scale",
    order: 1,
    title: "How Amazon Searches Millions of Products in ms",
    slug: "how-amazon-searches-products",
    level: "Intermediate",
    durationMinutes: 6,
    xpReward: 70,
    objectives: [
      "See why scanning every product row (`O(N)`) fails at 100M+ items.",
      "Build an Inverted Index (`word -> list of product IDs`) using a Hash Map.",
      "Use set intersection to answer multi-word search queries instantly.",
    ],
    teluguExplanationParagraphs: [
      "Amazon లో 100 million కంటే ఎక్కువ products ఉంటాయి. మీరు **'wireless earbuds'** అని type చేయగానే 0.05 seconds లో exact results ఎలా వస్తాయి?",
      "Loop పెట్టి ప్రతి product title check చేస్తే (`O(N)`) seconds పట్టేస్తుంది, servers crash అవుతాయి! దానికి బదులు Amazon **Inverted Index** వాడుతుంది.",
      "Book వెనకాల ఉన్న Index page గుర్తుందా? ప్రతి word కి ఆ word ఏ pages లో ఉందో list ఉంటుంది. అలాగే `'earbuds' -> [101, 205, 889]` అని **Hash Map** లో ముందే save చేసి పెడతారు.",
      "మీరు `'wireless earbuds'` search చేసినప్పుడు, రెండు lists కి **Set Intersection** తీసి common IDs ని score + rank చేసి తక్షణమే చూపిస్తారు!",
    ],
    englishDefinition:
      "An Inverted Index maps each normalized token (keyword) to a posting list of document/product IDs containing that token. Multi-word queries perform fast posting-list intersections in O(min(|A|, |B|)) instead of scanning the entire catalog.",
    realLifeAnalogy: {
      title: "Textbook Back-of-Book Index",
      teluguStory:
        "500-page textbook లో 'Binary Search' కోసం page 1 నుండి page 500 వరకు చదవరు. నేరుగా back index కి వెళ్లి 'Binary Search -> 142, 298' చూసి ఆ రెండు pages మాత్రమే open చేస్తారు!",
      mapping: [
        { realWorld: "Back-of-book index word", programming: "Hash Map key (normalized token)" },
        { realWorld: "List of page numbers", programming: "Posting list of product IDs" },
        { realWorld: "Looking up 2 words together", programming: "Set intersection (`&`)" },
      ],
    },
    diagramType: "amazon-scale",
    stepByStep: [
      { step: 1, title: "Tokenize Catalog", telugu: "ప్రతి product title ని lowercase words గా split చేసి index చేస్తారు." },
      { step: 2, title: "Build Inverted Index", telugu: "Word -> Product IDs mapping ని distributed search shards (OpenSearch/Lucene) లో store చేస్తారు." },
      { step: 3, title: "Intersect Posting Lists", telugu: "User search words యొక్క ID lists లో common IDs ని milliseconds లో తీస్తారు." },
      { step: 4, title: "Rank & Return", telugu: "Price, rating, delivery speed & click rate ఆధారంగా top results rank చేస్తారు." },
    ],
    codeExample: {
      language: "python",
      code: `# Mini Inverted Index like Amazon Search
products = {
    101: "Sony Wireless Earbuds",
    102: "Wired Earbuds Basic",
    103: "Wireless Gaming Mouse",
}

index = {}
for pid, title in products.items():
    for word in title.lower().split():
        index.setdefault(word, set()).add(pid)

query = "wireless earbuds".split()
matches = index[query[0]] & index[query[1]]
print("Matched IDs:", sorted(matches))
print("Result:", [products[i] for i in sorted(matches)])`,
      output: "Matched IDs: [101]\nResult: ['Sony Wireless Earbuds']",
    },
    lineByLine: [
      { line: "8-11", code: "index.setdefault(word, set()).add(pid)", telugu: "ప్రతి word కి అది కనిపించే product IDs set లో store చేస్తున్నాం." },
      { line: "14", code: "index[query[0]] & index[query[1]]", telugu: "రెండు words ఉన్న products ని O(1) lookup + fast intersection తో తీస్తున్నాం." },
    ],
    commonMistakes: [
      {
        title: "Case-sensitive indexing",
        wrongCode: "# Storing 'Wireless' and searching 'wireless' -> no match!",
        rightCode: "# Always normalize with .lower().strip()",
        teluguWhy: "User lowercase లో type చేస్తాడు, titles capitalized ఉంటాయి — normalization లేకపోతే miss అవుతాయి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Inverted Index = Book back index: word -> IDs (instant search!).",
      keyPoints: ["Avoids O(N) full catalog scan", "Hash map + Set intersection", "Used in Lucene / OpenSearch / Elasticsearch"],
      memoryTrick: "Forward = doc -> words; Inverted = word -> docs.",
    },
    quickRevision: [
      "Inverted index maps keywords to posting lists of IDs.",
      "Multi-word search intersects posting lists.",
      "Ranking combines relevance, rating, and availability.",
    ],
    codingChallenge: {
      title: "Find Matching Product",
      instructions: "Given index = {'red': {1, 2}, 'shoes': {2, 3}}, print the sorted intersection.",
      teluguHint: "sorted(index['red'] & index['shoes']) వాడండి.",
      starterCode: `index = {"red": {1, 2}, "shoes": {2, 3}}\n# Print sorted matching IDs\n`,
      solutionCode: `index = {"red": {1, 2}, "shoes": {2, 3}}\nprint(sorted(index["red"] & index["shoes"]))`,
      expectedOutput: "[2]",
    },
    interviewQuestions: [
      {
        question: "Why do search engines use an inverted index instead of SQL LIKE '%query%'?",
        englishAnswer: "Leading-wildcard SQL LIKE cannot use a standard B-tree index and triggers a full table scan (O(N)). An inverted index looks up each token in O(1)/O(log V) and intersects compact posting lists.",
        teluguTip: "LIKE '%x%' = full scan; Inverted Index = direct jump to matching IDs.",
      },
    ],
    practicalApplication: {
      title: "Search Everywhere",
      telugu: "Amazon, Flipkart, Google, Slack message search అన్నీ Inverted Index లోనే run అవుతాయి.",
      examples: ["OpenSearch / Elasticsearch", "Google web index", "GitHub code search"],
    },
    quizQuestionIds: ["q-amzn-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-amzn-2",
    worldSlug: "how-amazon-works",
    moduleTitle: "Module 2: Flash Sales & Reliability",
    order: 2,
    title: "How Amazon Prevents Overselling in Flash Sales",
    slug: "how-amazon-prevents-overselling",
    level: "Intermediate",
    durationMinutes: 6,
    xpReward: 75,
    objectives: [
      "Understand the race condition when 1,000 users click 'Buy Now' for 1 item.",
      "Learn Optimistic Locking (version check) & Atomic SQL updates.",
      "Know why Idempotency Keys prevent double-charging on retries.",
    ],
    teluguExplanationParagraphs: [
      "Big Billion Day లేదా Prime Day లో **1 phone మాత్రమే** stock లో ఉంది. అదే millisecond లో Ravi & Anu ఇద్దరూ 'Buy Now' నొక్కారు!",
      "Ordinary code ముందు `SELECT stock` (ఇద్దరికీ `1` కనిపిస్తుంది), తర్వాత `UPDATE stock = 0` చేస్తుంది. Result? ఒక్క phone ని ఇద్దరికీ అమ్మేస్తారు (**overselling race condition**).",
      "Amazon దీన్ని **Atomic Conditional Update / Optimistic Locking** తో ఆపుతుంది: `UPDATE items SET stock = stock - 1 WHERE id = 1 AND stock > 0`. Database లో మొదటి user మాత్రమే win అవుతాడు; రెండో user కి `0 rows updated` (Sold Out) వస్తుంది!",
      "Payment retry అయినప్పుడు రెండుసార్లు డబ్బులు కట్ అవ్వకుండా ప్రతి checkout request కి ఒక unique **Idempotency Key** పంపుతారు.",
    ],
    englishDefinition:
      "Preventing overselling under high concurrency requires atomic conditional updates or optimistic concurrency control (checking a version column on write), combined with idempotency keys for safe payment retries and message queues for async fulfillment.",
    realLifeAnalogy: {
      title: "Single Concert Seat Ticket",
      teluguStory:
        "Theatre లో చివరి 1 seat ఉంది. Cashier 10 మందికి 'seat ఉందా?' అని చెప్తూ పోతే problem. కానీ ticket printer ఒకేసారి ఒకరికి మాత్రమే print ఇస్తే, మిగతా వారికి 'Sold Out' clean గా తెలుస్తుంది!",
      mapping: [
        { realWorld: "Last cinema seat", programming: "Shared stock = 1 row" },
        { realWorld: "One ticket printed at a time", programming: "Atomic DB update (WHERE stock > 0)" },
        { realWorld: "Receipt ID preventing double charge", programming: "Idempotency Key" },
      ],
    },
    diagramType: "amazon-scale",
    stepByStep: [
      { step: 1, title: "Burst Traffic Hits", telugu: "Flash sale start అవ్వగానే 50,000 users/sec checkout API ని hit చేస్తారు." },
      { step: 2, title: "Atomic Stock Guard", telugu: "Single atomic DB update (`stock > 0`) race condition లేకుండా winner ని decide చేస్తుంది." },
      { step: 3, title: "Idempotent Payment", telugu: "Network glitch తో retry అయినా same key వల్ల double charge జరగదు." },
      { step: 4, title: "Async Queue Fulfillment", telugu: "Warehouse packing, SMS, email notifications message queue ద్వారా background లో run అవుతాయి." },
    ],
    codeExample: {
      language: "python",
      code: `# Atomic conditional reservation simulation
stock = 1
processed_keys = set()

def buy(user, idempotency_key):
    global stock
    if idempotency_key in processed_keys:
        return f"{user}: duplicate ignored (safe!)"
    if stock > 0:
        stock -= 1
        processed_keys.add(idempotency_key)
        return f"{user}: ORDER CONFIRMED (stock left: {stock})"
    return f"{user}: SOLD OUT"

print(buy("Ravi", "k-101"))
print(buy("Ravi", "k-101"))  # retry!
print(buy("Anu", "k-102"))`,
      output: "Ravi: ORDER CONFIRMED (stock left: 0)\nRavi: duplicate ignored (safe!)\nAnu: SOLD OUT",
    },
    lineByLine: [
      { line: "7-8", code: "if idempotency_key in processed_keys", telugu: "Same request retry అయితే డబ్బులు మళ్ళీ కట్ చేయకుండా safely ignore చేస్తుంది." },
      { line: "9-12", code: "if stock > 0: stock -= 1", telugu: "Real DB లో ఇది single atomic SQL statement `WHERE stock > 0` గా జరుగుతుంది." },
    ],
    commonMistakes: [
      {
        title: "Read-then-write without lock",
        wrongCode: "if db.get_stock() > 0: db.set_stock(stock - 1)",
        rightCode: "UPDATE items SET stock = stock - 1 WHERE id = ? AND stock > 0",
        teluguWhy: "Check & update మధ్య ఇంకో user వస్తే negative stock (`-1`) అయిపోతుంది.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Atomic update stops overselling; Idempotency key stops double charging.",
      keyPoints: ["Always check stock > 0 inside the UPDATE", "Idempotency keys make retries safe", "Queues decouple slow email/shipping work"],
      memoryTrick: "1 Lock for Stock, 1 Key for Payment.",
    },
    quickRevision: [
      "Race conditions happen during check-then-act on shared state.",
      "Atomic conditional updates enforce stock >= 0 inside the DB.",
      "Idempotency keys prevent duplicate side effects on retries.",
    ],
    codingChallenge: {
      title: "Safe Coupon Redeem",
      instructions: "Given remaining = 1, prevent the second user from redeeming the single coupon.",
      teluguHint: "remaining > 0 ఉన్నప్పుడే decrement చేయండి.",
      starterCode: `remaining = 1\nfor user in ["A", "B"]:\n    if remaining > 0:\n        remaining -= 1\n        print(user, "OK")\n    else:\n        print(user, "EMPTY")\n`,
      solutionCode: `remaining = 1\nfor user in ["A", "B"]:\n    if remaining > 0:\n        remaining -= 1\n        print(user, "OK")\n    else:\n        print(user, "EMPTY")`,
      expectedOutput: "A OK\nB EMPTY",
    },
    interviewQuestions: [
      {
        question: "How do you prevent double-charging if a payment API times out and the client retries?",
        englishAnswer: "Attach a client-generated idempotency key to the checkout request. The server stores the key and outcome atomically so subsequent retries return the original result without charging again.",
        teluguTip: "Retry-safe API design = Idempotency Key (Stripe/Amazon favorite question!).",
      },
    ],
    practicalApplication: {
      title: "Ticket & Payment Systems",
      telugu: "BookMyShow seats, IRCTC tatkal, UPI payments & Amazon checkout అన్నీ ఇవే principles వాడతాయి.",
      examples: ["BookMyShow seat locking", "Stripe / Razorpay idempotent payments", "IRCTC Tatkal queue"],
    },
    quizQuestionIds: ["q-amzn-2"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-fb-1",
    worldSlug: "how-facebook-works",
    moduleTitle: "Module 1: Social Graph & DSA",
    order: 1,
    title: "How Facebook Finds Mutual Friends (Graph & BFS)",
    slug: "how-facebook-finds-mutual-friends",
    level: "Advanced",
    durationMinutes: 6,
    xpReward: 75,
    objectives: [
      "Model users and friendships as a Graph (Nodes + Edges) with an Adjacency List.",
      "Trace Breadth-First Search (BFS) hop-by-hop to find degrees of separation.",
      "Compute 'People You May Know' mutual friends cleanly in Python.",
    ],
    teluguExplanationParagraphs: [
      "Facebook / LinkedIn లో '3 mutual friends' లేదా '2nd degree connection' ఎలా తెలుస్తుంది? Every user ఒక **Node**, వాళ్ళ friendship ఒక **Edge** — దీన్నే **Social Graph** అంటారు!",
      "2 billion users మధ్య friendships ని matrix లో store చేస్తే memory అయిపోతుంది. కాబట్టి **Adjacency List** (`user -> set of friends`) వాడతారు.",
      "మీ friend's friends ని shortest hop order లో find చేయడానికి **BFS (Breadth-First Search)** queue algorithm వాడతారు: ముందు 1st-hop friends, తర్వాత 2nd-hop friends (mutual suggestions)!",
      "ఎవరి దగ్గర మీతో ఎక్కువ common friends ఉన్నారో వాళ్ళని top లో **People You May Know** గా చూపిస్తారు.",
    ],
    englishDefinition:
      "A social network is modeled as an undirected graph stored as an adjacency list. Breadth-First Search (BFS) finds shortest connection distances (degrees of separation), while set intersections over neighbor lists identify mutual friends.",
    realLifeAnalogy: {
      title: "Ripple Waves in a Pond",
      teluguStory:
        "నీటిలో రాయి వేస్తే చుట్టూ rings ఎలా వస్తాయో BFS అలాగే work చేస్తుంది: 1st ring = direct friends, 2nd ring = friends-of-friends (mutuals), 3rd ring = wider network!",
      mapping: [
        { realWorld: "Person", programming: "Graph Node (Vertex)" },
        { realWorld: "Friendship", programming: "Graph Edge" },
        { realWorld: "Ripples expanding ring by ring", programming: "BFS Queue traversal" },
      ],
    },
    diagramType: "facebook-graph",
    stepByStep: [
      { step: 1, title: "Adjacency List Lookup", telugu: "Your ID తో direct friends set ని O(1) లో fetch చేస్తారు." },
      { step: 2, title: "BFS Queue Expansion", telugu: "Queue లో neighbors ని add చేసి visited set తో cycles avoid చేస్తారు." },
      { step: 3, title: "Count Mutuals", telugu: "Friend-of-friend యొక్క friends ∩ your friends count = mutual friends." },
      { step: 4, title: "Cache in TAO", telugu: "Hot graph queries ని Meta TAO distributed cache లో millisecond లో serve చేస్తారు." },
    ],
    codeExample: {
      language: "python",
      code: `# Social Graph mutual friends & BFS distance
graph = {
    "You": {"Ravi", "Anu"},
    "Ravi": {"You", "Kiran"},
    "Anu": {"You", "Kiran", "Meena"},
    "Kiran": {"Ravi", "Anu"},
    "Meena": {"Anu"},
}

my_friends = graph["You"]
mutual_scores = {}
for f in my_friends:
    for fof in graph[f]:
        if fof != "You" and fof not in my_friends:
            mutual_scores[fof] = mutual_scores.get(fof, 0) + 1

print("People You May Know:", mutual_scores)`,
      output: "People You May Know: {'Kiran': 2, 'Meena': 1}",
    },
    lineByLine: [
      { line: "2-8", code: "graph = { 'You': {...} }", telugu: "Adjacency list representation: sparse social graphs కి memory-efficient." },
      { line: "12-15", code: "for f in my_friends: for fof in graph[f]:", telugu: "2nd-hop friends visit చేసి ఎన్ని paths ద్వారా connect అయ్యారో count చేస్తున్నాం." },
    ],
    commonMistakes: [
      {
        title: "Forgetting a visited set in BFS",
        wrongCode: "# Visiting You -> Ravi -> You -> Ravi forever (infinite loop)",
        rightCode: "# Track visited = {'You'} before pushing to queue",
        teluguWhy: "Social graphs లో cycles ఉంటాయి — `visited` లేకపోతే infinite loop అవుతుంది.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Users = Nodes, Friendships = Edges, BFS = find mutuals ring by ring.",
      keyPoints: ["Adjacency list saves massive RAM", "BFS finds shortest degree of separation", "Always maintain a visited set"],
      memoryTrick: "BFS = Breadth = Ring by Ring (Queue).",
    },
    quickRevision: [
      "Social networks use adjacency lists for sparse graph storage.",
      "BFS explores neighbors level-by-level using a queue.",
      "Mutual friends = intersection of two users' neighbor sets.",
    ],
    codingChallenge: {
      title: "Count Mutual Friends",
      instructions: "Given ravis_friends = {'A', 'B', 'C'} and anus_friends = {'B', 'C', 'D'}, print the mutual friend count.",
      teluguHint: "len(ravis_friends & anus_friends) print చేయండి.",
      starterCode: `ravis_friends = {"A", "B", "C"}\nanus_friends = {"B", "C", "D"}\n# Print mutual count\n`,
      solutionCode: `ravis_friends = {"A", "B", "C"}\nanus_friends = {"B", "C", "D"}\nprint(len(ravis_friends & anus_friends))`,
      expectedOutput: "2",
    },
    interviewQuestions: [
      {
        question: "Why use BFS instead of DFS to find degrees of separation between two users?",
        englishAnswer: "BFS explores nodes level by level, so the first time it reaches the target user it guarantees the shortest hop count (minimum degree of separation).",
        teluguTip: "Shortest hop in unweighted graph = always BFS!",
      },
    ],
    practicalApplication: {
      title: "Social & Network Graphs",
      telugu: "LinkedIn 1st/2nd/3rd connections, Facebook friend suggestions, Google Maps routing అన్నీ graphs నే వాడతాయి.",
      examples: ["LinkedIn connection degrees", "Instagram mutual suggestions", "Fraud ring detection"],
    },
    quizQuestionIds: ["q-fb-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-fb-2",
    worldSlug: "how-facebook-works",
    moduleTitle: "Module 2: News Feed Fan-out",
    order: 2,
    title: "How Facebook Builds Your News Feed (Push vs Pull)",
    slug: "how-facebook-news-feed-fanout",
    level: "Advanced",
    durationMinutes: 6,
    xpReward: 75,
    objectives: [
      "Compare Fan-out on Write (Push) vs Fan-out on Read (Pull).",
      "See why celebrity accounts break pure push fan-out.",
      "Understand the Hybrid Fan-out architecture used in production.",
    ],
    teluguExplanationParagraphs: [
      "మీరు Instagram/Facebook open చేయగానే మీ 300 friends posts instant గా ఎలా load అవుతాయి? ఇక్కడ రెండు patterns ఉంటాయి: **Push** & **Pull**.",
      "**Fan-out on Write (Push)**: మీ friend post పెట్టగానే, దాన్ని మీ feed inbox (Redis cache) లో ముందే copy చేసి పెడుతుంది. App open చేసినప్పుడు read speed crazy fast!",
      "**Problem**: 50 million followers ఉన్న celebrity post పెడితే 50 million queues update చేయాల్సి వస్తుంది (**celebrity problem**).",
      "**Hybrid Fix**: Normal users కి **Push** (fast read), Celebrities కి **Pull** (app open చేసినప్పుడు merge చేయండి!).",
    ],
    englishDefinition:
      "Hybrid News Feed architectures use Fan-out on Write (pushing post IDs to followers' cached timelines) for regular users to keep reads fast, and Fan-out on Read (pulling and merging at request time) for high-follower celebrity accounts to avoid write amplification.",
    realLifeAnalogy: {
      title: "Newspaper Delivery vs TV Broadcast",
      teluguStory:
        "చిన్న family functions కి invitation card ప్రతి ఇంటికి (Push) పంపుతాం. కానీ cricket match కి 50 million people కి card పంపరు — అందరూ TV on చేసి (Pull) చూస్తారు!",
      mapping: [
        { realWorld: "Invitations sent to friends' homes", programming: "Fan-out on Write (Push)" },
        { realWorld: "Everyone tuning into live TV", programming: "Fan-out on Read (Pull)" },
        { realWorld: "Normal + Celebrity mix", programming: "Hybrid Fan-out" },
      ],
    },
    diagramType: "facebook-graph",
    stepByStep: [
      { step: 1, title: "User Publishes Post", telugu: "Post DB లో save అయ్యి follower count check అవుతుంది." },
      { step: 2, title: "Normal User → Push", telugu: "Followers తక్కువ ఉంటే ప్రతి follower timeline cache లో post ID push అవుతుంది." },
      { step: 3, title: "Celebrity → Skip Push", telugu: "Million+ followers ఉంటే write explosion ని ఆపి post ని pull list లో ఉంచుతారు." },
      { step: 4, title: "Merge & Rank Feed", telugu: "App open చేసినప్పుడు cached timeline + celebrity posts merge చేసి top posts rank చేస్తారు." },
    ],
    codeExample: {
      language: "python",
      code: `# Hybrid Fan-out simulator (Push for normal, Pull for celebrity)
CELEB_THRESHOLD = 1000

def publish_post(author, post_id, follower_count):
    if follower_count >= CELEB_THRESHOLD:
        return f"PULL: Keep {post_id} in {author}'s outbox (skip {follower_count} writes)"
    return f"PUSH: Fan-out {post_id} to {follower_count} follower feeds"

print(publish_post("Ravi", "p-1", 120))
print(publish_post("StarActor", "p-2", 500000))`,
      output: "PUSH: Fan-out p-1 to 120 follower feeds\nPULL: Keep p-2 in StarActor's outbox (skip 500000 writes)",
    },
    lineByLine: [
      { line: "4-7", code: "if follower_count >= CELEB_THRESHOLD:", telugu: "Threshold దాటితే mass writes ఆపేసి read-time merge కి switch చేస్తాం." },
    ],
    commonMistakes: [
      {
        title: "Using pure Push for celebrities",
        wrongCode: "# Pushing 1 post into 50,000,000 Redis timelines synchronously",
        rightCode: "# Hybrid: push for normal users, pull at read time for celebrities",
        teluguWhy: "Pure push అయితే celebrity post పెట్టిన ప్రతిసారీ queue lag అయ్యి whole feed slow అవుతుంది.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Normal users = Push (fast reads); Celebrities = Pull (avoid write storm).",
      keyPoints: ["Push = fast read, heavy write", "Pull = cheap write, slower read", "Hybrid solves the celebrity problem"],
      memoryTrick: "Friends Push, Stars Pull.",
    },
    quickRevision: [
      "Fan-out on write precomputes followers' feeds.",
      "Celebrities cause write amplification under pure push.",
      "Production feeds combine push + pull + ranking.",
    ],
    codingChallenge: {
      title: "Choose Fan-out Mode",
      instructions: "Return 'PULL' if followers >= 10000 else 'PUSH'. Test with 500 and 25000.",
      teluguHint: "Single if/else condition on followers >= 10000.",
      starterCode: `def mode(followers):\n    # return PUSH or PULL\n    return "PUSH"\n\nprint(mode(500), mode(25000))\n`,
      solutionCode: `def mode(followers):\n    return "PULL" if followers >= 10000 else "PUSH"\n\nprint(mode(500), mode(25000))`,
      expectedOutput: "PUSH PULL",
    },
    interviewQuestions: [
      {
        question: "How does a social media feed handle the celebrity problem?",
        englishAnswer: "It uses a hybrid fan-out strategy: pushing posts from normal users into followers' cached feeds on write, while leaving celebrity posts in an outbox to be pulled and merged on read.",
        teluguTip: "Hybrid = Push (normal) + Pull (celebrity) అనే simple formula తో start చేయండి.",
      },
    ],
    practicalApplication: {
      title: "Feeds & Notifications",
      telugu: "Instagram, X (Twitter), LinkedIn feeds అన్నీ ఈ hybrid fan-out pattern లోనే scale అవుతాయి.",
      examples: ["Instagram Home Feed", "X / Twitter Timeline", "LinkedIn Updates"],
    },
    quizQuestionIds: ["q-fb-2"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-algo-1",
    worldSlug: "how-amazon-works",
    moduleTitle: "Module 3: Core Algorithms in Big Tech",
    order: 3,
    title: "DSA in Action: Binary Search & LRU Cache",
    slug: "dsa-in-action-binary-search-lru",
    level: "Intermediate",
    durationMinutes: 6,
    xpReward: 75,
    objectives: [
      "Trace Binary Search (`O(log n)`) halving the search space every step.",
      "Understand how LRU Cache (`Hash Map + Doubly Linked List`) powers CDN/Redis eviction.",
      "Connect interview DSA directly to real systems like Netflix, Amazon, and Facebook.",
    ],
    teluguExplanationParagraphs: [
      "Interviews లో **Binary Search** & **LRU Cache** అడిగితే 'ఇది real life లో ఎక్కడ వాడతారు?' అని చాలామందికి తెలియదు.",
      "**Binary Search (`O(log n)`)**: 1,000,000 sorted timestamps నుండి exact log entry find చేయడానికి loop పెడితే 1,000,000 steps; Binary Search పెడితే **20 steps మాత్రమే**!",
      "**LRU Cache (Least Recently Used)**: CDN లేదా Redis memory full అయినప్పుడు ఏ old movie/product తీసేయాలి? చాలా కాలం నుండి ఎవ్వరూ open చేయని item ని evict చేసి కొత్త hot item కి space ఇస్తుంది.",
    ],
    englishDefinition:
      "Binary Search locates targets in sorted data in O(log n) time by halving the interval each iteration. An LRU Cache evicts the least recently accessed entry in O(1) time using a Hash Map paired with a doubly linked list (or Python's OrderedDict).",
    realLifeAnalogy: {
      title: "Dictionary Lookup & Study Desk",
      teluguStory:
        "Dictionary లో word వెతికేటప్పుడు మధ్యలో open చేసి left/right decide చేస్తాం — అదే **Binary Search**. Desk మీద 3 books మాత్రమే పడతాయి; కొత్త book వస్తే చాలా రోజులు ముట్టని book ని shelf లో పెడతాం — అదే **LRU Cache**!",
      mapping: [
        { realWorld: "Opening dictionary in the middle", programming: "mid = (low + high) // 2" },
        { realWorld: "Removing oldest untouched book", programming: "LRU eviction policy" },
      ],
    },
    diagramType: "algorithm-visual",
    stepByStep: [
      { step: 1, title: "Set Low & High", telugu: "Sorted array లో left edge (`low = 0`), right edge (`high = n - 1`) set చేస్తాం." },
      { step: 2, title: "Check Middle", telugu: "Center index (`mid`) value target తో compare చేస్తాం." },
      { step: 3, title: "Cut Half Away", telugu: "Target పెద్దదైతే left half discard; చిన్నదైతే right half discard!" },
      { step: 4, title: "Found in O(log n)", telugu: "16 elements కి max 4 steps; 1 million elements కి max 20 steps మాత్రమే!" },
    ],
    codeExample: {
      language: "python",
      code: `# Binary Search + LRU Cache (OrderedDict)
from collections import OrderedDict

nums = [10, 22, 35, 48, 59, 71, 88]
low, high, target = 0, len(nums) - 1, 59
while low <= high:
    mid = (low + high) // 2
    if nums[mid] == target:
        print(f"Found {target} at index {mid}")
        break
    elif nums[mid] < target:
        low = mid + 1
    else:
        high = mid - 1

cache = OrderedDict()
for item in ["movieA", "movieB", "movieA", "movieC"]:
    if item in cache:
        cache.move_to_end(item)
    cache[item] = True
    if len(cache) > 2:
        evicted, _ = cache.popitem(last=False)
        print("LRU evicted:", evicted)
print("Cache keys:", list(cache.keys()))`,
      output: "Found 59 at index 4\nLRU evicted: movieB\nCache keys: ['movieA', 'movieC']",
    },
    lineByLine: [
      { line: "7-14", code: "mid = (low + high) // 2", telugu: "ప్రతి iteration లో search space సగం అయిపోతుంది -> O(log n)." },
      { line: "18-23", code: "cache.move_to_end(item)", telugu: "`movieA` మళ్ళీ వాడారు కాబట్టి అది recent అయ్యింది; `movieB` oldest కాబట్టి evict అయ్యింది." },
    ],
    commonMistakes: [
      {
        title: "Running Binary Search on unsorted data",
        wrongCode: "binary_search([50, 10, 40, 20], 40)",
        rightCode: "# Sort first OR use a Hash Map for unsorted lookups",
        teluguWhy: "Sorted order లేకపోతే ఏ half discard చేయాలో తెలియదు — wrong answer వస్తుంది.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Binary Search = cut half every step; LRU = evict the oldest untouched item.",
      keyPoints: ["Binary search requires sorted data", "O(log n) handles millions in ~20 steps", "LRU powers Redis & CDN caches"],
      memoryTrick: "Half the list, double the speed.",
    },
    quickRevision: [
      "Binary search runs in O(log n) on sorted arrays.",
      "LRU evicts the least recently used entry in O(1).",
      "OrderedDict in Python gives clean O(1) LRU behavior.",
    ],
    codingChallenge: {
      title: "Find Index with Binary Search",
      instructions: "Return the index of 35 in [10, 22, 35, 48, 59].",
      teluguHint: "low, high, mid update చేస్తూ loop రాయండి.",
      starterCode: `nums = [10, 22, 35, 48, 59]\ntarget = 35\n# Find and print index\n`,
      solutionCode: `nums = [10, 22, 35, 48, 59]\ntarget = 35\nlow, high = 0, len(nums) - 1\nwhile low <= high:\n    mid = (low + high) // 2\n    if nums[mid] == target:\n        print(mid)\n        break\n    elif nums[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1`,
      expectedOutput: "2",
    },
    interviewQuestions: [
      {
        question: "What two data structures make an LRU Cache O(1) for both get and put?",
        englishAnswer: "A Hash Map provides O(1) key lookup to nodes, and a Doubly Linked List maintains access order so moving a node to the front or evicting the tail is O(1).",
        teluguTip: "Hash Map (fast find) + Doubly Linked List (fast reorder) — classic interview combo!",
      },
    ],
    practicalApplication: {
      title: "Used Across All Big Tech",
      telugu: "Git bisect, DB B-tree indexes (Binary Search), మరియు Netflix CDN / Redis eviction (LRU Cache).",
      examples: ["git bisect bug hunting", "Redis maxmemory-policy allkeys-lru", "Database B-tree page lookup"],
    },
    quizQuestionIds: ["q-algo-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-uber-1",
    worldSlug: "system-design-pro",
    moduleTitle: "Module 3: Real-World Geolocation",
    order: 4,
    title: "How Uber Predicts Your ETA & Surge Price",
    slug: "how-uber-predicts-eta-and-surge",
    level: "Intermediate",
    durationMinutes: 5,
    xpReward: 75,
    objectives: [
      "Understand how H3 / Geohash hexagonal cells find nearby drivers fast.",
      "See how road graph routing + live traffic gives realistic ETAs.",
      "Learn how demand/supply ratio inside one hex cell drives surge pricing.",
    ],
    teluguExplanationParagraphs: [
      "మీరు Uber open చేయగానే 3 నిమిషాల్లో cab వస్తుందని & ₹210 అవుతుందని second లో ఎలా చెప్తుంది?",
      "మొదట city ని hexagonal tiles (**H3 Geospatial Grid**) గా split చేసి, మీ cell + చుట్టుపక్కల 6 cells లోని drivers ని మాత్రమే fetch చేస్తుంది — world మొత్తం scan చేయదు!",
      "ఆ తర్వాత **Shortest-Path Graph + Live Traffic** తో cab pickup ETA calculate చేసి, మీ cell లో demand/supply ratio బట్టి (e.g., 10 riders vs 4 cabs) surge multiplier apply చేస్తుంది.",
    ],
    englishDefinition:
      "Uber partitions cities into hierarchical H3 hexagons for fast nearby-driver lookup, combines road-graph routing with live GPS traffic speeds to predict ETA, and computes localized surge pricing from real-time rider demand versus driver supply per cell.",
    realLifeAnalogy: {
      title: "Honeycomb Traffic Guard",
      teluguStory:
        "ఒక honeybee hive (తేనెపట్టు) లోని ప్రతి cell లో ఎంతమంది riders & ఎంతమంది drivers ఉన్నారో count చేస్తారు. వర్షం పడి riders ఎక్కువ, cabs తక్కువ ఉన్న cell లో మాత్రమే price పెరుగుతుంది!",
      mapping: [
        { realWorld: "Honeycomb tile over your street", programming: "H3 Hexagon spatial index" },
        { realWorld: "Checking only nearby auto stands", programming: "Adjacent cell k-ring lookup" },
        { realWorld: "Rainy-day demand vs cabs", programming: "Demand / Supply surge ratio" },
      ],
    },
    diagramType: "system-design",
    stepByStep: [
      { step: 1, title: "Locate H3 Hex Cell", telugu: "Your GPS `(lat, lng)` ని ఒక hexagonal cell ID గా convert చేస్తారు." },
      { step: 2, title: "Fetch Nearby Cabs", telugu: "Cache నుండి ఆ cell + 6 neighbor cells లోని active drivers list వస్తుంది." },
      { step: 3, title: "Compute Traffic ETA", telugu: "Road graph + live GPS speed బట్టి shortest travel-time route & ETA estimate అవుతుంది." },
      { step: 4, title: "Local Surge Price", telugu: "Same hex cell లో riders / drivers ratio ఎక్కువైతే surge multiplier apply అవుతుంది." },
    ],
    codeExample: {
      language: "python",
      code: `# Simple Uber Surge & ETA estimator
base_fare = 120
riders = 10
drivers = 4

surge = round(min(2.5, max(1.0, riders / drivers)), 2)
eta_mins = 3 + max(0, (riders - drivers))
print("Surge:", surge, "x | Fare: Rs", round(base_fare * surge))
print("ETA:", eta_mins, "mins")`,
      output: "Surge: 2.5 x | Fare: Rs 300\nETA: 9 mins",
    },
    lineByLine: [
      { line: "6", code: "surge = min(2.5, max(1.0, riders / drivers))", telugu: "Capped surge multiplier: riders ఎక్కువైనా price fair cap (`2.5x`) దాటకుండా guard." },
      { line: "7", code: "eta_mins = 3 + max(0, (riders - drivers))", telugu: "Traffic / queue pressure పెరిగేకొద్దీ realistic wait time చూపిస్తుంది." },
    ],
    commonMistakes: [
      {
        title: "Using straight-line distance for ETA",
        wrongCode: "# distance_km / 40kmph (ignores one-ways, flyovers & traffic!)",
        rightCode: "# Weighted road graph + live GPS segment speeds",
        teluguWhy: "Map మీద 2 km దగ్గరగా కనిపించినా river లేదా U-turn ఉంటే 15 minutes పట్టొచ్చు!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "H3 Hex finds nearby cabs; Traffic Graph gives ETA; Demand/Supply sets surge.",
      keyPoints: ["H3 / Geohash avoids full driver table scan", "Road graph > straight-line distance", "Always cap surge multipliers"],
      memoryTrick: "Hex → Route → Ratio.",
    },
    quickRevision: [
      "H3 hexagons index driver GPS pings for instant k-ring lookup.",
      "ETA uses weighted road graphs plus live traffic speeds.",
      "Localized demand/supply ratio drives dynamic surge pricing.",
    ],
    codingChallenge: {
      title: "Calculate Surge Fare",
      instructions: "Given base = 100 and multiplier = 1.5, print the rounded fare.",
      teluguHint: "print(round(base * multiplier)) వాడండి.",
      starterCode: `base = 100\nmultiplier = 1.5\n# Print rounded fare\n`,
      solutionCode: `base = 100\nmultiplier = 1.5\nprint(round(base * multiplier))`,
      expectedOutput: "150",
    },
    interviewQuestions: [
      {
        question: "Why does Uber prefer H3 hexagons over square grid cells for geospatial indexing?",
        englishAnswer: "Every neighbor of a hexagon shares an edge and sits at the exact same center-to-center distance, avoiding the diagonal distortion of square grids and making k-ring radius queries and surge smoothing more uniform.",
        teluguTip: "Hexagon = all 6 neighbors equal distance (no corner distortion like squares!).",
      },
    ],
    practicalApplication: {
      title: "Mobility & Delivery Tech",
      telugu: "Uber, Ola, Rapido, Swiggy & Blinkit అన్నీ geospatial hex grids + live ETA engines వాడతాయి.",
      examples: ["Uber / Ola / Rapido surge maps", "Swiggy / Zomato rider matching", "Google Maps live traffic ETA"],
    },
    quizQuestionIds: ["q-uber-1"],
    hasAudioScript: true,
    isPublished: true,
  },
];
