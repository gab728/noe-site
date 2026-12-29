// Guides en anglais (marché américain), tirés des leçons de NOE. Un guide = une question d'apprenant.
// lesson : leçon de l'app dont viennent dialogue et vocabulaire (guides-lessons.json, scripts/sync-courses.mjs).
// quiz : [question, [choix], bonne réponse (index), explication]. Textes relus ; ne pas multiplier les pages pour couvrir des variantes de recherche.
import { ES_FR } from "./guides-es-fr.mjs";
const he = (t, tr) => `<span lang="he" dir="rtl" class="he">${t}</span>${tr ? ` <i>(${tr})</i>` : ""}`;
const it = (t) => `<em lang="it">${t}</em>`, es = (t) => `<em lang="es">${t}</em>`, fr = (t) => `<em lang="fr">${t}</em>`, de = (t) => `<em lang="de">${t}</em>`;
const table = (head, rows) => `<div class="tbl"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

export const GUIDES = [
...ES_FR,
{ slug: "hebrew-alphabet", code: "he", lesson: "he-u02-l6", h1: "The Hebrew alphabet: 22 letters and how they sound",
  title: "Hebrew Alphabet: 22 Letters, Sounds and Look-Alikes | NOE", desc: "All 22 Hebrew letters with their sounds, the five final forms, the look-alikes that trip up beginners, and a short dialogue to read out loud.",
  answer: `Hebrew has 22 letters, all consonants, read from right to left. Five of them change shape at the end of a word, and three change sound when they carry a dot. In modern Israeli Hebrew that leaves fewer sounds to learn than letters, because several letters sound the same.`,
  body: `<h2>The 22 letters</h2>
${table(["Letter", "Name", "Sound"], [["א", "alef", "silent"], ["בּ ב", "bet, vet", "b, v"], ["ג", "gimel", "g as in go"], ["ד", "dalet", "d"], ["ה", "he", "h, silent at the end of a word"], ["ו", "vav", "v, or the vowels o and u"], ["ז", "zayin", "z"], ["ח", "khet", "kh, as in Bach"], ["ט", "tet", "t"], ["י", "yod", "y, or the vowel i"], ["כּ כ ך", "kaf, khaf", "k, kh"], ["ל", "lamed", "l"], ["מ ם", "mem", "m"], ["נ ן", "nun", "n"], ["ס", "samekh", "s"], ["ע", "ayin", "silent for most speakers"], ["פּ פ ף", "pe, fe", "p, f"], ["צ ץ", "tsadi", "ts, as in cats"], ["ק", "kuf", "k"], ["ר", "resh", "r, at the back of the mouth"], ["שׁ שׂ", "shin, sin", "sh, s"], ["ת", "tav", "t"]].map(([l, n, s]) => [`<span lang="he" dir="rtl" class="he big-he">${l}</span>`, n, s]))}
<h2>The dot that changes the sound</h2>
<p>A dot inside a letter is called a dagesh. In modern Hebrew it changes the sound of only three letters: ${he("בּ / ב", "b / v")}, ${he("כּ / כ", "k / kh")} and ${he("פּ / פ", "p / f")}. The letter ש has its own dot: on the right it says sh, on the left it says s.</p>
<h2>Five letters have a final form</h2>
<p>${he("ך ם ן ף ץ")} are kaf, mem, nun, pe and tsadi at the end of a word. The sound doesn't change, only the shape. Look at ${he("שָׁלוֹם", "shalom")}: the last letter is a final mem.</p>
<h2>Letters that look alike</h2>
<ul><li>${he("ב / כ")}: bet has a small foot sticking out at the bottom right; kaf is round.</li><li>${he("ד / ר")}: dalet has a corner, resh has a curve.</li><li>${he("ה / ח")}: the left leg of he is detached, the leg of khet is attached.</li><li>${he("ו / ז / ן")}: vav is short, zayin has a crossbar, final nun drops below the line.</li><li>${he("ס / ם")}: samekh is round, final mem is square.</li></ul>
<h2>Sounds written more than one way</h2>
<p>T can be ת or ט, k can be כּ or ק, v can be ב or ו, and s can be ס or שׂ. You can't hear the difference, so learn the spelling with the word. The good news is that this only matters when you write. When you read, each letter tells you what to say.</p>
<h2>How to sound out a new word</h2>
<p>Go letter by letter from right to left, and read each letter with its vowel. ${he("צִפּוֹר")} becomes tsi, then por: <i>tsipor</i>, a bird.</p>`,
  slip: `English speakers tend to read ח and כ as a plain h. They're stronger: the sound at the end of Bach or loch. ${he("לֶחֶם", "lekhem")} is bread. Say it with an h and people will still understand you, but they'll know you're new.`,
  quiz: [["Which letter is at the end of שָׁלוֹם?", ["Samekh", "Final mem", "He"], 1, "It's square, not round. The round one is samekh."], ["What does כ say without a dot?", ["k", "kh", "v"], 1, "With the dot it's k, without it it's kh."], ["Which pair sounds the same in modern Hebrew?", ["ט and ת", "ב and ד", "ג and ק"], 0, "Both say t."]],
  related: ["read-hebrew-without-vowels", "hebrew-cafe-phrases", "best-apps-to-learn-hebrew"] },

