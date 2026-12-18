// Single source of truth for the Uniscript sample language list, UDHR Article 1
// texts, and per-language correspondence tables (shared by index.html and
// examples.html).
//
// Each table item is [sourceLabel, uniscriptKey] or [sourceLabel, uniscriptKey, true]
// when rendering a standalone diacritic over a placeholder circle.
const SAMPLE_LANGUAGES = [
	{
		code: 'ar',
		name: 'Arabic',
		dir: 'rtl',
		notes: [
			'Pharyngeal and pharyngealized consonants are marked with a dot (<code>1</code> or <code>3</code>).',
			'<code>ق</code> (/q/) is written <code>k</code>, and <code>ك</code> (/k/) is written <code>c</code>. Long vowels are marked with <code>2</code>. The letter <code>q</code> is used only for hamzat al-qaṭʿ (<code>أ</code>, <code>إ</code>, <code>ء</code>), not hamzat al-waṣl (e.g., <code>alcara2mati</code>, <code>walK1UkU2k</code>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Arabic',
				items: [
					['ا / ء', 'q'], ['ب', 'b'], ['ت', 't'], ['ث', 'T'], ['ج', 'j'],
					['ح', 'K1'], ['خ', 'K'], ['د', 'd'], ['ذ', 'D'], ['ر', 'r'],
					['ز', 'z'], ['س', 's'], ['ش', 'S'], ['ص', 's1'], ['ض', 'd3'],
					['ط', 't1'], ['ظ', 'D3'], ['ع', 'G3'], ['غ', 'G'], ['ف', 'f'],
					['ق', 'k'], ['ك', 'c'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'],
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
		sample: 'yU2ladU jami2G3U anna2si qaK1ra2ran mUtasa2wi2na fi2 alcara2mati walK1UkU2k . wakad wUhibU2 G3aklan wad3ami2ran waG3alayhim qan yUG3a2mila baG3d3UhUm baG3d3an birU2K1i alqiKa2q .',
		original: 'يولد جميع الناس أحرارًا متساوين في الكرامة والحقوق. وقد وهبوا عقلاً وضميرًا وعليهم أن يعامل بعضهم بعضًا بروح الإخاء.',
	},
	{
		code: 'zh',
		name: 'Chinese',
		notes: [
			'Mandarin phonemic mapping. Every vowel-initial syllable starts with a glottal stop <code>q</code>, including Pinyin <code>y-</code>, <code>w-</code>, and bare vowels (e.g., <code>ér</code> → <code>qE2Z</code>).',
			'The palatals <code>j</code>, <code>q</code>, and <code>x</code> preserve the historical jiānyīn/tuányīn (尖团音) distinction: jiānyīn words follow <code>z, c, s</code> (<code>D, T, s</code>; e.g., 心 → <code>si1n</code>), while tuányīn words follow <code>g, k, h</code> (<code>g, k, K</code>; e.g., 权 → <code>kua2n</code>, 兄 → <code>KiU1x</code>, 系 → <code>Ki4</code>).',
			'The syllabic <code>-i</code>* after <code>z, c, s, zh, ch, sh, r</code> is written <code>I</code>. Tones are marked with <code>1</code>–<code>4</code>, and the neutral tone is left unmarked (<code>mEn</code>, <code>dE</code>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Pinyin',
				items: [
					['b', 'b'], ['p', 'p'], ['m', 'm'], ['f', 'f'],
					['d', 'd'], ['t', 't'], ['n', 'n'], ['l', 'l'],
					['g', 'g'], ['k', 'k'], ['h', 'K'],
					['j\n(tuán)', 'g'], ['q\n(tuán)', 'k'], ['x\n(tuán)', 'K'],
					['zh', 'j'], ['ch', 'c'], ['sh', 'S'], ['r', 'Z'],
					['z', 'D'], ['c', 'T'], ['s', 's'],
					['j\n(jiān)', 'D'], ['q\n(jiān)', 'T'], ['x\n(jiān)', 's'],
					['∅\n(vowel-init.)', 'q'],
				],
			},
			{
				title: 'Vowels, coda & tones',
				sourceLabel: 'Pinyin / Tone',
				items: [
					['a', 'a'], ['o', 'O'], ['e', 'E'], ['i', 'i'], ['u', 'U'], ['ü', 'u'],
					['-i*', 'I'], ['-ng', 'x'],
					['ā', '1', true], ['á', '2', true], ['ǎ', '3', true], ['à', '4', true],
				],
			},
		],
		sample: 'ZE2nZE2n SE1x qE2Z DI4qiU2 , Da4i DU1nqia2n KE2 kua2nli4 Sa4x qi2lu4 pi2xdE3x . ta1mEn fU4qiU3 li3si4x KE2 lia2xsi1n , bi4x qi1x qi3 KiU1xdi4 gUa1nKi4 dE Di1xSE2n KU4sia1x dUi4da4i .',
		original: '人人生而自由，在尊严和权利上一律平等。他们赋有理性和良心，并应以兄弟关系的精神互相对待。',
	},
	{
		code: 'en',
		name: 'English',
		notes: [
			'General American phonemic transcription, shown in IPA because English spelling does not correspond closely to sound. Tense vowels and diphthongs are written with <code>y</code> or <code>w</code> glides (e.g., <code>iy</code>, <code>Uw</code>, <code>ey</code>, <code>ay</code>, <code>aw</code>), and function words use their strong forms (e.g., <code>ey</code>, <code>and</code>, <code>Ar</code>, <code>Ev</code>).',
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
				title: 'Vowels & diphthongs',
				sourceLabel: 'IPA',
				items: [
					['/ɪ, i/', 'i'], ['/ɛ/', 'e'], ['/æ/', 'a'], ['/ə/', 'I'],
					['/ʌ/', 'E'], ['/ʊ/', 'U'], ['/ɔ/', 'O'], ['/ɑ/', 'A'],
					['/iː/', 'iy'], ['/eɪ/', 'ey'], ['/aɪ/', 'ay'], ['/ɔɪ/', 'Oy'],
					['/uː/', 'Uw'], ['/oʊ/', 'Ow'], ['/aʊ/', 'aw'],
				],
			},
		],
		sample: 'Ol hyUwmIn biyixz Ar bOrn friy and iykwIl in digniti and rayts . Dey Ar endawd wiD riyzIn and kAnSIns and SUd akt tUwOrdz wEn InEDIr in ey spirit Ev brEDIrhUd .',
		original: 'All human beings are born free and equal in dignity and rights. They are endowed with reason and conscience and should act towards one another in a spirit of brotherhood.',
	},
	{
		code: 'fr',
		name: 'French',
		notes: [
			'Phonemic transcription with no separate semivowel letters: /j/, /ɥ/, and /w/ are written with <code>i</code>, <code>u</code>, and <code>U</code> (e.g., <code>drUa</code>, <code>dUavt</code>, <code>kO4siA4s</code>). Silent final letters are omitted except in liaison (<code>lez</code>, <code>dUavt</code>, <code>dA4z</code>, <code>o4n</code>).',
			'Lowered (open-mid) vowels are marked with <code>3</code> (e.g., <code>e3</code> for /ɛ/), and nasal vowels are marked with <code>4</code> (without <code>3</code>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'IPA',
				items: [
					['/p/', 'p'], ['/b/', 'b'], ['/t/', 't'], ['/d/', 'd'], ['/k/', 'k'], ['/ɡ/', 'g'],
					['/f/', 'f'], ['/v/', 'v'], ['/s/', 's'], ['/z/', 'z'], ['/ʃ/', 'S'], ['/ʒ/', 'Z'],
					['/m/', 'm'], ['/n/', 'n'], ['/ɲ/', 'N'], ['/l/', 'l'], ['/ʁ/', 'r'],
				],
			},
			{
				title: 'Vowels (oral & nasal)',
				sourceLabel: 'IPA',
				items: [
					['/a/', 'a'], ['/ɑ/', 'A'], ['/e/', 'e'], ['/ɛ/', 'e3'],
					['/ə/', 'E'], ['/i, j/', 'i'], ['/o/', 'O'], ['/ɔ/', 'O3'],
					['/ø/', 'o'], ['/œ/', 'o3'], ['/u, w/', 'U'], ['/y, ɥ/', 'u'],
					['/ɑ̃/', 'A4'], ['/ɛ̃/', 'e4'], ['/ɔ̃/', 'O4'], ['/œ̃/', 'o4'],
				],
			},
		],
		sample: 'tU lez e3tr ume4 ne3s libr e egO A4 diNite e A4 drUa . il sO4 dUe dE re3zO4 e dE kO4siA4s e dUavt aZir lez o4 A4ve3r lez Otr dA4z o4n e3spri dE frate3rnite .',
		original: 'Tous les êtres humains naissent libres et égaux en dignité et en droits. Ils sont doués de raison et de conscience et doivent agir les uns envers les autres dans un esprit de fraternité.',
	},
	{
		code: 'de',
		name: 'German',
		notes: [
			'Long vowels are marked with <code>2</code> regardless of how length is spelled in German (e.g., <code>ie</code>, silent <code>h</code>, or a doubled letter). Unstressed schwa /ə/ (including <code>ver-</code> and <code>-er</code>) is written <code>E</code>.',
			'Both pronunciations of <code>ch</code> (/ç/ and /x/) are written <code>K</code>, syllable-initial <code>sp-</code> and <code>st-</code> are written <code>Sp</code> and <code>St</code>, and final voiced stops follow German spelling rather than final devoicing (<code>zind</code>, <code>Und</code>).',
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
					['w\n/v/', 'v'], ['z\n/ts/', 'T'],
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
					['ei, ai\n/aɪ/', 'Ai'], ['au\n/aʊ/', 'AU'], ['eu, äu\n/ɔʏ/', 'Ou'],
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
			'Based on Modern Greek pronunciation, while keeping historical <code>υ</code>, <code>οι</code>, and <code>υι</code> distinct as <code>u</code> (rather than <code>i</code>). The digraphs <code>αυ</code>, <code>ευ</code>, and <code>ηυ</code> are written <code>aw</code>, <code>ew</code>, and <code>iw</code> regardless of voicing (e.g., <code>ele1wTeru</code>, <code>pne1wma</code>).',
			'Stress (tonos) is marked with <code>1</code>, and doubled consonants are simplified to a single letter (<code>νν</code> → <code>n</code>).',
		],
		tables: [
			{
				title: 'Alphabet',
				sourceLabel: 'Greek',
				items: [
					['α', 'a'], ['β', 'v'], ['γ', 'G'], ['δ', 'D'], ['ε', 'e'],
					['ζ', 'z'], ['η', 'i'], ['θ', 'T'], ['ι', 'i'], ['κ', 'k'],
					['λ', 'l'], ['μ', 'm'], ['ν', 'n'], ['ξ', 'ks'], ['ο', 'O'],
					['π', 'p'], ['ρ', 'r'], ['σ / ς', 's'], ['τ', 't'], ['υ', 'u'],
					['φ', 'f'], ['χ', 'K'], ['ψ', 'ps'], ['ω', 'O'],
				],
			},
			{
				title: 'Vowel digraphs & stress',
				sourceLabel: 'Greek',
				items: [
					['αι', 'e'], ['ει', 'i'], ['οι', 'u'], ['υι', 'u'], ['ου', 'U'],
					['αυ', 'aw'], ['ευ', 'ew'], ['ηυ', 'iw'], ['stress', '1', true],
				],
			},
		],
		sample: 'O1lu u a1nTrOpu GeniU1nte ele1wTeru ke i1su stin aksiOpre1pia ke ta DikeO1mata . i1ne prukisme1nu me lOGiki1 ke suni1Disi , ke Ofi1lUn na sumperife1rOnte metaksu1 tUs me pne1wma aDelfOsu1nis .',
		original: 'Όλοι οι άνθρωποι γεννιούνται ελεύθεροι και ίσοι στην αξιοπρέπεια και τα δικαιώματα. Είναι προικισμένοι με λογική και συνείδηση, και οφείλουν να συμπεριφέρονται μεταξύ τους με πνεύμα αδελφοσύνης.',
	},
	{
		code: 'hi',
		name: 'Hindi',
		notes: [
			'Aspirated consonants are followed by <code>q</code>, and nasalized vowels are followed by <code>x</code>.',
			'Dental stops are written <code>T</code> and <code>D</code>, leaving <code>t</code> and <code>d</code> for retroflex stops. The inherent <code>अ</code> vowel is written <code>A</code> only when pronounced, and omitted when silent (e.g., मामले → <code>mA2mle</code>, समानता → <code>sAmA2nTA2</code>, करना → <code>kArnA2</code>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Devanagari',
				items: [
					['क', 'k'], ['ख', 'kq'], ['ग', 'g'], ['घ', 'gq'], ['ङ', 'x'],
					['च', 'c'], ['छ', 'cq'], ['ज', 'j'], ['झ', 'jq'], ['ञ', 'N'],
					['ट', 't'], ['ठ', 'tq'], ['ड', 'd'], ['ढ', 'dq'], ['ण', 'n1'],
					['त', 'T'], ['थ', 'Tq'], ['द', 'D'], ['ध', 'Dq'], ['न', 'n'],
					['प', 'p'], ['फ', 'pq'], ['ब', 'b'], ['भ', 'bq'], ['म', 'm'],
					['य', 'y'], ['र', 'r'], ['ल', 'l'], ['व', 'w'],
					['श', 'S'], ['ष', 's1'], ['स', 's'], ['ह', 'h'],
				],
			},
			{
				title: 'Flaps & nukta consonants',
				sourceLabel: 'Devanagari',
				items: [
					['ड़', 'd4'], ['ढ़', 'd4q'], ['ख़', 'K'], ['ग़', 'G'], ['ज़', 'z'], ['फ़', 'f'],
				],
			},
			{
				title: 'Vowels & nasalization',
				sourceLabel: 'Devanagari',
				items: [
					['अ', 'A'], ['आ', 'A2'], ['इ', 'i'], ['ई', 'i2'], ['उ', 'U'], ['ऊ', 'U2'],
					['ऋ', 'ri'], ['ए', 'e'], ['ऐ', 'e3'], ['ओ', 'O'], ['औ', 'O3'],
					['ं / ँ', 'x'],
				],
			},
		],
		sample: 'sAbqi2 mAnUs1yOx kO gO3rAw O3r ADqikA2rOx ke mA2mle mex jAnmAjA2T swATAnTrATA2 O3r sAmA2nTA2 prA2pT he3 . Unhex bUDDqi O3r AnTArA2TmA2 ki2 Den prA2pT he3 O3r pArAspAr Unhex bqA2i2cA2re ke bqA2w se bArTA2w kArnA2 cA2hie .',
		original: 'सभी मनुष्यों को गौरव और अधिकारों के मामले में जन्मजात स्वतन्त्रता और समानता प्राप्त है। उन्हें बुद्धि और अन्तरात्मा की देन प्राप्त है और परस्पर उन्हें भाईचारे के भाव से बर्ताव करना चाहिए।',
	},
	{
		code: 'hu',
		name: 'Hungarian',
		notes: [
			'Long vowels are marked with <code>2</code>.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Hungarian',
				items: [
					['b', 'b'], ['c', 'T'], ['cs', 'c'], ['d', 'd'], ['dz', 'D'],
					['dzs', 'j'], ['f', 'f'], ['g', 'g'], ['gy', 'G'], ['h', 'h'],
					['j', 'y'], ['k', 'k'], ['l', 'l'], ['ly', 'y'], ['m', 'm'],
					['n', 'n'], ['ny', 'N'], ['p', 'p'], ['r', 'r'], ['s', 'S'],
					['sz', 's'], ['t', 't'], ['ty', 'K'], ['v', 'v'], ['z', 'z'], ['zs', 'Z'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Hungarian',
				items: [
					['a', 'A'], ['á', 'A2'], ['e', 'e'], ['é', 'e2'], ['i', 'i'],
					['í', 'i2'], ['o', 'O'], ['ó', 'O2'], ['ö', 'o'], ['ő', 'o2'],
					['u', 'U'], ['ú', 'U2'], ['ü', 'u'], ['ű', 'u2'],
				],
			},
		],
		sample: 'minden emberi le2N sAbAdOn suletik e2S eGenlo2 me2ltO2SA2gA e2S yOgA vAn . Az emberek , e2ssel e2S lelkiiSmerettel bi2rvA2n , eGmA2SSAl semben teStve2ri sellemben kell hOG viSelteSSenek .',
		original: 'Minden emberi lény szabadon születik és egyenlő méltósága és joga van. Az emberek, ésszel és lelkiismerettel bírván, egymással szemben testvéri szellemben kell hogy viseltessenek.',
	},
	{
		code: 'id',
		name: 'Indonesian',
		notes: [
			'The glottal stop /ʔ/ is written <code>q</code> wherever it occurs (including before vowel-initial words such as <code>qOrax</code> and <code>qakal</code>, and between vowels as in <code>pErsawdaraqan</code>), while syllable-final <code>k</code> remains <code>k</code> (<code>hak-hak</code>). The suffix <code>-i</code> after <code>a</code> stays <code>ai</code> rather than becoming a diphthong (<code>mEmpUNai</code>, <code>dikarUniai</code>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Indonesian',
				items: [
					['b', 'b'], ['c', 'c'], ['d', 'd'], ['f, v', 'f'], ['g', 'g'],
					['h', 'h'], ['j', 'j'], ['k', 'k'], ['kh', 'K'], ['l', 'l'],
					['m', 'm'], ['n', 'n'], ['ng', 'x'], ['ny', 'N'], ['p', 'p'],
					['r', 'r'], ['s', 's'], ['sy', 'S'], ['t', 't'], ['w', 'w'],
					['y', 'y'], ['z', 'z'], ['ʼ /ʔ/', 'q'],
				],
			},
			{
				title: 'Vowels & diphthongs',
				sourceLabel: 'Indonesian',
				items: [
					['a', 'a'], ['e /e, ɛ/', 'e'], ['e /ə/', 'E'], ['i', 'i'],
					['o', 'O'], ['u', 'U'], ['ai', 'ay'], ['au', 'aw'], ['oi', 'Oy'],
				],
			},
		],
		sample: 'sEmUa qOrax dilahirkan mErdeka dan mEmpUNai martabat dan hak-hak yax sama . mEreka dikarUniai qakal dan hati nUrani dan hEndakNa bErgaUl satU sama lain dalam sEmaxat pErsawdaraqan .',
		original: 'Semua orang dilahirkan merdeka dan mempunyai martabat dan hak-hak yang sama. Mereka dikaruniai akal dan hati nurani dan hendaknya bergaul satu sama lain dalam semangat persaudaraan.',
	},
	{
		code: 'ja',
		name: 'Japanese',
		notes: [
			'Follows Kunrei-shiki/Nihon-shiki romanization, so し, じ, ち, つ, and ふ are written <code>si</code>, <code>zi</code>, <code>ti</code>, <code>tI</code>, and <code>hI</code>.',
			'Long vowels follow kana spelling (e.g., おう → <code>OI</code>, うう → <code>II</code>, えい → <code>ei</code>), the geminate っ is written by doubling the following consonant (<code>mOtte</code>), and the moraic nasal ん is written <code>x</code>. The particles は, を, and へ are written <code>wa</code>, <code>O</code>, and <code>e</code>.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Kana row',
				items: [
					['か k', 'k'], ['が g', 'g'], ['さ s', 's'], ['ざ z', 'z'], ['た t', 't'],
					['だ d', 'd'], ['な n', 'n'], ['は h', 'h'], ['ば b', 'b'], ['ぱ p', 'p'],
					['ま m', 'm'], ['や y', 'y'], ['ら r', 'r'], ['わ w', 'w'], ['ん n', 'x'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Kana',
				items: [
					['あ a', 'a'], ['い i', 'i'], ['う u', 'I'], ['え e', 'e'], ['お o', 'O'],
				],
			},
		],
		sample: 'sIbete nO nixgex wa , Imarenagara ni site ziyII de ari , katI , sOxgex tO kexri tO ni tIite byOIdOI de arI . nixgex wa , risei tO ryOIsix tO O sazIkerarete Ori , tagai ni dOIhOI nO seisix O mOtte kOIdOI sinakereba naranai .',
		original: 'すべての人間は、生まれながらにして自由であり、かつ、尊厳と権利とについて平等である。人間は、理性と良心とを授けられており、互いに同胞の精神をもって行動しなければならない。',
	},
	{
		code: 'ko',
		name: 'Korean',
		notes: [
			'Written directly from Hangul jamo. Silent syllable-initial <code>ㅇ</code> is omitted, while syllable-final <code>ㅇ</code> (/ŋ/) is written <code>x</code>.',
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
		code: 'nv',
		name: 'Navajo',
		notes: [
			'Ejective consonants are followed by <code>q</code>, and vowel-initial words also begin with <code>q</code>. Labialized velars combine with <code>w</code> (e.g., <code>hw</code> → <code>Kw</code>). Both <code>h</code> and <code>x</code> are written <code>K</code> throughout, as they represent a single phoneme (/x/).',
			'Lateral affricates are written as single letters by adding a bar (<code>2</code> or <code>4</code>) to <code>t</code> or <code>d</code>. Long vowels are doubled (<code>aa</code> → <code>AA</code>, <code>į́į́</code> → <code>i14i14</code>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Navajo',
				items: [
					['ʼ', 'q'], ['b', 'b'], ['ch', 'c'], ['chʼ', 'cq'], ['d', 'd'],
					['dl', 'd4'], ['dz', 'D'], ['g', 'g'], ['gh', 'G'], ['h, x', 'K'],
					['j', 'j'], ['k', 'k'], ['kʼ', 'kq'], ['l', 'l'],
					['ł', 'r'], ['m', 'm'], ['n', 'n'], ['s', 's'], ['sh', 'S'],
					['t', 't'], ['tʼ', 'tq'], ['tł', 't2'], ['tłʼ', 't2q'], ['ts', 'T'],
					['tsʼ', 'Tq'], ['w', 'w'], ['y', 'y'], ['z', 'z'], ['zh', 'Z'],
				],
			},
			{
				title: 'Vowels & diacritics',
				sourceLabel: 'Navajo',
				items: [
					['a', 'A'], ['e', 'e'], ['i', 'i'], ['o', 'O'],
					['high\ná, é, í, ó', '1', true], ['nasal\ną, ę, į, ǫ', '4', true], ['high+nasal\ną́, ę́, į́, ǫ́', '14', true],
				],
			},
		],
		sample: 'bi1lAqASd4Aqii tqA1A1 qArTOK yini1kqeKgO bidiZci4K dO1O1 qAKeertqeegO qi1li14i14gO bee bAAKO1ci4q . qei1i1 KA1ni1q dO1O1 KA1ni1TKAkees KwiiKdAAsyAq qei1i1 binAKji14q qAKidini1rnA1KgO qA1li1leekqeKgO kqe1 bee qAKir niid4i14 .',
		original: 'Bílaʼashdlaʼii tʼáá ałtsoh yiníkʼehgo bidizhchįh dóó aheełtʼeego ílį́į́go bee baahóchįʼ. Eíí háníʼ dóó hánítshakees hwiihdaasyaʼ eíí binahjį́ʼ ahidiníłnáhgo álíleekʼehgo kʼé bee ahił niidlį́.',
	},
	{
		code: 'fa',
		name: 'Persian',
		dir: 'rtl',
		notes: [
			'Phonemic transcription based on Iranian Persian (grouping all 32 letters by sound), with short vowels and the ezāfe (<code>-e</code> / <code>-ye</code>) written out.',
			'The word-initial vowel carrier <code>ا</code> is not written as <code>q</code>, and silent <code>ع</code> or <code>ء</code> is omitted (e.g., عقل → <code>aGl</code>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Persian',
				items: [
					['ء، ع', 'q'], ['ب', 'b'], ['پ', 'p'], ['ت، ط', 't'], ['ث، س، ص', 's'],
					['ج', 'j'], ['چ', 'c'], ['ح، ه', 'h'], ['خ', 'K'], ['د', 'd'],
					['ذ، ز، ض، ظ', 'z'], ['ر', 'r'], ['ژ', 'Z'], ['ش', 'S'], ['غ، ق', 'G'],
					['ف', 'f'], ['ک', 'k'], ['گ', 'g'], ['ل', 'l'], ['م', 'm'],
					['ن', 'n'], ['و', 'v'], ['ی', 'y'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Vowel',
				items: [
					['a /æ/', 'a'], ['ā /ɒː/', 'A'], ['e /e/', 'e'], ['i /iː/', 'i'], ['o /o/', 'O'], ['u /uː/', 'U'],
				],
			},
		],
		sample: 'tamAme afrAde baSar AzAd be dOnyA miAyand va az lehAze heysiyat va hOGUG bA ham barAbarand . hame dArAye aGl va vejdAn mibASand va bAyad nesbat be yekdigar bA rUhe barAdari raftAr kOnand .',
		original: 'تمام افراد بشر آزاد به دنیا می‌آیند و از لحاظ حیثیت و حقوق با هم برابرند. همه دارای عقل و وجدان می‌باشند و باید نسبت به یکدیگر با روح برادری رفتار کنند.',
	},
	{
		code: 'pl',
		name: 'Polish',
		notes: [
			'Based on Polish spelling: acute palatal consonants are marked with a dot (<code>ś</code> → <code>s1</code>, <code>ć</code> → <code>T1</code>, <code>ź</code> → <code>z3</code>, <code>dź</code> → <code>D3</code>), <code>rz</code> is written <code>r1</code>, <code>ó</code> is written <code>O2</code>, and nasal vowels are marked with <code>4</code>. Softening <code>i</code> remains written as <code>i</code> (<code>siebie</code>, <code>vOlni</code>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Polish',
				items: [
					['b', 'b'], ['c', 'T'], ['ch, h', 'K'], ['cz', 'c'], ['ć', 'T1'],
					['d', 'd'], ['dz', 'D'], ['dż', 'j'], ['dź', 'D3'], ['f', 'f'],
					['g', 'g'], ['j', 'y'], ['k', 'k'], ['l', 'l'], ['ł', 'w'],
					['m', 'm'], ['n', 'n'], ['ń', 'N'], ['p', 'p'], ['r', 'r'],
					['rz', 'r1'], ['s', 's'], ['sz', 'S'], ['ś', 's1'], ['t', 't'],
					['w', 'v'], ['z', 'z'], ['ż', 'Z'], ['ź', 'z3'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Polish',
				items: [
					['a', 'a'], ['ą', 'O4'], ['e', 'e'], ['ę', 'e4'], ['i', 'i'],
					['o', 'O'], ['ó', 'O2'], ['u', 'U'], ['y', 'I'],
				],
			},
		],
		sample: 'vSIsTI lUDie rODO4 sie4 vOlni i rO2vni v svOyey gOdnOs1Ti i pravaK . sO4 Obdar1eni rOzUmem i sUmieniem i pOvinni pOste4pOvaT1 vObeT siebie v dUKU braterstva .',
		original: 'Wszyscy ludzie rodzą się wolni i równi w swojej godności i prawach. Są obdarzeni rozumem i sumieniem i powinni postępować wobec siebie w duchu braterstwa.',
	},
	{
		code: 'ru',
		name: 'Russian',
		notes: [
			'Front vowels represent the soft (palatalizing) vowels, and back vowels represent the hard vowels. The soft sign <code>ь</code> is written <code>y</code>, and the hard sign <code>ъ</code> is written <code>w</code>.',
		],
		tables: [
			{
				title: 'Consonants & signs',
				sourceLabel: 'Cyrillic',
				items: [
					['б', 'b'], ['в', 'v'], ['г', 'g'], ['д', 'd'], ['ж', 'Z'],
					['з', 'z'], ['й', 'y'], ['к', 'k'], ['л', 'l'], ['м', 'm'],
					['н', 'n'], ['п', 'p'], ['р', 'r'], ['с', 's'], ['т', 't'],
					['ф', 'f'], ['х', 'K'], ['ц', 'T'], ['ч', 'c'], ['ш', 'S'],
					['щ', 'S2'], ['ъ', 'w'], ['ь', 'y'],
				],
			},
			{
				title: 'Vowels (hard / soft)',
				sourceLabel: 'Cyrillic',
				items: [
					['а', 'A'], ['я', 'a'], ['о', 'O'], ['ё', 'o'], ['у', 'U'],
					['ю', 'u'], ['ы', 'I'], ['и', 'i'], ['э', 'E'], ['е', 'e'],
				],
			},
		],
		sample: 'vse ludi rOZdAutsa svObOdnImi i rAvnImi v svOom dOstOinstve i prAvAK . Oni nAdelenI rAzUmOm i sOvestyu i dOlZnI pOstUpAty v OtnOSenii drUg drUgA v dUKe brAtstvA .',
		original: 'Все люди рождаются свободными и равными в своём достоинстве и правах. Они наделены разумом и совестью и должны поступать в отношении друг друга в духе братства.',
	},
	{
		code: 'es',
		name: 'Spanish',
		notes: [
			'Based on Castilian pronunciation, where <code>z</code> and soft <code>c</code> (/θ/) are written <code>T</code>. Silent <code>h</code> is omitted, the conjunction <code>y</code> is written <code>i</code>, and written stress accents are marked with <code>1</code>.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Spanish',
				items: [
					['b, v', 'b'], ['c /k/, qu', 'k'], ['c /θ/, z', 'T'], ['ch', 'c'],
					['d', 'd'], ['f', 'f'], ['g /ɡ/', 'g'], ['j, g /x/', 'K'],
					['l', 'l'], ['ll, y', 'y'], ['m', 'm'], ['n', 'n'],
					['ñ', 'N'], ['p', 'p'], ['r', 'r'], ['rr', 'rr'],
					['s', 's'], ['t', 't'],
				],
			},
			{
				title: 'Vowels & stress',
				sourceLabel: 'Spanish',
				items: [
					['a', 'A'], ['e', 'e'], ['i, y /i/', 'i'], ['o', 'O'], ['u', 'U'], ['stress', '1', true],
				],
			},
		],
		sample: 'tOdOs lOs seres UmAnOs nATen libres e igUAles en dignidAd i derecOs i , dOtAdOs kOmO estA1n de rATO1n i kOnTienTiA , deben kOmpOrtArse frAternAlmente lOs UnOs kOn lOs OtrOs .',
		original: 'Todos los seres humanos nacen libres e iguales en dignidad y derechos y, dotados como están de razón y conciencia, deben comportarse fraternalmente los unos con los otros.',
	},
	{
		code: 'sw',
		name: 'Swahili',
		notes: [
			'Prenasalized consonants (e.g., <code>mb</code>, <code>nd</code>, <code>ng</code>) are written as sequences of nasal + consonant.',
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
		code: 'th',
		name: 'Thai',
		notes: [
			'Thai’s three-way stop series is represented using voiced/unvoiced pairs and fricatives: aspirated /pʰ, tʰ, kʰ/ are written <code>p, T, k</code>, tenuis /p, t, k/ are written <code>b, D, g</code>, and voiced /b, d/ are written <code>v, z</code>. Syllable-final stops neutralize to <code>b</code> (/p/), <code>D</code> (/t/), and <code>g</code> (/k/), and final nasals to <code>m</code>, <code>n</code>, and <code>x</code>.',
			'Long vowels are written doubled, with the tone mark on the second vowel. Mid tone is left unmarked, and <code>1</code>–<code>4</code> mark high, rising, low, and falling tones. Open-syllable Thai vowel forms are shown below (closed syllables use shortened variants such as <code>◌ั</code> and <code>◌็</code>, and short /o/ is unwritten). The sample uses a simplified version of Article 1.',
		],
		tables: [
			{
				title: 'Consonants (initial phonemes)',
				sourceLabel: 'Thai / IPA',
				items: [
					['ก\n/k/', 'g'], ['ข, ค, ฆ\n/kʰ/', 'k'], ['ง\n/ŋ/', 'x'], ['จ\n/tɕ/', 'j'],
					['ฉ, ช, ฌ\n/tɕʰ/', 'c'], ['ซ, ศ, ษ, ส\n/s/', 's'], ['ญ, ย\n/j/', 'y'], ['ฎ, ด\n/d/', 'z'],
					['ฏ, ต\n/t/', 'D'], ['ถ, ท, ธ\nฐ, ฑ, ฒ\n/tʰ/', 'T'], ['ณ, น\n/n/', 'n'], ['บ\n/b/', 'v'],
					['ป\n/p/', 'b'], ['ผ, พ, ภ\n/pʰ/', 'p'], ['ฝ, ฟ\n/f/', 'f'], ['ม\n/m/', 'm'],
					['ร\n/r/', 'r'], ['ล, ฬ\n/l/', 'l'], ['ว\n/w/', 'w'], ['ห, ฮ\n/h/', 'h'], ['อ\n/ʔ/', 'q'],
				],
			},
			{
				title: 'Vowels (short & long)',
				sourceLabel: 'Thai / IPA',
				items: [
					['◌ะ\n/a/', 'A'], ['◌ิ\n/i/', 'i'], ['◌ึ\n/ɯ/', 'I'], ['◌ุ\n/u/', 'U'],
					['เ◌ะ\n/e/', 'e'], ['แ◌ะ\n/ɛ/', 'a'], ['โ◌ะ\n/o/', 'O'], ['เ◌าะ\n/ɔ/', 'o'], ['เ◌อะ\n/ɤ/', 'E'],
					['◌า\n/aː/', 'AA'], ['◌ี\n/iː/', 'ii'], ['◌ือ\n/ɯː/', 'II'], ['◌ู\n/uː/', 'UU'],
					['เ◌\n/eː/', 'ee'], ['แ◌\n/ɛː/', 'aa'], ['โ◌\n/oː/', 'OO'], ['◌อ\n/ɔː/', 'oo'], ['เ◌อ\n/ɤː/', 'EE'],
				],
			},
			{
				title: 'Diphthongs & tones',
				sourceLabel: 'Thai / IPA',
				items: [
					['เ◌ียะ\n/ia/', 'iA'], ['เ◌ีย\n/iːa/', 'iiA'],
					['เ◌ือะ\n/ɯa/', 'IA'], ['เ◌ือ\n/ɯːa/', 'IIA'],
					['◌ัวะ\n/ua/', 'UA'], ['◌ัว\n/uːa/', 'UUA'],
					['high', '1', true], ['rising', '2', true], ['low', '3', true], ['falling', '4', true],
				],
			},
		],
		sample: 'rAw TU1g kOn gEE3D mAA yAA3x qi3DsA3rA3 , rAw TU1g kOn mii kwAAm ki1D la1 kwAAm kA4w jAy ben koo2x rAw qeex , rAw TU1g kOn kUUAn zAA4y rA1b gAAn bA3Di3vA3D nAy TAAx ziiAw gAn .',
		original: 'เราทุกคนเกิดมาอย่างอิสระ เราทุกคนมีความคิดและความเข้าใจเป็นของเราเอง เราทุกคนควรได้รับการปฏิบัติในทางเดียวกัน',
	},
	{
		code: 'tr',
		name: 'Turkish',
		notes: [
			'Turkish’s eight vowels map neatly onto Uniscript’s four front/back vowel pairs, so <code>e</code> is written <code>a</code> (the front counterpart of <code>A</code>).',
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
		code: 'cy',
		name: 'Welsh',
		notes: [
			'<code>r</code> and <code>rh</code> form a <code>Z</code>/<code>S</code> pair, leaving <code>r</code> for <code>ll</code>. The letter <code>y</code> is written <code>I</code> (same as <code>u</code>) when pronounced /ɨ/ (including in <code>wy</code>, e.g., <code>rhydd</code> → <code>SI2D</code>, <code>gilydd</code> → <code>gilID</code>) and <code>E</code> when pronounced /ə/ (e.g., <code>yn</code> → <code>En</code>).',
			'Long vowels are marked with <code>2</code> even when not written with a circumflex in Welsh spelling, and apostrophes are written <code>q</code>.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Welsh',
				items: [
					['b', 'b'], ['c', 'k'], ['ch', 'K'], ['d', 'd'], ['dd', 'D'],
					['f', 'v'], ['ff', 'f'], ['g', 'g'], ['ng', 'x'], ['h', 'h'],
					['l', 'l'], ['ll', 'r'], ['m', 'm'], ['n', 'n'], ['p', 'p'],
					['ph', 'f'], ['r', 'Z'], ['rh', 'S'], ['s', 's'], ['t', 't'], ['th', 'T'],
				],
			},
			{
				title: 'Vowels',
				sourceLabel: 'Welsh',
				items: [
					['a', 'A'], ['e', 'e'], ['i', 'i'], ['o', 'O'],
					['u', 'I'], ['w', 'U'], ['y /ə/', 'E'], ['y /ɨ/', 'I'], ['long', '2', true],
				],
			},
		],
		sample: 'geniZ pAUb En SI2D Ak En gEdZAD A2qi gilID meUn IZDAs A hAUliAI . veqI kEnEsgAeDiZ A2 SesUm A KEdUIbOd , A dElAi pAUb EmDUIn E nAir At E rAr meUn EsbZId kEmOdlOn .',
		original: "Genir pawb yn rhydd ac yn gydradd â'i gilydd mewn urddas a hawliau. Fe'u cynysgaeddir â rheswm a chydwybod, a dylai pawb ymddwyn y naill at y llall mewn ysbryd cymodlon.",
	},
];

const SAMPLE_TEXTS = Object.fromEntries(
	SAMPLE_LANGUAGES.map(function (lang) {
		return [lang.code, lang.sample];
	})
);
