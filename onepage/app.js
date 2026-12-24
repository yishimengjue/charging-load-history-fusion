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
  const rich = value => esc(value).replace(/\[\[([a-z]+)\|([^\]]+)\]\]/g, (_,id,label) => '<button class="term" data-term="'+id+'">'+label+'</button>');
  const flow = (items, green=false) => '<div class="mini-flow'+(green?' green':'')+'">'+items.map((s,i)=>(i?'<i aria-hidden="true">→</i>':'')+'<span>'+rich(s)+'</span>').join('')+'</div>';
  const paperButton = (m,id,label,cls='paper-link') => '<button class="'+cls+'" data-method-paper="'+m.id+':'+id+'">'+esc(label || papers[id].short)+(cls==='paper-link'?'<span>↗</span>':'')+'</button>';

  const groupMeta = {
    backbone: {label:'一、主要模型', desc:'决定连续时间序列与外生变量的骨干编码结构'},
    organization: {label:'二、组织数据的方式', desc:'围绕目标小时显式对齐日周期、周周期与已知输入边界'},
    price: {label:'三、价格侧参考与融合', desc:'解决分时电价调整后的同钟点失配，并融合双路径预测'}
  };
  const groupOrder = ['backbone', 'organization', 'price'];
  const taskKeys = ['target', 'history', 'inputs'];
  const factLabels = {target:'预测对象', history:'参考历史长度', horizon:'预测跨度', inputs:'输入字段', baselines:'对比模型'};

  const searchIndex = m => [
    m.name, m.role, m.why, m.how, m.badge, m.example, m.sectionTitle || '',
    ...taskKeys.map(k => m.primary ? window.PAPER_PROFILES[m.primary][k].summary : m.task[k]),
    ...m.refs.map(r => papers[r.id].title + ' ' + papers[r.id].short + ' ' + papers[r.id].venue)
  ].join(' ').toLocaleLowerCase();

  function taskCells(m) {
    return taskKeys.map(key => '<td class="task-cell">' + (
      m.primary
        ? '<button class="table-fact" data-table-fact="'+m.id+':'+key+'" aria-haspopup="dialog"><span>'+esc(window.PAPER_PROFILES[m.primary][key].summary)+'</span><small>详情与原文 ↗</small></button>'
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
            '<p class="paper-action">'+esc(window.METHOD_LESSONS[m.primary].sourceLine)+'</p>' +
            '<button class="paper-section source-section-link" data-method-paper="'+m.id+':'+m.primary+'">阅读全文与借鉴段落 ↗</button>' +
            (m.refs.length > 1 ? '<div class="paper-extra"><span>延伸文献</span>'+m.refs.slice(1).map(r => paperButton(m, r.id, null, 'secondary-paper')).join('')+'</div>' : '')
          : '<div class="row-head"><span class="row-no">'+m.number+'</span><button class="method-name own" data-method="'+m.id+'">'+esc(m.name)+'</button></div>' +
            '<div class="own-paper-label">本文自主设计</div>' +
            '<p class="own-paper-context">'+esc(m.ownContext)+'</p>' +
            '<button class="own-detail" data-method="'+m.id+'">查看结构图与步骤 ↗</button>';

        htmlParts.push(
          '<tr id="method-'+m.id+'" data-row="'+m.id+'" data-group="'+m.group+'">' +
            '<td class="col-paper-cell">'+primaryCell+'</td>' +
            taskCells(m) +
            '<td><div class="cell-copy">'+rich(m.why)+'</div></td>' +
            '<td><div class="cell-copy cell-how">'+rich(m.how)+'</div>'+flow(m.flow, m.group === 'price')+'</td>' +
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

  function paperFactChips(profile) {
    const chipKeys = ['target', 'history', 'horizon', 'inputs', 'baselines'];
    return '<div class="paper-fact-bar" aria-label="原论文任务要点">' +
      '<span class="fact-bar-label">论文设定</span>' +
      chipKeys.map(key => '<button class="fact-chip" data-paper-fact="'+key+'" aria-haspopup="dialog">'+esc(factLabels[key])+' ↗</button>').join('') +
      '</div>';
  }

  function openPaperFact(key) {
    const p = papers[state.paper], profile = window.PAPER_PROFILES[state.paper], fact = profile[key];
    if (!fact) return;
    state.fact = key;
    $('#paper-fact-kicker').textContent = p.short + ' · 原论文任务设定';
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

  async function renderSource(position=null) {
    const m = methodById[state.method], p = papers[state.paper], revision = ++sourceRevision;
    if (!p) { renderDesign(m); return; }
    let data = readerCache.get(state.paper);
    if (!data) {
      data = fetch('papers/' + state.paper + '.json').then(r => { if (!r.ok) throw new Error('reader unavailable'); return r.json(); });
      readerCache.set(state.paper, data);
    }
    $('#source-pane').innerHTML = '<div class="reader-loading">正在打开论文…</div>';
    try {
      data = await data;
      if (revision !== sourceRevision) return;
      const zh = state.view === 'zh', isAbstract = data.scope === 'abstract', profile = window.PAPER_PROFILES[state.paper];
      const targets = data.targets;
      if (!targets.some(t => t.id === state.anchor)) state.anchor = targets[0]?.id || null;
      const options = data.toc.map(t => '<option value="'+esc(t.id)+'">'+esc((t.level === 3 ? '　' : '') + (zh ? t.zh : t.en))+'</option>').join('');

      $('#source-pane').innerHTML =
        '<div class="source-heading compact">' +
          '<div class="paper-title-row">' +
            '<div class="paper-title-main"><h3>'+esc(p.title)+'</h3><span class="source-meta">'+esc(p.authors)+'</span></div>' +
            '<div class="paper-title-side">' + publicationBadges(p, profile) + '<a class="external-link" href="'+esc(data.pdf || data.source)+'" target="_blank" rel="noopener noreferrer">'+(isAbstract ? '论文出处' : '原版PDF')+' ↗</a></div>' +
          '</div>' +
          '<div class="reader-toolbar-line">' +
            '<div class="reader-language"><button data-source-view="en" aria-pressed="'+(!zh)+'">'+(isAbstract ? '摘要原文' : '原文全文')+'</button><button data-source-view="zh" aria-pressed="'+zh+'">'+(isAbstract ? '摘要中文' : '全文中文')+'</button></div>' +
            '<div class="reader-targets-inline"><span>借鉴处</span>' + targets.map((t, i) => '<button data-highlight="'+esc(t.id)+'" aria-pressed="'+(t.id === state.anchor)+'">'+(targets.length > 1 ? (i + 1) + ' · ' : '')+esc(t.label)+'</button>').join('') + '</div>' +
            '<div class="reader-nav-right">' +
              '<label class="chapter-select"><span class="sr-only">论文目录</span><select id="reader-toc" aria-label="论文目录"><option value="">目录跳转</option>'+options+'</select></label>' +
              '<button class="reader-start" data-reader-start>顶部 ↑</button>' +
            '</div>' +
          '</div>' +
          paperFactChips(profile) +
        '</div>' +
        '<div class="reader-scroll" id="reader-scroll" tabindex="0" aria-label="'+(zh ? '中文全文阅读区' : '原文全文阅读区')+'">' +
          '<div class="reader-document" id="reader-document" lang="'+(zh ? 'zh-CN' : 'en')+'">'+data[state.view]+'</div>' +
        '</div>' +
        '<div class="reader-foot"><span>'+(zh ? (isAbstract ? '摘要中文译文' : '全文中文翻译（高亮段已校对）') : '原论文正文（中英文按段落对齐）')+'</span><span>'+(isAbstract ? '公开摘要来源' : '图表、公式与参考文献完整保留')+'</span></div>';

      $$('.borrowed-passage').forEach(e => e.classList.toggle('passage-active', e.id === state.anchor));
      if (state.evidence && readerNode(state.evidence)) readerNode(state.evidence).classList.add('fact-evidence');
      if (position && readerNode(position.id)) scrollReaderTo(position.id, position.offset);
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
    const m = methodById[state.method], v = window.METHOD_VISUALS[m.id], lesson = window.METHOD_LESSONS[state.paper || m.id];
    const sourceLinks = lesson.sources.length ? '<div class="lesson-sources">'+lesson.sources.map(([id, label]) => '<button data-fact-source="'+esc(id)+'">'+esc(label)+' ↖</button>').join('')+'</div>' : '';
    const detailed = m.primary === state.paper ? '<details class="construction-detail"><summary>展开模块结构示意图</summary><div class="visual-board">'+v.svg+'</div></details>' : '';
    $('#ours-pane').innerHTML =
      '<div class="pane-label"><span>借鉴逻辑与落地</span><span class="lesson-scope">'+esc(lesson.scope)+'</span></div>' +
      '<h3>'+esc(m.name)+'</h3>' +
      '<div class="lesson-bridge"><span>'+(state.paper ? '为什么用这篇论文' : '为什么这样设计')+'</span><p>'+esc(lesson.bridge)+'</p></div>' +
      lessonFlow(lesson.original, 'source', m.id === 'fusion') + sourceLinks +
      lessonFlow(lesson.ours, 'ours') +
      (state.paper === 'timexer' ? patchExplanation() : '') +
      detailed +
      '<div class="diagram-terms">'+v.terms.map(id => '<button data-term="'+id+'">'+esc(terms[id].title)+' ＋</button>').join('')+'</div>' +
      '<button class="back-to-row" data-back-row="'+m.id+'">回到方法对照表 ↗</button>';
  }

  function renderReader() {
    const m = methodById[state.method], p = papers[state.paper];
    $('#paper-dialog-title').textContent = m.name;
    $('#dialog-kicker').textContent = p ? '原论文全文阅读 · 借鉴逻辑对照' : '本文设计结构图';
    $('#paper-switcher').hidden = m.refs.length <= 1;
    $('#paper-switcher').innerHTML = m.refs.length > 1
      ? '<span>文献</span>' + m.refs.map(r => '<button data-switch-paper="'+r.id+'" aria-pressed="'+(r.id === state.paper)+'">'+esc(papers[r.id].short)+'</button>').join('')
      : '';
    const ready = renderSource();
    renderOurs();
    $('#source-pane').scrollTop = 0; $('#ours-pane').scrollTop = 0; $('.paper-comparison').scrollTop = 0;
    return ready;
  }

  function openMethod(id, paper) {
    const m = methodById[id]; if (!m) return;
    state.method = id; state.paper = paper || m.primary || null; state.view = 'en'; state.anchor = null; state.evidence = null;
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
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if ('filter' in d) { state.filter = d.filter; renderTable(); }
    if ('methodPaper' in d) { const [m, p] = d.methodPaper.split(':'); openMethod(m, p); }
    if ('method' in d) openMethod(d.method);
    if ('tableFact' in d) {
      const [m, key] = d.tableFact.split(':');
      openMethod(m).then(() => { if (state.method === m && $('#paper-dialog').open) openPaperFact(key); });
    }
    if ('switchPaper' in d) { state.paper = d.switchPaper; state.view = 'en'; state.anchor = null; state.evidence = null; renderReader(); }
    if ('paperFact' in d) openPaperFact(d.paperFact);
    if ('paperMetric' in d) openPaperMetric();
    if ('factSource' in d) showFactSource(d.factSource);
    if ('sourceView' in d) {
      if (d.sourceView === state.view) return;
      const position = captureReadingPosition(); state.view = d.sourceView; renderSource(position);
    }
    if ('highlight' in d) focusPassage(d.highlight);
    if ('readerStart' in d) $('#reader-scroll').scrollTop = 0;
    if ('term' in d) openTerm(d.term);
    if ('close' in d) $('#' + d.close).close();
    if ('jump' in d) jumpToRow(d.jump);
    if ('backRow' in d) { $('#paper-dialog').close(); jumpToRow(d.backRow); }
    if (b.id === 'clear-search') { state.search = ''; $('#search').value = ''; renderTable(); $('#search').focus(); }
    if (b.id === 'reset-filters') resetFilters();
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