{ slug: "read-hebrew-without-vowels", code: "he", lesson: "he-u03-l2", h1: "How to read Hebrew without vowels",
  title: "How to Read Hebrew Without Vowels: 3 Habits | NOE", desc: "Israelis read without vowel marks. Learn how: recognize common words, split off one-letter prefixes and use word patterns. With practice sentences.",
  answer: `You don't guess the missing vowels one at a time. You recognize common words at a glance, split off the small words attached to the front, and use patterns that tell you which vowels to expect. Those three habits get you through menus, signs and text messages.`,
  body: `<h2>1. Learn the most common words as pictures</h2>
<p>You don't spell out "the" or "and" in English. Israeli readers do the same with these words. Learn them in their bare form first.</p>
${table(["Without vowels", "With vowels", "Sound", "Meaning"], [["אני", "אֲנִי", "ani", "I"], ["הוא / היא", "הוּא / הִיא", "hu / hi", "he / she"], ["זה / זאת", "זֶה / זֹאת", "ze / zot", "this, it's (m. / f.)"], ["מה / מי", "מָה / מִי", "ma / mi", "what / who"], ["כן / לא", "כֵּן / לֹא", "ken / lo", "yes / no"], ["יש", "יֵשׁ", "yesh", "there is"], ["טוב / מאוד", "טוֹב / מְאוֹד", "tov / me'od", "good / very"]].map((r) => [he(r[0]), he(r[1]), r[2], r[3]]))}
<h2>2. Split off the one-letter words</h2>
<p>And, the, in, to and from aren't separate words in Hebrew. Each is a single letter attached to the next word. Find that letter first, then read what's left.</p>
${table(["Prefix", "Meaning", "Example", "Sound"], [["ו", "and", "סבא וסבתא", "saba ve-savta, grandpa and grandma"], ["ה", "the", "הבית", "ha-bayit, the house"], ["ב", "in, at", "בבית", "ba-bayit, in the house"], ["ל", "to", "לים", "la-yam, to the sea"], ["מ", "from", "מהבית", "me-ha-bayit, from the house"]].map((r) => [he(r[0]), r[1], he(r[2]), r[3]]))}
<p>Not every first letter is a prefix. In ${he("שלום", "shalom")} or ${he("בית", "bayit")}, it belongs to the word. If removing it leaves something you don't recognize, put it back.</p>
<h2>3. Use patterns to fill in the vowels</h2>
<p>Many present-tense verbs follow one mold: a ו after the first letter, read o, then an e. The feminine adds ת and ends in -et.</p>
${table(["Without vowels", "Sound", "Meaning"], [["כותב / כותבת", "kotev / kotevet", "writes (m. / f.)"], ["לומד / לומדת", "lomed / lomedet", "learns (m. / f.)"], ["עובד / עובדת", "oved / ovedet", "works (m. / f.)"], ["הולך / הולכת", "holekh / holekhet", "goes (m. / f.)"]].map((r) => [he(r[0]), r[1], r[2]]))}
<p>So when you meet a four-letter word with ו in second place, try o-e first. It works often enough to be your best first guess.</p>
<h2>Try a full sentence</h2>
<p>Read this before you look at the answer: ${he("נועה לומדת עברית.")}</p>
<details><summary>Show the answer</summary><p><i>No'a lomedet ivrit.</i> Noa is learning Hebrew. The pattern gave you <i>lomedet</i>, and the ת told you it's a woman.</p></details>`,
  slip: `Learners often keep reading with vowel marks for too long, because it feels safer. Read a text with the marks once, then read the same text without them. You already know what it says, so your eyes can learn the shapes.`,
  quiz: [["What does לים mean?", ["the sea", "to the sea", "from the sea"], 1, "ל at the front means to."], ["How do you read עובדת?", ["oved", "ovedet", "avodat"], 1, "It follows the o-e mold, and ת at the end makes it feminine."], ["What is היא?", ["he", "she", "this"], 1, "הוא is he, היא is she. Only the middle letter changes."]],
  related: ["hebrew-alphabet", "hebrew-cafe-phrases", "hebrew-slang"] },

{ slug: "hebrew-cafe-phrases", code: "he", lesson: "he-u06-l3", h1: "How to order at a café in Hebrew",
  title: "Order Coffee in Hebrew: Café and Market Phrases | NOE", desc: "Order a coffee in Israel, ask the price and pay, in simple Hebrew. Phrases for men and women, a café dialogue and the mistakes to avoid.",
  answer: `Say ${he("אֲנִי רוֹצֶה", "ani rotse")} if you're a man or ${he("אֲנִי רוֹצָה", "ani rotsa")} if you're a woman, then what you want, then ${he("בְּבַקָּשָׁה", "bevakasha")}. It means "I want, please," and in Hebrew that's polite.`,
  body: `<h2>Two ways to ask</h2>
<p>English speakers look for a way to say "could I have." You don't need one. "I want" with "please" is what people say.</p>
<ul><li>${he("אֲנִי רוֹצָה קָפֶה הָפוּךְ, בְּבַקָּשָׁה.", "ani rotsa kafe hafukh, bevakasha")}: I'd like a latte, please. A woman is speaking.</li><li>${he("אֶפְשָׁר כּוֹס מַיִם?", "efshar kos mayim?")}: Can I have a glass of water?</li></ul>
<p>${he("אֶפְשָׁר", "efshar")} literally means "possible?" It never changes, whoever is talking, so it's the safest phrase to learn first.</p>
<p>${he("קָפֶה הָפוּךְ", "kafe hafukh")} means "upside-down coffee." It's the milky, foamy coffee you'll see on menus all over Israel, close to a latte.</p>
<h2>Finishing the order</h2>
<p>You'll hear ${he("עוֹד מַשֶּׁהוּ?", "od mashehu?")}, anything else? Answer ${he("זֶה הַכֹּל, תּוֹדָה", "ze ha-kol, toda")}: that's all, thanks.</p>
<h2>Asking the price</h2>
<p>${he("כַּמָּה זֶה עוֹלֶה?", "kama ze ole?")} means "how much is it?" It works at the counter and at the market. In answers, listen for the number before ${he("שֶׁקֶל", "shekel")}. People often keep the singular: ${he("עֶשְׂרִים שֶׁקֶל", "esrim shekel")} is twenty shekels.</p>
${table(["Number", "Hebrew", "Sound"], [["10", "עֶשֶׂר", "eser"], ["20", "עֶשְׂרִים", "esrim"], ["30", "שְׁלוֹשִׁים", "shloshim"], ["40", "אַרְבָּעִים", "arba'im"], ["50", "חֲמִשִּׁים", "khamishim"], ["100", "מֵאָה", "me'a"]].map((r) => [r[0], he(r[1]), r[2]]))}
<p>At the market, two words are enough to react: ${he("יָקָר!", "yakar!")}, expensive, and ${he("זוֹל!", "zol!")}, cheap.</p>`,
  slip: `The verb changes with the person speaking, not the person listening. If you copy a phrase from a friend of the other gender, you'll say it wrong. Men say <i>rotse</i>, women say <i>rotsa</i>.`,
  quiz: [["A woman orders. She says:", ["ani rotse", "ani rotsa", "ata rotse"], 1, "Rotsa is the feminine form."], ["What does efshar mean here?", ["Please", "Can I have…?", "Thank you"], 1, "Literally: is it possible?"], ["The server asks \"od mashehu?\" You're done. You say:", ["ze ha-kol, toda", "kama ze ole?", "yakar!"], 0, "That's all, thanks."]],
  related: ["hebrew-slang", "read-hebrew-without-vowels", "hebrew-alphabet"] },

