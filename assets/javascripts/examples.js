document.addEventListener('DOMContentLoaded', function () {
	const MAX_COLS = 17;
	const indexEl = document.getElementById('language-index');
	const containerEl = document.getElementById('examples-container');

	function el(tag, className, text) {
		const node = document.createElement(tag);
		if (className) node.className = className;
		if (text !== undefined) node.textContent = text;
		return node;
	}

	function appendNoteText(parent, note) {
		const parts = note.split(/(<code>.*?<\/code>)/g);
		parts.forEach(function (part) {
			if (part.startsWith('<code>') && part.endsWith('</code>')) {
				parent.appendChild(el('code', 'example-code', part.slice(6, -7)));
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

	function buildGlyphSpan(key, isDiac) {
		if (isDiac) {
			const wrap = el('span', 'uniscript ex-glyph chart-diac-sample');
			const base = el('span', 'chart-diac-base', 'm');
			base.setAttribute('aria-hidden', 'true');
			wrap.appendChild(base);
			wrap.appendChild(el('span', 'chart-diac-mark', key));
			return wrap;
		}
		const hasRightHook = /[Gh][1234]*$/.test(key);
		return el('span', hasRightHook ? 'uniscript ex-glyph ex-glyph-hook-r' : 'uniscript ex-glyph', key);
	}

	function buildMappingTable(sourceLabel, items, rtlSource) {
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
			if (rtlSource) tdSrc.setAttribute('dir', 'rtl');
			appendMultiline(tdSrc, src);
			rowSrc.appendChild(tdSrc);

			const tdUni = el('td', 'ex-map-uni');
			tdUni.appendChild(buildGlyphSpan(key, isDiac));
			rowUni.appendChild(tdUni);

			rowKey.appendChild(el('td', 'ex-map-key', key));
		});

		table.appendChild(rowSrc);
		table.appendChild(rowUni);
		table.appendChild(rowKey);
		return table;
	}

	function chunkItems(items) {
		if (items.length <= MAX_COLS) return [items];
		const rows = Math.ceil(items.length / MAX_COLS);
		const size = Math.ceil(items.length / rows);
		const out = [];
		for (let i = 0; i < items.length; i += size) {
			out.push(items.slice(i, i + size));
		}
		return out;
	}

	SAMPLE_LANGUAGES.forEach(function (lang) {
		const link = el('a', 'lang-index-link', lang.name);
		link.href = '#' + lang.code;
		indexEl.appendChild(link);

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
			const rtlSource = lang.dir === 'rtl' && tbl.sourceLabel !== 'Vowel';
			chunkItems(tbl.items).forEach(function (slice) {
				wrap.appendChild(buildMappingTable(tbl.sourceLabel, slice, rtlSource));
			});
			section.appendChild(wrap);
		});

		const sampleTable = el('table', 'doc-examples');

		const trKey = document.createElement('tr');
		trKey.appendChild(el('th', null, 'Key'));
		trKey.appendChild(el('td', 'example-key', lang.sample));
		sampleTable.appendChild(trKey);

		const trUni = document.createElement('tr');
		trUni.appendChild(el('th', null, 'Uniscript'));
		const tdUni = document.createElement('td');
		tdUni.appendChild(el('span', 'uniscript doc-example', lang.sample));
		trUni.appendChild(tdUni);
		sampleTable.appendChild(trUni);

		const trOrig = document.createElement('tr');
		trOrig.appendChild(el('th', null, 'Original'));
		const tdOrig = el('td', lang.dir === 'rtl' ? 'example-orig example-orig-rtl' : 'example-orig', lang.original);
		tdOrig.setAttribute('lang', lang.code);
		if (lang.dir === 'rtl') tdOrig.setAttribute('dir', 'rtl');
		trOrig.appendChild(tdOrig);
		sampleTable.appendChild(trOrig);

		section.appendChild(sampleTable);
		containerEl.appendChild(section);
	});
});
