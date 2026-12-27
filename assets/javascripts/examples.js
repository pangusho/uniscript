document.addEventListener('DOMContentLoaded', function () {
	const indexEl = document.getElementById('language-index');
	const containerEl = document.getElementById('examples-container');
	const tableEntries = [];

	function el(tag, className, text) {
		const node = document.createElement(tag);
		if (className) node.className = className;
		if (text !== undefined) node.textContent = text;
		return node;
	}

	function appendNoteText(parent, note) {
		const parts = note.split(/(<code>.*?<\/code>|<uni>.*?<\/uni>|<strong>.*?<\/strong>)/g);
		parts.forEach(function (part) {
			if (part.startsWith('<code>') && part.endsWith('</code>')) {
				parent.appendChild(el('code', 'example-code', part.slice(6, -7)));
			} else if (part.startsWith('<uni>') && part.endsWith('</uni>')) {
				const text = part.slice(5, -6);
				parent.appendChild(buildGlyphSpan(text, /^[1234]+$/.test(text), 'example-uni'));
			} else if (part.startsWith('<strong>') && part.endsWith('</strong>')) {
				parent.appendChild(el('strong', null, part.slice(8, -9)));
			} else if (part) {
				parent.appendChild(document.createTextNode(part));
			}
		});
	}

	function appendMultiline(parent, text) {
		const lines = text.split('\n');
		lines.forEach(function (line, i) {
			if (i > 0) parent.appendChild(document.createElement('br'));
			parent.appendChild(document.createTextNode(line));
		});
	}

	function buildGlyphSpan(key, isDiac, baseClass) {
		const cls = baseClass || 'ex-glyph';
		if (isDiac) {
			const wrap = el('span', 'uniscript ' + cls + ' chart-diac-sample');
			wrap.setAttribute('aria-label', key || 'unmarked');
			const base = el('span', 'chart-diac-base', 'm');
			base.setAttribute('aria-hidden', 'true');
			wrap.appendChild(base);
			const top = key.match(/[12]/);
			if (top) {
				const topEl = el('span', 'chart-diac-mark chart-diac-top', 'm' + top[0]);
				topEl.setAttribute('aria-hidden', 'true');
				wrap.appendChild(topEl);
			}
			const bot = key.match(/[34]/);
			if (bot) {
				const botEl = el('span', 'chart-diac-mark chart-diac-bot');
				botEl.setAttribute('aria-hidden', 'true');
				botEl.appendChild(el('span', 'chart-diac-bot-text', 'm' + bot[0]));
				wrap.appendChild(botEl);
			}
			return wrap;
		}
		const hasRightHook = /[Gh][1234]*$/.test(key);
		return el('span', hasRightHook ? 'uniscript ' + cls + ' ' + cls + '-hook-r' : 'uniscript ' + cls, key);
	}

	function buildMappingTable(sourceLabel, items, rtlSource, sourceLang) {
		const table = el('table', 'ex-map-table');
		const rowSrc = document.createElement('tr');
		const rowUni = document.createElement('tr');
		const rowKey = document.createElement('tr');

		rowSrc.appendChild(el('th', null, sourceLabel));
		rowUni.appendChild(el('th', null, 'Uniscript'));
		rowKey.appendChild(el('th', null, 'Key'));

		items.forEach(function (item) {
			const src = item[0];
			const key = item[1];
			const isDiac = Boolean(item[2]);

			const tdSrc = el('td', 'ex-map-src');
			if (sourceLang) tdSrc.setAttribute('lang', sourceLang);
			if (rtlSource) tdSrc.setAttribute('dir', 'rtl');
			appendMultiline(tdSrc, src);
			rowSrc.appendChild(tdSrc);

			const tdUni = el('td', 'ex-map-uni');
			tdUni.appendChild(buildGlyphSpan(key, isDiac));
			rowUni.appendChild(tdUni);

			rowKey.appendChild(el('td', 'ex-map-key', key || '—'));
		});

		table.appendChild(rowSrc);
		table.appendChild(rowUni);
		table.appendChild(rowKey);
		return table;
	}

	function computeRanges(widths, maxW) {
		const n = widths.length;
		if (n === 0) return [];
		const prefix = new Array(n + 1);
		prefix[0] = 0;
		for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + widths[i];
		if (maxW <= 0 || prefix[n] <= maxW) return [[0, n]];

		let k = 1;
		let rowW = 0;
		for (let i = 0; i < n; i++) {
			if (rowW > 0 && rowW + widths[i] > maxW) {
				k++;
				rowW = widths[i];
			} else {
				rowW += widths[i];
			}
		}
		if (k >= n) {
			const single = [];
			for (let i = 0; i < n; i++) single.push([i, i + 1]);
			return single;
		}

		const dp = Array.from({ length: k + 1 }, function () {
			return new Array(n + 1).fill(Infinity);
		});
		const split = Array.from({ length: k + 1 }, function () {
			return new Array(n + 1).fill(0);
		});
		dp[0][0] = 0;
		for (let r = 1; r <= k; r++) {
			for (let i = r; i <= n; i++) {
				for (let j = r - 1; j < i; j++) {
					const cost = Math.max(dp[r - 1][j], prefix[i] - prefix[j]);
					if (cost <= dp[r][i]) {
						dp[r][i] = cost;
						split[r][i] = j;
					}
				}
			}
		}
		const ranges = [];
		let end = n;
		for (let r = k; r >= 1; r--) {
			const start = split[r][end];
			ranges.push([start, end]);
			end = start;
		}
		ranges.reverse();
		return ranges;
	}

	function renderRanges(entry, ranges) {
		const sig = ranges.map(function (r) { return r[0] + ':' + r[1]; }).join(',');
		if (sig === entry.signature) return;
		entry.signature = sig;
		entry.wrap.textContent = '';
		ranges.forEach(function (r) {
			entry.wrap.appendChild(
				buildMappingTable(entry.tbl.sourceLabel, entry.tbl.items.slice(r[0], r[1]), entry.rtlSource, entry.sourceLang)
			);
		});
	}

	function measureAndLayout(forceFull) {
		if (forceFull) {
			tableEntries.forEach(function (entry) {
				renderRanges(entry, [[0, entry.tbl.items.length]]);
			});
		}
		const plans = tableEntries.map(function (entry) {
			const avail = entry.wrap.clientWidth;
			if (avail === 0) return null;
			if (!entry.colWs || forceFull) {
				const cells = entry.wrap.firstElementChild.firstElementChild.children;
				entry.headerW = cells[0].getBoundingClientRect().width;
				entry.colWs = [];
				for (let i = 1; i < cells.length; i++) {
					entry.colWs.push(cells[i].getBoundingClientRect().width);
				}
			}
			const maxW = avail - entry.headerW - 2;
			return computeRanges(entry.colWs, maxW);
		});
		tableEntries.forEach(function (entry, i) {
			if (plans[i]) renderRanges(entry, plans[i]);
		});
	}

	SAMPLE_ENTRIES.forEach(function (entry) {
		const link = el('a', 'lang-index-link', entry.name);
		link.href = '#' + entry.section;
		indexEl.appendChild(link);
	});

	SAMPLE_LANGUAGES.forEach(function (lang) {
		const section = el('section', 'example-section');
		section.id = lang.code;

		const legend = el('legend', 'example-legend');
		legend.appendChild(el('span', null, lang.name));
		const topLink = el('a', 'example-top-link', 'Top');
		topLink.href = '#top';
		legend.appendChild(topLink);
		section.appendChild(legend);

		if (lang.notes && lang.notes.length > 0) {
			const notesWrap = el('div', 'example-notes');
			lang.notes.forEach(function (note) {
				const p = el('p', 'example-note');
				appendNoteText(p, note);
				notesWrap.appendChild(p);
			});
			section.appendChild(notesWrap);
		}

		lang.tables.forEach(function (tbl) {
			if (tbl.title) {
				section.appendChild(el('h5', 'ex-map-title', tbl.title));
			}
			const wrap = el('div', 'ex-map-wrap');
			const rtlSource = lang.dir === 'rtl' && !tbl.sourceLabel.startsWith('Vowel');
			const sourceLang = (tbl.sourceLabel !== 'IPA' && !tbl.sourceLabel.startsWith('Vowel') && tbl.sourceLabel !== 'Tone')
				? lang.code
				: null;
			const entry = { wrap: wrap, tbl: tbl, rtlSource: rtlSource, sourceLang: sourceLang, headerW: 0, colWs: null, signature: '' };
			renderRanges(entry, [[0, tbl.items.length]]);
			tableEntries.push(entry);
			section.appendChild(wrap);
		});

		const samples = lang.samples || [{ code: lang.code, dir: lang.dir, sample: lang.sample, original: lang.original }];
		samples.forEach(function (s) {
			if (s.name) {
				section.appendChild(el('h5', 'ex-map-title', s.name));
			}
			const sampleTable = el('table', 'doc-examples');

			const trKey = document.createElement('tr');
			trKey.appendChild(el('th', null, 'Key'));
			trKey.appendChild(el('td', 'example-key', s.sample));
			sampleTable.appendChild(trKey);

			const trUni = document.createElement('tr');
			trUni.appendChild(el('th', null, 'Uniscript'));
			const tdUni = document.createElement('td');
			tdUni.appendChild(el('span', 'uniscript doc-example', s.sample));
			trUni.appendChild(tdUni);
			sampleTable.appendChild(trUni);

			const trOrig = document.createElement('tr');
			trOrig.appendChild(el('th', null, 'Original'));
			const tdOrig = el('td', s.dir === 'rtl' ? 'example-orig example-orig-rtl' : 'example-orig', s.original);
			tdOrig.setAttribute('lang', s.code);
			if (s.dir === 'rtl') tdOrig.setAttribute('dir', 'rtl');
			trOrig.appendChild(tdOrig);
			sampleTable.appendChild(trOrig);

			section.appendChild(sampleTable);
		});
		containerEl.appendChild(section);
	});

	let lastWidth = containerEl.clientWidth;
	measureAndLayout(false);

	if (document.fonts && document.fonts.ready) {
		document.fonts.ready.then(function () {
			lastWidth = containerEl.clientWidth;
			measureAndLayout(true);
		});
	}

	let resizeRaf = 0;
	function onResize() {
		if (resizeRaf) return;
		resizeRaf = window.requestAnimationFrame(function () {
			resizeRaf = 0;
			const w = containerEl.clientWidth;
			if (w !== lastWidth) {
				lastWidth = w;
				measureAndLayout(false);
			}
		});
	}
	if (typeof ResizeObserver === 'function') {
		new ResizeObserver(onResize).observe(containerEl);
	} else {
		window.addEventListener('resize', onResize);
	}
});