{ slug: "hebrew-slang", code: "he", lesson: "he-u12-l1", h1: "Israeli slang you'll hear every day",
  title: "Hebrew Slang: Sababa, Yalla, Achla and More | NOE", desc: "What sababa, yalla, achla, tachles and stam really mean, when you can use them, and when to stay neutral. With a dialogue between friends.",
  answer: `Start with four: ${he("סַבָּבָּה", "sababa")} is okay or cool, ${he("יַאלְלָה", "yalla")} is let's go, ${he("אַחְלָה", "akhla")} is great, and ${he("תַּכְלֶס", "takhles")} is "bottom line." They're informal, so keep them for friends and relaxed coworkers.`,
  body: `<h2>The words, and how casual they are</h2>
${table(["Hebrew", "Sound", "Meaning", "Use it with"], [["בְּסֵדֶר", "be-seder", "okay, all right", "everyone"], ["אֵין בְּעָיָה", "ein be'aya", "no problem", "everyone"], ["בְּכֵּיף", "be-kef", "my pleasure", "everyone, it's warm"], ["סַבָּבָּה", "sababa", "okay, cool", "friends"], ["אַחְלָה", "akhla", "great", "friends"], ["יַאלְלָה", "yalla", "come on, let's go", "friends"]].map((r) => [he(r[0]), r[1], r[2], r[3]]))}
<p><i>Be-seder</i> and <i>sababa</i> both mean okay. At the bank or the doctor's, <i>be-seder</i> is the safer one.</p>
<h2>Asking how it's going</h2>
<p>${he("מָה נִשְׁמָע?", "ma nishma?")} literally means "what is heard?" ${he("מָה קוֹרֶה?", "ma kore?")} is "what's up?" Both are greetings more than questions. A short answer is enough: ${he("הַכֹּל בְּסֵדֶר", "ha-kol be-seder")}, all good.</p>
<h2>Small words that carry a lot</h2>
<ul><li>${he("נוּ", "nu")}: well? come on! Said with impatience.</li><li>${he("תַּכְלֶס", "takhles")}: bottom line, for real.</li><li>${he("סְתָם", "stam")}: for no reason, or "just kidding."</li><li>${he("כְּאִלּוּ", "ke'ilu")}: like, as a filler word, just as in English.</li><li>${he("אֵין מַצָּב", "ein matsav")}: no way.</li><li>${he("יֵשׁ מַצָּב", "yesh matsav")}: could be, maybe.</li></ul>
<h2>Where they come from</h2>
<p><i>Yalla</i>, <i>akhla</i>, <i>sababa</i> and <i>kef</i> come from Arabic. <i>Takhles</i> comes from Yiddish. You'll also see them spelled achla and tachles: ch and kh stand for the same sound.</p>`,
  slip: `${he("חֲבָל", "khaval")} means "too bad." ${he("חֲבָל עַל הַזְּמַן", "khaval al ha-zman")} looks like "a pity about the time," but in slang it means amazing. If a friend says it about your cooking, say thank you.`,
  quiz: [["You're at a government office. Which okay is safer?", ["sababa", "be-seder", "yalla"], 1, "Sababa is for friends."], ["\"Khaval al ha-zman!\" about a concert means:", ["It was a waste of time", "It was amazing", "It was too long"], 1, "In slang it's high praise."], ["Someone says \"ma nishma?\" A natural answer is:", ["ha-kol be-seder", "ein matsav", "stam"], 0, "All good. No long story needed."]],
  related: ["hebrew-cafe-phrases", "read-hebrew-without-vowels", "best-apps-to-learn-hebrew"] },

