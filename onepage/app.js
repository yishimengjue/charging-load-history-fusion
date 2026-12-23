'use strict';

(() => {
  const {papers, methods, terms} = window.RESEARCH;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const methodById = Object.fromEntries(methods.map(m => [m.id, m]));
  const state = {filter:'all', search:'', method:'recent', paper:'timexer', view:'en', anchor:null, fact:'target', evidence:null};
  const readerCache=new Map();
  let sourceRevision=0;
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const rich = value => esc(value).replace(/\[\[([a-z]+)\|([^\]]+)\]\]/g, (_,id,label) => '<button class="term" data-term="'+id+'">'+label+'</button>');
  const flow = (items, green=false) => '<div class="mini-flow'+(green?' green':'')+'">'+items.map((s,i)=>(i?'<i aria-hidden="true">→</i>':'')+'<span>'+rich(s)+'</span>').join('')+'</div>';
  const paperButton = (m,id,label,cls='paper-link') => '<button class="'+cls+'" data-method-paper="'+m.id+':'+id+'">'+esc(label || papers[id].short)+(cls==='paper-link'?'<span>↗</span>':'')+'</button>';
  const taskKeys=['target','horizon','inputs'];
  const searchIndex = m => [m.name,m.role,m.why,m.how,m.badge,m.example,...taskKeys.map(k=>m.primary?window.PAPER_PROFILES[m.primary][k].summary:m.task[k]),...m.refs.map(r=>papers[r.id].title+' '+papers[r.id].short)].join(' ').toLocaleLowerCase();
  function taskCells(m) {
    return taskKeys.map(key=>'<td class="task-cell">'+(m.primary?'<button class="table-fact" data-table-fact="'+m.id+':'+key+'" aria-haspopup="dialog"><span>'+esc(window.PAPER_PROFILES[m.primary][key].summary)+'</span><small>原论文设置 ↗</small></button>':'<div class="task-value">'+esc(m.task[key])+'<small>本文设计</small></div>')+'</td>').join('');
  }

  function renderTable() {
    const shown = methods.filter(m => (state.filter==='all' || m.group===state.filter) && searchIndex(m).includes(state.search.toLocaleLowerCase().trim()));
    $('#method-rows').innerHTML = shown.map(m => {
      const p = papers[m.primary];
      const source = p
        ? paperButton(m,m.primary,m.paperLabel)+'<span class="paper-venue">'+esc(p.venue)+' · '+p.year+'</span><p class="paper-action">'+esc(window.METHOD_LESSONS[m.primary].sourceLine)+'</p><button class="paper-section source-section-link" data-method-paper="'+m.id+':'+m.primary+'">'+esc(m.sectionLabel)+' ↗</button>'+ (m.refs.length>1 ? '<div class="paper-extra"><span>相关对照</span>'+m.refs.slice(1).map(r=>paperButton(m,r.id,null,'secondary-paper')).join('')+'</div>' : '')
        : '<div class="own-paper-label">本文设计</div><p class="own-paper-context">'+esc(m.ownContext)+'</p><button class="own-detail" data-method="'+m.id+'">查看具体流程 ↗</button>';
      return '<tr id="method-'+m.id+'" data-row="'+m.id+'"><td><span class="row-no">'+m.number+'</span><button class="method-name" data-method="'+m.id+'">'+esc(m.name)+'</button><span class="method-role">'+esc(m.role)+'</span><span class="badge '+(m.group==='design'?'design':'')+'">'+esc(m.badge)+'</span></td><td>'+source+'</td>'+taskCells(m)+'<td><div class="cell-copy"><strong class="cell-takeaway">'+esc(m.takeaway)+'</strong>'+rich(m.why)+'</div></td><td><div class="cell-copy cell-how">'+rich(m.how)+'</div>'+flow(m.flow,m.group==='design')+'</td></tr>';
    }).join('');
    $('#empty-state').hidden = shown.length>0;
    $('#result-count').textContent = '显示 '+shown.length+' / '+methods.length+' 个方法';
    $('#clear-search').hidden = !state.search;
    $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===state.filter)));
    updateActiveNav();
  }

  function resetFilters() {
    state.filter='all'; state.search=''; $('#search').value=''; renderTable();
  }

  function jumpToRow(id) {
    if (!methodById[id]) return;
    if (!$('#method-'+id)) resetFilters();
    $$('.highlight').forEach(el=>el.classList.remove('highlight'));
    const row=$('#method-'+id);
    row.classList.add('highlight');
    row.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
    history.replaceState(null,'','#'+id);
    $$('[data-jump]').forEach(b=>b.classList.toggle('active',b.dataset.jump===id));
  }

  function updateActiveNav() {
    const rows=$$('[data-row]');
    if (!rows.length) return;
    const visible=rows.find(r=>r.getBoundingClientRect().bottom>120) || rows[rows.length-1];
    $$('[data-jump]').forEach(b=>b.classList.toggle('active',b.dataset.jump===visible.dataset.row));
  }

  function syncLock() {document.body.classList.toggle('modal-open',!!$('dialog[open]'));}
  function openDialog(id) {const d=$('#'+id);if(!d.open)d.showModal();syncLock();}
  function openTerm(id) {
    const t=terms[id]; if(!t)return;
    $('#term-title').textContent=t.title;
    $('#term-content').innerHTML='<p>'+esc(t.plain)+'</p><div class="example">'+esc(t.example)+'</div><p class="detail">'+esc(t.detail || '')+'</p>';
    openDialog('term-dialog');
  }

  const factLabels={target:'预测对象',horizon:'提前多久预测',inputs:'用了哪些输入',baselines:'和谁比较'};
  function publicationBadges(p,profile) {
    const kind={journal:'期刊',conference:'会议',preprint:'预印本'}[profile.type];
    const metric=profile.metric;
    const venue=profile.type==='preprint'?p.venue.replace(/\s*预印本$/,''):p.venue;
    return '<div class="publication-badges"><span class="publication-venue">'+kind+' · '+esc(venue)+' · '+p.year+'</span><button class="publication-metric" data-paper-metric aria-label="查看'+esc(p.venue)+'影响因子说明">'+(metric?'影响因子 <strong>'+metric.value+'</strong> <span>（'+metric.year+'）</span>':'影响因子不适用')+' <span aria-hidden="true">ⓘ</span></button></div>';
  }

  function paperFacts(profile) {
    return '<div class="paper-facts" aria-label="原论文的预测任务">'+Object.entries(factLabels).map(([key,label])=>'<button class="paper-fact" data-paper-fact="'+key+'" aria-haspopup="dialog"><span>'+label+'<i aria-hidden="true">＋</i></span><strong>'+esc(profile[key].summary)+'</strong></button>').join('')+'</div>';
  }

  function openPaperFact(key) {
    const p=papers[state.paper],profile=window.PAPER_PROFILES[state.paper],fact=profile[key];
    if(!fact)return;
    state.fact=key;
    $('#paper-fact-kicker').textContent=p.short+' · 原论文的预测任务';
    $('#paper-fact-title').textContent=factLabels[key];
    $('#paper-fact-tabs').innerHTML=Object.entries(factLabels).map(([id,label])=>'<button data-paper-fact="'+id+'" aria-pressed="'+(id===key)+'">'+label+'</button>').join('');
    $('#paper-fact-content').innerHTML='<p class="fact-summary">'+esc(fact.summary)+'</p>'+(fact.rows.length?'<table class="fact-table"><caption class="sr-only">'+esc(p.short)+'：'+factLabels[key]+'</caption><tbody>'+fact.rows.map(([label,value])=>'<tr><th scope="row">'+esc(label)+'</th><td>'+esc(value)+'</td></tr>').join('')+'</tbody></table>':'')+(fact.note?'<p class="fact-note">'+esc(fact.note)+'</p>':'')+'<div class="fact-sources"><span>对应原文</span>'+fact.sources.map(s=>'<button data-fact-source="'+esc(s.id)+'">'+esc(s.label)+' ↗</button>').join('')+'</div>';
    openDialog('paper-fact-dialog');
  }

  function openPaperMetric() {
    const p=papers[state.paper],profile=window.PAPER_PROFILES[state.paper],metric=profile.metric;
    $('#term-title').textContent=metric?'影响因子 '+metric.value+'（'+metric.year+'）':'影响因子不适用';
    $('#term-content').innerHTML=metric?'<p>'+esc(p.venue)+'</p><div class="example">'+metric.year+' 年期刊影响因子（JIF） · '+metric.releaseYear+' 年发布</div><p class="detail">JIF反映一本期刊前两年论文在统计年的平均被引用次数。标题旁的年份是指标年份，论文发表年份单独标注。</p><a class="metric-source" href="'+esc(metric.source)+'" target="_blank" rel="noopener noreferrer">'+esc(metric.sourceLabel)+' ↗</a><p class="detail">核对日期：'+esc(profile.checkedAt)+'</p>':'<p>'+esc(p.venue)+' · '+(profile.type==='conference'?'会议论文':'预印本')+'</p><div class="example">期刊影响因子（JIF）是期刊指标。'+(profile.type==='conference'?'这篇论文发表于学术会议。':'这篇论文目前按 arXiv 预印本列示。')+'</div>';
    openDialog('term-dialog');
  }

  function showFactSource(id) {
    if(!readerNode(id))return;
    state.evidence=id;
    $('#paper-fact-dialog').close();
    $$('.fact-evidence').forEach(e=>e.classList.remove('fact-evidence'));
    readerNode(id).classList.add('fact-evidence');
    scrollReaderTo(id,24);
    if(window.matchMedia('(max-width:620px)').matches)$('#reader-scroll').scrollIntoView({block:'center'});
    $('#reader-scroll').focus({preventScroll:true});
  }


  function readerNode(id) {
    const root=$('#reader-document');
    return root ? [...root.querySelectorAll('[id]')].find(e=>e.id===id) : null;
  }

  function captureReadingPosition() {
    const viewport=$('#reader-scroll'),root=$('#reader-document');
    if(!viewport || !root)return null;
    const top=viewport.getBoundingClientRect().top;
    const nodes=[...root.querySelectorAll('p[id],h1[id],h2[id],h3[id],h4[id],figure[id]')];
    const node=nodes.find(e=>e.getBoundingClientRect().bottom>top+14);
    return node?{id:node.id,offset:node.getBoundingClientRect().top-top}:null;
  }

  function scrollReaderTo(id,offset=20) {
    const viewport=$('#reader-scroll'),node=readerNode(id);
    if(!viewport || !node)return;
    viewport.scrollTop+=node.getBoundingClientRect().top-viewport.getBoundingClientRect().top-offset;
  }

  function focusPassage(id) {
    state.anchor=id;
    if($('#reader-toc'))$('#reader-toc').value='';
    $$('.borrowed-passage').forEach(e=>e.classList.toggle('passage-active',e.id===id));
    $$('[data-highlight]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.highlight===id)));
    scrollReaderTo(id,28);
  }

  async function renderSource(position=null) {
    const m=methodById[state.method],p=papers[state.paper],revision=++sourceRevision;
    if(!p){renderDesign(m);return;}
    let data=readerCache.get(state.paper);
    if(!data){
      data=fetch('papers/'+state.paper+'.json').then(r=>{if(!r.ok)throw new Error('reader unavailable');return r.json();});
      readerCache.set(state.paper,data);
    }
    $('#source-pane').innerHTML='<div class="reader-loading">正在打开论文…</div>';
    try {
      data=await data;
      if(revision!==sourceRevision)return;
      const zh=state.view==='zh',isAbstract=data.scope==='abstract',profile=window.PAPER_PROFILES[state.paper];
      const targets=data.targets;
      if(!targets.some(t=>t.id===state.anchor))state.anchor=targets[0]?.id || null;
      const options=data.toc.map(t=>'<option value="'+esc(t.id)+'">'+esc((t.level===3?'　':'')+(zh?t.zh:t.en))+'</option>').join('');
      $('#source-pane').innerHTML='<div class="source-heading"><div class="pane-label"><span>原论文'+(isAbstract?' · 公开摘要':'')+'</span><a class="external-link" href="'+esc(data.pdf || data.source)+'" target="_blank" rel="noopener noreferrer">'+(isAbstract?'论文出处':'原版PDF')+' ↗</a></div><div class="paper-title-row"><h3>'+esc(p.title)+'</h3>'+publicationBadges(p,profile)+'</div><p class="source-meta">'+esc(p.authors)+'</p>'+paperFacts(profile)+'</div><div class="reader-controls"><div class="reader-language"><button data-source-view="en" aria-pressed="'+(!zh)+'">'+(isAbstract?'摘要原文':'原文全文')+'</button><button data-source-view="zh" aria-pressed="'+zh+'">'+(isAbstract?'摘要中文':'全文中文')+'</button></div><label class="chapter-select"><span class="sr-only">论文目录</span><select id="reader-toc" aria-label="论文目录"><option value="">目录</option>'+options+'</select></label><button class="reader-start" data-reader-start>从头阅读 ↑</button></div><div class="reader-targets"><span>借鉴片段</span>'+targets.map((t,i)=>'<button data-highlight="'+esc(t.id)+'" aria-pressed="'+(t.id===state.anchor)+'">'+(targets.length>1?(i+1)+' · ':'')+esc(t.label)+'</button>').join('')+'</div><div class="reader-scroll" id="reader-scroll" tabindex="0" aria-label="'+(zh?'中文全文阅读区':'原文全文阅读区')+'"><div class="reader-document" id="reader-document" lang="'+(zh?'zh-CN':'en')+'">'+data[state.view]+'</div></div><div class="reader-foot"><span>'+(zh?(isAbstract?'摘要译文 · 借鉴片段已校对':'全文机译 · 高亮段落已校对'):'同一篇论文 · 原文与译文按段落对应')+'</span><span>'+(isAbstract?'当前来源提供摘要':'图表、公式与参考文献保留原样')+'</span></div>';
      $$('.borrowed-passage').forEach(e=>e.classList.toggle('passage-active',e.id===state.anchor));
      if(state.evidence && readerNode(state.evidence))readerNode(state.evidence).classList.add('fact-evidence');
      if(position && readerNode(position.id))scrollReaderTo(position.id,position.offset);
      else if(state.anchor)focusPassage(state.anchor);
      if(position)$('[data-source-view="'+state.view+'"]').focus({preventScroll:true});
      renderOurs(data);
    } catch(error) {
      if(revision!==sourceRevision)return;
      $('#source-pane').innerHTML='<div class="reader-loading">论文阅读版暂未打开。<a href="'+esc(p.reader)+'" target="_blank" rel="noopener noreferrer">查看原论文 ↗</a></div>';
    }
  }

  function renderDesign(m) {
    const visual=window.METHOD_VISUALS[m.id];
    $('#source-pane').innerHTML='<div class="source-heading"><div class="pane-label"><span>本文设计</span><span>与前述方法的连接</span></div><h3 class="design-source-title">'+esc(m.name)+'</h3></div><div class="design-reader"><div class="design-context">'+esc(m.ownContext)+'</div>'+visual.svg+'<div class="design-caption">'+esc(m.designNote)+'</div></div>';
  }

  function lessonFlow(part,kind,parallel=false) {
    return '<section class="lesson-flow '+kind+'"><h4>'+esc(part.title)+'</h4><ol'+(parallel?' class="parallel-flow"':'')+'>'+part.steps.map(([title,caption],i)=>'<li><span class="flow-dot" aria-hidden="true">'+(parallel&&i<2?(i?'B':'A'):i+1)+'</span><div><strong>'+rich(title)+'</strong><small>'+rich(caption)+'</small></div></li>').join('')+'</ol></section>';
  }

  function patchExplanation() {
    const hours=Array.from({length:12},(_,i)=>'<span>'+String(i).padStart(2,'0')+'</span>').join('');
    return '<section class="patch-explanation" aria-label="TimeXer分片与逐小时输出"><h4>12小时是一组输入，输出仍逐小时</h4><div class="patch-scale"><div><strong>1小时</strong><span>输入间隔</span></div><div><strong>12小时</strong><span>每片长度</span></div><div><strong>1小时</strong><span>输出间隔</span></div></div><div class="patch-hours" aria-label="一个片段中的12个小时位置">'+hours+'</div><p class="patch-caption">一片内的12个值，按小时顺序一起编码</p><ol class="patch-process"><li><b>14片 × 每片12个值</b><span>每片映射为64维表示，不取均值</span></li><li><b>加入片段位置，学习时间联系</b><span>片内区分小时位置，片间区分先后</span></li><li><b>输出24个逐小时负荷值</b><span>每个目标小时都有自己的预测</span></li></ol><p class="patch-note">12小时是当前设置。分片会影响局部变化的学习，是否适合尖峰需单独比较。</p><button class="term" data-term="patch">查看分片解释 ＋</button></section>';
  }

  function renderOurs(data=null) {
    const m=methodById[state.method],v=window.METHOD_VISUALS[m.id],lesson=window.METHOD_LESSONS[state.paper||m.id];
    const sourceLinks=lesson.sources.length?'<div class="lesson-sources">'+lesson.sources.map(([id,label])=>'<button data-fact-source="'+esc(id)+'">'+esc(label)+' ↖</button>').join('')+'</div>':'';
    const detailed=m.primary===state.paper?'<details class="construction-detail"><summary>展开本研究的具体构造</summary><div class="visual-board">'+v.svg+'</div><span class="visual-caption">结构示意</span></details>':'';
    $('#ours-pane').innerHTML='<div class="pane-label"><span>做法与理由</span><span class="lesson-scope">'+esc(lesson.scope)+'</span></div><h3>'+esc(m.name)+'</h3><p class="lesson-need">'+esc(lesson.question)+'</p>'+lessonFlow(lesson.original,'source',m.id==='fusion')+sourceLinks+'<div class="lesson-bridge"><span>本研究因此采用 <i aria-hidden="true">↓</i></span><p>'+esc(lesson.bridge)+'</p></div>'+lessonFlow(lesson.ours,'ours')+(state.paper==='timexer'?patchExplanation():'')+'<p class="lesson-payoff">'+esc(lesson.payoff)+'</p>'+detailed+'<div class="diagram-terms">'+v.terms.map(id=>'<button data-term="'+id+'">'+esc(terms[id].title)+' ＋</button>').join('')+'</div><button class="back-to-row" data-back-row="'+m.id+'">回到方法表格 ↗</button>';
  }

  function renderReader() {
    const m=methodById[state.method],p=papers[state.paper];
    $('#paper-dialog-title').textContent=m.name;
    $('#dialog-kicker').textContent=p?'论文全文 · 借鉴片段 · 方法图解':'方法图解';
    $('#paper-switcher').hidden=!m.refs.length;
    $('#paper-switcher').innerHTML=m.refs.length?'<span>对应论文</span>'+m.refs.map(r=>'<button data-switch-paper="'+r.id+'" aria-pressed="'+(r.id===state.paper)+'">'+esc(papers[r.id].short)+'</button>').join(''):'';
    const ready=renderSource();renderOurs();
    $('#source-pane').scrollTop=0;$('#ours-pane').scrollTop=0;$('.paper-comparison').scrollTop=0;
    return ready;
  }

  function openMethod(id,paper) {
    const m=methodById[id];if(!m)return;
    state.method=id;state.paper=paper || m.primary || null;state.view='en';state.anchor=null;state.evidence=null;
    const ready=renderReader();openDialog('paper-dialog');return ready;
  }

  document.addEventListener('click',e=>{
    const a=e.target.closest('#reader-document a[href^="#"]');
    if(a){e.preventDefault();scrollReaderTo(a.getAttribute('href').slice(1));return;}
    const b=e.target.closest('button');if(!b)return;
    const d=b.dataset;
    if('filter' in d){state.filter=d.filter;renderTable();}
    if('methodPaper' in d){const [m,p]=d.methodPaper.split(':');openMethod(m,p);}
    if('method' in d)openMethod(d.method);
    if('tableFact' in d){const [m,key]=d.tableFact.split(':');openMethod(m).then(()=>{if(state.method===m && $('#paper-dialog').open)openPaperFact(key);});}
    if('switchPaper' in d){state.paper=d.switchPaper;state.view='en';state.anchor=null;state.evidence=null;renderReader();}
    if('paperFact' in d)openPaperFact(d.paperFact);
    if('paperMetric' in d)openPaperMetric();
    if('factSource' in d)showFactSource(d.factSource);
    if('sourceView' in d){
      if(d.sourceView===state.view)return;
      const position=captureReadingPosition();state.view=d.sourceView;renderSource(position);
    }
    if('highlight' in d)focusPassage(d.highlight);
    if('readerStart' in d)$('#reader-scroll').scrollTop=0;
    if('term' in d)openTerm(d.term);
    if('close' in d)$('#'+d.close).close();
    if('jump' in d)jumpToRow(d.jump);
    if('backRow' in d){$('#paper-dialog').close();jumpToRow(d.backRow);}
    if(b.id==='clear-search'){state.search='';$('#search').value='';renderTable();$('#search').focus();}
    if(b.id==='reset-filters')resetFilters();
  });
  document.addEventListener('change',e=>{if(e.target.id==='reader-toc' && e.target.value)scrollReaderTo(e.target.value);});
  $('#search').addEventListener('input',e=>{state.search=e.target.value;renderTable();});
  $$('dialog').forEach(d=>{
    d.addEventListener('close',syncLock);
    d.addEventListener('click',e=>{
      if(e.target!==d)return;
      const box=d.getBoundingClientRect();
      if(e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom)d.close();
    });
  });
  window.addEventListener('scroll',updateActiveNav,{passive:true});
  $('#method-nav').innerHTML=methods.map(m=>'<button data-jump="'+m.id+'"><span>'+m.number+'</span>'+esc(m.nav)+'</button>').join('');
  renderTable();
  const initial=location.hash.slice(1);
  if(methodById[initial])jumpToRow(initial);
})();
