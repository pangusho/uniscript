// Single source of truth for the Uniscript sample language list, UDHR Article 1
// texts, and per-language correspondence tables (shared by index.html and
// examples.html).
//
// Each table item is [sourceLabel, uniscriptKey] or [sourceLabel, uniscriptKey, true]
// when rendering a standalone diacritic over a placeholder circle (use '' for an
// unmarked tone). In notes, <code>...</code> renders source-language text and
// <uni>...</uni> renders inline Uniscript (standalone 1–4 digits use the placeholder circle).
// A language sharing one mapping across multiple texts may pass `samples: [{ code, name, dir?, sample, original }]`.
const SAMPLE_LANGUAGES = [
	{
		code: 'sq',
		name: 'Albanian',
		notes: [
			'<code>ë</code> is kept wherever written in spelling, even when dropped in speech (e.g., <code>lirë</code> → <uni>lirE</uni>). Contraction apostrophes are written as an unspaced <uni>,</uni> (e.g., <code>s\'kam</code> → <uni>s,kAm</uni>, <code>t\'i</code> → <uni>t,i</uni>). Stress is left unmarked.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Albanian',
				items: [
					['b', 'b'], ['c', 'T2'], ['ç', 'c2'], ['d', 'd'], ['dh', 'D'],
					['f', 'f'], ['g', 'g'], ['gj', 'j'], ['h', 'h'], ['j', 'y'],
					['k', 'k'], ['l', 'l'], ['ll', 'w'], ['m', 'm'], ['n', 'n'],
					['nj', 'N'], ['p', 'p'], ['q', 'c'], ['r', 'r'], ['rr', 'r2'],
					['s', 's'], ['sh', 'S'], ['t', 't'], ['th', 'T'], ['v', 'v'],
					['x', 'D4'], ['xh', 'j4'], ['z', 'z'], ['zh', 'Z'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Albanian',
				items: [
					['a', 'A'], ['e', 'e'], ['ë', 'E'], ['i', 'i'],
					['o', 'O'], ['u', 'U'], ['y', 'u'],
				],
			},
		],
		sample: 'tE jiTE NerEzit lindin tE lirE De tE bArAbArtE nE diNitet De nE tE dreytA . AtA kAnE Arsue De ndErjeje De dUhet tE siwen ndAy NEri tyetrit me frumE vEwAzErimi .',
		original: 'Të gjithë njerëzit lindin të lirë dhe të barabartë në dinjitet dhe në të drejta. Ata kanë arsye dhe ndërgjegje dhe duhet të sillen ndaj njëri tjetrit me frymë vëllazërimi.',
	},
	{
		code: 'am',
		name: 'Amharic',
		notes: [
			'The consonant table uses first-order base forms, grouping merged consonants under the first letter. Ejectives are marked with <uni>1</uni>, geminated consonants are doubled (e.g., <code>ሁሉ</code> → <uni>hUllU</uni>), and labialized consonants are written by adding <uni>w</uni> (e.g., <code>ኳ</code> → <uni>kwA</uni>).',
			'The glottal stop (<code>አ</code>, <code>ዐ</code>) is always written as <uni>q</uni>, including at the start of a word (e.g., <code>እኔ</code> → <uni>qIne</uni>, <code>አፍ</code> → <uni>qEf</uni>). The seven vowel orders are illustrated on <code>በ</code>. Although first-order laryngeals (<code>ሀ</code>, <code>ሐ</code>, <code>ኀ</code>, <code>ኸ</code>, <code>አ</code>, <code>ዐ</code>) are pronounced with /a/, they are still written with their underlying first-order vowel <uni>E</uni> rather than <uni>A</uni>. The sixth-order vowel /ɨ/ is written as <uni>I</uni> only when pronounced.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Ge’ez / IPA',
				items: [
					['ሀ, ሐ, ኀ, ኸ\n/h/', 'h'], ['ለ\n/l/', 'l'], ['መ\n/m/', 'm'], ['ሠ, ሰ\n/s/', 's'],
					['ረ\n/r/', 'r'], ['ሸ\n/ʃ/', 'S'], ['ቀ\n/kʼ/', 'k1'], ['በ\n/b/', 'b'],
					['ቨ\n/v/', 'v'], ['ተ\n/t/', 't'], ['ቸ\n/tʃ/', 'c'], ['ነ\n/n/', 'n'],
					['ኘ\n/ɲ/', 'N'], ['አ, ዐ\n/ʔ/', 'q'], ['ከ\n/k/', 'k'], ['ወ\n/w/', 'w'],
					['ዘ\n/z/', 'z'], ['ዠ\n/ʒ/', 'Z'], ['የ\n/j/', 'y'], ['ደ\n/d/', 'd'],
					['ጀ\n/dʒ/', 'j'], ['ገ\n/ɡ/', 'g'], ['ጠ\n/tʼ/', 't1'], ['ጨ\n/tʃʼ/', 'c1'],
					['ጰ\n/pʼ/', 'p1'], ['ጸ, ፀ\n/sʼ/', 's1'], ['ፈ\n/f/', 'f'], ['ፐ\n/p/', 'p'],
				],
			},
			{
				title: 'Vowels (7 orders, on በ)',
				sourceLabel: 'Ge’ez / IPA',
				items: [
					['በ\n/ə/', 'E'], ['ቡ\n/u/', 'U'], ['ቢ\n/i/', 'i'], ['ባ\n/a/', 'A'],
					['ቤ\n/e/', 'e'], ['ብ\n/ɨ/', 'I'], ['ቦ\n/o/', 'O'],
				],
			},
		],
		sample: 'yEsEw lIj hUllU siwwEllEd nEs1AnnA bEkIbrInnA bEmEbtIm qIkkUlInnEt yAllEw nEw . yEtEfEt1rO mAstEwAlInnA hIllinA sIlAllEw qEndU lelAwIn bEwEndImmAmAccInnEt mEnfEs mEmElkEt yIggEbbAwAl .',
		original: 'የሰው ልጅ ሁሉ ሲወለድ ነጻና በክብርና በመብትም እኩልነት ያለው ነው። የተፈጥሮ ማስተዋልና ሕሊና ስላለው አንዱ ሌላውን በወንድማማችነት መንፈስ መመልከት ይገባዋል።',
	},
	{
		code: 'ar',
		name: 'Arabic',
		dir: 'rtl',
		notes: [
			'Pharyngeal, pharyngealized, and uvular <code>ق</code> consonants are marked with a dot (<uni>1</uni> or <uni>3</uni>), and long vowels are marked with <uni>2</uni>. Full iʿrāb case endings and tanwīn are written (including at the end of a sentence), so tāʾ marbūṭa (<code>ة</code>) is always <uni>t</uni>.',
			'The letter <uni>q</uni> is used only for hamzat al-qaṭʿ (<code>أ</code>, <code>إ</code>, <code>ء</code>; e.g., <code>أب</code> → <uni>qabUn</uni>), not for hamzat al-waṣl (e.g., <code>الكتاب</code> → <uni>alkita2bU</uni>, <code>والبيت</code> → <uni>walbaytU</uni>). The definite article <code>ال</code> assimilates before sun letters (e.g., <code>الشمس</code> → <uni>aSSamsU</uni>), and consonants with shadda are doubled (e.g., <code>كلّ</code> → <uni>kUllUn</uni>). Word spacing follows Arabic script, keeping clitics such as <code>و</code> and <code>ب</code> attached.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Arabic',
				items: [
					['أ، إ، ء', 'q'], ['ب', 'b'], ['ت، ة', 't'], ['ث', 'T'], ['ج', 'g'],
					['ح', 'K1'], ['خ', 'K'], ['د', 'd'], ['ذ', 'D'], ['ر', 'r'],
					['ز', 'z'], ['س', 's'], ['ش', 'S'], ['ص', 's1'], ['ض', 'd3'],
					['ط', 't1'], ['ظ', 'D3'], ['ع', 'G3'], ['غ', 'G'], ['ف', 'f'],
					['ق', 'k1'], ['ك', 'k'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'],
					['ه', 'h'], ['و', 'w'], ['ي', 'y'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Vowel',
				items: [
					['a', 'a'], ['ā', 'a2'], ['i', 'i'], ['ī', 'i2'], ['u', 'U'], ['ū', 'U2'],
				],
			},
		],
		sample: 'yU2ladU gami2G3U anna2si qaK1ra2ran mUtasa2wi2na fi2 alkara2mati walK1Uk1U2k1i . wak1ad wUhibU2 G3ak1lan wad3ami2ran waG3alayhim qan yUG3a2mila baG3d3UhUm baG3d3an birU2K1i alqiKa2qi .',
		original: 'يولد جميع الناس أحرارًا متساوين في الكرامة والحقوق. وقد وهبوا عقلاً وضميرًا وعليهم أن يعامل بعضهم بعضًا بروح الإخاء.',
	},
	{
		code: 'bn',
		name: 'Bengali',
		notes: [
			'Merged letters follow spoken pronunciation, with <code>শ, ষ, স</code> as <uni>S</uni> (and <uni>s</uni> before dentals or in loans). Subscript/postscript <code>ব-ফলা</code>, <code>য-ফলা</code>, and conjuncts like <code>ক্ষ</code> and <code>জ্ঞ</code> are written as pronounced—dropping silent initial <code>ব-ফলা</code> (<code>স্বাধীন</code> → <uni>SADqin</uni>), doubling consonants medially (<code>বিশ্ব</code> → <uni>biSSo</uni>, <code>বিদ্যা</code> → <uni>biDDA</uni>), and fronting the vowel where triggered (<code>ব্যথা</code> → <uni>baTqA</uni>, vs. raised <code>ব্যক্তি</code> → <uni>bekTi</uni>). <code>ঃ</code> doubles the following consonant or writes <uni>h</uni>.',
			'Inherent <code>অ</code> is omitted when silent (<code>মানুষ</code> → <uni>mAnUS</uni>, <code>এক</code> → <uni>ak</uni>). Both <code>অ</code> (<uni>O</uni>/<uni>o</uni>) and <code>এ</code> (<uni>e</uni>/<uni>a</uni>) follow spoken height, so stems alternate under vowel raising (<code>করা</code> → <uni>kOrA</uni> vs. <code>করি</code> → <uni>kori</uni>; <code>খেলা</code> → <uni>kqalA</uni> vs. <code>খেলি</code> → <uni>kqeli</uni>). Nasalization uses <uni>4</uni> to stay distinct from /ŋ/ (<code>গা</code> → <uni>gA</uni>, <code>গাঁ</code> → <uni>gA4</uni>, <code>গাঙ</code> → <uni>gAx</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Bengali / IPA',
				items: [
					['ক', 'k'], ['খ', 'kq'], ['গ', 'g'], ['ঘ', 'gq'], ['ঙ, ং', 'x'],
					['চ', 'c'], ['ছ', 'cq'], ['জ, য', 'j'], ['ঝ', 'jq'],
					['ট', 't'], ['ঠ', 'tq'], ['ড', 'd'], ['ঢ', 'dq'], ['ড়', 'd3'], ['ঢ়', 'd3q'],
					['ত, ৎ', 'T'], ['থ', 'Tq'], ['দ', 'D'], ['ধ', 'Dq'], ['ন, ণ, ঞ', 'n'],
					['প', 'p'], ['ফ', 'pq'], ['ব', 'b'], ['ভ', 'bq'], ['ম', 'm'],
					['য়', 'y'], ['র', 'r'], ['ল', 'l'], ['শ, ষ, স\n/ʃ/', 'S'], ['স, শ, ষ\n/s/', 's'], ['হ', 'h'],
				],
			},
			{
				title: 'Vowels & nasalization',
				sourceLabel: 'Bengali / IPA',
				items: [
					['অ\n/ɔ/', 'O'], ['অ, ও\n/o/', 'o'], ['আ', 'A'], ['ই, ঈ', 'i'], ['উ, ঊ', 'U'],
					['ঋ', 'ri'], ['এ\n/e/', 'e'], ['এ, অ্যা\n/æ/', 'a'], ['ঐ', 'oi'], ['ঔ', 'oU'],
					['ঁ\n(nasal)', '4', true],
				],
			},
		],
		sample: 'SOmosTo mAnUS SADqinbqAbe SomAn mOrjADA ebox oDqikAr niye jOnmogrohon kOre . TA4Der bibek ebox bUDDqi Acqe , SUTorAx SOkoleri ake OpOrer proTi bqrATriTToSUlobq monobqAb niye AcOron kOrA UciT .',
		original: 'সমস্ত মানুষ স্বাধীনভাবে সমান মর্যাদা এবং অধিকার নিয়ে জন্মগ্রহণ করে। তাঁদের বিবেক এবং বুদ্ধি আছে; সুতরাং সকলেরই একে অপরের প্রতি ভ্রাতৃত্বসুলভ মনোভাব নিয়ে আচরণ করা উচিত।',
	},
	{
		code: 'my',
		name: 'Burmese',
		notes: [
			'This transcription follows Burmese spelling across dialects.',
			'<strong>Consonants:</strong> Underlying consonants are kept without voicing sandhi (e.g., <code>မီးပူ</code> /míbù/ → <uni>mi1bU</uni>), and vowel-initial syllables begin with <uni>q</uni> (<code>အ</code>). The distinction between <code>ယ</code> (<uni>y</uni>) and <code>ရ</code> (<uni>r</uni>) is maintained both initially and as medials (e.g., <code>ယာ</code>/<code>ရာ</code> → <uni>yA</uni>/<uni>rA</uni>, <code>ကျား</code>/<code>ကြား</code> → <uni>gyA1</uni>/<uni>grA1</uni>). The diacritic <uni>3</uni> marks voiceless sonorants (<code>ှ</code>) on the initial consonant (e.g., <code>လှ</code> → <uni>l3A2</uni>, <code>နှစ်</code> → <uni>n3ij</uni>). The /ʃ/ sound follows Burmese spelling rather than using a single letter (e.g., <code>ရှာ</code> → <uni>r3A</uni>, <code>ယှဉ်</code> → <uni>y3iN</uni>, <code>လျှာ</code> → <uni>l3yA</uni>, <code>သျှောင်</code> → <uni>sy3Ox</uni>). Inside a word, insert an unspaced <uni>,</uni> before a consonant cluster (two or more consonants) when the preceding syllable ends in a vowel (e.g., <code>မကြာ</code> → <uni>mA,grA</uni>, <code>အကြွေး</code> → <uni>qA,grwe1</uni>; contrast <code>လက်ရေး</code> → <uni>lAgre1</uni>).',
			'<strong>Vowels:</strong> Closed rhymes follow Burmese spelling (shown below), except that in native words <code>ကိုက်</code> and <code>ကိုင်</code> use <uni>ag</uni> and <uni>ax</uni> (rather than <uni>o</uni>), <code>ကစ်</code> and <code>ကဉ်</code> use <uni>ij</uni> and <uni>iN</uni> (rather than <uni>A</uni>), and oral <code>ကည်</code> omits <uni>N</uni> and writes the pronounced vowel (e.g., <code>ပြည်</code> → <uni>bri</uni>, <code>ရည်</code> → <uni>re</uni>, <code>လည်း</code> → <uni>la1</uni>).',
			'<strong>Tones:</strong> The low tone, checked syllables, and toneless bound prefixes (e.g., <code>အ-</code> → <uni>qA</uni>, <code>မ-</code> → <uni>mA</uni>) are left unmarked; <uni>1</uni> marks the high tone and <uni>2</uni> marks the creaky tone.',
			'<strong>Reduced syllables:</strong> Syllables weakened to a schwa keep their full underlying vowels, codas, and tones (e.g., <code>တစ်ခု</code> → <uni>DijkU2</uni>, <code>ငါးပိ</code> → <uni>xA1bi2</uni>).',
			'<strong>Pali loanwords:</strong> Pali loans keep their Burmese spelling (including geminates and silent codas) with tone marks (e.g., <code>မေတ္တာ</code> → <uni>meDDA</uni>, <code>သစ္စာ</code> → <uni>sAjjA</uni>, <code>သတ္တိ</code> → <uni>sADDi2</uni>, <code>ဗိုလ်</code> → <uni>vol</uni>, <code>ကိုယ်</code> → <uni>goy</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Burmese / IPA',
				items: [
					['က\n/k/', 'g'], ['ခ\n/kʰ/', 'k'], ['ဂ, ဃ\n/ɡ/', 'G'], ['င\n/ŋ/', 'x'], ['ငှ\n/ŋ̊/', 'x3'],
					['စ\n/s/', 'j'], ['ဆ\n/sʰ/', 'c'], ['ဇ, ဈ\n/z/', 'Z'], ['ဉ, ည\n/ɲ/', 'N'], ['ညှ\n/ɲ̊/', 'N3'],
					['ဋ, တ\n/t/', 'D'], ['ဌ, ထ\n/tʰ/', 'T'], ['ဍ, ဎ,\nဒ, ဓ\n/d/', 'z'], ['ဏ, န\n/n/', 'n'], ['နှ\n/n̥/', 'n3'],
					['ပ\n/p/', 'b'], ['ဖ\n/pʰ/', 'p'], ['ဗ, ဘ\n/b/', 'v'], ['မ\n/m/', 'm'], ['မှ\n/m̥/', 'm3'],
					['ယ\n/j/', 'y'], ['ယှ\n/ʃ/', 'y3'], ['ရ\n/j, r/', 'r'], ['ရှ\n/ʃ/', 'r3'],
					['လ, ဠ\n/l/', 'l'], ['လှ\n/l̥/', 'l3'], ['ဝ\n/w/', 'w'], ['ဝှ\n/ʍ/', 'w3'],
					['သ\n/θ/', 's'], ['ဟ\n/h/', 'h'], ['အ\n/ʔ/', 'q'],
				],
			},
			{
				title: 'Vowels (shown on က)',
				sourceLabel: 'Burmese / IPA',
				items: [
					['ကာ\n/a/', 'A'], ['ကီ\n/i/', 'i'], ['ကူ\n/u/', 'U'],
					['ကေ\n/e/', 'e'], ['ကယ်\n/ɛ/', 'a'], ['ကော်\n/ɔ/', 'O'], ['ကို\n/o/', 'o'],
				],
			},
			{
				title: 'Closed rhymes (shown on က)',
				sourceLabel: 'Burmese / IPA',
				items: [
					['ကက်\n/ɛʔ/', 'Ag'], ['ကင်\n/ɪɴ/', 'Ax'],
					['ကတ်\n/aʔ/', 'AD'], ['ကန်, ကဏ်\n/aɴ/', 'An'],
					['ကပ်\n/aʔ/', 'Ab'], ['ကမ်, ကံ\n/aɴ/', 'Am'],
					['ကစ်\n/ɪʔ/', 'ij'], ['ကဉ်\n/ɪɴ/', 'iN'],
					['ကိတ်\n/eɪʔ/', 'iD'], ['ကိန်\n/eɪɴ/', 'in'],
					['ကိပ်\n/eɪʔ/', 'ib'], ['ကိမ်\n/eɪɴ/', 'im'],
					['ကုတ်\n/oʊʔ/', 'UD'], ['ကုန်, ကုဏ်\n/oʊɴ/', 'Un'],
					['ကုပ်\n/oʊʔ/', 'Ub'], ['ကုမ်, ကုံ\n/oʊɴ/', 'Um'],
					['ကိုက်\n/aɪʔ/', 'ag'], ['ကိုင်\n/aɪɴ/', 'ax'],
					['ကောက်\n/aʊʔ/', 'Og'], ['ကောင်\n/aʊɴ/', 'Ox'],
					['ကွတ်\n/ʊʔ/', 'wAD'], ['ကွန်\n/ʊɴ/', 'wAn'],
					['ကွပ်\n/ʊʔ/', 'wAb'], ['ကွမ်, ကွံ\n/ʊɴ/', 'wAm'],
				],
			},
			{
				title: 'Tones',
				sourceLabel: 'Burmese / IPA',
				items: [
					['ကာ /kà/\nlow', '', true],
					['ကား /ká/\nhigh', '1', true],
					['က /ka̰/\ncreaky', '2', true],
				],
			},
		],
		sample: 'lUDa1x si DUNi lwADlAb sO1 GUnsigkA prA2x la1gO1x , DUNi lwADlAb sO1 qA,kwA2xqAre1 myA1 prA2x la1gO1x , mwe1,pwA1 lA sU myA1 prij si . To sU Do2 n3ag ba1xkrA1 wepAn DAD sO1 NAn n3A2x gyA2xwAD si2 DAD sO1 jiD Do2 r3i2 grA2 rwe2 To sU Do2 si qA,kyA1xkyA1x meDDA TA1 rwe2 cAgcAm gyA2xsU1m sA2x qi2 .',
		original: 'လူတိုင်းသည် တူညီ လွတ်လပ်သော ဂုဏ်သိက္ခာဖြင့် လည်းကောင်း၊ တူညီလွတ်လပ်သော အခွင့်အရေးများဖြင့် လည်းကောင်း၊ မွေးဖွားလာသူများ ဖြစ်သည်။ ထိုသူတို့၌ ပိုင်းခြား ဝေဖန်တတ်သော ဉာဏ်နှင့် ကျင့်ဝတ် သိတတ်သော စိတ်တို့ရှိကြ၍ ထိုသူတို့သည် အချင်းချင်း မေတ္တာထား၍ ဆက်ဆံကျင့်သုံးသင့်၏။',
	},
	{
		code: 'yue',
		name: 'Cantonese',
		notes: [
			'This phonemic transcription (shown in Jyutping) keeps initial <code>n</code> distinct from <code>l</code> and preserves initial <code>ng</code> as <uni>x</uni>. Bare vowel-initial syllables begin with a glottal stop <uni>q</uni> (e.g., <code>愛</code> → <uni>qOy</uni>). Final stops <code>-p</code>, <code>-t</code>, and <code>-k</code> are written as <uni>p</uni>, <uni>t</uni>, and <uni>k</uni>, final <code>-ng</code> as <uni>x</uni>, and final glides <code>-i</code> and <code>-u</code> as <uni>y</uni> and <uni>w</uni> (e.g., <code>開</code> → <uni>hO1y</uni>, <code>高</code> → <uni>gO1w</uni>).',
			'The complementary vowels <code>oe</code> and <code>eo</code> merge as <uni>o</uni> (<code>eo</code> occurs only before <code>-i</code>, <code>-n</code>, and <code>-t</code>), while long <code>aa</code> and short <code>a</code> are written as <uni>A</uni> and <uni>E</uni> (e.g., <code>三</code> → <uni>sA1m</uni>, <code>心</code> → <uni>sE1m</uni>). Tone marks sit on the vowel, with the mid-level tone (3) left unmarked; checked syllables ending in <code>-p</code>, <code>-t</code>, or <code>-k</code> reuse tones 1, 3, and 6 (e.g., <code>一</code> → <uni>yE1t</uni>, <code>八</code> → <uni>bAt</uni>, <code>六</code> → <uni>lU3k</uni>), and syllabic nasals carry the tone mark directly (e.g., <code>唔</code> → <uni>m4</uni>, <code>五</code> → <uni>x23</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Jyutping',
				items: [
					['b', 'b'], ['p', 'p'], ['m', 'm'], ['f', 'f'],
					['d', 'd'], ['t', 't'], ['n', 'n'], ['l', 'l'],
					['g', 'g'], ['k', 'k'], ['ng', 'x'], ['h', 'h'],
					['gw', 'gw'], ['kw', 'kw'], ['w', 'w'],
					['z', 'D'], ['c', 'T'], ['s', 's'], ['j', 'y'],
					['∅\n(vowel-init.)', 'q'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Jyutping / IPA',
				items: [
					['aa\n/aː/', 'A'], ['a\n/ɐ/', 'E'], ['e\n/ɛː, e/', 'e'], ['i\n/iː, ɪ/', 'i'],
					['o\n/ɔː, o/', 'O'], ['u\n/uː, ʊ/', 'U'], ['yu\n/yː/', 'u'], ['oe, eo\n/œː, ɵ/', 'o'],
				],
			},
			{
				title: 'Tones',
				sourceLabel: 'Tone',
				items: [
					['si1 (詩)\nhigh level', '1', true],
					['si2 (史)\nhigh rising', '2', true],
					['si3 (試)\nmid level', '', true],
					['si4 (時)\nlow falling', '4', true],
					['si5 (市)\nlow rising', '23', true],
					['si6 (事)\nlow level', '3', true],
				],
			},
		],
		sample: 'yE4nyE4n sA1xTo1tlE4y DE3w hE3y Di3yE4w ge , hE2y Du1nyi4m tU4x ku4nle3y so3x yE1tlo3t pi4xdE2x . ko23yde3y go3yyE23w le23ysix tU4x lo4xsE1m , yi4Te2 yi1xgO1y yU3x hi1xdE3y gA1n ge gwA1nhE3y lE4y wU3so1x doydO3y .',
		original: '人人生出嚟就係自由嘅，喺尊嚴同權利上一律平等。佢哋具有理性同良心，而且應該用兄弟間嘅關係嚟互相對待。',
	},
	{
		code: 'nl',
		name: 'Dutch',
		notes: [
			'Long vowels take <uni>2</uni> even in open syllables, so doubled consonants simplify to single letters (<code>bellen</code> → <uni>belEn</uni>, <code>maken</code> → <uni>mA2kEn</uni>); <uni>U</uni> and <uni>o</uni> stay bare since they have no short counterparts. Unstressed /ə/ is written as <uni>E</uni>, including in <code>-lijk</code>, <code>-ig</code>, and indefinite <code>een</code> (<code>natuurlijk</code> → <uni>nA2tu2rlEk</uni>, <code>een</code> → <uni>En</uni> vs. <code>één</code> → <uni>e2n</uni>). Long-vowel plus glide sequences use <uni>y</uni> and <uni>w</uni> (<code>aai</code>/<code>ooi</code>/<code>oei</code> → <uni>A2y</uni>/<uni>O2y</uni>/<uni>Uy</uni>, <code>eeuw</code>/<code>ieuw</code>/<code>uw</code> → <uni>e2w</uni>/<uni>i2w</uni>/<uni>u2w</uni>; e.g., <code>mooi</code> → <uni>mO2y</uni>, <code>nieuw</code> → <uni>ni2w</uni>).',
			'Word-final <code>s</code> and <code>f</code> are written as <uni>z</uni> and <uni>v</uni> when they alternate with voiced consonants (<code>huis</code> → <uni>hoyz</uni>, cf. <code>huizen</code>; <code>brief</code> → <uni>bri2v</uni>, cf. <code>brieven</code>), alongside underlying <code>b</code> and <code>d</code>. Separable verb prefixes are written with a space to distinguish homographs (e.g., <code>vóórkomen</code> “occur” → <uni>vO2r kO2mEn</uni> vs. <code>voorkómen</code> “prevent” → <uni>vO2rkO2mEn</uni>). Most Dutch diaereses and accents become unnecessary (<code>zeeën</code> → <uni>ze2En</uni>, <code>naïef</code> → <uni>nA2i2v</uni>). Contraction apostrophes use an unspaced <uni>,</uni> (<code>\'t</code> → <uni>,t</uni>, <code>zo\'n</code> → <uni>zO2,n</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Dutch / IPA',
				items: [
					['b\n/b/', 'b'], ['ch\n/x/', 'K'], ['d\n/d/', 'd'], ['f\n/f/', 'f'], ['g\n/ɣ, x/', 'G'],
					['h\n/ɦ/', 'h'], ['j\n/j/', 'y'], ['k\n/k/', 'k'], ['l\n/l/', 'l'], ['m\n/m/', 'm'],
					['n\n/n/', 'n'], ['ng\n/ŋ/', 'x'], ['p\n/p/', 'p'], ['r\n/r, ʁ/', 'r'], ['s\n/s/', 's'],
					['t\n/t/', 't'], ['v\n/v/', 'v'], ['w\n/ʋ/', 'w'], ['z\n/z/', 'z'],
				],
			},
			{
				title: 'Vowels & diphthongs',
				sourceLabel: 'Dutch / IPA',
				items: [
					['a\n/ɑ/', 'A'], ['a, aa\n/aː/', 'A2'], ['e\n/ɛ/', 'e'], ['e, ee\n/eː/', 'e2'], ['e\n/ə/', 'E'],
					['i\n/ɪ/', 'i'], ['ie\n/i/', 'i2'], ['o\n/ɔ/', 'O'], ['o, oo\n/oː/', 'O2'], ['u\n/ʏ/', 'u'],
					['u, uu\n/y/', 'u2'], ['oe\n/u/', 'U'], ['eu\n/øː/', 'o'],
					['ei\n/ɛi/', 'ey'], ['ij\n/ɛi/', 'iy'], ['au, auw\n/ɑu/', 'Aw'], ['ou, ouw\n/ɑu/', 'Ow'], ['ui\n/œy/', 'oy'],
				],
			},
		],
		sample: 'AlE mensEn wOrdEn vriy en GEliyk in wA2rdEGheyd en reKtEn GEbO2rEn . ziy ziyn bEGiftEGd met vErstAnd en GEwe2tEn , en bEhO2rEn ziK ye2GEns elkAndEr in En Ge2st vAn brUdErsKAp tE GEdrA2GEn .',
		original: 'Alle mensen worden vrij en gelijk in waardigheid en rechten geboren. Zij zijn begiftigd met verstand en geweten, en behoren zich jegens elkander in een geest van broederschap te gedragen.',
	},
	{
		code: 'en',
		name: 'English',
		notes: [
			'A morphophonemic vowel system keeps related words visually close across stress shifts (e.g., <code>photograph</code> → <uni>fO2tOgraf</uni>, <code>photography</code> → <uni>fOtO1grafi</uni>, <code>photographic</code> → <uni>fO2tOgra1fik</uni>).',
			'<strong>Long vowels vs. digraphs:</strong> Macron vowels mark historical long vowels, keeping them distinct from <uni>y</uni>/<uni>w</uni> digraphs (<code>pane</code> → <uni>pa2n</uni> vs. <code>pain</code> → <uni>peyn</uni>; <code>toe</code> → <uni>tO2</uni> vs. <code>tow</code> → <uni>tOw</uni>). Long <uni>u2</uni> stays <uni>u2</uni> even when /j/ drops or the syllable is unstressed (<code>manual</code> → <uni>ma1nu2al</uni>, <code>assume</code>/<code>assumption</code> → <uni>asu2m</uni>/<uni>asu1mpSOn</uni>).',
			'<strong>Stress:</strong> In polysyllables, mark primary stress with <uni>1</uni> unless it falls on a macron vowel (on digraphs, place <uni>1</uni> on the vowel: <code>about</code> → <uni>aba1wt</uni>). Words with two or more macrons and no <uni>1</uni> leave stress unmarked (<code>profile</code> → <uni>prO2fi2l</uni>).',
			'<strong>Reduced vowels:</strong> There is no separate schwa letter; write the underlying vowel, or omit it before a syllabic consonant where English spelling does (<code>bottle</code> → <uni>bO1tl</uni>). For reduced digraphs, follow a stressed cognate when one exists (<code>curious</code> → <uni>ku2riOs</uni>, cf. <code>curiosity</code>); otherwise use <uni>i</uni> for weak /ɪ/ (<code>biscuit</code> → <uni>bi1skit</uni>) and the spelling’s main vowel for /ə/.',
			'<strong>Other rules:</strong> Before a vowel, short vowels plus <uni>r</uni> stay short (distinct from long vowels: <code>marry</code>/<code>merry</code>/<code>Mary</code> → <uni>ma1ri</uni>/<uni>me1ri</uni>/<uni>ma2ri</uni>; <code>sorry</code> → <uni>sO1ri</uni>). BATH uses <uni>a</uni> or <uni>A</uni> depending on dialect, CLOTH uses <uni>O</uni>, and function words use strong forms (<code>a</code> → <uni>a2</uni>, <code>are</code> → <uni>Ar</uni>, <code>of</code> → <uni>Ov</uni>). Apostrophes follow standard English usage and are written as an unspaced <uni>,</uni> (e.g., <code>it\'s</code> → <uni>it,s</uni>, <code>don\'t</code> → <uni>dO2n,t</uni>, <code>cat\'s</code> → <uni>kat,s</uni>, <code>cats\'</code> → <uni>kats,</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'IPA',
				items: [
					['/p/', 'p'], ['/b/', 'b'], ['/t/', 't'], ['/d/', 'd'], ['/k/', 'k'], ['/ɡ/', 'g'],
					['/tʃ/', 'c'], ['/dʒ/', 'j'],
					['/f/', 'f'], ['/v/', 'v'], ['/θ/', 'T'], ['/ð/', 'D'],
					['/s/', 's'], ['/z/', 'z'], ['/ʃ/', 'S'], ['/ʒ/', 'Z'], ['/h/', 'h'],
					['/m/', 'm'], ['/n/', 'n'], ['/ŋ/', 'x'],
					['/l/', 'l'], ['/ɹ/', 'r'], ['/j/', 'y'], ['/w/', 'w'],
				],
			},
			{
				title: 'Vowels, diphthongs & stress',
				sourceLabel: 'Spelling / IPA',
				items: [
					['a\n/æ/', 'a'], ['a\n/eɪ/', 'a2'],
					['e, ea\n/ɛ/', 'e'], ['e, ea, ee,\nie, ei, ey\n/iː/', 'e2'],
					['i, y\n/ɪ, i/', 'i'], ['i, y\n/aɪ/', 'i2'],
					['o\n/ɒ/', 'O'], ['o, oa\n/oʊ/', 'O2'],
					['u\n/ʌ/', 'u'], ['u, ue, ui\n/ju(ː), uː/', 'u2'],
					['a\n/ɑː/', 'A'], ['u, oo\n/ʊ/', 'U'],
					['other /iː/\n(ski, pizza)', 'iy'], ['ai, ay, ei,\ney, ea\n/eɪ/', 'ey'],
					['other /aɪ/\n(eye, buy)', 'ay'], ['oi, oy\n/ɔɪ/', 'Oy'],
					['ew, eu\n/juː, uː/', 'ew'], ['oo, o, ou\n/uː/', 'Uw'],
					['ow, ou\n/oʊ/', 'Ow'], ['ou, ow\n/aʊ/', 'aw'],
					['au, aw, al\n/ɔː/', 'Aw'], ['stress', '1', true],
				],
			},
			{
				title: 'R-colored vowels & diphthongs',
				sourceLabel: 'Examples / IPA',
				items: [
					['care, Mary\n/ɛər/', 'a2r'], ['fern, earth\n/ɜːr/', 'er'],
					['here, near\n/ɪər/', 'e2r'], ['fir, bird\n/ɜːr/', 'ir'],
					['fire, wire\n/aɪər/', 'i2r'], ['born, for\n(NORTH)', 'Or'],
					['more, story\n(FORCE)', 'O2r'], ['fur, word\n/ɜːr/', 'ur'],
					['pure, cure\n/jʊər, ʊər/', 'u2r'], ['start, are\n/ɑːr/', 'Ar'],
					['fair, bear\n/ɛər/', 'eyr'], ['poor, tour\n/ʊər/', 'Uwr'],
					['hour, sour\n/aʊər/', 'awr'], ['dinosaur, aura\n(NORTH)', 'Awr'],
				],
			},
		],
		sample: 'Awl hu2man be2ixz Ar bOrn fre2 and e2kwal in di1gniti and ri2ts . Dey Ar enda1wd wiD re2zOn and kO1nSens and SUd akt tUwO1rdz wun anu1Der in a2 spi1rit Ov bru1DerhUd .',
		original: 'All human beings are born free and equal in dignity and rights. They are endowed with reason and conscience and should act towards one another in a spirit of brotherhood.',
	},
	{
		code: 'fr',
		name: 'French',
		notes: [
			'<strong>Vowels:</strong> Open-mid vowels take <uni>3</uni>; nasal vowels take <uni>4</uni> alone on their underlying base vowel to keep stems aligned (<code>plan</code>/<code>plane</code> → <uni>pla4</uni>/<uni>planE</uni>, <code>prendre</code>/<code>prenons</code> → <uni>prE4drE</uni>/<uni>prEnO4z</uni>, <code>humain</code>/<code>humaine</code> → <uni>ume4</uni>/<uni>ume3nE</uni>, <code>fin</code>/<code>fine</code> → <uni>fi4</uni>/<uni>finE</uni>, <code>bon</code>/<code>bonne</code> → <uni>bO4</uni>/<uni>bO3nE</uni>, <code>à jeun</code>/<code>jeûne</code> → <uni>a Zo4</uni>/<uni>ZonE</uni>, <code>un</code>/<code>une</code> → <uni>u4n</uni>/<uni>unE</uni>).',
			'<strong>Semivowels & oi:</strong> Use <uni>i</uni>, <uni>u</uni>, and <uni>U</uni> for /j, ɥ, w/ (<code>oui</code> → <uni>Ui</uni>), except <uni>y</uni> for the historical palatal lateral <code>-il</code>/<code>-ill-</code> (<code>fille</code> → <uni>fiyE</uni>, <code>gentil</code> → <uni>ZE4tiy</uni>). Write <code>oi</code>/<code>oy</code> as <uni>Oi</uni> and <code>oin</code> as <uni>Oi4</uni> (<code>loin</code>/<code>éloigner</code> → <uni>lOi4</uni>/<uni>elOiNer</uni>; <code>voyage</code> → <uni>vOiaZE</uni>).',
			'<strong>Mute e:</strong> Write final mute <code>e</code> after a consonant as <uni>E</uni>, including in <code>-es</code> and <code>-ent</code>, since it is pronounced in poetry and some dialects (<code>petite</code> → <uni>pEtitE</uni>, <code>êtres</code> → <uni>e3trEz</uni>); omit after a vowel (<code>vie</code> → <uni>vi</uni>).',
			'<strong>Liaison:</strong> Always write productively liaising final consonants—even if optional, formal, or poetic (<code>parler</code> → <uni>parler</uni>)—and drop non-liaising or silent inner ones (<code>et</code> → <uni>e</uni>, <code>grands</code> → <uni>gra4z</uni>). Write latent <code>-s</code>/<code>-x</code>/<code>-z</code> as <uni>z</uni> (<code>droits</code> → <uni>drOiz</uni>), and keep <code>-d</code>/<code>-g</code> voiced even when devoiced to [t, k] (<code>grand</code> → <uni>gra4d</uni>, <code>long</code> → <uni>lO4g</uni>). Unproductive fixed-expression and compound-word liaisons appear only inside them (<code>temps</code>/<code>de temps en temps</code> → <uni>tE4</uni>/<uni>dE tE4z E4n tE4</uni>, <code>porc</code>/<code>porc-épic</code> → <uni>pO3r</uni>/<uni>pO3rk-epik</uni>).',
			'<strong>Alternations:</strong> Adjectives that denasalize before a vowel take their oral <uni>n</uni> form there, like <code>beau</code>/<code>bel</code> (<code>divin roi</code> → <uni>divi4 rOi</uni> vs. <code>divin enfant</code> → <uni>divin E4fa4</uni>); other nasal-liaising words keep <uni>4</uni> + <uni>n</uni> (<code>un</code> → <uni>u4n</uni>). <code>six</code>/<code>dix</code> (<uni>sis</uni>/<uni>dis</uni>) and <code>neuf</code> (<uni>no3f</uni>) keep their unvoiced final consonants even though they are voiced during liaison.',
			'<strong>h aspiré, elision & dialects:</strong> Write word-initial <code>h</code> aspiré as <uni>h</uni> (blocking elision and liaison); omit mute <code>h</code> (<code>le héros</code> → <uni>lE herO</uni>, <code>l\'homme</code> → <uni>l,O3mE</uni>). Use unspaced <uni>,</uni> for elision (<code>c\'est</code> → <uni>s,e3t</uni>), and prefer the most conservative dialect form (<code>août</code> → <uni>aUt</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'IPA',
				items: [
					['/p/', 'p'], ['/b/', 'b'], ['/t/', 't'], ['/d/', 'd'], ['/k/', 'k'], ['/ɡ/', 'g'],
					['/f/', 'f'], ['/v/', 'v'], ['/s/', 's'], ['/z/', 'z'], ['/ʃ/', 'S'], ['/ʒ/', 'Z'],
					['/m/', 'm'], ['/n/', 'n'], ['/ɲ/', 'N'], ['/l/', 'l'], ['/ʁ/', 'r'],
					['/j/\n(il, ill)', 'y'], ['∅\n(h aspiré)', 'h'],
				],
			},
			{
				title: 'Vowels (oral & nasal)',
				sourceLabel: 'Spelling / IPA',
				items: [
					['a, à\n/a/', 'a'], ['an, am\n/ɑ̃/', 'a4'], ['â, a\n/ɑ/', 'A'],
					['é, er,\nez\n/e/', 'e'], ['è, ê, e,\nai, ei\n/ɛ/', 'e3'], ['en, ain,\nein\n/ɛ̃/', 'e4'],
					['e\n/ə/', 'E'], ['en, em\n/ɑ̃/', 'E4'],
					['i, î, y\n/i, j/', 'i'], ['in, im,\nyn, ym\n/ɛ̃/', 'i4'],
					['o, ô,\nau, eau\n/o/', 'O'], ['o\n/ɔ/', 'O3'], ['on, om\n/ɔ̃/', 'O4'],
					['eu, œu\n/ø/', 'o'], ['eu, œu\n/œ/', 'o3'], ['eun\n/œ̃/', 'o4'],
					['ou, oû\n/u, w/', 'U'],
					['u, û\n/y, ɥ/', 'u'], ['un, um\n/œ̃/', 'u4'],
					['oi\n/wa/', 'Oi'], ['oin\n/wɛ̃/', 'Oi4'],
				],
			},
		],
		sample: 'tUz lez e3trEz ume4z ne3sEt librEz e egOz E4n diNite e E4n drOiz . ilz sO4t dUez dE re3zO4 e dE kO4siE4sE e dOivEt aZir lez u4z E4ve3rz lez OtrEz da4z u4n e3spri dE frate3rnite .',
		original: 'Tous les êtres humains naissent libres et égaux en dignité et en droits. Ils sont doués de raison et de conscience et doivent agir les uns envers les autres dans un esprit de fraternité.',
	},
	{
		code: 'ka',
		name: 'Georgian',
		notes: [
			'All 33 Mkhedruli letters map one-to-one to Uniscript. Ejective stops and affricates are written by adding <uni>q</uni>, including the uvular ejective <code>ყ</code> (/qʼ/) → <uni>Kq</uni> (the ejective counterpart of <code>ღ</code> → <uni>G</uni> and <code>ხ</code> → <uni>K</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Georgian / IPA',
				items: [
					['ბ\n/b/', 'b'], ['გ\n/ɡ/', 'g'], ['დ\n/d/', 'd'], ['ვ\n/v/', 'v'],
					['ზ\n/z/', 'z'], ['თ\n/tʰ/', 't'], ['კ\n/kʼ/', 'kq'], ['ლ\n/l/', 'l'],
					['მ\n/m/', 'm'], ['ნ\n/n/', 'n'], ['პ\n/pʼ/', 'pq'], ['ჟ\n/ʒ/', 'Z'],
					['რ\n/r/', 'r'], ['ს\n/s/', 's'], ['ტ\n/tʼ/', 'tq'], ['ფ\n/pʰ/', 'p'],
					['ქ\n/kʰ/', 'k'], ['ღ\n/ɣ/', 'G'], ['ყ\n/qʼ/', 'Kq'], ['შ\n/ʃ/', 'S'],
					['ჩ\n/tʃʰ/', 'c'], ['ც\n/tsʰ/', 'T'], ['ძ\n/dz/', 'D'], ['წ\n/tsʼ/', 'Tq'],
					['ჭ\n/tʃʼ/', 'cq'], ['ხ\n/x/', 'K'], ['ჯ\n/dʒ/', 'j'], ['ჰ\n/h/', 'h'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Georgian / IPA',
				items: [
					['ა\n/a/', 'A'], ['ე\n/e/', 'e'], ['ი\n/i/', 'i'], ['ო\n/o/', 'O'], ['უ\n/u/', 'U'],
				],
			},
		],
		sample: 'KqOveli AdAmiAni ibAdebA tAvisUpAli dA tAnAsTqOri tAvisi GirsebitA dA Uplebebit . mAt minicqebUli Akvt gOnebA dA sindisi dA ertmAnetis mimArt UndA ekTeOdnen DmObis sUliskqvetebit .',
		original: 'ყოველი ადამიანი იბადება თავისუფალი და თანასწორი თავისი ღირსებითა და უფლებებით. მათ მინიჭებული აქვთ გონება და სინდისი და ერთმანეთის მიმართ უნდა ექცეოდნენ ძმობის სულისკვეთებით.',
	},
	{
		code: 'de',
		name: 'German',
		notes: [
			'Long vowels are marked with <uni>2</uni> regardless of how length is spelled in German (e.g., <code>ie</code>, silent <code>h</code>, or a doubled letter). Unstressed /ə/ is written as <uni>E</uni>, including in vocalized unstressed <code>-er</code> ([ɐ]). Umlauted vowels use the 180°-rotated (front) counterpart of each base vowel (<uni>A</uni>/<uni>a</uni>, <uni>O</uni>/<uni>o</uni>, <uni>U</uni>/<uni>u</uni>), so <code>eu</code> and <code>äu</code> are written <uni>au</uni> to mirror <code>au</code> → <uni>AU</uni> (e.g., <code>Baum</code> → <uni>bAUm</uni>, <code>Bäume</code> → <uni>baumE</uni>, <code>neu</code> → <uni>nau</uni>).',
			'Both pronunciations of <code>ch</code> (/ç/ and /x/) are written as <uni>K</uni>, syllable-initial <code>sp-</code> and <code>st-</code> are written as <uni>Sp</uni> and <uni>St</uni>, <code>x</code> is written as <uni>ks</uni>, and <code>qu</code> is written as <uni>kv</uni>. Syllable-final obstruents keep their underlying voiced letter rather than reflecting final devoicing—preserving <code>b</code>, <code>d</code>, <code>g</code> (including <code>-ig</code>), alternating loanword <code>v</code>, and alternating <code>s</code> as <uni>z</uni> (e.g., <code>Hund</code> → <uni>hUnd</uni>, <code>Tag</code> → <uni>tA2g</uni>, <code>König</code> → <uni>ko2nig</uni>, <code>aktiv</code> → <uni>Akti2v</uni>, <code>Haus</code> → <uni>hAUz</uni>), while non-alternating <code>s</code>, <code>ss</code>, and <code>ß</code> remain <uni>s</uni> (e.g., <code>Bus</code> → <uni>bUs</uni>, <code>Fuß</code> → <uni>fU2s</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'German / IPA',
				items: [
					['b\n/b/', 'b'], ['ch\n/ç, x/', 'K'], ['d\n/d/', 'd'], ['f, v\n/f/', 'f'],
					['g\n/ɡ/', 'g'], ['h\n/h/', 'h'], ['j\n/j/', 'y'], ['k\n/k/', 'k'],
					['l\n/l/', 'l'], ['m\n/m/', 'm'], ['n\n/n/', 'n'], ['ng\n/ŋ/', 'x'],
					['p\n/p/', 'p'], ['pf\n/pf/', 'p1'], ['r\n/ʁ/', 'r'], ['s, ss, ß\n/s/', 's'],
					['s\n/z/', 'z'], ['sch\n/ʃ/', 'S'], ['t\n/t/', 't'], ['tsch\n/tʃ/', 'c'],
					['w, v\n/v/', 'v'], ['z\n/ts/', 'T'],
				],
			},
			{
				title: 'Vowels & diphthongs',
				sourceLabel: 'German / IPA',
				items: [
					['a\n/a/', 'A'], ['a\n/aː/', 'A2'], ['ä\n/ɛ/', 'a'], ['ä\n/ɛː/', 'a2'],
					['e\n/ɛ/', 'e'], ['e\n/eː/', 'e2'], ['e\n/ə/', 'E'],
					['i\n/ɪ/', 'i'], ['i, ie\n/iː/', 'i2'], ['o\n/ɔ/', 'O'], ['o\n/oː/', 'O2'],
					['ö\n/œ/', 'o'], ['ö\n/øː/', 'o2'], ['u\n/ʊ/', 'U'], ['u\n/uː/', 'U2'],
					['ü\n/ʏ/', 'u'], ['ü\n/yː/', 'u2'],
					['ei, ai\n/aɪ/', 'Ai'], ['au\n/aʊ/', 'AU'], ['eu, äu\n/ɔʏ/', 'au'],
				],
			},
		],
		sample: 'AlE menSEn zind frAi Und glAiK An vurdE Und reKtEn gEbO2rEn . zi2 zind mit fErnUnft Und gEvisEn bEgA2bt Und zOlEn AinAndEr im gAist de2r bru2dErliKkAit bEge2gnEn .',
		original: 'Alle Menschen sind frei und gleich an Würde und Rechten geboren. Sie sind mit Vernunft und Gewissen begabt und sollen einander im Geist der Brüderlichkeit begegnen.',
	},
	{
		code: 'el',
		name: 'Greek',
		notes: [
			'This transcription follows Modern Greek pronunciation, while keeping historical <code>υ</code>, <code>οι</code>, and <code>υι</code> distinct as <uni>u</uni> rather than <uni>i</uni>. The digraphs <code>αυ</code>, <code>ευ</code>, and <code>ηυ</code> are written as <uni>Aw</uni>, <uni>ew</uni>, and <uni>iw</uni> regardless of voicing (e.g., <code>αυτό</code> → <uni>AwtO1</uni>, <code>αύριο</code> → <uni>A1wriO</uni>, <code>φεύγω</code> → <uni>fe1wGO</uni>). Stress (tonos) is marked with <uni>1</uni>, and doubled consonants are preserved (e.g., <code>νν</code> → <uni>nn</uni>).',
			'Before the velar consonants <code>γ</code>, <code>κ</code>, <code>ξ</code>, and <code>χ</code>, the letter <code>γ</code> is written as <uni>x</uni> (e.g., <code>άγχος</code> → <uni>A1xKOs</uni>). The voiced-stop digraphs <code>μπ</code>, <code>ντ</code>, and <code>γκ</code>/<code>γγ</code> drop the nasal word-initially as <uni>b</uni>, <uni>d</uni>, and <uni>g</uni> (e.g., <code>μπάλα</code> → <uni>bA1lA</uni>, <code>ντομάτα</code> → <uni>dOmA1tA</uni>, <code>γκάζι</code> → <uni>gA1zi</uni>). Elsewhere, native words and loans that had a nasal in the source language keep it as <uni>mb</uni>, <uni>nd</uni>, and <uni>xg</uni> (e.g., <code>έμπορος</code> → <uni>e1mbOrOs</uni>, <code>πάντα</code> → <uni>pA1ndA</uni>, <code>άγγελος</code> → <uni>A1xgelOs</uni>, <code>καγκουρό</code> → <uni>kAxgUrO1</uni>), while loans without one take plain <uni>b</uni>, <uni>d</uni>, and <uni>g</uni> (e.g., <code>ρομπότ</code> → <uni>rObO1t</uni>, <code>βίντεο</code> → <uni>vi1deO</uni>, <code>σπαγγέτι</code> → <uni>spAge1ti</uni>, <code>μπλογκ</code> → <uni>blOg</uni>). Across a morpheme boundary, <code>γγ</code> is written as <uni>xG</uni>, preserving the stem’s <uni>G</uni> (e.g., <code>συγγενής</code> → <uni>suxGeni1s</uni>, <code>εγγραφή</code> → <uni>exGrAfi1</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Greek',
				items: [
					['β', 'v'], ['γ', 'G'], ['γ (before\nγ, κ, ξ, χ)', 'x'], ['γκ, γγ', 'g'], ['δ', 'D'], ['ζ', 'z'], ['θ', 'T'],
					['κ', 'k'], ['λ', 'l'], ['μ', 'm'], ['μπ', 'b'], ['ν', 'n'], ['ντ', 'd'], ['ξ', 'ks'],
					['π', 'p'], ['ρ', 'r'], ['σ, ς', 's'], ['τ', 't'], ['φ', 'f'],
					['χ', 'K'], ['ψ', 'ps'],
				],
			},
			{
				title: 'Vowels & stress',
				sourceLabel: 'Greek',
				items: [
					['α', 'A'], ['ε, αι', 'e'], ['η, ι, ει', 'i'], ['ο, ω', 'O'],
					['υ, οι, υι', 'u'], ['ου', 'U'], ['αυ', 'Aw'], ['ευ', 'ew'],
					['ηυ', 'iw'], ['stress', '1', true],
				],
			},
		],
		sample: 'O1lu u A1nTrOpu GenniU1nde ele1wTeru ke i1su stin AksiOpre1piA ke tA DikeO1mAtA . i1ne prukisme1nu me lOGiki1 ke suni1Disi , ke Ofi1lUn nA sumberife1rOnde metAksu1 tUs me pne1wmA ADelfOsu1nis .',
		original: 'Όλοι οι άνθρωποι γεννιούνται ελεύθεροι και ίσοι στην αξιοπρέπεια και τα δικαιώματα. Είναι προικισμένοι με λογική και συνείδηση, και οφείλουν να συμπεριφέρονται μεταξύ τους με πνεύμα αδελφοσύνης.',
	},
	{
		code: 'gn',
		name: 'Guarani',
		notes: [
			'Words with an inherent initial glottal stop (omitted in Guarani spelling, but surfacing as <code>ʼ</code> after a prefix) take initial <uni>q</uni> (e.g., <code>ára</code> → <uni>qA1rA</uni>, cf. <code>hiʼára</code>), while true vowel-initial words stay bare (e.g., <code>ao</code> → <uni>AO</uni>, cf. <code>ijao</code>). <uni>1</uni> and <uni>4</uni> are marked only where written in Guarani spelling, omitting <uni>1</uni> when <uni>4</uni> is written on the same vowel (e.g., <code>iporãva</code> → <uni>ipOrA4vA</uni>, <code>iñapytĩʼỹre</code> → <uni>iNApIti4qI4re</uni>). Unadapted Spanish words also use standalone <code>b</code>, <code>d</code>, <code>f</code>, <code>g</code>, and <code>ll</code> (<uni>b</uni>, <uni>d</uni>, <uni>f</uni>, <uni>g</uni>, <uni>y</uni>; e.g., <code>dignidad</code> → <uni>dignidAd</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Guarani',
				items: [
					['ch', 'S'], ['g', 'G'], ['g̃', 'x'], ['h', 'h'], ['j', 'j'],
					['k', 'k'], ['l', 'l'], ['m', 'm'], ['mb', 'mb'], ['n', 'n'],
					['nd', 'nd'], ['ng', 'xg'], ['nt', 'nt'], ['ñ', 'N'], ['p', 'p'],
					['r', 'r'], ['rr', 'Z'], ['s', 's'], ['t', 't'], ['v', 'v'],
					['ʼ', 'q'],
				],
			},
			{
				title: 'Vowels & diacritics',
				sourceLabel: 'Guarani',
				items: [
					['a', 'A'], ['e', 'e'], ['i', 'i'], ['o', 'O'], ['u', 'U'], ['y', 'I'],
					['stress\ná, é, í, ó, ú, ý', '1', true],
					['nasal\nã, ẽ, ĩ, õ, ũ, ỹ', '4', true],
				],
			},
		],
		sample: 'mAImA IvIpO1rA OU kO IvI qA1ri iNApIti4qI4re hA petei4SA dignidAd hA dereSO jeGUerekO1pe , hA ikAtU rUpi OikUAA ANete1vA hA ANeteqI4vA , ipOrA4vA hA ivAi1vA , tekOteve4 pehexgUe1iSA OikO ONOndivekUe1rA .',
		original: 'Mayma yvypóra ou ko yvy ári iñapytĩʼỹre ha peteĩcha dignidad ha derecho jeguerekópe; ha ikatu rupi oikuaa añetéva ha añeteʼỹva, iporãva ha ivaíva, tekotevẽ pehenguéicha oiko oñondivekuéra.',
	},
	{
		code: 'ha',
		name: 'Hausa',
		notes: [
			'Vowel length, tone, and <uni>Z</uni> (/ɽ/) vs. <uni>r</uni> (/r/) are marked even though omitted in everyday spelling (<code>baràa</code> “servant” → <uni>bAZA23</uni> vs. <code>bar̃àa</code> “begging” → <uni>bArA23</uni>). Length (<uni>2</uni>) stacks above low (<uni>3</uni>) and falling (<uni>4</uni>) tone on long vowels (<code>àa</code> → <uni>A23</uni>, <code>âa</code> → <uni>A24</uni>); on diphthongs, tone sits on the first vowel (<code>âi</code> → <uni>A4i</uni>). Vowel-initial words also begin with <uni>q</uni> (<code>àbin</code> → <uni>qA3bin</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Hausa / IPA',
				items: [
					['b', 'b'], ['ɓ\n/ɓ/', 'bq'], ['c\n/tʃ/', 'c'], ['d', 'd'], ['ɗ\n/ɗ/', 'dq'],
					['f\n/ɸ, f/', 'f'], ['g', 'g'], ['h', 'h'], ['j\n/dʒ/', 'j'], ['k', 'k'],
					['ƙ\n/kʼ/', 'kq'], ['l', 'l'], ['m', 'm'], ['n', 'n'], ['r\n/ɽ/', 'Z'],
					['r̃\n/r/', 'r'], ['s', 's'], ['sh\n/ʃ/', 'S'], ['t', 't'], ['ts\n/sʼ, tsʼ/', 'Tq'],
					['w', 'w'], ['y', 'y'], ['ʼy\n/ʔʲ/', 'yq'], ['z', 'z'], ['ʼ\n/ʔ/', 'q'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Hausa',
				items: [
					['a', 'A'], ['e', 'e'], ['i', 'i'], ['o', 'O'], ['u', 'U'],
					['long', '2', true],
				],
			},
			{
				title: 'Tones',
				sourceLabel: 'Tone',
				items: [
					['high\na', '', true], ['low\nà', '3', true], ['falling\nâ', '4', true],
				],
			},
		],
		sample: 'sU2 dAi yqAn-qA2dA3m , qAnA23 hAifU3wArsU3 ne2 dUkA3 yqA3ntA3ttU2 , kUmA kO2wA3nnensU3 nA23 dA3 mU3tUnci2 dA3 hAkqkqO2kqi2 dAidAi dA3 nA kO2wA2 . sUnA23 dA3 hAnkA3li2 dA3 tU3nA2ni2 , sAbO23dA3 hAkA3 dUk qA3bin dA3 zA2 sU3 qAikA3tA2 wA3 jU2nA2 , yA2 kA3mA2tA2 sU3 yi Si3 qA3 cikin yqAn-qU3wAnci2 .',
		original: 'Su dai ʼyan-adam, ana haifuwarsu ne duka ʼyantattu, kuma kowannensu na da mutunci da haƙƙoƙi daidai da na kowa. Suna da hankali da tunani, saboda haka duk abin da za su aikata wa juna, ya kamata su yi shi a cikin ʼyan-uwanci.',
	},
	{
		code: 'hi',
		name: 'Hindustani',
		notes: [
			'This transcription covers both Hindi (Devanagari) and Urdu (Perso-Arabic).',
			'<strong>Consonants:</strong> Dental stops are written as <uni>T</uni> and <uni>D</uni>, leaving <uni>t</uni> and <uni>d</uni> for retroflex stops, while <uni>q</uni> marks aspiration. Geminated consonants are doubled, including where Urdu omits tashdīd (e.g., <code>इज़्ज़त</code>/<code>عزت</code> → <uni>izzAT</uni>). The retroflex distinctions <code>ण</code> (<uni>n1</uni>) and <code>ष</code> (<uni>s1</uni>) occur in Sanskrit loans (spelled <code>ن</code> and <code>ش</code> in Urdu). Urdu’s silent or hiatus <code>ع</code> and <code>ء</code> are omitted, writing the resulting vowels directly (e.g., <code>बाद</code>/<code>بعد</code> → <uni>bA2D</uni>, <code>अक़्ल</code>/<code>عقل</code> → <uni>Ak1l</uni>, <code>भाई</code>/<code>بھائی</code> → <uni>bqA2i2</uni>).',
			'<strong>Nasalization:</strong> Nasalized vowels are marked with <uni>4</uni> for Devanagari <code>ँ</code> or nasalizing <code>ं</code>, and for Urdu word-final <code>ں</code> or nasalizing <code>ن</code> (e.g., <code>आँख</code>/<code>آنکھ</code> → <uni>A24kq</uni>, <code>में</code>/<code>میں</code> → <uni>me4</uni>). Otherwise, <code>ं</code> and <code>ن</code> write the homorganic nasal consonant (e.g., <code>सिंधु</code>/<code>سندھو</code> → <uni>sinDqU</uni>, <code>गंगा</code>/<code>گنگا</code> → <uni>gAxgA2</uni>).',
			'<strong>Vowels:</strong> In Devanagari, the inherent vowel <code>अ</code> is written as <uni>A</uni> only when pronounced and omitted when silent; in Urdu, normally unwritten short vowels are written out and initial carrier <code>ا</code> is omitted (e.g., <code>कमल</code>/<code>کمل</code> → <uni>kAmAl</uni>, <code>कमरा</code>/<code>کمرہ</code> → <uni>kAmrA2</uni>). Word-final Urdu <code>ہ</code> acts as a vowel marker rather than <uni>h</uni> unless pronounced (e.g., <code>कि</code>/<code>کہ</code> → <uni>ki</uni>, vs. <code>शाह</code>/<code>شاہ</code> → <uni>SA2h</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Devanagari / Urdu',
				items: [
					['क\nک', 'k'], ['ख\nکھ', 'kq'], ['ग\nگ', 'g'], ['घ\nگھ', 'gq'], ['ङ\nن', 'x'],
					['च\nچ', 'c'], ['छ\nچھ', 'cq'], ['ज\nج', 'j'], ['झ\nجھ', 'jq'], ['ञ\nن', 'N'],
					['ट\nٹ', 't'], ['ठ\nٹھ', 'tq'], ['ड\nڈ', 'd'], ['ढ\nڈھ', 'dq'], ['ण\nن', 'n1'],
					['त\nت، ط', 'T'], ['थ\nتھ', 'Tq'], ['द\nد', 'D'], ['ध\nدھ', 'Dq'], ['न\nن', 'n'],
					['प\nپ', 'p'], ['फ\nپھ', 'pq'], ['ब\nب', 'b'], ['भ\nبھ', 'bq'], ['म\nم', 'm'],
					['य\nی', 'y'], ['र\nر', 'r'], ['ल\nل', 'l'], ['व\nو', 'w'],
					['श\nش', 'S'], ['ष\nش', 's1'], ['स\nث، س، ص', 's'], ['ह\nہ، ح', 'h'],
				],
			},
			{
				title: 'Flaps & nuqta consonants',
				sourceLabel: 'Devanagari / Urdu',
				items: [
					['ड़\nڑ', 'd3'], ['ढ़\nڑھ', 'd3q'], ['क़\nق', 'k1'], ['ख़\nخ', 'K'], ['ग़\nغ', 'G'], ['ज़\nذ، ز، ض، ظ', 'z'], ['झ़\nژ', 'Z'], ['फ़\nف', 'f'],
				],
			},
			{
				title: 'Vowels & nasalization',
				sourceLabel: 'Devanagari / Urdu',
				items: [
					['अ\nـَ', 'A'], ['आ\nا، آ', 'A2'], ['इ\nـِ', 'i'], ['ई\nی', 'i2'], ['उ\nـُ', 'U'], ['ऊ\nو', 'U2'],
					['ऋ\nرِ', 'ri'], ['ए\nی، ے', 'e'], ['ऐ\nی، ے', 'a'], ['ओ\nو', 'o'], ['औ\nو', 'O'],
					['ँ, ं\nں، ن\n(nasal)', '4', true],
				],
			},
		],
		samples: [
			{
				code: 'hi',
				name: 'Hindi',
				sample: 'sAbqi2 mAnUs1yo4 ko gOrAw Or ADqikA2ro4 ke mA2mle me4 jAnmAjA2T swATAnTrATA2 Or sAmA2nTA2 prA2pT ha . Unhe4 bUDDqi Or AnTArA2TmA2 ki2 Den prA2pT ha Or pArAspAr Unhe4 bqA2i2cA2re ke bqA2w se bArTA2w kArnA2 cA2hie .',
				original: 'सभी मनुष्यों को गौरव और अधिकारों के मामले में जन्मजात स्वतन्त्रता और समानता प्राप्त है। उन्हें बुद्धि और अन्तरात्मा की देन प्राप्त है और परस्पर उन्हें भाईचारे के भाव से बर्ताव करना चाहिए।',
			},
			{
				code: 'ur',
				name: 'Urdu',
				dir: 'rtl',
				sample: 'TAmA2m insA2n A2zA2D Or hUk1U2k1 o izzAT ke eTibA2r se bArA2bAr paDA2 hUe ha4 . Unhe4 zAmi2r Or Ak1l wADi2AT hUi2 ha . is lie Unhe4 ek DU2sre ke sA2Tq bqA2i2 cA2re kA2 sUlU2k kArnA2 cA2hie .',
				original: 'تمام انسان آزاد اور حقوق و عزت کے اعتبار سے برابر پیدا ہوئے ہیں۔ انہیں ضمیر اور عقل ودیعت ہوئی ہے۔ اس لیے انہیں ایک دوسرے کے ساتھ بھائی چارے کا سلوک کرنا چاہیے۔',
			},
		],
	},
	{
		code: 'hu',
		name: 'Hungarian',
		notes: [
			'Long vowels are marked with <uni>2</uni>. To keep vowel-harmony pairs aligned as 180° rotations, <code>e</code>/<code>é</code> are written <uni>a</uni>/<uni>a2</uni> (paired with <code>a</code>/<code>á</code> → <uni>A</uni>/<uni>A2</uni>; e.g., <code>házban</code>/<code>kézben</code> → <uni>hA2zbAn</uni>/<uni>ka2zban</uni>), while <uni>e</uni> writes the historical/dialectal close-mid <code>ë</code> (/e/) that alternates with <code>o</code>/<code>ö</code> (e.g., <code>házhoz</code>/<code>kézhëz</code>/<code>tűzhöz</code> → <uni>hA2zhOz</uni>/<uni>ka2zhez</uni>/<uni>tu2zhoz</uni>, <code>embër</code> → <uni>amber</uni>).',
			'To keep <code>j</code> and historical palatal <code>ly</code> distinct, <code>j</code> is written as <uni>y</uni>, <code>ly</code> as <uni>l</uni>, and <code>l</code> as <uni>w</uni> (e.g., <code>jó</code> → <uni>yO2</uni>, <code>folyó</code> → <uni>fOlO2</uni>, <code>ló</code> → <uni>wO2</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Hungarian',
				items: [
					['b', 'b'], ['c', 'T'], ['cs', 'c'], ['d', 'd'], ['dz', 'D'],
					['dzs', 'j'], ['f', 'f'], ['g', 'g'], ['gy', 'G'], ['h', 'h'],
					['j', 'y'], ['k', 'k'], ['l', 'w'], ['ly', 'l'], ['m', 'm'],
					['n', 'n'], ['ny', 'N'], ['p', 'p'], ['r', 'r'], ['s', 'S'],
					['sz', 's'], ['t', 't'], ['ty', 'K'], ['v', 'v'], ['z', 'z'], ['zs', 'Z'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Hungarian',
				items: [
					['a', 'A'], ['á', 'A2'], ['e', 'a'], ['é', 'a2'], ['ë', 'e'],
					['i', 'i'], ['í', 'i2'], ['o', 'O'], ['ó', 'O2'], ['ö', 'o'],
					['ő', 'o2'], ['u', 'U'], ['ú', 'U2'], ['ü', 'u'], ['ű', 'u2'],
				],
			},
		],
		sample: 'minden amberi wa2N sAbAdOn suwatik a2S eGanwo2 ma2wtO2SA2gA a2S yOgA vAn . Az amberek , a2ssaw a2S wewkiiSmarattaw bi2rvA2n , eGmA2SSAw semban taStva2ri sawwamban keww hOG viSawtaSSanak .',
		original: 'Minden emberi lény szabadon születik és egyenlő méltósága és joga van. Az emberek, ésszel és lelkiismerettel bírván, egymással szemben testvéri szellemben kell hogy viseltessenek.',
	},
	{
		code: 'it',
		name: 'Italian',
		notes: [
			'Silent <code>h</code> and purely orthographic <code>i</code> after <code>c</code>, <code>g</code>, <code>sc</code>, and <code>gl</code> before another vowel are omitted (e.g., <code>giorno</code> → <uni>jO1rnO</uni>, <code>figlio</code> → <uni>fi1yO</uni>). The five intrinsically long consonants (<code>gn</code>, <code>gl(i)</code>, <code>sc(e, i)</code>, and <code>z</code>/<code>zz</code>) are always written single (e.g., <code>pazzo</code> → <uni>pA3TO</uni>, <code>mezzo</code> → <uni>me3DO</uni>); other geminates are doubled, and syntactic doubling across word boundaries is not written. Semivowels remain <uni>i</uni> and <uni>U</uni> (e.g., <code>quanto</code> → <uni>kUA3ntO</uni>).',
			'Polysyllabic words mark primary stress with <uni>1</uni> or <uni>3</uni> even when unaccented in Italian spelling (e.g., <code>pesca</code> “fishing” → <uni>pe1skA</uni> vs. “peach” → <uni>pe3skA</uni>). Monosyllables are marked when written with an accent (e.g., <code>è</code> → <uni>e3</uni>, <code>più</code> → <uni>piU1</uni>), when starting with silent <code>h</code> (<code>ha</code> → <uni>A3</uni>, <code>hai</code> → <uni>A3i</uni>, <code>ho</code> → <uni>O3</uni>), and for <code>qui</code> (<uni>kUi1</uni>) and <code>qua</code> (<uni>kUA3</uni>). Apostrophes marking contractions or elisions are written as an unspaced <uni>,</uni> (e.g., <code>l\'uomo</code> → <uni>l,UO3mO</uni>, <code>un\'altra</code> → <uni>Un,A3ltrA</uni>, <code>c\'è</code> → <uni>c,e3</uni>); <code>gli</code> is also elided before a vowel (e.g., <code>gli uomini</code> → <uni>y,UO3mini</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Italian / IPA',
				items: [
					['b\n/b/', 'b'], ['c, ch, k, q\n/k/', 'k'], ['c (e, i)\n/tʃ/', 'c'], ['d\n/d/', 'd'],
					['f\n/f/', 'f'], ['g, gh\n/ɡ/', 'g'], ['g (e, i)\n/dʒ/', 'j'], ['gl (i)\n/ʎ/', 'y'],
					['gn\n/ɲ/', 'N'], ['l\n/l/', 'l'], ['m\n/m/', 'm'], ['n\n/n/', 'n'],
					['p\n/p/', 'p'], ['r\n/r/', 'r'], ['s\n/s/', 's'], ['s\n/z/', 'z'],
					['sc (e, i)\n/ʃ/', 'S'], ['t\n/t/', 't'], ['v\n/v/', 'v'],
					['z, zz\n/ts/', 'T'], ['z, zz\n/dz/', 'D'],
				],
			},
			{
				title: 'Vowels & stress',
				sourceLabel: 'Italian',
				items: [
					['a', 'A'], ['e', 'e'], ['i', 'i'], ['o', 'O'], ['u', 'U'],
					['stress (high)\né, ó, ì, ù', '1', true],
					['stress (low)\nà, è, ò', '3', true],
				],
			},
		],
		sample: 'tU1tti y,e3sseri UmA3ni nA3skOnO li1beri ed egUA3li in diNitA3 e diri1tti . e1ssi sO1nO dOtA3ti di rAjO1ne e di kOSe3nTA e de3vOnO Aji1re y,U1ni ve3rsO y,A3ltri in spi1ritO di frAtellA3nTA .',
		original: 'Tutti gli esseri umani nascono liberi ed eguali in dignità e diritti. Essi sono dotati di ragione e di coscienza e devono agire gli uni verso gli altri in spirito di fratellanza.',
	},
	{
		code: 'ja',
		name: 'Japanese',
		notes: [
			'This transcription follows Kunrei-shiki/Nihon-shiki romanization, using <uni>f</uni> for /h/, so <code>し</code>, <code>じ</code>, <code>ち</code>, <code>つ</code>, and <code>ふ</code> are written as <uni>si</uni>, <uni>zi</uni>, <uni>ti</uni>, <uni>tI</uni>, and <uni>fI</uni>.',
			'Long vowels follow kana spelling (e.g., <code>おう</code> → <uni>OI</uni>, <code>うう</code> → <uni>II</uni>, <code>えい</code> → <uni>ei</uni>), and the katakana long-vowel mark <code>ー</code> doubles the preceding vowel (e.g., <code>カレー</code> → <uni>kAree</uni>, <code>ラーメン</code> → <uni>rA1Amex</uni>). The geminate <code>っ</code> is written by doubling the following consonant (e.g., <code>きって</code> → <uni>kitte</uni>), and the moraic nasal <code>ん</code> is written as <uni>x</uni>. Pitch-accent downstep is marked with <uni>1</uni> on the accented vowel, while unaccented (heiban) words are left unmarked (e.g., <code>箸</code> → <uni>fA1si</uni>, <code>橋</code> → <uni>fAsi1</uni>, <code>端</code> → <uni>fAsi</uni>). The particles <code>は</code>, <code>を</code>, and <code>へ</code> are written as <uni>wA</uni>, <uni>O</uni>, and <uni>e</uni>.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Kana row',
				items: [
					['か k', 'k'], ['が g', 'g'], ['さ s', 's'], ['ざ z', 'z'], ['た t', 't'],
					['だ d', 'd'], ['な n', 'n'], ['は h', 'f'], ['ば b', 'b'], ['ぱ p', 'p'],
					['ま m', 'm'], ['や y', 'y'], ['ら r', 'r'], ['わ w', 'w'], ['ん n', 'x'],
				],
			},
			{
				title: 'Vowels & pitch accent',
				sourceLabel: 'Kana',
				items: [
					['あ a', 'A'], ['い i', 'i'], ['う u', 'I'], ['え e', 'e'], ['お o', 'O'],
					['pitch accent', '1', true],
				],
			},
		],
		sample: 'sI1bete nO nixgex wA , ImArenA1gArA ni site ziyI1I de A1ri , kA1tI , sOxgex tO ke1xri tO ni tI1ite byOIdOI de A1rI . nixgex wA , ri1sei tO ryO1Isix tO O sAzIkerA1rete O1ri , tAgAi ni dOIfOI nO se1isix O mO1tte kOIdOI sinA1kerebA nArA1nAi .',
		original: 'すべての人間は、生まれながらにして自由であり、かつ、尊厳と権利とについて平等である。人間は、理性と良心とを授けられており、互いに同胞の精神をもって行動しなければならない。',
	},
	{
		code: 'ko',
		name: 'Korean',
		notes: [
			'Words are transcribed directly from Hangul jamo. Silent syllable-initial <code>ㅇ</code> is omitted, while syllable-final <code>ㅇ</code> (/ŋ/) is written as <uni>x</uni>.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Hangul',
				items: [
					['ㄱ', 'g'], ['ㄲ', 'gg'], ['ㄴ', 'n'], ['ㄷ', 'd'], ['ㄸ', 'dd'],
					['ㄹ', 'l'], ['ㅁ', 'm'], ['ㅂ', 'b'], ['ㅃ', 'bb'], ['ㅅ', 's'],
					['ㅆ', 'ss'], ['ㅇ', 'x'], ['ㅈ', 'D'], ['ㅉ', 'DD'], ['ㅊ', 'T'],
					['ㅋ', 'k'], ['ㅌ', 't'], ['ㅍ', 'p'], ['ㅎ', 'h'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Hangul',
				items: [
					['ㅏ', 'A'], ['ㅐ', 'a'], ['ㅑ', 'yA'], ['ㅒ', 'ya'], ['ㅓ', 'E'],
					['ㅔ', 'e'], ['ㅕ', 'yE'], ['ㅖ', 'ye'], ['ㅗ', 'O'], ['ㅘ', 'wA'],
					['ㅙ', 'wa'], ['ㅚ', 'o'], ['ㅛ', 'yO'], ['ㅜ', 'U'], ['ㅝ', 'wE'],
					['ㅞ', 'we'], ['ㅟ', 'u'], ['ㅠ', 'yU'], ['ㅡ', 'I'], ['ㅢ', 'wi'], ['ㅣ', 'i'],
				],
			},
		],
		sample: 'mOdIn ingAnIn taEnAl ddabUtE DAyUlOUmyE gI DOnEmgwA gwEnlie issE dOxdIxhAdA . ingAnIn TEnbUDEgIlO isExgwA yAxsimIl bUyEbAdAssImyE sElO hyExDeawi DExsinIlO haxdOxhAyEyA hAndA .',
		original: '모든 인간은 태어날 때부터 자유로우며 그 존엄과 권리에 있어 동등하다. 인간은 천부적으로 이성과 양심을 부여받았으며 서로 형제애의 정신으로 행동하여야 한다.',
	},
	{
		code: 'id',
		name: 'Malay',
		notes: [
			'This transcription covers both Indonesian and Malaysian Malay.',
			'<strong>Glottal stops:</strong> The glottal stop /ʔ/ is written as <uni>q</uni> at the start of vowel-initial words (e.g., <code>orang</code> → <uni>qOrAx</uni>, <code>ibu</code> → <uni>qibU</uni>), kept after prefixes such as <code>di-</code> so the preceding vowel does not glide into the next (e.g., <code>diambil</code> → <uni>diqAmbil</uni>), and written between two different vowels that do not glide together (e.g., <code>soal</code> → <uni>sOqAl</uni>, <code>daerah</code> → <uni>dAqerAh</uni>). Suffixes such as <code>-an</code> and <code>-i</code> never take <uni>q</uni>: they glide after a different vowel (e.g., <code>temui</code> → <uni>tEmUi</uni>), and also omit <uni>q</uni> after an identical vowel to stay uniform (e.g., <code>bacaan</code> → <uni>bAcAAn</uni>).',
			'<strong>Syllable-final k:</strong> Assigned by etymology—write <uni>q</uni> when it comes from Arabic <code>ع</code> or <code>ء</code> (e.g., <code>rakyat</code> → <uni>rAqyAt</uni>, <code>mukmin</code> → <uni>mUqmin</uni>) or never had a <code>-k</code> etymologically (e.g., <code>nenek</code> → <uni>neneq</uni>, from Proto-Malayic <code>*niniʔ</code>; <code>tidak</code> → <uni>tidAq</uni>, from <code>ti-</code> + <code>ada</code>). Keep <uni>k</uni> when it comes from Western or Sanskrit <code>-k</code> (e.g., <code>klinik</code> → <uni>klinik</uni>, <code>bakti</code> → <uni>bAkti</uni>), Arabic <code>ك</code> or <code>ق</code> (e.g., <code>hak</code> → <uni>hAk</uni>), or a historical <code>-k</code> (e.g., <code>anak</code> → <uni>qAnAk</uni>, from Proto-Austronesian <code>*aNak</code>).',
			'<strong>Diphthongs:</strong> Diphthongs are distinguished from two-syllable vowel sequences: diphthongs use <uni>y</uni> or <uni>w</uni> (e.g., <code>pantai</code> → <uni>pAntAy</uni>, <code>pulau</code> → <uni>pUlAw</uni>), whereas two-syllable sequences are written with two separate vowels (e.g., <code>baik</code> → <uni>bAik</uni>, <code>laut</code> → <uni>lAUt</uni>).',
			'<strong>Others:</strong> Before <code>c</code> and <code>j</code>, <code>n</code> is written as <uni>N</uni> (e.g., <code>kunci</code> → <uni>kUNci</uni>, <code>panjang</code> → <uni>pANjAx</uni>). Loanword <code>v</code> is written as <uni>f</uni> in Indonesian, but <uni>v</uni> in Malay. Final <code>a</code> and <code>r</code> stay <uni>A</uni> and <uni>r</uni> rather than reflecting Johor-Riau vowel reduction or <code>r</code>-dropping.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Malay / IPA',
				items: [
					['b', 'b'], ['c', 'c'], ['d', 'd'], ['f, v', 'f'], ['g', 'g'],
					['gh', 'G'], ['h', 'h'], ['j', 'j'], ['k', 'k'], ['kh', 'K'],
					['l', 'l'], ['m', 'm'], ['n', 'n'], ['ng', 'x'], ['ny', 'N'],
					['p', 'p'], ['r', 'r'], ['s', 's'], ['sy', 'S'], ['t', 't'],
					['v', 'v'], ['w', 'w'], ['y', 'y'], ['z', 'z'], ['ʼ /ʔ/', 'q'],
				],
			},
			{
				title: 'Vowels & diphthongs',
				sourceLabel: 'Malay / IPA',
				items: [
					['a', 'A'], ['e /e, ɛ/', 'e'], ['e /ə/', 'E'], ['i', 'i'],
					['o', 'O'], ['u', 'U'], ['ai', 'Ay'], ['au', 'Aw'], ['oi', 'Oy'],
				],
			},
		],
		samples: [
			{
				code: 'id',
				name: 'Indonesian',
				sample: 'sEmUA qOrAx dilAhirkAn mErdekA dAn mEmpUNAi mArtAbAt dAn hAk-hAk yAx sAmA . mErekA dikArUniAi qAkAl dAn hAti nUrAni dAn hEndAkNA bErgAUl sAtU sAmA lAin dAlAm sEmAxAt pErsAwdArAAn .',
				original: 'Semua orang dilahirkan merdeka dan mempunyai martabat dan hak-hak yang sama. Mereka dikaruniai akal dan hati nurani dan hendaknya bergaul satu sama lain dalam semangat persaudaraan.',
			},
			{
				code: 'ms',
				name: 'Malay',
				sample: 'sEmUA mAnUsiA dilAhirkAn bebAs dAn sAmArAtA dAri sEgi kEmUliAAn dAn hAk-hAk . mErekA mEmpUNAi pEmikirAn dAn pErAsAAn hAti dAn hEndAklAh bErtindAk di qAntArA sAtU sAmA lAin dExAn sEmAxAt pErsAwdArAAn .',
				original: 'Semua manusia dilahirkan bebas dan samarata dari segi kemuliaan dan hak-hak. Mereka mempunyai pemikiran dan perasaan hati dan hendaklah bertindak di antara satu sama lain dengan semangat persaudaraan.',
			},
		],
	},
	{
		code: 'zh',
		name: 'Mandarin',
		notes: [
			'<strong>Zero initials:</strong> Every vowel-initial syllable begins with a glottal stop <uni>q</uni>, including syllables spelled in Pinyin with <code>y-</code>, <code>w-</code>, or a bare vowel (e.g., <code>爱</code> → <uni>qa4i</uni>, <code>一</code> → <uni>qi1</uni>, <code>我</code> → <uni>qUO3</uni>).',
			'<strong>Palatals:</strong> The palatals <code>j</code>, <code>q</code>, and <code>x</code> preserve the historical jiānyīn/tuányīn (尖/团) distinction: jiānyīn (尖) words merge with <code>z</code>, <code>c</code>, and <code>s</code> as <uni>D</uni>, <uni>T</uni>, and <uni>s</uni> (e.g., <code>酒</code> → <uni>DiU3</uni>, <code>清</code> → <uni>Ti1x</uni>, <code>西</code> → <uni>si1</uni>), while tuányīn (团) words merge with <code>g</code>, <code>k</code>, and <code>h</code> as <uni>g</uni>, <uni>k</uni>, and <uni>K</uni> (e.g., <code>九</code> → <uni>giU3</uni>, <code>轻</code> → <uni>ki1x</uni>, <code>希</code> → <uni>Ki1</uni>).',
			'<strong>Vowels:</strong> Write <code>u</code> after <code>j</code>, <code>q</code>, <code>x</code>, and <code>y</code> as <uni>u</uni> (for <code>ü</code>, not <uni>U</uni>; e.g., <code>鱼</code> → <uni>qu2</uni>, <code>云</code> → <uni>qu2n</uni>), <code>e</code> in <code>ei</code>, <code>ie</code>, and <code>üe</code> as <uni>e</uni> rather than <uni>E</uni> (e.g., <code>美</code> → <uni>me3i</uni>, <code>也</code> → <uni>qie3</uni>, <code>月</code> → <uni>que4</uni>), and syllabic <code>-i</code>* after <code>z</code>, <code>c</code>, <code>s</code>, <code>zh</code>, <code>ch</code>, <code>sh</code>, and <code>r</code> as <uni>I</uni>. Write <code>ao</code> and <code>iao</code> as <uni>aU</uni> and <uni>iaU</uni> (e.g., <code>高</code> → <uni>ga1U</uni>, <code>鸟</code> → <uni>nia3U</uni>), and <code>-ong</code>, <code>-iong</code>, and <code>weng</code> as <uni>Ux</uni>, <uni>iUx</uni>, and <uni>qUx</uni> (e.g., <code>东</code> → <uni>dU1x</uni>, <code>用</code> → <uni>qiU4x</uni>, <code>翁</code> → <uni>qU1x</uni>). Zero-initial <code>you</code>, <code>wei</code>, and <code>wen</code> keep the shortened <uni>iU</uni>, <uni>Ui</uni>, and <uni>Un</uni> forms (e.g., <code>有</code> → <uni>qiU3</uni>, <code>位</code> → <uni>qUi4</uni>, <code>文</code> → <uni>qU2n</uni>).',
			'<strong>Erhua (儿化):</strong> Append <uni>Z</uni> (for Pinyin <code>-r</code>) without dropping final <code>-i</code>, <code>-n</code>, or <code>-ng</code> (e.g., <code>花儿</code> → <uni>KUa1Z</uni>, <code>门儿</code> → <uni>mE2nZ</uni>).',
			'<strong>Tones & sandhi:</strong> The four full tones are marked with <uni>1</uni>, <uni>2</uni>, <uni>3</uni>, and <uni>4</uni> (placed as in Pinyin: <uni>a</uni>, <uni>O</uni>, <uni>E</uni>, or <uni>e</uni> first, otherwise the second vowel, as in <uni>ga1U</uni>, <uni>DiU3</uni>, and <uni>dUi4</uni>), while the neutral tone is left unmarked (e.g., <code>们</code> → <uni>mEn</uni>, <code>的</code> → <uni>dE</uni>). Tone sandhi is written for <code>一</code> and <code>不</code> (e.g., <code>一律</code> → <uni>qi2lu4</uni>, <code>一天</code> → <uni>qi4tia1n</uni>, <code>不是</code> → <uni>bU2SI4</uni>), while third-tone sandhi is not.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Pinyin',
				items: [
					['b', 'b'], ['p', 'p'], ['m', 'm'], ['f', 'f'],
					['d', 'd'], ['t', 't'], ['n', 'n'], ['l', 'l'],
					['g\nj (团)', 'g'], ['k\nq (团)', 'k'], ['h\nx (团)', 'K'],
					['zh', 'j'], ['ch', 'c'], ['sh', 'S'], ['r', 'Z'],
					['z\nj (尖)', 'D'], ['c\nq (尖)', 'T'], ['s\nx (尖)', 's'],
					['∅\n(vowel-init.)', 'q'], ['-ng', 'x'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Pinyin',
				items: [
					['a', 'a'], ['o', 'O'], ['e', 'E'], ['ê', 'e'], ['i', 'i'], ['u', 'U'], ['ü', 'u'],
					['-i*', 'I'],
				],
			},
			{
				title: 'Tones',
				sourceLabel: 'Tone',
				items: [
					['ā', '1', true], ['á', '2', true], ['ǎ', '3', true], ['à', '4', true],
					['a\n(neutral)', '', true],
				],
			},
		],
		sample: 'ZE2nZE2n SE1x qE2Z DI4qiU2 , Da4i DU1nqia2n KE2 kua2nli4 Sa4x qi2lu4 pi2xdE3x . ta1mEn fU4qiU3 li3si4x KE2 lia2xsi1n , bi4x qi1x qi3 KiU1xdi4 gUa1nKi4 dE Di1xSE2n KU4sia1x dUi4da4i .',
		original: '人人生而自由，在尊严和权利上一律平等。他们赋有理性和良心，并应以兄弟关系的精神互相对待。',
	},
	{
		code: 'mn',
		name: 'Mongolian',
		notes: [
			'This transcription adapts Cyrillic to Mongolian’s vowel harmony and stem structure rather than Russian-derived conventions.',
			'<strong>Iotated letters:</strong> Iotated letters split into <uni>y</uni> + vowel by harmony (<code>я</code> → <uni>yA</uni>, <code>ё</code> → <uni>yO</uni>, <code>е</code> → <uni>ya</uni>/<uni>yo</uni>, <code>ю</code> → <uni>yU</uni>/<uni>yu</uni>; e.g., <code>бие</code> → <uni>biya</uni>, <code>ес</code> → <uni>yos</uni>, <code>оюун</code> → <uni>OyUUn</uni>, <code>юүлэх</code> → <uni>yuulaK</uni>).',
			'<strong>Hard and soft signs:</strong> Dummy separators <code>ъ</code> and <code>ь</code> are omitted, while palatalizing <code>ь</code> merges into <uni>i</uni> so stems stay invariant (e.g., <code>хар</code>/<code>харна</code>/<code>харъя</code> “look” → <uni>KAr</uni>/<uni>KArnA</uni>/<uni>KAryA</uni>, <code>хэл</code>/<code>хэлнэ</code>/<code>хэлье</code> “say” → <uni>Kal</uni>/<uni>Kalna</uni>/<uni>Kalya</uni>, <code>харь</code>/<code>харина</code>/<code>харья</code> “return” → <uni>KAri</uni>/<uni>KArinA</uni>/<uni>KAriyA</uni>).',
			'<strong>Allophonic alternations:</strong> Silent final vowels are kept so <uni>n</uni> and <uni>g</uni> do not need separate letters: a trailing vowel marks word-final <uni>n</uni> as [n] rather than [ŋ] and <uni>g</uni> as [ɢ] rather than [ɡ]. Likewise, <uni>II</uni> marks non-palatalizing back-vowel long /iː/ (keeping [n] and [ɢ] after a dropped final vowel) in contrast to palatalizing <uni>ii</uni>—compare bare and genitive forms: <code>хана</code>/<code>ханын</code> “wall” → <uni>KAnA</uni>/<uni>KAnIIn</uni>, <code>хан</code>/<code>ханы</code> “khan” → <uni>KAn</uni>/<uni>KAnII</uni>, <code>хань</code>/<code>ханийн</code> “spouse” → <uni>KAni</uni>/<uni>KAniin</uni>; and <code>бага</code>/<code>багын</code> “small” → <uni>bAgA</uni>/<uni>bAgIIn</uni>, <code>баг</code>/<code>багийн</code> “team” → <uni>bAg</uni>/<uni>bAgiin</uni>.',
			'<strong>Internal vowels:</strong> Short vowels inside a stem stay written even where Cyrillic drops them (<code>ажил</code>/<code>ажлын</code> → <uni>Ajil</uni>/<uni>AjilIIn</uni>, <code>мэндэлсэн</code>/<code>мэндлэхдээ</code> → <uni>mandalsan</uni>/<uni>mandalaKdaa</uni>).',
			'<strong>Others:</strong> Diphthongs end in <uni>i</uni> (<uni>Ai</uni>, <uni>ai</uni>, <uni>Oi</uni>, <uni>Ui</uni>, <uni>ui</uni>; e.g., <code>байя</code> → <uni>bAiyA</uni>), and <code>п, ф, к</code> occur only in loanwords.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Cyrillic / IPA',
				items: [
					['б', 'b'], ['в', 'w'], ['г', 'g'], ['д', 'd'], ['ж', 'j'],
					['з', 'D'], ['к', 'k'], ['л', 'l'], ['м', 'm'], ['н', 'n'],
					['п', 'p'], ['р', 'r'], ['с', 's'], ['т', 't'], ['ф', 'f'],
					['х', 'K'], ['ц', 'T'], ['ч', 'c'], ['ш, щ', 'S'], ['/j/\n(я, е, ё, ю)', 'y'],
				],
			},
			{
				title: 'Vowels (short & long)',
				sourceLabel: 'Cyrillic',
				items: [
					['а', 'A'], ['э', 'a'], ['о', 'O'], ['ө', 'o'],
					['у', 'U'], ['ү', 'u'], ['и, й, ь', 'i'],
					['аа', 'AA'], ['ээ', 'aa'], ['оо', 'OO'], ['өө', 'oo'],
					['уу', 'UU'], ['үү', 'uu'], ['ы', 'II'], ['ий', 'ii'],
				],
			},
		],
		sample: 'Kun bur torj mandalaKdaa arK colootai , AdilKAn nar tortai , ijil arKtai bAidAg . OyUUn UKAAn nAndin cAnAr DAyAAsAn Kun gagc oor KOOrOndOO AKAn duugiin uDal sAnAAgAAr KAriTAK UcirtAi .',
		original: 'Хүн бүр төрж мэндлэхдээ эрх чөлөөтэй, адилхан нэр төртэй, ижил эрхтэй байдаг. Оюун ухаан нандин чанар заяасан хүн гэгч өөр хоорондоо ахан дүүгийн үзэл санаагаар харьцах учиртай.',
	},
	{
		code: 'nah',
		name: 'Nahuatl',
		notes: [
			'The table follows modern SEP spelling (matching the Eastern Huasteca sample below), with macrons added to show vowel length. Geminate consonants are doubled even when written single in practical spelling, reflecting classical and conservative pronunciation (e.g., <code>kuali</code> → <uni>kwAlli</uni>, <code>nikita</code> → <uni>nikittA</uni>). Long vowels take <uni>2</uni> even when omitted in practical spelling (e.g., <code>sē</code> → <uni>se2</uni>, <code>tlākatl</code> → <uni>T1A2kAT1</uni>), staying unmarked where shortened before a saltillo (e.g., <code>-lojkej</code> → <uni>-lOqkeq</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Nahuatl / IPA',
				items: [
					['ch\n/tʃ/', 'c'], ['j\n/h/', 'q'], ['k\n/k/', 'k'], ['ku\n/kʷ/', 'kw'],
					['l\n/l/', 'l'], ['m\n/m/', 'm'], ['n\n/n/', 'n'], ['p\n/p/', 'p'],
					['s\n/s/', 's'], ['t\n/t/', 't'], ['tl\n/tɬ/', 'T1'], ['ts\n/ts/', 'T'],
					['u\n/w/', 'w'], ['x\n/ʃ/', 'S'], ['y\n/j/', 'y'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Nahuatl',
				items: [
					['a', 'A'], ['ā', 'A2'], ['e', 'e'], ['ē', 'e2'],
					['i', 'i'], ['ī', 'i2'], ['o', 'O'], ['ō', 'O2'],
				],
			},
		],
		sample: 'nOci T1A2kAmeq wA2n siwA2meq kipiAq mA2nOq kwAlli T1A2kAtiseq , nOci sAn se2 tOT1AtecpO2wiltilis wA2n tiT1AtepAnittAlOqkeq , yekA mOneki kwAlli mA2 timOwi2kAkAq , mA2 timOikne2li2kAq , mA2 timOT1AsOqT1AkAq wA2n mA2 timOT1epAnittAkAq .',
		original: 'Nochi tlakamej uan siuamej kipiaj manoj kuali tlakatisej, nochi san se totlatechpouiltilis uan titlatepanitalojkej, yeka moneki kuali ma timouikakaj, ma timoiknelikaj, ma timotlasojtlakaj uan ma timotlepanitakaj.',
	},
	{
		code: 'nv',
		name: 'Navajo',
		notes: [
			'Ejective consonants are written by adding <uni>q</uni>, and vowel-initial words also begin with <uni>q</uni>. Labialized velars are written by adding <uni>w</uni> (e.g., <code>hw</code> → <uni>Kw</uni>). Both <code>h</code> and <code>x</code> are written as <uni>K</uni> throughout, since they represent a single phoneme (/x/).',
			'The high-tone and nasalization marks can be combined on the same vowel (e.g., <code>į́</code> → <uni>i14</uni>), and long vowels are doubled (e.g., <code>aa</code> → <uni>AA</uni>, <code>į́į́</code> → <uni>i14i14</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Navajo',
				items: [
					['ʼ', 'q'], ['b', 'b'], ['ch', 'c'], ['chʼ', 'cq'], ['d', 'd'],
					['dl', 'D3'], ['dz', 'D'], ['g', 'g'], ['gh', 'G'], ['h, x', 'K'],
					['j', 'j'], ['k', 'k'], ['kʼ', 'kq'], ['l', 'l'],
					['ł', 'r'], ['m', 'm'], ['n', 'n'], ['s', 's'], ['sh', 'S'],
					['t', 't'], ['tʼ', 'tq'], ['tł', 'T1'], ['tłʼ', 'T1q'], ['ts', 'T'],
					['tsʼ', 'Tq'], ['w', 'w'], ['y', 'y'], ['z', 'z'], ['zh', 'Z'],
				],
			},
			{
				title: 'Vowels & diacritics',
				sourceLabel: 'Navajo',
				items: [
					['a', 'A'], ['e', 'e'], ['i', 'i'], ['o', 'O'],
					['high\ná, é, í, ó', '1', true], ['nasal\ną, ę, į, ǫ', '4', true],
				],
			},
		],
		sample: 'bi1lAqASD3Aqii tqA1A1 qArTOK yini1kqeKgO bidiZci4K dO1O1 qAKeertqeegO qi1li14i14gO bee bAAKO1ci4q . qei1i1 KA1ni1q dO1O1 KA1ni1TKAkees KwiiKdAAsyAq qei1i1 binAKji14q qAKidini1rnA1KgO qA1li1leekqeKgO kqe1 bee qAKir niiD3i14 .',
		original: 'Bílaʼashdlaʼii tʼáá ałtsoh yiníkʼehgo bidizhchįh dóó aheełtʼeego ílį́į́go bee baahóchįʼ. Eíí háníʼ dóó hánítshakees hwiihdaasyaʼ eíí binahjį́ʼ ahidiníłnáhgo álíleekʼehgo kʼé bee ahił niidlį́.',
	},
	{
		code: 'fa',
		name: 'Persian',
		notes: [
			'This transcription covers Iranian Persian, Dari, and Tajik.',
			'<strong>Consonants:</strong> All 32 Perso-Arabic letters and their Tajik Cyrillic counterparts are grouped by sound, keeping <code>غ</code>/<code>ғ</code> (<uni>G</uni>) distinct from <code>ق</code>/<code>қ</code> (<uni>G3</uni>; e.g., <code>غالب</code>/<code>ғолиб</code> → <uni>GAlIb</uni>, <code>قالب</code>/<code>қолиб</code> → <uni>G3AlIb</uni>). Vowel-initial words—and vowel-initial stems after prefixes such as <code>می‌</code>/<code>ме-</code>—begin with <uni>q</uni> (e.g., <code>آب</code>/<code>об</code> → <uni>qAb</uni>, <code>می‌آید</code>/<code>меояд</code> → <uni>meqAyad</uni>). Geminated consonants (tashdīd) are doubled (e.g., <code>ملت</code>/<code>миллат</code> → <uni>mIllat</uni>).',
			'<strong>Short vowels:</strong> Short vowels (<uni>a</uni>, <uni>I</uni>, <uni>u</uni>) and the ezāfe (<uni>I</uni>/<uni>yI</uni>, Tajik <code>-и</code>; e.g., <code>کتاب من</code>/<code>китоби ман</code> → <uni>kItAbI man</uni>, <code>هوای گرم</code>/<code>ҳавои гарм</code> → <uni>hawAyI garm</uni>) are written out, following conservative vowel forms where varieties differ (e.g., <code>به</code>/<code>ба</code> → <uni>ba</uni>, <code>همه</code>/<code>ҳама</code> → <uni>hama</uni>, <code>یک</code>/<code>як</code> → <uni>yak</uni>, <code>میدان</code>/<code>майдон</code> → <uni>maydAn</uni>).',
			'<strong>Long vowels:</strong> The eight-vowel table preserves all five long vowels in Dari: <code>ā</code> (<code>کار</code>/<code>кор</code> → <uni>kAr</uni>), <code>ē</code> (<code>شیر</code>/<code>шер</code> “lion” → <uni>Ser</uni>), <code>ī</code> (<code>شیر</code>/<code>шир</code> “milk” → <uni>Sir</uni>), <code>ō</code> (<code>روز</code>/<code>рӯз</code> → <uni>rOz</uni>), and <code>ū</code> (<code>نور</code>/<code>нур</code> → <uni>nUr</uni>). Iranian Persian merges <uni>e</uni> with <uni>i</uni> and <uni>O</uni> with <uni>U</uni>; Tajik merges <uni>I</uni> with <uni>i</uni> (<code>и</code>) and <uni>u</uni> with <uni>U</uni> (<code>у</code>), keeping <uni>e</uni> (<code>е</code>/<code>э</code>) and <uni>O</uni> (<code>ӯ</code>).',
			'<strong>Tajik orthography:</strong> In Tajik Cyrillic, <code>ъ</code> marks medial or final <uni>q</uni> (initial and post-prefix <uni>q</uni> are unwritten), <code>ӣ</code> marks word-final stressed <uni>i</uni>, the enclitic conjunction <code>-у</code> (“and”) is written as <uni>u</uni>, and iotated letters expand as <code>е</code> → <uni>ye</uni> (initially or after a vowel or <code>ъ</code>), <code>ё</code> → <uni>yA</uni>, <code>ю</code> → <uni>yu</uni>/<uni>yU</uni>, and <code>я</code> → <uni>ya</uni> (e.g., <code>дунё</code> → <uni>dunyA</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Persian / Tajik',
				items: [
					['ا، آ، ء، ع\nъ', 'q'], ['ب\nб', 'b'], ['پ\nп', 'p'], ['ت، ط\nт', 't'], ['ث، س، ص\nс', 's'],
					['ج\nҷ', 'j'], ['چ\nч', 'c'], ['ح، ه\nҳ', 'h'], ['خ\nх', 'K'], ['د\nд', 'd'],
					['ذ، ز، ض، ظ\nз', 'z'], ['ر\nр', 'r'], ['ژ\nж', 'Z'], ['ش\nш', 'S'], ['غ\nғ', 'G'],
					['ف\nф', 'f'], ['ق\nқ', 'G3'], ['ک\nк', 'k'], ['گ\nг', 'g'], ['ل\nл', 'l'],
					['م\nм', 'm'], ['ن\nн', 'n'], ['و\nв', 'w'], ['ی\nй', 'y'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Vowel / Persian / Tajik',
				items: [
					['a\nـَ\nа', 'a'], ['i\nـِ\nи', 'I'], ['u\nـُ\nу', 'u'],
					['ā\nا، آ\nо', 'A'], ['ē\nی\nе, э', 'e'], ['ī\nی\nи, ӣ', 'i'],
					['ō\nو\nӯ', 'O'], ['ū\nو\nу', 'U'],
				],
			},
		],
		samples: [
			{
				code: 'fa',
				name: 'Persian',
				dir: 'rtl',
				sample: 'tamAmI qafrAdI baSar qAzAd ba dunyA meqAyand wa qaz lIhAzI haysIyyat wa huG3UG3 bA ham barAbarand . hama dArAyI qaG3l wa wIjdAn mebASand wa bAyad nIsbat ba yakdigar bA rUhI barAdari raftAr kunand .',
				original: 'تمام افراد بشر آزاد به دنیا می‌آیند و از لحاظ حیثیت و حقوق با هم برابرند. همه دارای عقل و وجدان می‌باشند و باید نسبت به یکدیگر با روح برادری رفتار کنند.',
			},
			{
				code: 'tg',
				name: 'Tajik',
				sample: 'tamAmI qAdamAn qAzAd wa qaz lIhAzI Sarafu huG3UG3 ba ham barAbar ba dunyA meqAyand . qAnhA sAhIbI qaG3lu wIjdAnand wa bAyad bA yakdigar munAsIbatI barAdarAna dASta bASand .',
				original: 'Тамоми одамон озод ва аз лиҳози шарафу ҳуқуқ ба ҳам баробар ба дунё меоянд. Онҳо соҳиби ақлу виҷдонанд ва бояд бо якдигар муносибати бародарона дошта бошанд.',
			},
		],
	},
	{
		code: 'pl',
		name: 'Polish',
		notes: [
			'Palatal consonants are marked with a dot (<code>ś</code> → <uni>s1</uni>, <code>ć</code> → <uni>T1</uni>, <code>ź</code> → <uni>z3</uni>, <code>dź</code> → <uni>D3</uni>) and <code>ń</code> as <uni>N</uni>, used consistently in place of softening <code>i</code> spellings too—dropping silent <code>i</code> before another vowel (e.g., <code>siostra</code> → <uni>s1OstrA</uni>, <code>dzień</code> → <uni>D3eN</uni>) and keeping syllabic <code>i</code> (e.g., <code>cisza</code> → <uni>T1iSA</uni>, <code>zima</code> → <uni>z3imA</uni>). Elsewhere, non-syllabic softening <code>i</code> before a vowel (and /j/-glide <code>i</code>, including before <code>i</code> in <code>-ii</code>) is written as <uni>y</uni> so <uni>i</uni> stays syllabic (e.g., <code>miasto</code> → <uni>myAstO</uni>, <code>kiedy</code> → <uni>kyedI</uni>). This also distinguishes homographs like <code>Mania</code> (the name, /ˈma.ɲa/) → <uni>mANA</uni> vs. <code>mania</code> (“obsession”, /ˈmaɲ.ja/) → <uni>mANyA</uni> (and genitive <code>Mani</code> → <uni>mANi</uni> vs. <code>manii</code> → <uni>mANyi</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Polish',
				items: [
					['b', 'b'], ['c', 'T'], ['ch', 'K'], ['cz', 'c'], ['ć, ci', 'T1'],
					['d', 'd'], ['dz', 'D'], ['dż', 'j'], ['dź, dzi', 'D3'], ['f', 'f'],
					['g', 'g'], ['h', 'h'], ['j, i', 'y'], ['k', 'k'], ['l', 'l'],
					['ł', 'w'], ['m', 'm'], ['n', 'n'], ['ń, ni', 'N'], ['p', 'p'],
					['r', 'r'], ['rz', 'r2'], ['s', 's'], ['sz', 'S'], ['ś, si', 's1'],
					['t', 't'], ['w', 'v'], ['z', 'z'], ['ż', 'Z'], ['ź, zi', 'z3'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Polish',
				items: [
					['a', 'A'], ['ą', 'A4'], ['e', 'e'], ['ę', 'e4'], ['i', 'i'],
					['o', 'O'], ['ó', 'O2'], ['u', 'U'], ['y', 'I'],
				],
			},
		],
		sample: 'vSIsTI lUD3e rODA4 s1e4 vOlNi i rO2vNi v svOyey gOdnOs1T1i i prAvAK . sA4 ObdAr2eNi rOzUmem i sUmyeNem i pOvinNi pOste4pOvAT1 vObeT s1ebye v dUKU brAterstvA .',
		original: 'Wszyscy ludzie rodzą się wolni i równi w swojej godności i prawach. Są obdarzeni rozumem i sumieniem i powinni postępować wobec siebie w duchu braterstwa.',
	},
	{
		code: 'pt',
		name: 'Portuguese',
		notes: [
			'This transcription stays close to Portuguese orthography so it works for both Brazilian and European Portuguese.',
			'<strong>Consonants:</strong> <code>t</code>, <code>d</code>, <code>l</code>, and coda <code>r</code>, <code>s</code>, and <code>z</code> are kept phonemic. Silent <code>h</code> is omitted, <code>x</code> for /ks/ is written as <uni>ks</uni>, and <uni>y</uni> is reserved for <code>lh</code> (/ʎ/). The strong (velar/uvular) /ʁ/—word-initial <code>r</code>, intervocalic <code>rr</code>, and <code>r</code> after <code>l</code>, <code>n</code>, or <code>s</code>—is written as <uni>G</uni> (e.g., <code>rato</code> → <uni>GA3tO</uni>, <code>carro</code> → <uni>kA3GO</uni>, <code>honra</code> → <uni>O14GA</uni>), while <uni>r</uni> is used elsewhere (including syllable-final <code>r</code>, which varies between /ɾ/ and /ʁ/ across dialects).',
			'<strong>Affricates:</strong> Historical affricates are kept distinct from their corresponding fricatives: <code>ch</code> takes <uni>c</uni> rather than <uni>S</uni> (for <code>x</code>); soft <code>c</code>, <code>ç</code>, and <code>sc</code>/<code>sç</code>/<code>xc</code> (for /s/) take <uni>T</uni> rather than <uni>s</uni>; and <code>z</code> takes <uni>D</uni> rather than <uni>z</uni> (e.g., <code>chá</code>/<code>xá</code> → <uni>cA3</uni>/<uni>SA3</uni>, <code>cem</code>/<code>sem</code> → <uni>Te4</uni>/<uni>se4</uni>, <code>paço</code>/<code>passo</code> → <uni>pA3TO</uni>/<uni>pA3sO</uni>, <code>cozer</code>/<code>coser</code> → <uni>kODe1r</uni>/<uni>kOze1r</uni>).',
			'<strong>Vowels:</strong> Vowels follow spelling rather than unstressed reduction, so final <code>o</code> and <code>e</code> stay <uni>O</uni> and <uni>e</uni>, <code>ão</code> is written as <uni>A4O</uni> (e.g., <code>são</code> → <uni>sA4O</uni>), and <code>em</code> is written as <uni>e4</uni> (e.g., <code>devem</code> → <uni>de3ve4</uni>).',
			'<strong>Stress:</strong> On polysyllabic words, stress is marked with <uni>1</uni> for high/closed oral vowels (<code>â, ê, ô, í, ú</code>; e.g., <code>todos</code> → <uni>tO1dOs</uni>, <code>humanos</code> → <uni>UmA1nOs</uni>, <code>avô</code> → <uni>AvO1</uni>) and <uni>3</uni> for low/open oral vowels (<code>á, é, ó</code>; e.g., <code>avó</code> → <uni>AvO3</uni>, <code>casa</code> → <uni>kA3zA</uni>), even when unaccented in Portuguese. Stressed nasal vowels are written with <uni>1</uni> in addition to <uni>4</uni> (e.g., <code>razão</code> → <uni>GADA14O</uni>, <code>tempo</code> → <uni>te14pO</uni>). Monosyllables are marked with <uni>1</uni> or <uni>3</uni> only when written with an acute or circumflex accent in Portuguese (e.g., <code>é</code> → <uni>e3</uni>, <code>nós</code> → <uni>nO3s</uni>, <code>pôs</code> → <uni>pO1s</uni>, <code>têm</code> → <uni>te14</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Portuguese / IPA',
				items: [
					['b\n/b/', 'b'], ['c, qu\n/k/', 'k'], ['c, ç, sc\n/s/', 'T'], ['ch\n/ʃ/', 'c'],
					['d\n/d/', 'd'], ['f\n/f/', 'f'], ['g, gu\n/ɡ/', 'g'], ['g, j\n/ʒ/', 'Z'],
					['l\n/l/', 'l'], ['lh\n/ʎ/', 'y'], ['m\n/m/', 'm'], ['n\n/n/', 'n'],
					['nh\n/ɲ/', 'N'], ['p\n/p/', 'p'], ['r\n/ɾ/', 'r'], ['r, rr\n/ʁ/', 'G'],
					['s, ss, x\n/s/', 's'], ['s, x\n/z/', 'z'], ['t\n/t/', 't'], ['v\n/v/', 'v'],
					['x\n/ʃ/', 'S'], ['z\n/z/', 'D'],
				],
			},
			{
				title: 'Vowels (oral & nasal) & stress',
				sourceLabel: 'Portuguese',
				items: [
					['a', 'A'], ['e', 'e'], ['i', 'i'], ['o', 'O'], ['u', 'U'],
					['ã, am, an', 'A4'], ['em, en', 'e4'], ['im, in', 'i4'], ['õ, om, on', 'O4'], ['um, un', 'U4'],
					['stress (high)\nâ, ê, ô, í, ú', '1', true],
					['stress (low)\ná, é, ó', '3', true],
				],
			},
		],
		sample: 'tO1dOs Os se1res UmA1nOs nA3Te4 li1vres e igUA3is e4 dignidA3de e dire1itOs . sA4O dOtA3dOs de GADA14O e kO4Tie14TiA e de3ve4 AZi1r e4 GelATA14O U4s AOs O1UtrOs kO4 espi1ritO de frAternidA3de .',
		original: 'Todos os seres humanos nascem livres e iguais em dignidade e direitos. São dotados de razão e consciência e devem agir em relação uns aos outros com espírito de fraternidade.',
	},
	{
		code: 'ro',
		name: 'Romanian',
		notes: [
			'Purely orthographic <code>i</code> after <code>c</code> and <code>g</code> before another vowel is omitted (<code>ceas</code> → <uni>cAs</uni>, <code>geam</code> → <uni>jAm</uni>), and <code>x</code> is written <uni>ks</uni> or <uni>gz</uni> as pronounced (<code>text</code> → <uni>tekst</uni>, <code>examen</code> → <uni>egzA1men</uni>). Word-final asyllabic <code>-i</code> (/ʲ/) stays <uni>i</uni> so plurals and definite forms stay consistent (<code>lup</code>/<code>lupi</code>/<code>lupii</code> → <uni>lUp</uni>/<uni>lUpi</uni>/<uni>lU1pii</uni>), and diphthongs/glides stay <uni>i</uni>, <uni>U</uni>, <uni>eA</uni>, <uni>OA</uni>. Primary stress takes <uni>1</uni> on all polysyllabic words (<code>copii</code> “children” → <uni>kOpi1i</uni> vs. “copies” → <uni>kO1pii</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Romanian / IPA',
				items: [
					['b', 'b'], ['c, ch, k\n/k/', 'k'], ['c (e, i)\n/tʃ/', 'c'], ['d', 'd'],
					['f', 'f'], ['g, gh\n/ɡ/', 'g'], ['g (e, i)\n/dʒ/', 'j'], ['h', 'h'],
					['j\n/ʒ/', 'Z'], ['l', 'l'], ['m', 'm'], ['n', 'n'],
					['p', 'p'], ['r', 'r'], ['s', 's'], ['ș\n/ʃ/', 'S'],
					['t', 't'], ['ț\n/ts/', 'T'], ['v', 'v'], ['z', 'z'],
				],
			},
			{
				title: 'Vowels & stress',
				sourceLabel: 'Romanian',
				items: [
					['a', 'A'], ['ă', 'E'], ['â, î', 'I'], ['e', 'e'],
					['i', 'i'], ['o', 'O'], ['u', 'U'], ['stress', '1', true],
				],
			},
		],
		sample: 'tOA1te fii1nTele UmA1ne se nAsk li1bere Si egA1le In demnitA1te Si In dre1ptUri . e1le sUnt InzestrA1te kU rATiU1ne Si kOnStii1nTE Si tre1bUie sE se kOmpO1rte U1nele fA1TE de A1ltele In spi1ritUl frAternitE1Tii .',
		original: 'Toate ființele umane se nasc libere și egale în demnitate și în drepturi. Ele sunt înzestrate cu rațiune și conștiință și trebuie să se comporte unele față de altele în spiritul fraternității.',
	},
	{
		code: 'ru',
		name: 'Russian',
		notes: [
			'Front vowels represent the soft (palatalizing) vowels, and back vowels represent the hard vowels. An unstressed <code>е</code> that is underlyingly <code>ё</code> is still written as <uni>o</uni> (e.g., <code>сестра</code> → <uni>sostrA1</uni>, cf. <code>сёстры</code>; <code>звезда</code> → <uni>zvozdA1</uni>, cf. <code>звёзды</code>). After a paired hard consonant, <code>е</code> is written as <uni>E</uni> if it does not soften it (e.g., in loanwords like <code>тест</code> → <uni>tEst</uni>, <code>кафе</code> → <uni>kAfE1</uni>), whereas it stays <uni>e</uni> after the unpaired hard consonants <code>ж</code>, <code>ш</code>, and <code>ц</code> (e.g., <code>шесть</code> → <uni>Sesty</uni>, <code>центр</code> → <uni>Tentr</uni>).',
			'The soft sign <code>ь</code> is written as <uni>y</uni>, and the hard sign <code>ъ</code> is written as an unspaced <uni>,</uni> (e.g., <code>съезд</code> → <uni>s,ezd</uni>, <code>объект</code> → <uni>Ob,e1kt</uni>). Stress is marked with <uni>1</uni> on all polysyllabic words (e.g., <code>вода</code> → <uni>vOdA1</uni>).',
		],
		tables: [
			{
				title: 'Consonants & signs',
				sourceLabel: 'Cyrillic',
				items: [
					['б', 'b'], ['в', 'v'], ['г', 'g'], ['д', 'd'], ['ж', 'Z'],
					['з', 'z'], ['й, ь', 'y'], ['к', 'k'], ['л', 'l'], ['м', 'm'],
					['н', 'n'], ['п', 'p'], ['р', 'r'], ['с', 's'], ['т', 't'],
					['ф', 'f'], ['х', 'K'], ['ц', 'T'], ['ч', 'c'], ['ш', 'S'],
					['щ', 'S2'], ['ъ', ','],
				],
			},
			{
				title: 'Vowels (hard / soft) & stress',
				sourceLabel: 'Cyrillic',
				items: [
					['а', 'A'], ['я', 'a'], ['о', 'O'], ['ё', 'o'], ['у', 'U'],
					['ю', 'u'], ['ы', 'I'], ['и', 'i'], ['э', 'E'], ['е', 'e'],
					['stress', '1', true],
				],
			},
		],
		sample: 'vse lu1di rOZdA1utsa svObO1dnImi i rA1vnImi v svOo1m dOstO1instve i prAvA1K . Oni1 nAdelonI1 rA1zUmOm i sO1vestyu i dOlZnI1 pOstUpA1ty v OtnOSe1nii drUg drU1gA v dU1Ke brA1tstvA .',
		original: 'Все люди рождаются свободными и равными в своём достоинстве и правах. Они наделены разумом и совестью и должны поступать в отношении друг друга в духе братства.',
	},
	{
		code: 'so',
		name: 'Somali',
		notes: [
			'<strong>Consonants:</strong> Stops remain phonemic without marking intervocalic lenition. Geminate consonants are doubled, including geminate <code>dh</code> (left single in Somali spelling) as <uni>dd</uni> (e.g., <code>gabadh</code>/<code>gabadha</code> → <uni>gAbA1d</uni>/<uni>gAbA1ddA</uni> “girl”/“the girl”). Underlying syllable-final <uni>m</uni>, <uni>k</uni>, and <uni>T</uni> are kept rather than neutralized to <uni>n</uni>, <uni>g</uni>, and <uni>D</uni> (e.g., <code>nin</code>/<code>niman</code> → <uni>nI1m</uni>/<uni>nImA1n</uni> “man”/“men”, <code>ilig</code>/<code>ilko</code> → <uni>I1lIk</uni>/<uni>IlkO1</uni> “tooth”/“teeth”, <code>gunud</code>/<code>guntay</code> → <uni>gUnU1T</uni>/<uni>gUnTAy</uni> “knot”/“tied a knot”); other surface assimilations across suffixes follow standard spelling. Predictable word-initial glottal stops are omitted, while medial and final <code>ʼ</code> are written <uni>q</uni> (e.g., <code>goʼ</code> → <uni>gO1q</uni> “cloth”, <code>laʼaan</code> → <uni>lAqAA1n</uni> “lack”).',
			'<strong>Vowels:</strong> The back (−ATR, light) and front (+ATR, heavy) harmonic sets map onto Uniscript’s back and front vowel pairs (e.g., <code>bur</code> → <uni>bU1r</uni> “flour” vs. <uni>bu1r</uni> “club”, <code>cad</code> → <uni>GA1D</uni> “white” vs. <uni>Ga1D</uni> “piece”). Harmony applies across the entire orthographic word, so fused clitics take the same vowel set as their host, without spreading across spaces. Long vowels are doubled so every mora is visible. Diphthongs keep <uni>y</uni> and <uni>w</uni>, matching standard spelling (e.g., <code>diiday</code> → <uni>DiiDay</uni> “refused”), doubling the vowel in long-vowel diphthongs.',
			'<strong>Pitch accent:</strong> <uni>1</uni> marks each high-pitched mora as pronounced in context—omitting <uni>1</uni> when an unfocused subject drops its tone, and reflecting grammatical tone shifts—while low morae stay unmarked. On long vowels and diphthongs, <uni>1</uni> on the first mora gives a falling tone and on the second gives a high tone (e.g., <code>ínan</code>/<code>inán</code> → <uni>I1nAm</uni>/<uni>InA1m</uni> “boy”/“girl”, <code>béer</code>/<code>beér</code> → <uni>bE1Er</uni>/<uni>bEE1r</uni> “liver”/“farm”, <code>náyl</code>/<code>naýl</code> → <uni>nA1yl</uni>/<uni>nAy1l</uni> “male lamb”/“female lamb”).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Somali / IPA',
				items: [
					['b', 'b'], ['c\n/ʕ/', 'G'], ['d', 'D'], ['dh\n/ɖ/', 'd'], ['f', 'f'],
					['g', 'g'], ['h', 'h'], ['j\n/dʒ/', 'j'], ['k', 'k'], ['kh\n/x, χ/', 'K'],
					['l', 'l'], ['m', 'm'], ['n', 'n'], ['q\n/q/', 'k1'], ['r', 'r'],
					['s', 's'], ['sh\n/ʃ/', 'S'], ['t', 'T'], ['w', 'w'], ['x\n/ħ/', 'K1'],
					['y', 'y'], ['ʼ\n/ʔ/', 'q'],
				],
			},
			{
				title: 'Vowels & pitch accent',
				sourceLabel: 'Somali / IPA',
				items: [
					['a (−ATR)\n/ɑ/', 'A'], ['a (+ATR)\n/æ/', 'a'],
					['e (−ATR)\n/ɛ/', 'E'], ['e (+ATR)\n/e/', 'e'],
					['i (−ATR)\n/ɪ/', 'I'], ['i (+ATR)\n/i/', 'i'],
					['o (−ATR)\n/ɔ/', 'O'], ['o (+ATR)\n/ɵ/', 'o'],
					['u (−ATR)\n/ʊ/', 'U'], ['u (+ATR)\n/ʉ/', 'u'],
					['high mora', '1', true],
				],
			},
		],
		sample: 'AADAnA1hA dammaanTii1s wU1K1UU dASAA IsAgO1O K1O1r Ah kA1nA sImA1n K1A1ggA SArA1fTA IyO K1Uk1UU1k1DA . wA1K1AA AllE , IlAAh , siiyay Ak1OO1n IyO wA1GyI , wA1AnA In k1O1f lA ArkAA k1O1fkA kAlE1 UlA1 dAk1mAA sI1 wAlAAlTInImO1 Ah .',
		original: 'Aadanaha dhammaantiis wuxuu dhashaa isagoo xor ah kana siman xagga sharafta iyo xuquuqda. Waxaa Alle (Ilaah) siiyay aqoon iyo wacyi, waana in qof la arkaa qofka kale ula dhaqmaa si walaaltinimo ah.',
	},
	{
		code: 'es',
		name: 'Spanish',
		notes: [
			'The letters <code>z</code> and soft <code>c</code> are kept distinct from <code>s</code> and written as <uni>T</uni>, and <code>x</code> is written as <uni>ks</uni> (e.g., <code>examen</code> → <uni>eksA1men</uni>). Silent <code>h</code> is omitted, and <code>y</code> is always written as <uni>i</uni>—both as a vowel and as a consonant (e.g., <code>yo</code> → <uni>iO</uni>, <code>mayo</code> → <uni>mA1iO</uni>)—reserving <uni>y</uni> for <code>ll</code> (e.g., <code>calle</code> → <uni>kA1ye</uni>). Stress is marked with <uni>1</uni> on stressed polysyllabic words (even when unaccented in Spanish spelling, excluding unstressed function words like <code>como</code> → <uni>kOmO</uni>), and on monosyllables written with an acute accent (e.g., <code>sí</code> → <uni>si1</uni>, <code>tú</code> → <uni>tU1</uni>, <code>él</code> → <uni>e1l</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Spanish / IPA',
				items: [
					['b, v', 'b'], ['c, qu /k/', 'k'], ['c, z /θ/', 'T'], ['ch', 'c'],
					['d', 'd'], ['f', 'f'], ['g, gu /ɡ/', 'g'], ['j, g /x/', 'K'],
					['l', 'l'], ['ll', 'y'], ['m', 'm'], ['n', 'n'],
					['ñ', 'N'], ['p', 'p'], ['r', 'r'], ['rr', 'rr'],
					['s', 's'], ['t', 't'],
				],
			},
			{
				title: 'Vowels & stress',
				sourceLabel: 'Spanish',
				items: [
					['a', 'A'], ['e', 'e'], ['i, y', 'i'], ['o', 'O'], ['u', 'U'], ['stress', '1', true],
				],
			},
		],
		sample: 'tO1dOs lOs se1res UmA1nOs nA1Ten li1bres e igUA1les en dignidA1d i dere1cOs i , dOtA1dOs kOmO estA1n de rATO1n i kOnTie1nTiA , de1ben kOmpOrtA1rse frAternAlme1nte lOs U1nOs kOn lOs O1trOs .',
		original: 'Todos los seres humanos nacen libres e iguales en dignidad y derechos y, dotados como están de razón y conciencia, deben comportarse fraternalmente los unos con los otros.',
	},
	{
		code: 'sw',
		name: 'Swahili',
		notes: [
			'Prenasalized consonants use the homorganic nasal (e.g., <code>njia</code> → <uni>NjiA</uni>, <code>ngoma</code> → <uni>xgOmA</uni>, distinct from <code>ngʼ</code> → <uni>x</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Swahili',
				items: [
					['b', 'b'], ['ch', 'c'], ['d', 'd'], ['dh', 'D'], ['f', 'f'],
					['g', 'g'], ['gh', 'G'], ['h', 'h'], ['j', 'j'], ['k', 'k'],
					['kh', 'K'], ['l', 'l'], ['m', 'm'], ['n', 'n'], ['ngʼ', 'x'],
					['ny', 'N'], ['p', 'p'], ['r', 'r'], ['s', 's'], ['sh', 'S'],
					['t', 't'], ['th', 'T'], ['v', 'v'], ['w', 'w'], ['y', 'y'], ['z', 'z'],
				],
			},
			{
				title: 'Prenasalized consonants',
				sourceLabel: 'Swahili',
				items: [
					['mb', 'mb'], ['mv', 'mv'], ['nd', 'nd'], ['nz', 'nz'], ['nj', 'Nj'], ['ng', 'xg'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Swahili',
				items: [
					['a', 'A'], ['e', 'e'], ['i', 'i'], ['o', 'O'], ['u', 'U'],
				],
			},
		],
		sample: 'wAtU wOte wAmezAliwA hUrU , hADi nA hAki zAO ni sAwA . wOte wAmejAliwA Akili nA DAmiri , hivyO yApAsA wAtendeAne kindUgU .',
		original: 'Watu wote wamezaliwa huru, hadhi na haki zao ni sawa. Wote wamejaliwa akili na dhamiri, hivyo yapasa watendeane kindugu.',
	},
	{
		code: 'sv',
		name: 'Swedish',
		notes: [
			'<strong>Consonants:</strong> The sje-sound (/ɧ/, spelled <code>sj</code>, <code>skj</code>, <code>stj</code>, and soft <code>sk</code>) is written as <uni>S</uni> (e.g., <code>sju</code> → <uni>SI</uni>, <code>sked</code> → <uni>Sed</uni>), while the tje-sound (/ɕ/, spelled <code>tj</code>, <code>kj</code>, and soft <code>k</code>) is written as <uni>c</uni> (e.g., <code>kjol</code> → <uni>cUl</uni>, <code>köpa</code> → <uni>co3pA</uni>). To preserve an older and dialectal distinction, <code>dj</code>, <code>gj</code>, and soft <code>g</code> are written as <uni>j</uni> (e.g., <code>djur</code> → <uni>jIr</uni>, <code>ge</code> → <uni>je</uni>), whereas <code>j</code>, <code>hj</code>, and <code>lj</code> are written as <uni>y</uni> (e.g., <code>hjälp</code> → <uni>yalp</uni>, <code>ljus</code> → <uni>yIs</uni>). The letter <code>x</code> is written as <uni>ks</uni>, <code>ck</code> as <uni>kk</uni>, and <code>gn</code> as <uni>xn</uni> when pronounced /ŋn/, while retroflex clusters (<code>rd</code>, <code>rl</code>, <code>rn</code>, <code>rs</code>, <code>rt</code>) are kept as <uni>r</uni> plus the following consonant.',
			'<strong>Length:</strong> Because stressed-syllable vowel and consonant length are complementary in Swedish, vowel length is left unmarked and geminated consonants are doubled instead—even where standard Swedish does not double them, such as final <code>m</code>, final <code>n</code>, and <code>och</code> (e.g., <code>hem</code> → <uni>hemm</uni>, <code>men</code> → <uni>menn</uni>, <code>och</code> → <uni>Okk</uni>, <code>de</code> → <uni>dOmm</uni>).',
			'<strong>Pitch accent:</strong> On polysyllabic words, the stressed vowel is marked with <uni>1</uni> for accent 1 (acute) or <uni>3</uni> for accent 2 (grave) (e.g., <code>anden</code> “the duck” → <uni>A1nden</uni> vs. “the spirit” → <uni>A3nden</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Swedish / IPA',
				items: [
					['b\n/b/', 'b'], ['d\n/d/', 'd'], ['dj, gj,\ng (soft)\n/j/', 'j'], ['f\n/f/', 'f'],
					['g (hard)\n/ɡ/', 'g'], ['h\n/h/', 'h'], ['j, hj, lj\n/j/', 'y'], ['k (hard),\nc, ck\n/k/', 'k'],
					['l\n/l/', 'l'], ['m\n/m/', 'm'], ['n\n/n/', 'n'], ['ng, n\n(before k)\n/ŋ/', 'x'],
					['p\n/p/', 'p'], ['r\n/r/', 'r'], ['s, c (soft), z\n/s/', 's'], ['sj, skj, stj,\nsk (soft)\n/ɧ/', 'S'],
					['t\n/t/', 't'], ['tj, kj,\nk (soft)\n/ɕ/', 'c'], ['v, w\n/v/', 'v'],
				],
			},
			{
				title: 'Vowels & pitch accent',
				sourceLabel: 'Swedish / IPA',
				items: [
					['a\n/ɑː, a/', 'A'], ['e\n/eː, ɛ/', 'e'], ['i\n/iː, ɪ/', 'i'],
					['o\n/uː, ʊ/', 'U'], ['u\n/ʉː, ɵ/', 'I'], ['y\n/yː, ʏ/', 'u'],
					['å, o\n/oː, ɔ/', 'O'], ['ä\n/ɛː, ɛ/', 'a'], ['ö\n/øː, œ/', 'o'],
					['accent 1', '1', true], ['accent 2', '3', true],
				],
			},
		],
		sample: 'A3llA ma3nniSUr ar fo3ddA fri3A Okk li3kA i va3rde Okk ra3ttigheter . dOmm ar I3trIstAde med fornI1ft Okk sA3mmvete Okk bor hA3ndlA jentemU1t vArA3ndrA i en A3ndA Av brU3derskAp .',
		original: 'Alla människor är födda fria och lika i värde och rättigheter. De är utrustade med förnuft och samvete och bör handla gentemot varandra i en anda av broderskap.',
	},
	{
		code: 'tl',
		name: 'Tagalog',
		notes: [
			'Every pronounced glottal stop is written as <uni>q</uni>—word-initially (<code>ang</code> → <uni>qAx</uni>), between vowels (<code>tao</code> → <uni>tA1qO</uni>), after a consonant (<code>mag-aral</code> → <uni>mAgqA1rAl</uni>), and word-finally (<code>malayà</code> → <uni>mAlA1yAq</uni>, kept even when dropped in connected speech). Primary stress takes <uni>1</uni> on all polysyllabic words (<code>búhay</code> → <uni>bU1hAy</uni> vs. <code>buháy</code> → <uni>bUhA1y</uni>, <code>budhî</code> → <uni>bUdhi1q</uni>). The words <code>ng</code> and <code>mga</code> are written <uni>nAx</uni> and <uni>mAxA1</uni>, and contraction apostrophes use an unspaced <uni>,</uni> (<code>isa\'t</code> → <uni>qisA1,t</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Tagalog / IPA',
				items: [
					['b', 'b'], ['d', 'd'], ['g', 'g'], ['h', 'h'],
					['k', 'k'], ['l', 'l'], ['m', 'm'], ['n', 'n'],
					['ng', 'x'], ['p', 'p'], ['r', 'r'], ['s', 's'],
					['t', 't'], ['w', 'w'], ['y', 'y'], ['/ʔ/', 'q'],
				],
			},
			{
				title: 'Vowels & stress',
				sourceLabel: 'Tagalog',
				items: [
					['a', 'A'], ['e', 'e'], ['i', 'i'], ['o', 'O'], ['u', 'U'], ['stress', '1', true],
				],
			},
		],
		sample: 'qAx lAhA1t nAx tA1qO,y qisini1lAx nA mAlA1yAq qAt pAntA1y-pAntA1y sA kArAxA1lAn qAt mAxA1 kArApAtA1n . silA1,y pinAgkAlOqObA1n nAx kAtwi1rAn qAt bUdhi1q qAt dA1pAt mAgpAlAgA1yAn qAx qisA1,t qisA1 sA di1wAq nAx pAgkAkApAti1rAn .',
		original: "Ang lahat ng tao'y isinilang na malaya at pantay-pantay sa karangalan at mga karapatan. Sila'y pinagkalooban ng katwiran at budhi at dapat magpalagayan ang isa't isa sa diwa ng pagkakapatiran.",
	},
	{
		code: 'ta',
		name: 'Tamil',
		notes: [
			'In this phonemic transcription, native stops are always written as unvoiced even when voiced or lenited between vowels or after nasals. All retroflex consonants are marked with <uni>1</uni>. Long vowels are marked with <uni>2</uni>.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Tamil / IPA',
				items: [
					['க\n/k/', 'k'], ['ங\n/ŋ/', 'x'], ['ச\n/tɕ/', 'c'], ['ஞ\n/ɲ/', 'N'],
					['ட\n/ʈ/', 't1'], ['ண\n/ɳ/', 'n1'], ['த\n/t̪/', 'T'], ['ந, ன\n/n/', 'n'],
					['ப\n/p/', 'p'], ['ம\n/m/', 'm'], ['ய\n/j/', 'y'], ['ர\n/ɾ/', 'r'],
					['ல\n/l/', 'l'], ['வ\n/ʋ/', 'w'], ['ழ\n/ɻ/', 'r1'], ['ள\n/ɭ/', 'l1'], ['ற\n/r/', 't'],
				],
			},
			{
				title: 'Grantha consonants (loans)',
				sourceLabel: 'Tamil / IPA',
				items: [
					['ஜ\n/dʒ/', 'j'], ['ஶ\n/ɕ/', 'S'], ['ஷ\n/ʂ/', 's1'], ['ஸ\n/s/', 's'], ['ஹ\n/h/', 'h'],
				],
			},
			{
				title: 'Vowels & diphthongs',
				sourceLabel: 'Tamil / IPA',
				items: [
					['அ\n/a/', 'A'], ['ஆ\n/aː/', 'A2'], ['இ\n/i/', 'i'], ['ஈ\n/iː/', 'i2'],
					['உ\n/u/', 'U'], ['ஊ\n/uː/', 'U2'], ['எ\n/e/', 'e'], ['ஏ\n/eː/', 'e2'],
					['ஒ\n/o/', 'O'], ['ஓ\n/oː/', 'O2'], ['ஐ\n/aj/', 'Ay'], ['ஔ\n/aw/', 'Aw'],
				],
			},
		],
		sample: 'mAniTAp pitAwiyinAr cAkAlArUm cUTAnTirAmA2kAwe2 pitAkkintAnAr , AwArkAl1 mATippilUm , UrimAykAl1ilUm cAmAmA2nAwArkAl1 , AwArkAl1 niyA2yATTAyyUm mAnAccA2t1ciyAyyUm iyAtpAn1pA2kAp pettAwArkAl1 . AwArkAl1 OrUwArUt1AnOrUwAr cAkO2TArA Un1ArwUp pA2xkil nAt1AnTUkOl1l1Al we2n1t1Um .',
		original: 'மனிதப் பிறவியினர் சகலரும் சுதந்திரமாகவே பிறக்கின்றனர்; அவர்கள் மதிப்பிலும், உரிமைகளிலும் சமமானவர்கள், அவர்கள் நியாயத்தையும் மனச்சாட்சியையும் இயற்பண்பாகப் பெற்றவர்கள். அவர்கள் ஒருவருடனொருவர் சகோதர உணர்வுப் பாங்கில் நடந்துகொள்ளல் வேண்டும்.',
	},
	{
		code: 'th',
		name: 'Thai',
		notes: [
			'<strong>Consonants:</strong> Thai’s three-way stop series is represented using voiced/unvoiced pairs and fricatives: aspirated /pʰ, tʰ, kʰ/ are written as <uni>p</uni>, <uni>T</uni>, and <uni>k</uni>; tenuis /p, t, k/ as <uni>b</uni>, <uni>D</uni>, and <uni>g</uni>; and voiced /b, d/ as <uni>v</uni> and <uni>z</uni>. The letter <code>ญ</code> is written as <uni>N</uni> rather than merging with <code>ย</code> (<uni>y</uni>), preserving its regional /ɲ/ and keeping coda <code>ญ</code> (/n/) distinct from coda <code>ย</code> (/j/). Every vowel-initial syllable begins with <uni>q</uni> (<code>อ</code>).',
			'<strong>Codas:</strong> Syllable-final consonants keep their original Thai letter rather than the neutralized sound, and are pronounced /k/ (<uni>g</uni>, <uni>k</uni>), /t/ (<uni>j</uni>, <uni>c</uni>, <uni>s</uni>, <uni>z</uni>, <uni>D</uni>, <uni>T</uni>), /p/ (<uni>v</uni>, <uni>b</uni>, <uni>p</uni>, <uni>f</uni>), or /n/ (<uni>n</uni>, <uni>N</uni>, <uni>r</uni>, <uni>l</uni>), alongside <uni>m</uni>, <uni>x</uni>, <uni>y</uni>, and <uni>w</uni>—for example, <code>เลข</code> → <uni>lee4k</uni>, <code>รถ</code> → <uni>ro1T</uni>, <code>สิบ</code> → <uni>si3v</uni>, <code>เชิญ</code> → <uni>cEEN</uni> (vs. <code>เชย</code> → <uni>cEEy</uni>), and <code>อาหาร</code> → <uni>qAAhAA2r</uni>. Only the pronounced final consonant is written, omitting karan (<code>อ์</code>), silent trailing <code>อิ</code>/<code>อุ</code>, and silent <code>ร</code> (e.g., <code>สัตว์</code> → <uni>sA3D</uni>, <code>ชาติ</code> → <uni>cAA4D</uni>, <code>บัตร</code> → <uni>vA3D</uni>). A single consonant that serves as both coda and following onset is doubled (e.g., <code>วิทยุ</code> → <uni>wi1TTA1yU1</uni>).',
			'<strong>Vowels:</strong> Long vowels are doubled, and the tone mark is placed on the second vowel. Bare <code>รร</code> pronounced /an/ ends with <uni>r</uni> (e.g., <code>บรรทัด</code> → <uni>vArTA1z</uni>; contrast <code>กรรม</code> → <uni>gAm</uni>).',
			'<strong>Syllable boundary:</strong> Inside a word, insert an unspaced <uni>,</uni> before a syllable beginning with a consonant cluster (two or more consonants) when the preceding syllable ends in a vowel (e.g., <code>วิเคราะห์</code> → <uni>wi1,krO1</uni>, vs. <code>ภาครัฐ</code> → <uni>pAA4krA1T</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Thai / IPA',
				items: [
					['ก\n/k/', 'g'], ['ข, ค, ฆ\n/kʰ/', 'k'], ['ง\n/ŋ/', 'x'], ['จ\n/tɕ/', 'j'],
					['ฉ, ช, ฌ\n/tɕʰ/', 'c'], ['ซ, ศ, ษ, ส\n/s/', 's'], ['ญ\n/j-/, /-n/', 'N'], ['ฎ, ด\n/d/', 'z'],
					['ฏ, ต\n/t/', 'D'], ['ถ, ท, ธ,\nฐ, ฑ, ฒ\n/tʰ/', 'T'], ['ณ, น\n/n/', 'n'], ['บ\n/b/', 'v'],
					['ป\n/p/', 'b'], ['ผ, พ, ภ\n/pʰ/', 'p'], ['ฝ, ฟ\n/f/', 'f'], ['ม\n/m/', 'm'],
					['ย\n/j/', 'y'], ['ร\n/r/', 'r'], ['ล, ฬ\n/l/', 'l'], ['ว\n/w/', 'w'],
					['ห, ฮ\n/h/', 'h'], ['อ\n/ʔ/', 'q'],
				],
			},
			{
				title: 'Vowels & diphthongs',
				sourceLabel: 'Thai / IPA',
				items: [
					['อะ\n/a/', 'A'], ['อา\n/aː/', 'AA'], ['อิ\n/i/', 'i'], ['อี\n/iː/', 'ii'],
					['อึ\n/ɯ/', 'I'], ['อือ\n/ɯː/', 'II'], ['อุ\n/u/', 'U'], ['อู\n/uː/', 'UU'],
					['เอะ\n/e/', 'e'], ['เอ\n/eː/', 'ee'], ['แอะ\n/ɛ/', 'a'], ['แอ\n/ɛː/', 'aa'],
					['โอะ\n/o/', 'o'], ['โอ\n/oː/', 'oo'], ['เอาะ\n/ɔ/', 'O'], ['ออ\n/ɔː/', 'OO'],
					['เออะ\n/ɤ/', 'E'], ['เออ\n/ɤː/', 'EE'],
					['เอียะ\n/ia/', 'iA'], ['เอีย\n/iːa/', 'iiA'],
					['เอือะ\n/ɯa/', 'IA'], ['เอือ\n/ɯːa/', 'IIA'],
					['อัวะ\n/ua/', 'UA'], ['อัว\n/uːa/', 'UUA'],
				],
			},
			{
				title: 'Tones',
				sourceLabel: 'Tone',
				items: [
					['mid', '', true], ['high', '1', true], ['rising', '2', true], ['low', '3', true], ['falling', '4', true],
				],
			},
		],
		sample: 'mA1nU1s TA1xlAA2y gEE3z mAA mii qi3ssA3rA3 la1 sA3mEE2pAA4k gAn nAy gii3ADDi3sA3g la1 si3TTi1 . DAA3x mii hee3Dpo2l la1 mA1nooTAm , la1 kUUAr bA3Di3vA3D DOO3 gAn zUU4Ay jee3DDA3nAArom haa3x pA1rAAzOOrpAA4p .',
		original: 'มนุษย์ทั้งหลายเกิดมามีอิสระและเสมอภาคกันในเกียรติศักดิ์และสิทธิ ต่างมีเหตุผลและมโนธรรม และควรปฏิบัติต่อกันด้วยเจตนารมณ์แห่งภราดรภาพ',
	},
	{
		code: 'bo',
		name: 'Tibetan',
		notes: [
			'This transcription stays close to Tibetan spelling while dropping silent letters that no longer affect pronunciation in Standard (Lhasa) Tibetan.',
			'<strong>Tones:</strong> No vowel tone marks are used. Consonants with a bottom stem or an underdot <uni>3</uni> are high; all others are low. The onset’s first consonant sets high vs. low tone, and a high coda gives a falling tone (open syllables and low codas stay level or rising).',
			'<strong>Onsets:</strong> Silent prefixes and superscripts are dropped. Vowel-initial syllables start with <uni>q</uni> or <uni>q3</uni>, except <uni>q</uni> is omitted when an <code>འ</code>-initial syllable attaches without a tsheg (e.g., <code>ངའི</code> → <uni>xAi</uni> “my”, <code>དེའང</code> → <uni>dqeAx</uni> “also”). After stops and affricates, <uni>q</uni> marks aspiration (<code>བོད</code> → <uni>bqOt</uni> “Tibet”). High/low consonant spelling and aspiration stay invariant inside words and particles. Irregular spellings follow pronunciation: <code>ཟླ</code> → <uni>d</uni>, lenited non-initial <code>བ</code> → <uni>w</uni> (<code>ཟླ་བ</code> → <uni>dAwA</uni> “moon”), and <code>དབ</code>/<code>དབྱ</code>/<code>དབྲ</code> → <uni>w3</uni>/<uni>y3</uni>/<uni>r3</uni>.',
			'<strong>Medials:</strong> Subjoined <code>ཡ</code> stays <uni>y</uni> after velars (<uni>ky</uni>/<uni>kqy</uni>/<uni>gy</uni>/<uni>gqy</uni> /c, cʰ/) and labials (<uni>py</uni>/<uni>pqy</uni>/<uni>by</uni>/<uni>bqy</uni> /tɕ, tɕʰ/; <uni>my</uni>/<uni>m3y</uni> /ɲ/). Subjoined <code>ར</code> stays <uni>r</uni> on stops (<uni>kr</uni>/<uni>kqr</uni>/<uni>gr</uni>/<uni>gqr</uni>, and likewise <uni>tr</uni>, <uni>pr</uni>, for /ʈ, ʈʰ/) and in <code>ཧྲ</code> → <uni>hr</uni> (/ʂ/), dropping where silent (e.g., <code>སྲ</code> → <uni>s</uni>, <code>སྨྲ</code> → <uni>m3</uni>). <code>ལྷ</code> (/ɬ/) is flipped to <uni>hl</uni> so the high consonant comes first. Silent subjoined <code>ཝ</code> is dropped (e.g., <code>ཚྭ</code> → <uni>TqA</uni> “salt”).',
			'<strong>Codas:</strong> Stops are written as high <uni>k</uni>, <uni>t</uni>, <uni>p</uni> (dropping silent post-suffix <code>ས</code>); <code>ས</code> is high <uni>s</uni>; nasals and liquids are low <uni>x</uni>, <uni>n</uni>, <uni>m</uni>, <uni>r</uni>, <uni>l</uni>; and silent final <code>འ</code> is dropped (<code>དགའ</code> → <uni>gA</uni>). Add <uni>3</uni> when a post-suffix gives a falling tone: <code>-ངས</code> → <uni>x3</uni>, <code>-མས</code> → <uni>m3</uni>, and dropped historical <code>-ད</code> on final <uni>n</uni>/<uni>r</uni>/<uni>l</uni> (e.g., <code>ཕྱིན</code> → <uni>pqyin3</uni> “went”, from <code>ཕྱིནད</code>). Final <uni>t</uni>, <uni>n</uni>/<uni>n3</uni>, <uni>l</uni>/<uni>l3</uni>, <uni>s</uni>, and attached <code>འི</code> (<uni>i</uni>) front <uni>A</uni>, <uni>O</uni>, <uni>U</uni> to /ɛ, ø, y/.',
			'<strong>Syllable boundaries:</strong> Insert an unspaced <uni>,</uni> before a multi-consonant onset (including aspirates with <uni>q</uni>) after a vowel (<code>བདེ་སྐྱིད</code> → <uni>de,kyit</uni> “happiness”; contrast <code>སོག་ཡུལ</code> → <uni>sOkyUl</uni> “Mongolia”). When a silent consonant surfaces inside a compound, write the spoken coda on the preceding syllable, replacing any existing one (<code>སྐུ་འབུམ</code> → <uni>kUmbUm</uni> “Kumbum”, <code>བཅུ་གསུམ</code> → <uni>cUksUm</uni> “thirteen”, <code>བོད་ལྗོངས</code> → <uni>bqOnjOx3</uni> “Tibet”). Vowel height harmony is ignored.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Tibetan / IPA',
				items: [
					['ཀ\nhigh /k/', 'k'], ['ཁ\nhigh /kʰ/', 'kq'], ['ག\nlow /kʰ/', 'gq'], ['སྒ, དག…\nlow /k/', 'g'], ['ང\nlow /ŋ/', 'x'], ['སྔ…\nhigh /ŋ/', 'x3'],
					['ཅ\nhigh /tɕ/', 'c'], ['ཆ\nhigh /tɕʰ/', 'cq'], ['ཇ\nlow /tɕʰ/', 'jq'], ['རྗ, མཇ…\nlow /tɕ/', 'j'], ['ཉ\nlow /ɲ/', 'N'], ['སྙ…\nhigh /ɲ/', 'N3'],
					['ཏ\nhigh /t/', 't'], ['ཐ\nhigh /tʰ/', 'tq'], ['ད\nlow /tʰ/', 'dq'], ['བད, རྡ…\nlow /t/', 'd'], ['ན\nlow /n/', 'n'], ['སྣ…\nhigh /n/', 'n3'],
					['པ\nhigh /p/', 'p'], ['ཕ\nhigh /pʰ/', 'pq'], ['བ\nlow /pʰ/', 'bq'], ['སྦ, འབ…\nlow /p/', 'b'], ['མ\nlow /m/', 'm'], ['སྨ…\nhigh /m/', 'm3'],
					['ཙ\nhigh /ts/', 'T'], ['ཚ\nhigh /tsʰ/', 'Tq'], ['ཛ\nlow /tsʰ/', 'Dq'], ['འཛ, རྫ…\nlow /ts/', 'D'], ['ཝ\nlow /w/', 'w'], ['དབ-\nhigh /w/', 'w3'],
					['ཞ\nlow /ɕ/', 'Z'], ['ཟ\nlow /s/', 'z'], ['འ\nlow /ʔ/', 'q'], ['ཡ\nlow /j/', 'y'], ['གཡ, དབྱ\nhigh /j/', 'y3'],
					['ར\nlow /ɹ/', 'r'], ['དབྲ\nhigh /ɹ/', 'r3'], ['ལ\nlow /l/', 'l'], ['བླ…\nhigh /l/', 'l3'], ['ཤ\nhigh /ɕ/', 'S'], ['ས\nhigh /s/', 's'],
					['ཧ\nhigh /h/', 'h'], ['ཨ\nhigh /ʔ/', 'q3'],
				],
			},
			{
				title: 'Vowels (shown on ཀ)',
				sourceLabel: 'Tibetan / IPA',
				items: [
					['ཀ\n/a, ɛ/', 'A'], ['ཀི\n/i/', 'i'], ['ཀུ\n/u, y/', 'U'], ['ཀེ\n/e/', 'e'], ['ཀོ\n/o, ø/', 'O'],
				],
			},
		],
		sample: 'grOwA mii rikgyUt yOx3 lA kyes TAm Nit nAs cqe,tqOx3 dqAx , tqOptqAx gqi rAxw3Ax drAN3Am dqU yOt lA , kqOxTqOr rAxbqyUx gqi l3OTAl dqAx sAmTqUl zAxpO dOnpAi qOsbqAp kyAx yOt . dqeZin pqAnTqUn cik gqis cik lA bqUpUn gqyi dUSes DinpAi bqyA,pyOt kyAx lAklen tAr gOspA yin .',
		original: 'འགྲོ་བ་མིའི་རིགས་རྒྱུད་ཡོངས་ལ་སྐྱེས་ཙམ་ཉིད་ནས་ཆེ་མཐོངས་དང༌། ཐོབ་ཐང་གི་རང་དབང་འདྲ་མཉམ་དུ་ཡོད་ལ། ཁོང་ཚོར་རང་བྱུང་གི་བློ་རྩལ་དང་བསམ་ཚུལ་བཟང་པོ་འདོན་པའི་འོས་བབས་ཀྱང་ཡོད། དེ་བཞིན་ཕན་ཚུན་གཅིག་གིས་གཅིག་ལ་བུ་སྤུན་གྱི་འདུ་ཤེས་འཛིན་པའི་བྱ་སྤྱོད་ཀྱང་ལག་ལེན་བསྟར་དགོས་པ་ཡིན༎',
	},
	{
		code: 'to',
		name: 'Tongan',
		notes: [
			'True vowel-initial words stay bare without <uni>q</uni> (e.g., <code>e</code> → <uni>e</uni> vs. <code>ʻo</code> → <uni>qO</uni>). Adjacent vowels stay separate letters (e.g., <code>tatau</code> → <uni>tAtAU</uni>, <code>ngaahi</code> → <uni>xAAhi</uni>), and <uni>2</uni> and <uni>3</uni> stack on long stressed vowels (e.g., <code>falé</code> → <uni>fAle3</uni>, <code>pṓ</code> → <uni>pO23</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Tongan',
				items: [
					['f', 'f'], ['h', 'h'], ['k', 'k'], ['l', 'l'],
					['m', 'm'], ['n', 'n'], ['ng', 'x'], ['p', 'p'],
					['s', 's'], ['t', 't'], ['v', 'v'], ['ʻ', 'q'],
				],
			},
			{
				title: 'Vowels & diacritics',
				sourceLabel: 'Tongan',
				items: [
					['a', 'A'], ['e', 'e'], ['i', 'i'], ['o', 'O'], ['u', 'U'],
					['long (toloi)\nā, ē, ī, ō, ū', '2', true],
					['fakamamafa\ná, é, í, ó, ú', '3', true],
				],
			},
		],
		sample: 'kO e kOtOA qO hAqA tAxAtA qOkU fA2nAUqi mAi qOkU tAUqAtA2inA peA tAtAU qi he xeiA mO e xAAhi tOtOnU . nAqe fAkAnA2UnAUqi kinAUtOlU qAki qA e qAtAmAi mO e kOnise2nisi peA qOkU tOtOnU ke nAU feOhi qi he lAUmA2lie qO e nOfO fAkAtAUtehinA .',
		original: 'Ko e kotoa ʻo haʻa tangata ʻoku fānauʻi mai ʻoku tauʻatāina pea tatau ʻi he ngeia mo e ngaahi totonu. Naʻe fakanāunauʻi kinautolu ʻaki ʻa e ʻatamai mo e konisēnisi pea ʻoku totonu ke nau feohi ʻi he laumālie ʻo e nofo fakatautehina.',
	},
	{
		code: 'tr',
		name: 'Turkish',
		notes: [
			'Turkish’s eight vowels map neatly onto Uniscript’s four front/back vowel pairs, so <code>e</code> is written as <uni>a</uni> (the front counterpart of <uni>A</uni>).',
			'Long <code>a</code>, <code>i</code>, and <code>u</code> may optionally be marked with <uni>2</uni> (e.g., <code>târih</code> → <uni>tA2rih</uni>, <code>resmî</code> → <uni>rasmi2</uni>, <code>sûret</code> → <uni>sU2rat</uni>). When <code>g</code>, <code>k</code>, or <code>l</code> is palatalized in a back-vowel environment, it is marked with a dot diacritic; for example, <code>rüzgâr</code> → <uni>ruzg3A2r</uni>, <code>kâr</code> → <uni>k1Ar</uni>, and <code>rol</code> → <uni>rOl3</uni>.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Turkish',
				items: [
					['b', 'b'], ['c', 'j'], ['ç', 'c'], ['d', 'd'], ['f', 'f'],
					['g', 'g'], ['ğ', 'G'], ['h', 'h'], ['j', 'Z'], ['k', 'k'],
					['l', 'l'], ['m', 'm'], ['n', 'n'], ['p', 'p'], ['r', 'r'],
					['s', 's'], ['ş', 'S'], ['t', 't'], ['v', 'v'], ['y', 'y'], ['z', 'z'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Turkish',
				items: [
					['a', 'A'], ['e', 'a'], ['ı', 'I'], ['i', 'i'],
					['o', 'O'], ['ö', 'o'], ['u', 'U'], ['ü', 'u'],
				],
			},
		],
		sample: 'butun insAnlAr hur , hAysiyat va hAklAr bAkImIndAn aSit dOGArlAr . AkIl va vijdAnA sAhiptirlar va birbirlarina kArSI kArdaSlik zihniyati ila hArakat atmalidirlar .',
		original: 'Bütün insanlar hür, haysiyet ve haklar bakımından eşit doğarlar. Akıl ve vicdana sahiptirler ve birbirlerine karşı kardeşlik zihniyeti ile hareket etmelidirler.',
	},
	{
		code: 'vi',
		name: 'Vietnamese',
		notes: [
			'This transcription preserves standard Quốc ngữ distinctions (<code>tr</code>/<code>ch</code>, <code>s</code>/<code>x</code>, <code>r</code>/<code>d</code>/<code>gi</code>), merging <code>c, k, q</code> → <uni>k</uni>, <code>g, gh</code> → <uni>G</uni>, and <code>ng, ngh</code> → <uni>x</uni>. Both medial and final <code>o</code> and <code>u</code> (/w/) are written as <uni>w</uni>, and final <code>i</code> and <code>y</code> (/j/) are written as <uni>y</uni> (e.g., <code>qu</code> → <uni>kw</uni>, <code>hóa</code> → <uni>hwA1</uni>).',
			'Short <code>ă</code> and <code>â</code> are written as <uni>A</uni> and <uni>E</uni>, and occur only in closed syllables (including those ending in a glide <uni>w</uni> or <uni>y</uni>). To distinguish them while keeping diacritics free for the six tones, long <code>a</code> and <code>ơ</code> are doubled (<uni>AA</uni> and <uni>EE</uni>) in closed syllables (e.g., <code>ban</code> → <uni>bAAn</uni>, <code>với</code> → <uni>vEE1y</uni>; <code>au</code>/<code>ao</code> → <uni>Aw</uni>/<uni>AAw</uni>, <code>ay</code>/<code>ai</code> → <uni>Ay</uni>/<uni>AAy</uni>), and stay single (<uni>A</uni> and <uni>E</uni>) in open syllables (e.g., <code>ra</code> → <uni>rA</uni>, <code>mơ</code> → <uni>mE</uni>). Before <code>nh</code> and <code>ch</code>, <code>a</code> is written as <uni>a</uni> rather than <uni>AA</uni> (<code>anh</code> → <uni>aN</uni>, <code>ach</code> → <uni>ac</uni>). The level ngang tone is left unmarked, and the other tones are placed on the main (or second) vowel.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Vietnamese / IPA',
				items: [
					['b\n/ɓ/', 'b'], ['c, k, q\n/k/', 'k'], ['ch\n/tɕ/', 'c'], ['d\n/z/', 'z'],
					['đ\n/ɗ/', 'd'], ['g, gh\n/ɣ/', 'G'], ['gi\n/z/', 'Z'], ['h\n/h/', 'h'],
					['kh\n/x/', 'K'], ['l\n/l/', 'l'], ['m\n/m/', 'm'], ['n\n/n/', 'n'],
					['ng, ngh\n/ŋ/', 'x'], ['nh\n/ɲ/', 'N'], ['p\n/p/', 'p'], ['ph\n/f/', 'f'],
					['r\n/ʐ/', 'r'], ['s\n/ʂ/', 'S'], ['t\n/t/', 't'], ['th\n/tʰ/', 'tq'],
					['tr\n/ʈ/', 'T'], ['v\n/v/', 'v'], ['x\n/s/', 's'],
					['o, u\n/w/', 'w'], ['i, y\n/j/', 'y'],
				],
			},
			{
				title: 'Vowels & diphthongs',
				sourceLabel: 'Vietnamese / IPA',
				items: [
					['a (closed)\n/aː/', 'AA'], ['a (open) /aː/,\nă /a/', 'A'], ['â /ə/,\nơ (open) /əː/', 'E'], ['e /ɛ/,\na (-anh, -ach)', 'a'],
					['ê\n/e/', 'e'], ['i, y\n/i/', 'i'], ['o\n/ɔ/', 'O'], ['ô\n/o/', 'o'],
					['ơ (closed)\n/əː/', 'EE'], ['u\n/u/', 'U'], ['ư\n/ɯ/', 'I'],
					['ia, iê,\nya, yê\n/iə/', 'ie'], ['ua, uô\n/uə/', 'Uo'], ['ưa, ươ\n/ɯə/', 'IE'],
				],
			},
			{
				title: 'Tones',
				sourceLabel: 'Tone',
				items: [
					['a\n(ngang)', '', true], ['á\n(sắc)', '1', true], ['à\n(huyền)', '4', true],
					['ả\n(hỏi)', '2', true], ['ã\n(ngã)', '23', true], ['ạ\n(nặng)', '3', true],
				],
			},
		],
		sample: 'tE1t kA2 mO3y xIE4y SiN rA de4w dIE3k tI3 zO vA4 bi4N dA2x ve4 NEn fE2m vA4 kwie4n . mO3y kOn xIE4y de4w dIE3k tAA3w hwA1 bAAn cO li1 Ti1 vA4 lIEx tEm vA4 kE4n fAA2y do1y sI2 vEE1y NAw TOx ti4N bA4x hI23w .',
		original: 'Tất cả mọi người sinh ra đều được tự do và bình đẳng về nhân phẩm và quyền. Mọi con người đều được tạo hóa ban cho lý trí và lương tâm và cần phải đối xử với nhau trong tình bằng hữu.',
	},
	{
		code: 'cy',
		name: 'Welsh',
		notes: [
			'The letters <code>r</code> and <code>rh</code> are written as <uni>Z</uni> and <uni>S</uni> (forming a voiced/unvoiced pair), leaving <uni>r</uni> for <code>ll</code>. The letter <code>y</code> is always written as <uni>E</uni> whether pronounced /ɨ/ or /ə/ (e.g., <code>byd</code> → <uni>bEd</uni>, <code>mynydd</code> → <uni>mEnED</uni>, <code>yn</code> → <uni>En</uni>).',
			'Long vowels are marked with <uni>2</uni> only when written with a circumflex in Welsh spelling (e.g., <code>â</code> → <uni>A2</uni>), and apostrophes are written as an unspaced <uni>,</uni> (e.g., <code>â\'i</code> → <uni>A2,i</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Welsh',
				items: [
					['b', 'b'], ['c', 'k'], ['ch', 'K'], ['d', 'd'], ['dd', 'D'],
					['f', 'v'], ['ff, ph', 'f'], ['g', 'g'], ['ng', 'x'], ['h', 'h'],
					['l', 'l'], ['ll', 'r'], ['m', 'm'], ['n', 'n'], ['p', 'p'],
					['r', 'Z'], ['rh', 'S'], ['s', 's'], ['t', 't'], ['th', 'T'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Welsh',
				items: [
					['a', 'A'], ['e', 'e'], ['i', 'i'], ['o', 'O'],
					['u', 'I'], ['w', 'U'], ['y', 'E'], ['circumflex\n(long)', '2', true],
				],
			},
		],
		sample: 'geniZ pAUb En SED Ak En gEdZAD A2,i gilED meUn IZDAs A hAUliAI . ve,I kEnEsgAeDiZ A2 SesUm A KEdUEbOd , A dElAi pAUb EmDUEn E nAir At E rAr meUn EsbZEd kEmOdlOn .',
		original: "Genir pawb yn rhydd ac yn gydradd â'i gilydd mewn urddas a hawliau. Fe'u cynysgaeddir â rheswm a chydwybod, a dylai pawb ymddwyn y naill at y llall mewn ysbryd cymodlon.",
	},
	{
		code: 'yo',
		name: 'Yoruba',
		notes: [
			'<strong>Consonants:</strong> <code>p</code> is written as <uni>pk</uni> so <uni>pk</uni> and <uni>gb</uni> are 180° rotations of each other (e.g., <code>púpọ̀</code> → <uni>pkU1pkO3</uni>, <code>gbogbo</code> → <uni>gbogbo</uni>). Both <code>l</code> and onset <code>n</code> are written as <uni>l</uni>, read [n] before a nasal vowel and [l] before an oral vowel (e.g., <code>nílé</code> → <uni>li14le1</uni> vs. <code>lóko</code> → <uni>lo1ko</uni>). Syllabic nasals are always written as <uni>x</uni> (whether spelled <code>n</code> or <code>m</code>) and carry tone directly (e.g., <code>ńlá</code> → <uni>x1lA1</uni>, <code>ǹkan</code> → <uni>x3kA4</uni>, <code>bọ́m̀bù</code> → <uni>bO1x3bU3</uni>).',
			'<strong>Vowel harmony:</strong> Mid vowels follow ATR harmony using 180° rotation pairs: +ATR <code>e</code>/<code>o</code> take front signs (<uni>e</uni>/<uni>o</uni>) and −ATR <code>ẹ</code>/<code>ọ</code> take back signs (<uni>E</uni>/<uni>O</uni>), alongside −ATR <code>a</code> (<uni>A</uni>) and unpaired high <code>i</code>/<code>u</code> (<uni>i</uni>/<uni>U</uni>; e.g., <code>ẹ̀tọ́</code> → <uni>E3tO1</uni> vs. <code>ètò</code> → <uni>e3to3</uni>).',
			'<strong>Nasal vowels:</strong> Nasal vowels take <uni>4</uni> (including after <uni>l</uni>, e.g., <code>ni</code> → <uni>li4</uni>, <code>ná</code> → <uni>lA14</uni>; vowels after <uni>m</uni> stay unmarked, e.g., <code>ọmọ</code> → <uni>OmO</uni>). On a low nasal vowel, the nasal macron moves to the top as <uni>2</uni> above low tone <uni>3</uni>, giving <uni>23</uni> (e.g., <code>ẹ̀bùn</code> → <uni>E3bU23</uni>, <code>ènìyàn</code> → <uni>e3li23yA23</uni>). Long vowels are doubled so each mora carries its own tone and nasality, with no hyphen needed for long nasal vowels (e.g., <code>máa</code> → <uni>mA1A</uni>, <code>márùn-ún</code> → <uni>mA1rU23U14</uni>, <code>náà</code> → <uni>lA14A23</uni>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Yoruba / IPA',
				items: [
					['b\n/b/', 'b'], ['d\n/d/', 'd'], ['f\n/f/', 'f'], ['g\n/ɡ/', 'g'],
					['gb\n/ɡ͡b/', 'gb'], ['h\n/h/', 'h'], ['j\n/dʒ/', 'j'], ['k\n/k/', 'k'],
					['l, n\n[l, n]', 'l'], ['m\n/m/', 'm'], ['p\n/k͡p/', 'pk'],
					['r\n/ɾ/', 'r'], ['s\n/s/', 's'], ['ṣ\n/ʃ/', 'S'], ['t\n/t/', 't'],
					['w\n/w/', 'w'], ['y\n/j/', 'y'], ['n, m\n(syllabic)', 'x'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Yoruba',
				items: [
					['a', 'A'], ['e', 'e'], ['ẹ', 'E'], ['i', 'i'],
					['o', 'o'], ['ọ', 'O'], ['u', 'U'],
				],
			},
			{
				title: 'Tones & nasalization',
				sourceLabel: 'Tone',
				items: [
					['high\ná', '1', true], ['mid\na', '', true], ['low\nà', '3', true],
					['high nasal\nán', '14', true], ['mid nasal\nan', '4', true], ['low nasal\nàn', '23', true],
				],
			},
		],
		sample: 'gbogbo e3li23yA23 li4 A bi1 li14 o3mi3li4rA , iyi3 A3ti E3tO1 kO3O3kA4 si3 dO1gbA . wO14 li14 E3bU23 ti lA3A1kA3ye3 A3ti ti E3ri1-OkA23 , o1 si3 yE ki1 wO4 o1 mA1A hU3wA3 si1 ArA wO4 gE1gE1 bi1 OmO i3yA1 .',
		original: 'Gbogbo ènìyàn ni a bí ní òmìnira; iyì àti ẹ̀tọ́ kọ̀ọ̀kan sì dọ́gba. Wọ́n ní ẹ̀bùn ti làákàyè àti ti ẹ̀rí-ọkàn, ó sì yẹ kí wọn ó máa hùwà sí ara wọn gẹ́gẹ́ bí ọmọ ìyá.',
	},
];

const SAMPLE_ENTRIES = SAMPLE_LANGUAGES.flatMap(function (lang) {
	return lang.samples
		? lang.samples.map(function (s) { return { code: s.code, name: s.name, section: lang.code, sample: s.sample }; })
		: [{ code: lang.code, name: lang.name, section: lang.code, sample: lang.sample }];
}).sort(function (a, b) {
	return a.name.localeCompare(b.name);
});

const SAMPLE_TEXTS = Object.fromEntries(
	SAMPLE_ENTRIES.map(function (entry) {
		return [entry.code, entry.sample];
	})
);