{ slug: "best-apps-to-learn-hebrew", code: "he", h1: "Which app should you use to learn Hebrew?",
  title: "Best Apps to Learn Hebrew, by What You Need (2026) | NOE", desc: "Pimsleur, Duolingo, LingQ, Mango, HebrewPod101, tutors and NOE: what each does for Hebrew, what it costs and who should pick something else.",
  answer: `It depends on what you want to do first. For audio lessons in the car, try Pimsleur. For a free daily habit, Duolingo. For a human teacher, a tutor on Preply or italki. For learning the letters and then speaking with AI characters, try NOE, which is our app.`,
  body: `<p class="note"><b>Who wrote this:</b> NOE makes one of the apps below, so read this as a guide from an interested party. We haven't run a side-by-side test. The facts about other apps come from their own pages and from two published comparisons, linked under the table, and we say where NOE isn't the right choice.</p>
<h2>What each app does for Hebrew</h2>
${table(["App", "Good for", "Cost"], [["Pimsleur", "Listening and answering out loud; hands-free driving mode; 90 Hebrew lessons", "7-day trial, then about $20 a month"], ["Duolingo", "A daily habit for beginners", "Free with ads, or about $13 a month"], ["Mango Languages", "Structured everyday Hebrew", "Often free through US public libraries"], ["HebrewPod101", "Short audio and video lessons explained in English", "Some free lessons, then from about $4 a month"], ["LingQ", "Reading real Hebrew with one-tap translations", "Limited free plan, then about $13 to $15 a month"], ["Preply, italki", "One-on-one lessons with a person", "Set by each tutor"], ["NOE", "The alef-bet from zero, 59 short lessons, spoken conversations with AI characters", "7-day trial, then $8.99 a month"]])}
<p class="small muted">Sources, checked December 29, 2026: <a href="https://www.pimsleur.com/learn-hebrew">Pimsleur</a>, <a href="https://www.lingq.com/blog/best-app-to-learn-hebrew/">LingQ's comparison</a>, <a href="https://preply.com/en/blog/best-apps-to-learn-hebrew/">Preply's comparison</a>. Those two companies also sell Hebrew learning. Prices change, so check before you subscribe.</p>
<h2>Pick by goal</h2>
<ul><li><b>You can't read the letters yet.</b> Start with a course that teaches them. NOE's first 15 lessons do. You can also begin with our <a href="/guides/hebrew-alphabet/">free alphabet guide</a>.</li><li><b>You drive a lot.</b> Pimsleur was built around audio. NOE has a hands-free mode too, but its lessons also use the screen.</li><li><b>You want a person.</b> Book a tutor. No app replaces someone who knows you.</li><li><b>You can already hold a conversation.</b> Read and listen to real Hebrew with a tool like LingQ.</li><li><b>You want to speak but feel shy.</b> Talking to an AI character lets you make mistakes in private first.</li></ul>
<h2>When NOE isn't the right choice</h2>
<ul><li>You use Android: NOE is on iPhone only.</li><li>You're past B1, an intermediate level: our Hebrew course stops there.</li><li>You want biblical or prayer Hebrew: we teach modern Israeli Hebrew.</li><li>You want something free for good: NOE has a 7-day trial, then a subscription.</li></ul>
<h2>A test that takes ten minutes</h2>
<p>Try the free version or trial of two apps on the same day. After each one, close it and say out loud everything you can remember. Keep the one that left you with more to say.</p>`,
  slip: `Many learners collect apps instead of using one. Pick one main course for a month. Add a second tool only for something the first doesn't do.`,
  related: ["hebrew-alphabet", "read-hebrew-without-vowels", "hebrew-cafe-phrases"] },

{ slug: "order-coffee-in-italian", code: "it", lesson: "it-u00-l3", h1: "How to order coffee in Italian",
  title: "How to Order Coffee in Italian, With a Dialogue | NOE", desc: "Vorrei un caffè, per favore: order, ask for the check and pay in Italian. A real dialogue to act out loud, plus the mistakes Americans make.",
  answer: `Say ${it("Vorrei un caffè, per favore")}: I'd like a coffee, please. You'll get an espresso. For something milky, ask for ${it("un cappuccino")}.`,
  body: `<h2>One phrase does most of the work</h2>
<p>${it("Vorrei")} means "I would like." Add what you want, then ${it("per favore")}. That's a complete, polite order.</p>
<ul><li>${it("Vorrei un cappuccino e un cornetto, per favore.")} I'd like a cappuccino and a croissant, please.</li><li>${it("Vorrei una bottiglia d'acqua.")} I'd like a bottle of water.</li></ul>
<h2>Un or una?</h2>
<p>Look at the last letter. Words ending in -o are usually masculine and take ${it("un")}: ${it("un cornetto, un panino")}. Words ending in -a are usually feminine and take ${it("una")}: ${it("una pizza, una birra")}. ${it("Caffè")} is masculine: ${it("un caffè")}.</p>
<h2>What you'll hear</h2>
<ul><li>${it("Prego?")} What can I get you?</li><li>${it("Ecco!")} Here you go.</li><li>${it("Altro?")} Anything else?</li></ul>
<h2>Paying</h2>
<p>${it("Quant'è?")} means "how much is it?" At a table, ask for the check: ${it("Il conto, per favore.")}</p>
<h2>Which coffee are you asking for?</h2>
${table(["You say", "You get"], [["un caffè", "an espresso"], ["un caffè macchiato", "an espresso with a little milk"], ["un cappuccino", "espresso with foamed milk"], ["un caffè americano", "a longer, weaker black coffee"], ["un latte macchiato", "a glass of hot milk with some espresso"]].map((r) => [it(r[0]), r[1]]))}`,
  slip: `Don't ask for <i>un latte</i>. In Italian, ${it("latte")} just means milk, and that's what you may get. Ask for ${it("un caffè latte")} or ${it("un latte macchiato")}.`,
  quiz: [["You want an espresso. You ask for:", ["un caffè", "un latte", "un americano"], 0, "A plain caffè is an espresso."], ["Vorrei ___ birra.", ["un", "una", "il"], 1, "Birra ends in -a: una birra."], ["The barista says \"Ecco!\" It means:", ["How much?", "Here you go", "Anything else?"], 1, "Answer with grazie."]],
  related: ["italian-restaurant-phrases", "italian-train-tickets", "mi-piace-vs-mi-piacciono"] },

