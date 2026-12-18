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
			'Pharyngeal and pharyngealized consonants add a dot (<code>1</code> or <code>3</code>).',
			'<code>ق</code> (/q/) maps to <code>k</code>, and <code>ك</code> (/k/) maps to <code>c</code>. Long vowels add <code>2</code>, and vowel-initial hamza is written <code>q</code>.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Arabic',
				items: [
					['ا', 'q'], ['ب', 'b'], ['ت', 't'], ['ث', 'T'], ['ج', 'j'],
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
			'Mandarin phonemic mapping (consonants in Bopomofo order). The alveolo-palatal series (j, q, x) shares <code>D</code>, <code>T</code>, <code>s</code> with the dental series (z, c, s) before <code>i</code> and <code>u</code>.',
			'Tones 1–4 are marked with <code>1</code>–<code>4</code>; the neutral tone is unmarked (<code>mEn</code>, <code>dE</code>). Syllable-initial <code>y-</code> is written <code>qi-</code>.',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Bopomofo / Pinyin',
				items: [
					['ㄅ\nb', 'b'], ['ㄆ\np', 'p'], ['ㄇ\nm', 'm'], ['ㄈ\nf', 'f'],
					['ㄉ\nd', 'd'], ['ㄊ\nt', 't'], ['ㄋ\nn', 'n'], ['ㄌ\nl', 'l'],
					['ㄍ\ng', 'g'], ['ㄎ\nk', 'k'], ['ㄏ\nh', 'K'],
					['ㄐ\nj', 'D'], ['ㄑ\nq', 'T'], ['ㄒ\nx', 's'],
					['ㄓ\nzh', 'j'], ['ㄔ\nch', 'c'], ['ㄕ\nsh', 'S'], ['ㄖ\nr', 'Z'],
					['ㄗ\nz', 'D'], ['ㄘ\nc', 'T'], ['ㄙ\ns', 's'],
				],
			},
			{
				title: 'Vowels, coda & tones',
				sourceLabel: 'Pinyin / Tone',
				items: [
					['a', 'a'], ['e / ə', 'E'], ['i', 'i'], ['u', 'U'], ['ü', 'u'],
					['-i (zì)', 'I'], ['-ng', 'x'],
					['1st', '1', true], ['2nd', '2', true], ['3rd', '3', true], ['4th', '4', true],
				],
			},
		],
		sample: 'ZE2nZE2n SE1x E2Z DI4qiU2 , Da4i DU1nqia2n KE2 Tua2nli4 Sa4x qi2lu4 pi2xdE3x . ta1mEn fU4qiU3 li3si4x KE2 lia2xsi1n , bi4x qi1x qi3 siU1xdi4 gUa1nsi4 dE Di1xSE2n KU4sia1x dUi4da4i .',
		original: '人人生而自由，在尊严和权利上一律平等。他们赋有理性和良心，并应以兄弟关系的精神互相对待。',
	},
	{
		code: 'en',
		name: 'English',
		notes: [
			'General American phonemic transcription. Long vowels and diphthongs are written with <code>y</code> or <code>w</code> glides (e.g., <code>iy</code>, <code>Uw</code>, <code>ey</code>, <code>ay</code>, <code>aw</code>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'English / IPA',
				items: [
					['b\n/b/', 'b'], ['ch\n/tʃ/', 'c'], ['d\n/d/', 'd'], ['f\n/f/', 'f'],
					['g\n/ɡ/', 'g'], ['h\n/h/', 'h'], ['j\n/dʒ/', 'j'], ['k\n/k/', 'k'],
					['l\n/l/', 'l'], ['m\n/m/', 'm'], ['n\n/n/', 'n'], ['ng\n/ŋ/', 'x'],
					['p\n/p/', 'p'], ['r\n/ɹ/', 'r'], ['s\n/s/', 's'], ['sh\n/ʃ/', 'S'],
					['t\n/t/', 't'], ['th\n/θ/', 'T'], ['th\n/ð/', 'D'], ['v\n/v/', 'v'],
					['w\n/w/', 'w'], ['y\n/j/', 'y'], ['z\n/z/', 'z'], ['zh\n/ʒ/', 'Z'],
				],
			},
			{
				title: 'Vowels & diphthongs',
				sourceLabel: 'IPA',
				items: [
					['/æ/', 'a'], ['/ɑ/', 'A'], ['/ɛ/', 'e'], ['/ə/', 'I'],
					['/ɪ, i/', 'i'], ['/ʌ/', 'E'], ['/ɔ/', 'O'], ['/ʊ/', 'U'],
					['/iː/', 'iy'], ['/uː/', 'Uw'], ['/eɪ/', 'ey'], ['/oʊ/', 'Ow'],
					['/aɪ/', 'ay'], ['/aʊ/', 'aw'], ['/ɔɪ/', 'Oy'],
				],
			},
		],
		sample: 'Ol hyUwmIn biyixz Ar bOrn friy and iykwIl in digniti and rayts . Dey Ar endawd wiD riyzIn and kAnSIns and SUd akt tIwOrdz wEn InEDIr in ey spirit Ev brEDIrhUd .',
		original: 'All human beings are born free and equal in dignity and rights. They are endowed with reason and conscience and should act towards one another in a spirit of brotherhood.',
	},
	{
		code: 'fr',
		name: 'French',
		notes: [
			'Phonemic transcription; silent final letters are omitted except in liaison (<code>lez</code>, <code>dUavt</code>, <code>dA4z</code>, <code>o4n</code>). Pre-vocalic <code>/w/</code> is written <code>U</code> (<code>drUa</code>, <code>dUavt</code>), and <code>/j/</code> in <code>kO4siA4s</code> is written <code>i</code>.',
			'<code>3</code> lowers a vowel (<code>e3</code> = /ɛ/), and <code>4</code> marks nasal vowels (without <code>3</code>).',
		],
		tables: [
			{
				title: 'Consonants & glides',
				sourceLabel: 'IPA',
				items: [
					['/b/', 'b'], ['/d/', 'd'], ['/f/', 'f'], ['/ɡ/', 'g'], ['/k/', 'k'],
					['/l/', 'l'], ['/m/', 'm'], ['/n/', 'n'], ['/ɲ/', 'N'], ['/p/', 'p'],
					['/ʁ/', 'r'], ['/s/', 's'], ['/ʃ/', 'S'], ['/t/', 't'], ['/v/', 'v'],
					['/z/', 'z'], ['/ʒ/', 'Z'], ['/j/', 'y'], ['/w/', 'U'], ['/ɥ/', 'u'],
				],
			},
			{
				title: 'Vowels (oral & nasal)',
				sourceLabel: 'IPA',
				items: [
					['/a/', 'a'], ['/ɑ/', 'A'], ['/e/', 'e'], ['/ɛ/', 'e3'],
					['/ə/', 'E'], ['/i/', 'i'], ['/o/', 'O'], ['/ɔ/', 'O3'],
					['/ø/', 'o'], ['/œ/', 'o3'], ['/u/', 'U'], ['/y/', 'u'],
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
			'Long vowels add <code>2</code>; unstressed schwa /ə/ (including <code>ver-</code> and <code>-er</code>) is written <code>E</code>. Both allophones of <code>ch</code> (/ç, x/) map to <code>K</code>, and final voiced stops are kept morphophonemically (<code>zind</code>, <code>Und</code>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'German / IPA',
				items: [
					['b\n/b/', 'b'], ['ch\n/ç, x/', 'K'], ['d\n/d/', 'd'], ['f, v\n/f/', 'f'],
					['g\n/ɡ/', 'g'], ['h\n/h/', 'h'], ['j\n/j/', 'y'], ['k\n/k/', 'k'],
					['l\n/l/', 'l'], ['m\n/m/', 'm'], ['n\n/n/', 'n'], ['ng\n/ŋ/', 'x'],
					['p\n/p/', 'p'], ['pf\n/pf/', 'pf'], ['r\n/ʁ/', 'r'], ['s, ss, ß\n/s/', 's'],
					['s\n/z/', 'z'], ['sch\n/ʃ/', 'S'], ['t\n/t/', 't'], ['tsch\n/tʃ/', 'c'],
					['w\n/v/', 'v'], ['z\n/ts/', 'T'],
				],
			},
			{
				title: 'Vowels & diphthongs',
				sourceLabel: 'German / IPA',
				items: [
					['a\n/a/', 'A'], ['ā\n/aː/', 'A2'], ['e, ä\n/ɛ/', 'e'], ['ē\n/eː/', 'e2'],
					['ǟ\n/ɛː/', 'e23'], ['e\n/ə/', 'E'], ['i\n/ɪ/', 'i'], ['ī\n/iː/', 'i2'],
					['o\n/ɔ/', 'O'], ['ō\n/oː/', 'O2'], ['ö\n/œ/', 'o'], ['ȫ\n/øː/', 'o2'],
					['u\n/ʊ/', 'U'], ['ū\n/uː/', 'U2'], ['ü\n/ʏ/', 'u'], ['ǖ\n/yː/', 'u2'],
					['ei, ai\n/aɪ/', 'Ai'], ['au\n/aʊ/', 'AU'], ['eu, äu\n/ɔʏ/', 'Oi'],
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
			'Phonemic mapping of the Modern Greek alphabet; <code>ευ</code> is always written <code>ev</code> (including before voiceless consonants, as in <code>ele1vTeri</code>).',
			'Stress (tonos) is marked with <code>1</code>, and doubled consonants are simplified (<code>νν</code> → <code>n</code>).',
		],
		tables: [
			{
				title: 'Alphabet',
				sourceLabel: 'Greek',
				items: [
					['α', 'a'], ['β', 'v'], ['γ', 'G'], ['δ', 'D'], ['ε', 'e'],
					['ζ', 'z'], ['η', 'i'], ['θ', 'T'], ['ι', 'i'], ['κ', 'k'],
					['λ', 'l'], ['μ', 'm'], ['ν', 'n'], ['ξ', 'ks'], ['ο', 'O'],
					['π', 'p'], ['ρ', 'r'], ['σ / ς', 's'], ['τ', 't'], ['υ', 'i'],
					['φ', 'f'], ['χ', 'K'], ['ψ', 'ps'], ['ω', 'O'],
				],
			},
			{
				title: 'Digraphs & stress',
				sourceLabel: 'Greek',
				items: [
					['αι', 'e'], ['ει', 'i'], ['οι', 'i'], ['ου', 'U'], ['ευ', 'ev'], ['stress', '1', true],
				],
			},
		],
		sample: 'O1li i a1nTrOpi GeniU1nte ele1vTeri ke i1si stin aksiOpre1pia ke ta DikeO1mata . i1ne prikisme1ni me lOGiki1 ke sini1Disi , ke Ofi1lUn na simperife1rOnte metaksi1 tUs me pne1vma aDelfOsi1nis .',
		original: 'Όλοι οι άνθρωποι γεννιούνται ελεύθεροι και ίσοι στην αξιοπρέπεια και τα δικαιώματα. Είναι προικισμένοι με λογική και συνείδηση, και οφείλουν να συμπεριφέρονται μεταξύ τους με πνεύμα αδελφοσύνης.',
	},
	{
		code: 'hi',
		name: 'Hindi',
		notes: [
			'Aspirated consonants are followed by <code>q</code>, and nasalized vowels are followed by <code>x</code>.',
			'Dental stops map to <code>T</code> and <code>D</code> (leaving <code>t</code> and <code>d</code> for retroflex). Inherent <code>a</code> is retained following Devanagari spelling.',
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
					['ड़', 'r1'], ['ढ़', 'r1q'], ['ख़', 'K'], ['ग़', 'G'], ['ज़', 'z'], ['फ़', 'f'],
				],
			},
			{
				title: 'Vowels & nasalization',
				sourceLabel: 'Devanagari',
				items: [
					['अ', 'A'], ['आ', 'A2'], ['इ', 'i'], ['ई', 'i2'], ['उ', 'U'], ['ऊ', 'U2'],
					['ऋ', 'ri'], ['ए', 'e'], ['ऐ', 'e3'], ['ओ', 'O'], ['औ', 'O3'],
					['ं / ँ', 'x'], ['ः', 'h'],
				],
			},
		],
		sample: 'sAbqi2 mAnUs1yOx kO gO3rAw O3r ADqikA2rOx ke mA2mAle mex jAnmAjA2T swATAnTrATA2 O3r sAmA2nATA2 prA2pT he3 . Unhex bUDDqi O3r AnTArA2TmA2 ki2 Den prA2pT he3 O3r pArAspAr Unhex bqA2i2cA2re ke bqA2w se bArTA2w kArAnA2 cA2hie .',
		original: 'सभी मनुष्यों को गौरव और अधिकारों के मामले में जन्मजात स्वतन्त्रता और समानता प्राप्त है। उन्हें बुद्धि और अन्तरात्मा की देन प्राप्त है और परस्पर उन्हें भाईचारे के भाव से बर्ताव करना चाहिए।',
	},
	{
		code: 'hu',
		name: 'Hungarian',
		notes: [
			'Long vowels add <code>2</code>.',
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
			'Word-initial vowels take a glottal stop <code>q</code> (<code>qOrax</code>, <code>qakal</code>), while syllable-final <code>k</code> remains <code>k</code> (<code>hak-hak</code>). Suffix <code>-i</code> after <code>a</code> stays <code>ai</code> (<code>mEmpUNai</code>, <code>dikarUniai</code>).',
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
					['y', 'y'], ['z', 'z'], ['initial ʼ', 'q'],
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
		sample: 'sEmUa qOrax dilahirkan mErdeka dan mEmpUNai martabat dan hak-hak yax sama . mEreka dikarUniai qakal dan hati nUrani dan hEndakNa bErgaUl satU sama lain dalam sEmaxat pErsawdaraan .',
		original: 'Semua orang dilahirkan merdeka dan mempunyai martabat dan hak-hak yang sama. Mereka dikaruniai akal dan hati nurani dan hendaknya bergaul satu sama lain dalam semangat persaudaraan.',
	},
	{
		code: 'ja',
		name: 'Japanese',
		notes: [
			'Follows Kunrei-shiki/Nihon-shiki romanization, with kana-based long vowels (<code>おう</code> → <code>OI</code>, <code>うう</code> → <code>II</code>), geminate <code>っ</code> written by doubling the consonant (<code>mOtte</code>), and moraic nasal <code>ん</code> → <code>x</code>.',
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
				title: 'Vowels & notable mappings',
				sourceLabel: 'Kana',
				items: [
					['あ a', 'a'], ['い i', 'i'], ['う u', 'I'], ['え e', 'e'], ['お o', 'O'],
					['し', 'si'], ['じ', 'zi'], ['ち', 'ti'], ['つ', 'tI'], ['ふ', 'hI'],
					['おう', 'OI'], ['うう', 'II'], ['は (part.)', 'wa'], ['を (part.)', 'O'], ['へ (part.)', 'e'],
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
			'Direct Hangul jamo mapping. Syllable-initial silent <code>ㅇ</code> is omitted; coda <code>ㅇ</code> (/ŋ/) is written <code>x</code>.',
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
			'Ejective consonants are followed by <code>q</code>, and vowel-initial words also take <code>q</code>. Labialized velars combine with <code>w</code> (e.g., <code>hw</code> → <code>Kw</code>).',
			'Lateral affricates add a line (<code>2</code> or <code>4</code>) to <code>t</code> or <code>d</code> as single phonemes. Long vowels are doubled (<code>aa</code> → <code>AA</code>, <code>į́į́</code> → <code>i14i14</code>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Navajo',
				items: [
					['ʼ', 'q'], ['b', 'b'], ['ch', 'c'], ['chʼ', 'cq'], ['d', 'd'],
					['dl', 'd4'], ['dz', 'D'], ['g', 'g'], ['gh', 'G'], ['h, x\n(onset)', 'K'],
					['h\n(coda)', 'h'], ['j', 'j'], ['k', 'k'], ['kʼ', 'kq'], ['l', 'l'],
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
		sample: 'bi1lAqASd4Aqii tqA1A1 qArTOh yini1kqehgO bidiZci4h dO1O1 qAKeertqeegO qi1li14i14gO bee bAAKO1ci4q . qei1i1 KA1ni1q dO1O1 KA1ni1TKAkees KwiihdAAsyAq qei1i1 binAhji14q qAKidini1rnA1hgO qA1li1leekqehgO kqe1 bee qAKir niid4i14 .',
		original: 'Bílaʼashdlaʼii tʼáá ałtsoh yiníkʼehgo bidizhchįh dóó aheełtʼeego ílį́į́go bee baahóchįʼ. Eíí háníʼ dóó hánítshakees hwiihdaasyaʼ eíí binahjį́ʼ ahidiníłnáhgo álíleekʼehgo kʼé bee ahił niidlį́.',
	},
	{
		code: 'fa',
		name: 'Persian',
		dir: 'rtl',
		notes: [
			'Phonemic transcription (grouped by Iranian Persian sound, covering all 32 letters) including short vowels and the ezāfe (<code>-e</code> / <code>-ye</code>).',
			'Word-initial vowel carrier <code>ا</code> is not written as <code>q</code>, and silent <code>ع</code> / <code>ء</code> (as in عقل → <code>aGl</code>) is omitted.',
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
			'Orthography-based mapping: acute palatal consonants add <code>1</code> (<code>ś</code> → <code>s1</code>, <code>ć</code> → <code>T1</code>, <code>ź</code> → <code>z1</code>, <code>dź</code> → <code>D1</code>), <code>rz</code> is written <code>r1</code>, and nasal vowels add <code>4</code>. Softening <code>i</code> stays written as <code>i</code> (<code>siebie</code>, <code>vOlni</code>).',
		],
		tables: [
			{
				title: 'Consonants',
				sourceLabel: 'Polish',
				items: [
					['b', 'b'], ['c', 'T'], ['ch, h', 'K'], ['cz', 'c'], ['ć', 'T1'],
					['d', 'd'], ['dz', 'D'], ['dż', 'j'], ['dź', 'D1'], ['f', 'f'],
					['g', 'g'], ['j', 'y'], ['k', 'k'], ['l', 'l'], ['ł', 'w'],
					['m', 'm'], ['n', 'n'], ['ń', 'N'], ['p', 'p'], ['r', 'r'],
					['rz', 'r1'], ['s', 's'], ['sz', 'S'], ['ś', 's1'], ['t', 't'],
					['w', 'v'], ['z', 'z'], ['ż', 'Z'], ['ź', 'z1'],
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
			'Front vowel letters represent the "soft" (palatalizing) vowels, and back vowel letters represent the "hard" vowels.',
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
					['щ', 'Sc'], ['ъ', 'q'], ['ь', 'y'],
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
			'Castilian pronunciation (<code>z</code> and soft <code>c</code> → <code>T</code> /θ/). Silent <code>h</code> is omitted, the conjunction <code>y</code> is written <code>i</code>, and orthographic stress marks use <code>1</code>.',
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
			'Distinguishes Thai’s three-way stop series using voiced/unvoiced pairs plus fricatives: aspirated /pʰ, tʰ, kʰ/ → <code>p, T, k</code>, tenuis /p, t, k/ → <code>b, D, g</code>, and voiced /b, d/ → <code>v, z</code>. Syllable-final stops neutralize to <code>b</code> (/p/), <code>D</code> (/t/), and <code>g</code> (/k/); final nasals to <code>m, n, x</code>.',
			'Long vowels are doubled (with the tone mark on the second vowel). Mid tone is unmarked; <code>1</code>–<code>4</code> mark high, rising, low, and falling tones. Uses a simplified version of Article 1.',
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
				title: 'Vowels, diphthongs & tones',
				sourceLabel: 'IPA / Tone',
				items: [
					['/a/', 'A'], ['/ɛ/', 'a'], ['/e/', 'e'], ['/ɤ/', 'E'],
					['/i/', 'i'], ['/ɯ/', 'I'], ['/o/', 'O'], ['/ɔ/', 'o'], ['/u/', 'U'],
					['/ia/', 'iiA'], ['/ɯa/', 'IIA'], ['/ua/', 'UUA'],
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
			'Maps Turkish’s eight vowels to Uniscript’s four front/back pairs, so <code>e</code> is written <code>a</code> (the front counterpart of <code>A</code>).',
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
			'<code>r</code> and <code>rh</code> form a <code>Z</code>/<code>S</code> pair, leaving <code>r</code> for <code>ll</code>. Long (circumflex) vowels add <code>2</code>, and apostrophes are written <code>q</code>.',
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
					['u', 'I'], ['w', 'U'], ['y', 'E'],
				],
			},
		],
		sample: 'geniZ pAUb En SED Ak En gEdZAD A2qi gilED meUn IZDAs A hAUliAI . veqI kEnEsgAeDiZ A2 SesUm A KEdUEbOd , A dElAi pAUb EmDUEn E nAir At E rAr meUn EsbZEd kEmOdlOn .',
		original: "Genir pawb yn rhydd ac yn gydradd â'i gilydd mewn urddas a hawliau. Fe'u cynysgaeddir â rheswm a chydwybod, a dylai pawb ymddwyn y naill at y llall mewn ysbryd cymodlon.",
	},
];

const SAMPLE_TEXTS = Object.fromEntries(
	SAMPLE_LANGUAGES.map(function (lang) {
		return [lang.code, lang.sample];
	})
);
