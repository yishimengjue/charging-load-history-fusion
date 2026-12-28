'use strict';

(() => {
  const {papers, methods, terms} = window.RESEARCH;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const methodById = Object.fromEntries(methods.map(m => [m.id, m]));
  const state = {filter:'all', search:'', method:'recent', paper:'timexer', view:'en', anchor:null, fact:'target', evidence:null};
  const readerCache = new Map();
  let sourceRevision = 0;

  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const rich = value => esc(value)
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong class="reading-key">$1</strong>')
    .replace(/\[\[([a-z]+)\|([^\]]+)\]\]/g, (_,id,label) => '<button class="term" data-term="'+id+'">'+label+'</button>');
  const paperButton = (m,id,label,cls='paper-link') => '<button class="'+cls+'" data-method-paper="'+m.id+':'+id+'">'+esc(label || papers[id].short)+(cls==='paper-link'?'<span>↗</span>':'')+'</button>';

  const groupMeta = {
    backbone: {label:'一、近期走势', desc:'先做初估'},
    organization: {label:'二、过去同时刻', desc:'按天和星期找记录'},
    price: {label:'三、电价与融合', desc:'先找同价档，再合并两路'}
  };
  const groupOrder = ['backbone', 'organization', 'price'];
  const taskKeys = ['target', 'history', 'inputs'];
  const factLabels = {target:'预测对象', history:'参考历史', horizon:'预测跨度', inputs:'输入字段', baselines:'对比模型'};

  const searchIndex = m => [
    m.name, m.role, m.why, m.how, m.badge, m.example, m.sectionTitle || '',
    ...taskKeys.map(k => m.primary ? window.PAPER_PROFILES[m.primary][k].summary : m.task[k]),
    ...m.refs.map(r => papers[r.id].title + ' ' + papers[r.id].short + ' ' + papers[r.id].venue)
  ].join(' ').replace(/\*\*/g, '').toLocaleLowerCase();

  function taskCells(m) {
    return taskKeys.map(key => '<td class="task-cell">' + (
      m.primary
        ? '<button class="table-fact" data-table-fact="'+m.id+':'+key+'" aria-haspopup="dialog"><span>'+esc(window.PAPER_PROFILES[m.primary][key].summary)+'</span></button>'
        : '<div class="task-value">'+esc(m.task[key])+'</div>'
    ) + '</td>').join('');
  }

  function renderTable() {
    const shown = methods.filter(m => (state.filter === 'all' || m.group === state.filter) && searchIndex(m).includes(state.search.toLocaleLowerCase().trim()));
    const htmlParts = [];
    for (const grp of groupOrder) {
      const rows = shown.filter(m => m.group === grp);
      if (!rows.length) continue;
      htmlParts.push(
        '<tr class="group-divider" data-group-header="'+grp+'"><td colspan="6"><div class="group-banner '+grp+'"><strong>'+esc(groupMeta[grp].label)+'</strong><span>'+esc(groupMeta[grp].desc)+'</span></div></td></tr>'
      );
      for (const m of rows) {
        const p = papers[m.primary];
        const primaryCell = p
          ? '<div class="row-head"><span class="row-no">'+m.number+'</span><button class="method-name" data-method="'+m.id+'">'+esc(m.name)+'</button></div>' +
            '<div class="paper-ref-line">' + paperButton(m, m.primary, m.paperLabel) + '<span class="paper-venue">'+esc(p.venue)+' · '+p.year+'</span></div>' +
            (m.refs.length > 1 ? '<div class="paper-extra"><span>延伸</span>'+m.refs.slice(1).map(r => paperButton(m, r.id, null, 'secondary-paper')).join('')+'</div>' : '')
          : '<div class="row-head"><span class="row-no">'+m.number+'</span><button class="method-name own" data-method="'+m.id+'">'+esc(m.name)+'</button></div>' +
            '<div class="own-paper-label">本研究做法</div>' +
            '<button class="own-detail" data-design-method="'+m.id+'" aria-haspopup="dialog">查看结构图 ↗</button>' +
            (m.refs.length ? '<div class="paper-extra"><span>参考论文</span>'+m.refs.map(r => paperButton(m, r.id, null, 'secondary-paper')).join('')+'</div>' : '');

        htmlParts.push(
          '<tr id="method-'+m.id+'" data-row="'+m.id+'" data-group="'+m.group+'">' +
            '<td class="col-paper-cell">'+primaryCell+'</td>' +
            taskCells(m) +
            '<td><div class="cell-copy">'+rich(m.why)+'</div></td>' +
            '<td><div class="cell-copy cell-how">'+rich(m.how)+'</div></td>' +
          '</tr>'
        );
      }
    }
    $('#method-rows').innerHTML = htmlParts.join('');
    $('#empty-state').hidden = shown.length > 0;
    $('#result-count').textContent = '显示 ' + shown.length + ' / ' + methods.length + ' 个模块';
    $('#clear-search').hidden = !state.search;
    $$('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === state.filter)));
    updateActiveNav();
  }

  function resetFilters() {
    state.filter = 'all'; state.search = ''; $('#search').value = ''; renderTable();
  }

  function jumpToRow(id) {
    if (!methodById[id]) return;
    if (!$('#method-' + id)) resetFilters();
    $$('.highlight').forEach(el => el.classList.remove('highlight'));
    const row = $('#method-' + id);
    row.classList.add('highlight');
    row.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block:'start'});
    history.replaceState(null, '', '#' + id);
    $$('[data-jump]').forEach(b => b.classList.toggle('active', b.dataset.jump === id));
  }

  function updateActiveNav() {
    const rows = $$('[data-row]');
    if (!rows.length) return;
    const visible = rows.find(r => r.getBoundingClientRect().bottom > 120) || rows[rows.length - 1];
    $$('[data-jump]').forEach(b => b.classList.toggle('active', b.dataset.jump === visible.dataset.row));
  }

  function syncLock() { document.body.classList.toggle('modal-open', !!$('dialog[open]')); }
  function openDialog(id) { const d = $('#' + id); if (!d.open) d.showModal(); syncLock(); }
  function openTerm(id) {
    const t = terms[id]; if (!t) return;
    $('#term-title').textContent = t.title;
    $('#term-content').innerHTML = '<p>'+esc(t.plain)+'</p><div class="example">'+esc(t.example)+'</div><p class="detail">'+esc(t.detail || '')+'</p>';
    openDialog('term-dialog');
  }

  function publicationBadges(p, profile) {
    const kind = {journal:'期刊', conference:'会议', preprint:'预印本'}[profile.type];
    const metric = profile.metric;
    const venue = profile.type === 'preprint' ? p.venue.replace(/\s*预印本$/, '') : p.venue;
    return '<div class="publication-badges"><span class="publication-venue">'+kind+' · '+esc(venue)+' · '+p.year+'</span>' +
      (metric
        ? '<button class="publication-metric" data-paper-metric aria-label="查看'+esc(p.venue)+'影响因子说明">IF <strong>'+metric.value+'</strong> <span>('+metric.year+')</span> <span aria-hidden="true">ⓘ</span></button>'
        : '') +
      '</div>';
  }

  // Open-by-default compact paper settings strip (4 core items in one glance, click any item for full details + locate in text)
  function paperSettingsStrip(profile) {
    const keys = ['target', 'history', 'horizon', 'inputs'];
    return '<div class="paper-settings-strip" aria-label="原论文基础设定">' +
      keys.map(key =>
        '<button class="setting-item" data-paper-fact="'+key+'" aria-haspopup="dialog" title="点击查看详细设定并定位原文">' +
          '<span>'+esc(factLabels[key])+'</span>' +
          '<strong>'+esc(profile[key].summary)+'</strong>' +
        '</button>'
      ).join('') +
      '<button class="setting-more" data-paper-fact="baselines" aria-haspopup="dialog" title="查看原论文对比模型">对比模型 ↗</button>' +
    '</div>';
  }

  function openPaperFact(key) {
    const p = papers[state.paper], profile = window.PAPER_PROFILES[state.paper], fact = profile[key];
    if (!fact) return;
    state.fact = key;
    $('#paper-fact-kicker').textContent = p.short + ' · 原论文基础设定';
    $('#paper-fact-title').textContent = factLabels[key];
    $('#paper-fact-tabs').innerHTML = Object.entries(factLabels).map(([id, label]) =>
      '<button data-paper-fact="'+id+'" aria-pressed="'+(id === key)+'">'+label+'</button>'
    ).join('');
    $('#paper-fact-content').innerHTML =
      '<p class="fact-summary">'+esc(fact.summary)+'</p>' +
      (fact.rows.length ? '<table class="fact-table"><caption class="sr-only">'+esc(p.short)+'：'+factLabels[key]+'</caption><tbody>' +
        fact.rows.map(([label, value]) => '<tr><th scope="row">'+esc(label)+'</th><td>'+esc(value)+'</td></tr>').join('') +
      '</tbody></table>' : '') +
      (fact.note ? '<p class="fact-note">'+esc(fact.note)+'</p>' : '') +
      '<div class="fact-sources"><span>定位到原文</span>'+fact.sources.map(s => '<button data-fact-source="'+esc(s.id)+'">'+esc(s.label)+' ↗</button>').join('')+'</div>';
    openDialog('paper-fact-dialog');
  }

  function openPaperMetric() {
    const p = papers[state.paper], profile = window.PAPER_PROFILES[state.paper], metric = profile.metric;
    if (!metric) return;
    $('#term-title').textContent = '期刊影响因子 ' + metric.value + '（' + metric.year + '）';
    $('#term-content').innerHTML = '<p>'+esc(p.venue)+'</p><div class="example">'+metric.year+' 年期刊影响因子（JIF） · '+metric.releaseYear+' 年发布</div><p class="detail">反映该期刊前两年论文在统计年的平均被引次数。</p><a class="metric-source" href="'+esc(metric.source)+'" target="_blank" rel="noopener noreferrer">'+esc(metric.sourceLabel)+' ↗</a>';
    openDialog('term-dialog');
  }

  // Plain-language visual logic modal for highlighted passages or figures in the paper
  function openLogicExplainer(paperId, targetId=null, figureContext=null) {
    const p = papers[paperId];
    if (!p) return;
    const map = (window.PASSAGE_EXPLAINERS && window.PASSAGE_EXPLAINERS[paperId]) || {};
    const exp = (targetId && map[targetId]) || Object.values(map)[0];
    if (!exp) return;

    const m = methodById[state.method];
    const visual = (m && m.primary === paperId && window.METHOD_VISUALS[m.id]) ? window.METHOD_VISUALS[m.id] : null;
    const imgHtml = figureContext && figureContext.imgSrc
      ? '<div class="logic-fig-preview"><img src="'+esc(figureContext.imgSrc)+'" alt="'+esc(figureContext.caption || p.short)+'"><p>'+esc(figureContext.caption || '原论文配图')+'</p></div>'
      : '';

    $('#logic-kicker').textContent = p.short + ' · ' + (figureContext ? '配图与对应方法逻辑' : exp.badge);
    $('#logic-title').textContent = exp.title;
    $('#logic-content').innerHTML =
      '<div class="logic-tldr"><strong>核心直觉</strong><p>'+esc(exp.tldr)+'</p></div>' +
      imgHtml +
      '<div class="logic-flow-section"><h4>三步看懂方法逻辑</h4><ol class="logic-steps">' +
        exp.steps.map(([head, desc], i) =>
          '<li><span class="logic-step-no">'+(i+1)+'</span><div><strong>'+esc(head)+'</strong><p>'+esc(desc)+'</p></div></li>'
        ).join('') +
      '</ol></div>' +
      (exp.jargon && exp.jargon.length
        ? '<div class="logic-jargon"><h4>文中专业词白话翻译</h4><dl>' +
            exp.jargon.map(([term, plain]) => '<div class="jargon-row"><dt>'+esc(term)+'</dt><dd>'+esc(plain)+'</dd></div>').join('') +
          '</dl></div>'
        : '') +
      '<div class="logic-ours"><strong>落到本研究里怎么用</strong><p>'+esc(exp.ours)+'</p></div>' +
      (visual ? '<details class="logic-svg-detail"><summary>查看本研究模块结构示意</summary><div class="visual-board">'+visual.svg+'</div></details>' : '');

    openDialog('logic-dialog');
  }

  function showFactSource(id) {
    if (!readerNode(id)) return;
    state.evidence = id;
    $('#paper-fact-dialog').close();
    $$('.fact-evidence').forEach(e => e.classList.remove('fact-evidence'));
    readerNode(id).classList.add('fact-evidence');
    scrollReaderTo(id, 24);
    if (window.matchMedia('(max-width:620px)').matches) $('#reader-scroll').scrollIntoView({block:'center'});
    $('#reader-scroll').focus({preventScroll:true});
  }

  function readerNode(id) {
    const root = $('#reader-document');
    return root ? [...root.querySelectorAll('[id]')].find(e => e.id === id) : null;
  }

  function captureReadingPosition() {
    const viewport = $('#reader-scroll'), root = $('#reader-document');
    if (!viewport || !root) return null;
    const top = viewport.getBoundingClientRect().top;
    const nodes = [...root.querySelectorAll('p[id],h1[id],h2[id],h3[id],h4[id],figure[id]')];
    const node = nodes.find(e => e.getBoundingClientRect().bottom > top + 14);
    return node ? {id:node.id, offset:node.getBoundingClientRect().top - top} : null;
  }

  function scrollReaderTo(id, offset=20) {
    const viewport = $('#reader-scroll'), node = readerNode(id);
    if (!viewport || !node) return;
    viewport.scrollTop += node.getBoundingClientRect().top - viewport.getBoundingClientRect().top - offset;
  }

  function focusPassage(id) {
    state.anchor = id;
    if ($('#reader-toc')) $('#reader-toc').value = '';
    $$('.borrowed-passage').forEach(e => e.classList.toggle('passage-active', e.id === id));
    $$('[data-highlight]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.highlight === id)));
    scrollReaderTo(id, 28);
  }

  // Enhance highlighted passages and paper figures inside reader so teachers can click them for a plain-language logic modal
  function highlightKeySentences(container, phrases) {
    if (!container || !phrases || !phrases.length) return;
    for (const phrase of phrases) {
      if (!phrase) continue;
      // Walk text nodes inside container (excluding math annotations & our own buttons)
      const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          const p = node.parentElement;
          if (!p || p.closest('button, annotation, mark.borrowed-sentence')) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      const textNodes = [];
      let n;
      while ((n = walker.nextNode())) textNodes.push(n);

      // Build normalized text map to match cleanly even across newlines/multiple spaces or inline tags
      let combined = '';
      const segments = [];
      for (const node of textNodes) {
        const raw = node.nodeValue;
        for (let i = 0; i < raw.length; i++) {
          const ch = raw[i];
          const isSpace = /\s/.test(ch);
          if (isSpace) {
            if (combined.length && combined[combined.length - 1] !== ' ') {
              combined += ' ';
              segments.push({node, index: i});
            }
          } else {
            combined += ch;
            segments.push({node, index: i});
          }
        }
      }
      const normPhrase = phrase.replace(/\s+/g, ' ').trim();
      const startPos = combined.indexOf(normPhrase);
      if (startPos === -1) continue;
      const endPos = startPos + normPhrase.length - 1;
      const startSeg = segments[startPos];
      const endSeg = segments[endPos];
      if (!startSeg || !endSeg) continue;

      // Wrap each affected text node slice individually so we never break inline tags like <em> or <math>
      const slices = new Map();
      for (let k = startPos; k <= endPos; k++) {
        const seg = segments[k];
        const prev = slices.get(seg.node);
        if (!prev) slices.set(seg.node, {start: seg.index, end: seg.index + 1});
        else {
          if (seg.index < prev.start) prev.start = seg.index;
          if (seg.index + 1 > prev.end) prev.end = seg.index + 1;
        }
      }
      for (const [node, range] of slices.entries()) {
        const val = node.nodeValue;
        const before = val.slice(0, range.start);
        const mid = val.slice(range.start, range.end);
        const after = val.slice(range.end);
        const frag = document.createDocumentFragment();
        if (before) frag.appendChild(document.createTextNode(before));
        const mark = document.createElement('mark');
        mark.className = 'borrowed-sentence';
        mark.textContent = mid;
        frag.appendChild(mark);
        if (after) frag.appendChild(document.createTextNode(after));
        node.parentNode.replaceChild(frag, node);
      }
    }
  }

  function decorateReaderInteractive(paperId) {
    const root = $('#reader-document');
    if (!root) return;
    const map = (window.PASSAGE_EXPLAINERS && window.PASSAGE_EXPLAINERS[paperId]) || {};
    const sentMap = (window.SENTENCE_HIGHLIGHTS && window.SENTENCE_HIGHLIGHTS[paperId]) || {};
    $$('#reader-document .borrowed-passage').forEach(el => {
      const phrases = sentMap[el.id] && sentMap[el.id][state.view];
      if (phrases) highlightKeySentences(el, phrases);
      if (!map[el.id]) return;
      el.classList.add('clickable-passage');
      el.setAttribute('title', '点击展开本段白话逻辑拆解');
      if (!el.querySelector('.passage-explain-btn')) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'passage-explain-btn';
        btn.dataset.explainPassage = paperId + ':' + el.id;
        btn.textContent = '白话逻辑拆解 ↗';
        el.appendChild(btn);
      }
    });
    // Make paper figures/images clickable to open logic modal with figure preview
    $$('#reader-document figure').forEach(fig => {
      const img = fig.querySelector('img');
      if (!img) return;
      fig.classList.add('clickable-figure');
      img.setAttribute('title', '点击查看本图对应的方法逻辑拆解');
      if (!fig.querySelector('.figure-explain-hint')) {
        const hint = document.createElement('button');
        hint.type = 'button';
        hint.className = 'figure-explain-hint';
        hint.dataset.explainFigure = paperId;
        hint.textContent = '点击图片查看方法逻辑拆解 ↗';
        fig.appendChild(hint);
      }
    });
  }

  async function renderSource(position=null) {
    const m = methodById[state.method], p = papers[state.paper], revision = ++sourceRevision;
    if (!p) { renderDesign(m); return; }
    let data = readerCache.get(state.paper);
    if (!data) {
      const readerVersion = state.paper === 'gna' ? '?v=figures-2' : '';
      data = fetch('papers/' + state.paper + '.json' + readerVersion).then(r => { if (!r.ok) throw new Error('reader unavailable'); return r.json(); });
      readerCache.set(state.paper, data);
    }
    $('#source-pane').innerHTML = '<div class="reader-loading">正在打开论文…</div>';
    try {
      data = await data;
      if (revision !== sourceRevision) return;
      const zh = state.view === 'zh', isAbstract = data.scope === 'abstract', profile = window.PAPER_PROFILES[state.paper];
      const targets = data.targets;
      const refAnchor = window.METHOD_LESSONS[m.id]?.references?.[state.paper]?.anchor;
      if (!state.anchor && refAnchor && targets.some(t => t.id === refAnchor)) state.anchor = refAnchor;
      if (!targets.some(t => t.id === state.anchor)) state.anchor = targets[0]?.id || null;
      const options = data.toc.map(t => '<option value="'+esc(t.id)+'">'+esc((t.level === 3 ? '　' : '') + (zh ? t.zh : t.en))+'</option>').join('');

      $('#source-pane').innerHTML =
        '<div class="source-heading compact">' +
          '<div class="paper-title-row">' +
            '<div class="paper-title-main"><h3>'+esc(p.title)+'</h3><span class="source-meta">'+esc(p.authors)+'</span></div>' +
            '<div class="paper-title-side">' + publicationBadges(p, profile) + '<a class="external-link" href="'+esc(data.pdf || data.source)+'" target="_blank" rel="noopener noreferrer">'+(isAbstract ? '论文出处' : '原版PDF')+' ↗</a></div>' +
          '</div>' +
          (p.brief ? '<p class="paper-brief"><span>论文简介</span>'+esc(p.brief)+'</p>' : '') +
          paperSettingsStrip(profile) +
          '<div class="reader-toolbar-line">' +
            '<div class="reader-language"><button data-source-view="en" aria-pressed="'+(!zh)+'">'+(isAbstract ? '摘要原文' : '原文全文')+'</button><button data-source-view="zh" aria-pressed="'+zh+'">'+(isAbstract ? '摘要中文' : '全文中文')+'</button></div>' +
            '<div class="reader-targets-inline"><span>借鉴处</span>' + targets.map((t, i) => '<button data-highlight="'+esc(t.id)+'" aria-pressed="'+(t.id === state.anchor)+'">'+(targets.length > 1 ? (i + 1) + ' · ' : '')+esc(t.label)+'</button>').join('') + '</div>' +
            '<button class="logic-trigger-btn" data-explain-passage="'+esc(state.paper)+':'+esc(state.anchor || '')+'">本段白话逻辑 ↗</button>' +
            '<div class="reader-nav-right">' +
              '<label class="chapter-select"><span class="sr-only">论文目录</span><select id="reader-toc" aria-label="论文目录"><option value="">目录跳转</option>'+options+'</select></label>' +
              '<button class="reader-start" data-reader-start>顶部 ↑</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="reader-scroll" id="reader-scroll" tabindex="0" aria-label="'+(zh ? '中文全文阅读区' : '原文全文阅读区')+'">' +
          '<div class="reader-document" id="reader-document" lang="'+(zh ? 'zh-CN' : 'en')+'">'+data[state.view]+'</div>' +
        '</div>' +
        '<div class="reader-foot"><span>'+(zh ? (isAbstract ? '摘要中文译文' : '点击黄色借鉴段落或文中配图，可弹窗查看白话方法逻辑') : '点击黄色借鉴段落或文中配图，可弹窗查看白话方法逻辑')+'</span><span>'+(isAbstract ? '公开摘要来源' : '图表、公式与参考文献完整保留')+'</span></div>';

      decorateReaderInteractive(state.paper);
      $$('.borrowed-passage').forEach(e => e.classList.toggle('passage-active', e.id === state.anchor));
      if (state.evidence && readerNode(state.evidence)) readerNode(state.evidence).classList.add('fact-evidence');
      if (position && readerNode(position.id)) scrollReaderTo(position.id, position.offset);
      else if (refAnchor && targets.some(t => t.id === refAnchor)) focusPassage(refAnchor);
      else if (refAnchor) scrollReaderTo(refAnchor, 20);
      else if (state.anchor) focusPassage(state.anchor);
      if (position) $('[data-source-view="'+state.view+'"]').focus({preventScroll:true});
      renderOurs(data);
    } catch (error) {
      if (revision !== sourceRevision) return;
      $('#source-pane').innerHTML = '<div class="reader-loading">论文阅读版暂未打开。<a href="'+esc(p.reader)+'" target="_blank" rel="noopener noreferrer">查看原论文 ↗</a></div>';
    }
  }

  function renderDesign(m) {
    const visual = window.METHOD_VISUALS[m.id];
    $('#source-pane').innerHTML =
      '<div class="source-heading compact"><div class="pane-label"><span>本文自主设计</span><span>模块结构图</span></div><h3 class="design-source-title">'+esc(m.name)+'</h3></div>' +
      '<div class="design-reader"><div class="design-context">'+esc(m.ownContext)+'</div>'+visual.svg+'<div class="design-caption">'+esc(m.designNote)+'</div></div>';
  }

  function lessonFlow(part, kind, parallel=false) {
    return '<section class="lesson-flow '+kind+'"><h4>'+esc(part.title)+'</h4><ol'+(parallel ? ' class="parallel-flow"' : '')+'>' +
      part.steps.map(([title, caption], i) => '<li><span class="flow-dot" aria-hidden="true">'+(parallel && i < 2 ? (i ? 'B' : 'A') : i + 1)+'</span><div><strong>'+rich(title)+'</strong><small>'+rich(caption)+'</small></div></li>').join('') +
    '</ol></section>';
  }

  function patchExplanation() {
    const hours = Array.from({length:12}, (_, i) => '<span>'+String(i).padStart(2, '0')+'</span>').join('');
    return '<section class="patch-explanation" aria-label="TimeXer分片与逐小时输出"><h4>12 小时分片 ≠ 12 小时预测一次</h4><div class="patch-scale"><div><strong>每小时</strong><span>1 个观测值</span></div><div><strong>每 12 小时</strong><span>编为 1 个片段</span></div><div><strong>每小时</strong><span>输出 1 个预测</span></div></div><div class="patch-hours" aria-label="一片里的12个小时">'+hours+'</div><p class="patch-caption">片内 12 个值按顺序保留，不会先平均成一个数。</p><button class="term" data-term="patch">看具体例子 ＋</button></section>';
  }

  function renderOurs() {
    const m = methodById[state.method], v = window.METHOD_VISUALS[m.id];
    const design = window.METHOD_LESSONS[m.id];
    const lesson = window.METHOD_LESSONS[state.paper] || design;
    const reference = design?.references?.[state.paper];
    const links = reference ? [[reference.anchor, reference.section]] : lesson.sources;
    const sourceLinks = links.length ? '<div class="lesson-sources">'+links.map(([id, label]) => '<button data-fact-source="'+esc(id)+'">'+esc(label)+' ↖</button>').join('')+'</div>' : '';
    const original = reference
      ? '<section class="lesson-flow source"><h4>原论文怎么做</h4><p>'+rich(reference.original)+'</p>'+sourceLinks+'</section>'
      : (state.paper ? lessonFlow(lesson.original, 'source', m.id === 'fusion') + sourceLinks : '');
    const ourMethod = design?.references ? design.ours : lesson.ours;
    const bridgeLabel = reference ? '我们借了什么' : (state.paper ? '为什么选这篇论文' : '为什么这样设计');
    const example = lesson.exampleStory && !design?.references
      ? '<section class="lesson-example"><h4>'+esc(lesson.exampleTitle)+'</h4><p>'+esc(lesson.exampleStory)+'</p></section>' : '';
    const patch = state.paper === 'timexer' ? patchExplanation() : '';
    const chart = state.paper && (!m.primary || m.primary === state.paper)
      ? '<div class="visual-board">'+v.svg+'</div>' : '';
    const termsList = '<div class="diagram-terms">'+v.terms.map(id => '<button data-term="'+id+'">'+esc(terms[id].title)+' ＋</button>').join('')+'</div>';
    const supplementLabel = ['术语', example && '示例', patch && '分片图解', chart && '结构图'].filter(Boolean).join('、');
    $('#ours-pane').innerHTML = original +
      '<div class="lesson-bridge"><span>'+bridgeLabel+'</span><p>'+rich(reference?.borrow || lesson.bridge)+'</p></div>' +
      lessonFlow(ourMethod, 'ours') +
      '<details class="reader-supplement"><summary>'+supplementLabel+'</summary>'+example+patch+chart+termsList+'</details>' +
      '<button class="back-to-row" data-back-row="'+m.id+'">回到方法对照表 ↗</button>';
  }

  function renderReader() {
    const m = methodById[state.method], p = papers[state.paper];
    $('#paper-dialog-title').textContent = m.name;
    $('#dialog-kicker').textContent = p ? '原论文全文阅读 · 借鉴逻辑对照' : '本文设计结构图';
    const showSwitcher = (!m.primary && m.refs.length > 0) || m.refs.length > 1;
    $('#paper-switcher').hidden = !showSwitcher;
    $('#paper-switcher').innerHTML = showSwitcher
      ? '<span>切换</span>' +
        (!m.primary ? '<button data-switch-paper="" aria-pressed="'+(!state.paper)+'">本文结构图</button>' : '') +
        m.refs.map(r => '<button data-switch-paper="'+r.id+'" aria-pressed="'+(r.id === state.paper)+'">'+esc(papers[r.id].short)+'</button>').join('')
      : '';
    const ready = renderSource();
    renderOurs();
    $('#source-pane').scrollTop = 0; $('#ours-pane').scrollTop = 0; $('.paper-comparison').scrollTop = 0;
    return ready;
  }

  function openMethod(id, paper) {
    const m = methodById[id]; if (!m) return;
    state.method = id; state.paper = paper === undefined ? (m.primary || m.readerDefault || null) : paper;
    state.view = 'en'; state.anchor = null; state.evidence = null;
    const ready = renderReader(); openDialog('paper-dialog'); return ready;
  }

  function renderSidebarNav() {
    const parts = [];
    for (const grp of groupOrder) {
      const rows = methods.filter(m => m.group === grp);
      if (!rows.length) continue;
      parts.push('<div class="nav-group-label">'+esc(groupMeta[grp].label)+'</div>');
      for (const m of rows) {
        parts.push('<button data-jump="'+m.id+'"><span>'+m.number+'</span>'+esc(m.nav)+'</button>');
      }
    }
    $('#method-nav').innerHTML = parts.join('');
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('#reader-document a[href^="#"]');
    if (a) { e.preventDefault(); scrollReaderTo(a.getAttribute('href').slice(1)); return; }

    // Clicking a button takes priority
    const b = e.target.closest('button');
    if (b) {
      const d = b.dataset;
      if ('explainPassage' in d) {
        const [pid, tid] = d.explainPassage.split(':');
        openLogicExplainer(pid || state.paper, tid || state.anchor);
        return;
      }
      if ('explainFigure' in d) {
        const fig = b.closest('figure');
        const img = fig && fig.querySelector('img');
        const cap = fig && fig.querySelector('figcaption');
        openLogicExplainer(d.explainFigure || state.paper, state.anchor, {
          imgSrc: img ? img.getAttribute('src') : null,
          caption: cap ? cap.textContent.trim().slice(0, 180) : ''
        });
        return;
      }
      if ('filter' in d) { state.filter = d.filter; renderTable(); }
      if ('methodPaper' in d) { const [m, p] = d.methodPaper.split(':'); openMethod(m, p); }
      if ('method' in d) openMethod(d.method);
      if ('designMethod' in d) openMethod(d.designMethod, null);
      if ('tableFact' in d) {
        const [m, key] = d.tableFact.split(':');
        openMethod(m).then(() => { if (state.method === m && $('#paper-dialog').open) openPaperFact(key); });
      }
      if ('switchPaper' in d) { state.paper = d.switchPaper || null; state.view = 'en'; state.anchor = null; state.evidence = null; renderReader(); }
      if ('paperFact' in d) openPaperFact(d.paperFact);
      if ('paperMetric' in d) openPaperMetric();
      if ('factSource' in d) showFactSource(d.factSource);
      if ('sourceView' in d) {
        if (d.sourceView === state.view) return;
        const position = captureReadingPosition(); state.view = d.sourceView; renderSource(position);
      }
      if ('highlight' in d) {
        focusPassage(d.highlight);
        const btn = $('.logic-trigger-btn');
        if (btn) btn.dataset.explainPassage = state.paper + ':' + d.highlight;
      }
      if ('readerStart' in d) $('#reader-scroll').scrollTop = 0;
      if ('term' in d) openTerm(d.term);
      if ('close' in d) $('#' + d.close).close();
      if ('jump' in d) jumpToRow(d.jump);
      if ('backRow' in d) { $('#paper-dialog').close(); jumpToRow(d.backRow); }
      if (b.id === 'clear-search') { state.search = ''; $('#search').value = ''; renderTable(); $('#search').focus(); }
      if (b.id === 'reset-filters') resetFilters();
      return;
    }

    // Clicking anywhere inside a highlighted borrowed passage opens the plain-language logic modal (unless selecting text)
    if (window.getSelection && window.getSelection().toString().trim()) return;
    const passage = e.target.closest('#reader-document .borrowed-passage.clickable-passage');
    if (passage) {
      openLogicExplainer(state.paper, passage.id);
      return;
    }
    // Clicking an image inside a paper figure opens the logic modal with figure preview
    const figImg = e.target.closest('#reader-document figure img');
    if (figImg) {
      const fig = figImg.closest('figure');
      const cap = fig && fig.querySelector('figcaption');
      openLogicExplainer(state.paper, state.anchor, {
        imgSrc: figImg.getAttribute('src'),
        caption: cap ? cap.textContent.trim().slice(0, 180) : ''
      });
    }
  });

  document.addEventListener('change', e => { if (e.target.id === 'reader-toc' && e.target.value) scrollReaderTo(e.target.value); });
  $('#search').addEventListener('input', e => { state.search = e.target.value; renderTable(); });
  $$('dialog').forEach(d => {
    d.addEventListener('close', syncLock);
    d.addEventListener('click', e => {
      if (e.target !== d) return;
      const box = d.getBoundingClientRect();
      if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) d.close();
    });
  });

  window.addEventListener('scroll', updateActiveNav, {passive:true});
  renderSidebarNav();
  renderTable();
  const initial = location.hash.slice(1);
  if (methodById[initial]) jumpToRow(initial);
})();