{ slug: "italian-restaurant-phrases", code: "it", lesson: "it-a2-ristorante", h1: "Italian restaurant phrases, from the table to the check",
  title: "Italian Restaurant Phrases: Menu, Ordering, Check | NOE", desc: "Read an Italian menu, order each course, mention an allergy and ask for the check. Key phrases, a full dialogue and what il coperto means.",
  answer: `Four phrases cover a whole dinner: ${it("Avete un tavolo per due?")} to get a table, ${it("Per me…")} to order, ${it("Che cosa mi consiglia?")} to ask for advice, and ${it("Il conto, per favore")} for the check.`,
  body: `<h2>How the menu is organized</h2>
<p>Italian menus follow the same order almost everywhere. Knowing it tells you half of what the waiter is about to say.</p>
${table(["On the menu", "What it is"], [["l'antipasto", "the starter: cold cuts, vegetables, bruschette"], ["il primo", "pasta, risotto or soup"], ["il secondo", "meat or fish"], ["il contorno", "the side dish, ordered separately"], ["il dolce", "dessert"]].map((r) => [it(r[0]), r[1]]))}
<p>You don't have to order every course.</p>
<h2>What to say, step by step</h2>
${table(["When", "Italian", "English"], [["Arriving", "Avete un tavolo per due?", "Do you have a table for two?"], ["Ordering", "Per me il risotto. / Prendo il risotto.", "The risotto for me. / I'll have the risotto."], ["Not sure", "Che cosa mi consiglia?", "What do you recommend?"], ["Allergy", "Sono allergico alle noci. / Sono allergica alle noci.", "I'm allergic to walnuts. (man / woman)"], ["Paying", "Il conto, per favore.", "The check, please."]].map((r) => [r[0], it(r[1]), r[2]]))}
<p><b>If you have a serious allergy, don't rely on a phrase you've just learned.</b> Show it in writing in Italian and make sure the staff has understood.</p>
<h2>Asking for "some"</h2>
<p>Italian joins ${it("di")} and the article: ${it("del pane")} (some bread), ${it("della frutta")} (some fruit), ${it("dell'acqua")} (some water), ${it("delle patate")} (some potatoes).</p>
<h2>What is il coperto?</h2>
<p>At many restaurants the check includes ${it("il coperto")}, a fixed amount per person for the place setting and bread. It isn't a tip and it isn't a mistake.</p>`,
  slip: `${it("Il secondo")} arrives alone on the plate. If you want vegetables or potatoes with your steak, order ${it("un contorno")}.`,
  quiz: [["Pasta is usually listed under:", ["il primo", "il secondo", "il contorno"], 0, "Meat and fish come after, as il secondo."], ["You want potatoes with your fish. You order:", ["un antipasto", "un contorno", "un coperto"], 1, "Side dishes are ordered separately."], ["\"Che cosa mi consiglia?\" means:", ["What do you recommend?", "What does it cost?", "What's in it?"], 0, "Consigliare is to recommend."]],
  related: ["order-coffee-in-italian", "italian-hotel-phrases", "mi-piace-vs-mi-piacciono"] },

{ slug: "italian-train-tickets", code: "it", lesson: "it-u09-l1", h1: "How to buy a train ticket in Italian",
  title: "Buy a Train Ticket in Italian: Phrases and Times | NOE", desc: "Ask for a one-way or round-trip ticket, find your platform, read 24-hour times and understand delays. Italian train phrases with a dialogue.",
  answer: `Say ${it("Vorrei un biglietto per Roma")}: I'd like a ticket to Rome. You'll be asked ${it("Solo andata o andata e ritorno?")}, one-way or round-trip.`,
  body: `<h2>At the ticket window</h2>
${table(["Italian", "English"], [["Per oggi o per domani?", "For today or for tomorrow?"], ["Prima o seconda classe?", "First or second class?"], ["A che ora parte il prossimo treno?", "What time does the next train leave?"], ["Quanto dura il viaggio?", "How long is the trip?"], ["Devo cambiare treno?", "Do I have to change trains?"], ["Posso pagare con la carta?", "Can I pay by card?"]].map((r) => [it(r[0]), r[1]]))}
<h2>Find your platform</h2>
<p>${it("Da quale binario parte?")} Which platform does it leave from? On the board, look for ${it("binario")}. In announcements, listen for three things: ${it("per")} and the destination, ${it("delle ore")} and the time, ${it("dal binario")} and the platform.</p>
<h2>Reading the time</h2>
<p>Signs and announcements use the 24-hour clock. People talking to you usually don't.</p>
${table(["On the board", "Announced", "In conversation"], [["8.15", "alle otto e quindici", "alle otto e un quarto"], ["13.30", "alle tredici e trenta", "all'una e mezza"], ["17.45", "alle diciassette e quarantacinque", "alle sei meno un quarto"]].map((r) => [r[0], it(r[1]), it(r[2])]))}
<h2>When something goes wrong</h2>
<ul><li>${it("Il treno è in ritardo di dieci minuti.")} The train is ten minutes late.</li><li>${it("Il treno è cancellato.")} The train is canceled. You may also hear ${it("soppresso")}.</li><li>${it("Domani c'è sciopero.")} There's a strike tomorrow.</li><li>${it("Ho perso la coincidenza.")} I missed my connection.</li></ul>
<h2>Validate paper tickets</h2>
<p>A paper ticket for a regional train has to be stamped in a machine before you board: ${it("convalidare il biglietto")}. If you're not sure about yours, ask: ${it("Devo convalidare il biglietto?")}</p>`,
  slip: `${it("La coincidenza")} is your connection, not a coincidence. And you "lose" a train in Italian: ${it("ho perso il treno")} means I missed it.`,
  quiz: [["You're coming back on Sunday. You want:", ["solo andata", "andata e ritorno", "il binario"], 1, "Andata e ritorno is round-trip."], ["The board says 17.45. That's:", ["7:45 pm", "5:45 pm", "5:45 am"], 1, "Subtract 12 from the hour."], ["\"In orario\" means the train is:", ["late", "on time", "canceled"], 1, "The opposite is in ritardo."]],
  related: ["italian-hotel-phrases", "order-coffee-in-italian", "italian-restaurant-phrases"] },

{ slug: "italian-hotel-phrases", code: "it", lesson: "it-u09-l2", h1: "Italian phrases for your hotel",
  title: "Italian Hotel Phrases: Check In, Ask, Complain | NOE", desc: "Check in, ask about breakfast, report a broken shower and check out, all in polite Italian. With a front-desk dialogue to practice out loud.",
  answer: `To check in, say ${it("Ho una prenotazione a nome")} and your name: I have a reservation under the name… To report a problem, say ${it("non funziona")} (it doesn't work) and the thing: ${it("Non funziona la doccia.")}`,
  body: `<h2>Booking and checking in</h2>
${table(["Italian", "English"], [["Avete una camera libera per stasera?", "Do you have a room for tonight?"], ["Per tre notti, dal dieci al tredici.", "For three nights, from the 10th to the 13th."], ["Quanto costa a notte?", "How much is it per night?"], ["La colazione è inclusa?", "Is breakfast included?"], ["Entro che ora devo lasciare la camera?", "By what time do I have to check out?"], ["Posso lasciare la valigia alla reception?", "Can I leave my suitcase at the front desk?"]].map((r) => [it(r[0]), r[1]]))}
<h2>Doppia or matrimoniale?</h2>
<p>If you want one large bed, ask for ${it("una camera matrimoniale")}. ${it("Una camera doppia")} is for two people and often has two beds. ${it("Una camera singola")} is for one person.</p>
<h2>Reporting a problem</h2>
<ul><li>${it("Non funziona l'aria condizionata.")} The air conditioning doesn't work.</li><li>${it("Non funzionano le luci.")} The lights don't work. The verb is plural because the lights are.</li><li>${it("Non c'è acqua calda.")} There's no hot water.</li><li>${it("La camera è molto rumorosa.")} The room is very noisy.</li></ul>
<h2>Sounding polite</h2>
<p>With staff, use ${it("buongiorno")} or ${it("buonasera")} rather than ${it("ciao")}, and ${it("scusi")} rather than ${it("scusa")}. To thank someone for their help: ${it("Molto gentile!")} That's very kind of you.</p>
<h2>Which floor?</h2>
<p>Italian floors start above the ground floor, ${it("il piano terra")}. So ${it("il primo piano")} is what Americans call the second floor.</p>`,
  slip: `${it("La camera")} is the room, not a camera. A camera is ${it("una macchina fotografica")}. And a machine doesn't ${it("lavorare")}, which is what people do at their jobs: say ${it("non funziona")}.`,
  quiz: [["You want one big bed. You ask for una camera:", ["singola", "doppia", "matrimoniale"], 2, "A doppia may come with two beds."], ["Your room is al primo piano. In American terms that's:", ["the ground floor", "the second floor", "the top floor"], 1, "Italians don't count the ground floor."], ["The shower is broken. You say:", ["Non lavora la doccia", "Non funziona la doccia", "Non c'è la doccia"], 1, "Funzionare is for things."]],
  related: ["italian-train-tickets", "italian-restaurant-phrases", "order-coffee-in-italian"] },

{ slug: "mi-piace-vs-mi-piacciono", code: "it", lesson: "it-u05-l3", h1: "Mi piace or mi piacciono? How to say \"I like\" in Italian",
  title: "Mi Piace vs. Mi Piacciono: \"I Like\" in Italian | NOE", desc: "Use mi piace for one thing or an action, mi piacciono for several. A clear explanation, a table of pronouns, a dialogue and three exercises.",
  answer: `Use ${it("mi piace")} before one thing or an action, and ${it("mi piacciono")} before several things: ${it("mi piace il caffè, mi piace leggere, mi piacciono i dolci")}. The verb agrees with what you like, not with you.`,
  body: `<h2>Why it feels backward</h2>
<p>Italian says "coffee is pleasing to me." Coffee is the subject, and you're the person it pleases. So look at the word that follows.</p>
${table(["What comes next", "Italian", "English"], [["one thing", "Mi piace il caffè.", "I like coffee."], ["several things", "Mi piacciono i film italiani.", "I like Italian movies."], ["an action", "Mi piace leggere.", "I like reading."], ["negative", "Non mi piace il pesce.", "I don't like fish."]].map((r) => [r[0], it(r[1]), r[2]]))}
<h2>You like, he likes, we like</h2>
<p>Only the small word at the front changes.</p>
${table(["Short form", "For emphasis", "English"], [["mi piace", "a me piace", "I like"], ["ti piace", "a te piace", "you like"], ["gli piace", "a lui piace", "he likes"], ["le piace", "a lei piace", "she likes"], ["ci piace", "a noi piace", "we like"], ["vi piace", "a voi piace", "you all like"], ["gli piace", "a loro piace", "they like"]].map((r) => [it(r[0]), it(r[1]), r[2]]))}
<p>Use one or the other, not both. With a name, add ${it("a")}: ${it("A Marco piace il calcio.")} Marco likes soccer.</p>
<h2>Me too, me neither</h2>
<ul><li>${it("Mi piace il mare.")} You agree: ${it("Anche a me.")} You don't: ${it("A me no.")}</li><li>${it("Non mi piace il pesce.")} You agree: ${it("Neanche a me.")} You do like it: ${it("A me sì.")}</li></ul>`,
  slip: `"Mi piace i dolci" is the classic mistake, because in English "I" is the subject. Sweets are plural, so it's ${it("mi piacciono i dolci")}. For "me too," don't say ${it("anch'io")} here. Say ${it("anche a me")}.`,
  quiz: [["___ i musei.", ["Mi piace", "Mi piacciono", "Io piaccio"], 1, "I musei is plural."], ["___ viaggiare.", ["Mi piace", "Mi piacciono", "Mi piaci"], 0, "An action always takes piace."], ["\"Non mi piace il pesce.\" You don't either. You say:", ["Anche a me", "Neanche a me", "Anch'io"], 1, "Neanche a me: me neither."]],
  related: ["order-coffee-in-italian", "italian-restaurant-phrases", "ser-vs-estar"] },

{ slug: "ser-vs-estar", code: "es", lesson: "es-u02-l2", h1: "Ser or estar? How to choose",
  title: "Ser vs. Estar: Three Questions That Decide | NOE", desc: "Ser says what something is, estar says where or how it is now. Three quick questions, the adjectives that change meaning, a dialogue and exercises.",
  answer: `Use ${es("ser")} for what someone or something is, and ${es("estar")} for where it is or how it is right now: ${es("Soy estadounidense, pero estoy en Madrid y estoy cansado.")} I'm American, but I'm in Madrid and I'm tired.`,
  body: `<h2>The forms</h2>
${table(["", "ser", "estar"], [["yo", "soy", "estoy"], ["tú", "eres", "estás"], ["él, ella, usted", "es", "está"], ["nosotros", "somos", "estamos"], ["vosotros (Spain)", "sois", "estáis"], ["ellos, ustedes", "son", "están"]].map((r) => [r[0], es(r[1]), es(r[2])]))}
<h2>Ask three questions</h2>
<ol><li><b>Am I saying who or what?</b> Name, job, origin, personality, material: ${es("ser")}. ${es("Elena es enfermera.")} Elena is a nurse.</li><li><b>Am I saying where?</b> ${es("Estar")}, even for things that never move. ${es("Madrid está en España.")}</li><li><b>Am I saying how, right now?</b> Mood, health, state: ${es("estar")}. ${es("Hoy estoy cansada.")} I'm tired today.</li></ol>
<p>Time always takes ${es("ser")}: ${es("Son las tres.")} It's three o'clock. So does the place where an event is held: ${es("La fiesta es en mi casa.")} The party is at my house.</p>
<h2>Same adjective, different meaning</h2>
${table(["Adjective", "With ser", "With estar"], [["aburrido", "Es aburrido: he's boring", "Está aburrido: he's bored"], ["listo", "Es listo: he's smart", "Está listo: he's ready"], ["malo", "Es malo: he's bad", "Está malo: he's sick (Spain)"], ["rico", "Es rico: he's rich", "Está rico: it's delicious"]].map((r) => [es(r[0]), r[1], r[2]]))}
<h2>¿Cómo estás? or ¿Cómo eres?</h2>
<p>${es("¿Cómo estás?")} asks how you're doing. ${es("¿Cómo eres?")} asks what you're like. Answer the first with ${es("Estoy bien")}, never "soy bien."</p>`,
  slip: `"Permanent or temporary" is a popular rule, and it breaks quickly. Madrid has been in Spain for a while, yet it's ${es("está")}. Ask what, where or how instead. And watch out for ${es("soy aburrido")}: you've just called yourself boring.`,
  quiz: [["¿Dónde ___ el museo?", ["es", "está", "son"], 1, "Where something is: estar."], ["Lucía ___ profesora.", ["es", "está", "estás"], 0, "A job is what she is: ser."], ["The movie is boring and I'm bored.", ["La película es aburrida y estoy aburrido", "La película está aburrida y soy aburrido", "La película es aburrida y soy aburrido"], 0, "The movie is boring (ser); you feel bored now (estar)."]],
  related: ["me-gusta-vs-me-gustan", "por-vs-para", "preterite-vs-imperfect"] },

{ slug: "order-food-in-french", code: "fr", lesson: "fr-u04-l3", h1: "How to order food in French",
  title: "How to Order Food in French: Café to Check | NOE", desc: "Je voudrais, pour moi, l'addition: order in a French café or restaurant, choose how your steak is cooked and avoid the menu and entrée traps.",
  answer: `Say ${fr("Je voudrais")} and what you want, then ${fr("s'il vous plaît")}. ${fr("Pour moi, un café")} is just as polite. For the check: ${fr("L'addition, s'il vous plaît.")}`,
  body: `<h2>At the café</h2>
${table(["You say", "You get"], [["un café", "an espresso"], ["un café allongé", "a longer black coffee"], ["un crème", "coffee with hot milk"], ["un déca", "a decaf"], ["un thé", "a tea"], ["une pression", "a draft beer"], ["une carafe d'eau", "a jug of tap water, free with a meal"]].map((r) => [fr(r[0]), r[1]]))}
<h2>Three words that don't mean what you think</h2>
<ul><li>${fr("Le menu")} is a fixed-price meal. To see the list of dishes, ask for ${fr("la carte")}.</li><li>${fr("L'entrée")} is the starter. The main course is ${fr("le plat")}.</li><li>${fr("Le plat du jour")} is today's special.</li></ul>
<h2>How do you want your steak?</h2>
<p>The waiter asks ${fr("Quelle cuisson ?")} Steaks are cooked less than in the US, so consider going one step up.</p>
${table(["French", "What to expect"], [["bleu", "very rare, almost raw"], ["saignant", "rare"], ["à point", "medium, on the pink side"], ["bien cuit", "well done"]].map((r) => [fr(r[0]), r[1]]))}
<h2>Le fromage or du fromage?</h2>
<p>To say what you like in general, use ${fr("le, la, les")}: ${fr("J'aime le fromage.")} To say you're having some, use ${fr("du, de la, des")}: ${fr("Je prends du fromage.")} After a negative it becomes ${fr("de")}: ${fr("Je ne bois pas de vin.")}</p>
<h2>Tipping</h2>
<p>Service is already included in the prices. ${fr("Un pourboire")} is a small extra for good service, not a percentage you owe.</p>`,
  slip: `Don't call the waiter ${fr("garçon")}. It sounds rude today. Say ${fr("Monsieur")}, ${fr("Madame")} or ${fr("S'il vous plaît")}.`,
  quiz: [["You want to see all the dishes. You ask for:", ["le menu", "la carte", "l'addition"], 1, "Le menu is the set meal."], ["In France, l'entrée is:", ["the main course", "the starter", "the door charge"], 1, "The main course is le plat."], ["Je ne bois pas ___ bière.", ["de", "de la", "la"], 0, "After pas, the partitive becomes de."]],
  related: ["du-de-la-des", "french-pronunciation", "french-hotel-phrases"] },

{ slug: "der-die-das", code: "de", lesson: "de-u01-l4", h1: "Der, die or das? Clues that tell you the gender",
  title: "Der, Die, Das: Word Endings That Give It Away | NOE", desc: "German has three words for \"the.\" Learn which endings point to der, die or das, the exceptions to know, and how the choice changes \"it.\"",
  answer: `Every German noun is masculine (${de("der")}), feminine (${de("die")}) or neuter (${de("das")}). You usually can't tell from the meaning, but the ending often gives it away. Learn each noun with its article, as one word.`,
  body: `<h2>Endings that help</h2>
${table(["Ending or type", "Article", "Examples"], [["-ung, -heit, -keit", "die", "die Wohnung, die Freiheit, die Möglichkeit"], ["-ion, -schaft, -tät", "die", "die Information, die Freundschaft, die Universität"], ["most nouns in -e", "die", "die Straße, die Lampe, die Tasche"], ["-chen, -lein", "das", "das Mädchen, das Brötchen"], ["jobs in -er", "der", "der Lehrer, der Verkäufer"], ["days, months, seasons", "der", "der Montag, der Januar, der Sommer"]].map((r) => [r[0], de(r[1]), de(r[2])]))}
<h2>Exceptions worth knowing</h2>
<ul><li>${de("das Mädchen")}, the girl, is neuter. The ending -chen always wins.</li><li>${de("der Name, der Käse, das Ende")} end in -e but aren't feminine.</li></ul>
<h2>Ein or eine?</h2>
<p>There are only two forms of "a." Use ${de("ein")} for masculine and neuter, ${de("eine")} for feminine: ${de("ein Tisch, ein Buch, eine Lampe")}.</p>
<h2>"It" changes too</h2>
<p>In English, every object is "it." In German, the pronoun follows the article.</p>
${table(["Noun", "Pronoun", "Example"], [["der Tisch", "er", "Er ist neu."], ["die Lampe", "sie", "Sie ist schön."], ["das Handy", "es", "Es ist teuer."]].map((r) => r.map(de)))}
<h2>A way to remember</h2>
<p>Say every new noun three times out loud with its article and an adjective: ${de("der Tisch, der Tisch ist neu")}. Your ear will start to object when the article is wrong.</p>`,
  slip: `Calling every object ${de("es")} is the natural mistake for English speakers. If you're talking about ${de("der Schlüssel")}, the key, it's ${de("er")}: ${de("Wo ist er?")} Where is it?`,
  quiz: [["___ Zeitung", ["der", "die", "das"], 1, "-ung is feminine."], ["___ Brötchen", ["der", "die", "das"], 2, "-chen is always neuter."], ["Die Lampe ist alt, aber ___ ist gut.", ["er", "sie", "es"], 1, "Die Lampe becomes sie."]],
  related: ["ser-vs-estar", "practice-speaking-a-language-alone", "mi-piace-vs-mi-piacciono"] },

{ slug: "practice-speaking-a-language-alone", h1: "How to practice speaking a language by yourself",
  title: "How to Practice Speaking a Language Alone: 10-Min Plan | NOE", desc: "A ten-minute daily routine to practice speaking without a partner: say it, act it, answer it, record it. With a one-week plan and free dialogues.",
  answer: `Pick one short dialogue and work on it out loud for ten minutes: read both parts, then play one part from memory, then answer with your own details. Record the last round. Do the same dialogue for two days before you move on.`,
  body: `<h2>The ten-minute routine</h2>
<ol><li><b>Two minutes: say it.</b> Read the dialogue out loud, both parts. Don't whisper. Your mouth needs the practice more than your eyes do.</li><li><b>Three minutes: act it.</b> Cover one part. Read the other person's line, then answer without looking.</li><li><b>Three minutes: change it.</b> Swap the details. Order something else, give your own name, go to another city.</li><li><b>Two minutes: record it.</b> Do one full round and listen back. Note one thing to fix tomorrow, only one.</li></ol>
<h2>A week you can copy</h2>
${table(["Day", "Scene", "Start with"], [["Monday, Tuesday", "Order a drink", `<a href="/guides/order-food-in-spanish/">Spanish</a>, <a href="/guides/order-food-in-french/">French</a>, <a href="/guides/order-coffee-in-italian/">Italian</a> or <a href="/guides/hebrew-cafe-phrases/">Hebrew</a>`], ["Wednesday, Thursday", "Say what you like", `<a href="/guides/me-gusta-vs-me-gustan/">Spanish</a> or <a href="/guides/mi-piace-vs-mi-piacciono/">Italian</a>`], ["Friday, Saturday", "Say who, where and how you are", `<a href="/guides/ser-vs-estar/">Spanish</a>`], ["Sunday", "Replay the week without notes", "Your own recordings"]])}
<h2>When you get stuck</h2>
<p>Say it with the words you have. If you don't know "corkscrew," say "the thing that opens the wine." That skill, going around a missing word, is what keeps real conversations alive.</p>
<h2>What practicing alone can't do</h2>
<p>You won't get surprised, and nobody will tell you what sounded odd. So add someone who answers back as soon as you can: a friend, a tutor, a language exchange or an AI character. AI is available any time and doesn't judge, but it can miss mistakes, and it isn't the same as a person.</p>
<h2>How NOE fits in</h2>
<p>NOE, our iPhone app, follows the same path: a short lesson, then the scene played out loud with an AI character who answers and corrects you. The dialogues in our <a href="/guides/">free guides</a> come from those lessons, and you can use them without the app.</p>`,
  slip: `Most people wait until they feel ready to speak. Reverse it: say ten words out loud on the first day. You'll make mistakes with those ten words at any level, so you may as well start with the easy ones.`,
  related: ["order-food-in-spanish", "order-food-in-french", "order-coffee-in-italian"] },
];
