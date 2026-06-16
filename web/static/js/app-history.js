// ═══════════════════════════════════════════════════
// HISTÓRICO DE PLANOS
// ═══════════════════════════════════════════════════

function histKey(turmaKey, semanaIdx){
  return `er_hist_${turmaKey}_${semanaIdx}`;
}

function salvarPlanoNoHistorico(p){
  const key = histKey(p.turmaKey, p.semanaIdx);
  const entry = {
    turmaKey: p.turmaKey, semanaIdx: p.semanaIdx,
    label: TURMAS[p.turmaKey]?.label||p.turmaKey,
    semLabel: SEMANAS[p.semanaIdx]?.l||'',
    semN: SEMANAS[p.semanaIdx]?.n||'',
    bim: SEMANAS[p.semanaIdx]?.bim||'',
    modo: p.modo||'padrao', salvadoEm: new Date().toISOString(),
    review: p.review, grade: p.grade, dias: p.dias, cfg: p.cfg, sem: p.sem
  };
  try{ localStorage.setItem(key, JSON.stringify(entry)); return true; }
  catch(e){ console.warn('Histórico: localStorage cheio',e); return false; }
}

function salvarHistorico(){ S.planos.forEach(salvarPlanoNoHistorico); }

function salvarEdicoesHistorico(){
  saveReviewToPlan(S.activePlan);
  const p=S.planos[S.activePlan];
  if(!p){alert('Nenhum plano ativo.');return;}
  if(salvarPlanoNoHistorico(p)){
    alert(`✅ Alterações salvas no histórico — ${TURMAS[p.turmaKey]?.label||''}, Sem ${SEMANAS[p.semanaIdx]?.n||''}.`);
    try{renderProgressSemanas();}catch(e){}
  } else {
    alert('❌ Não foi possível salvar.');
  }
}

function getHistoricoAll(){
  const items = [];
  for(let i=0;i<localStorage.length;i++){
    const k = localStorage.key(i);
    if(!k.startsWith('er_hist_')) continue;
    try{ const v = JSON.parse(localStorage.getItem(k)); if(v) items.push({...v, _key: k}); }catch(e){}
  }
  items.sort((a,b)=> (b.semanaIdx||0)-(a.semanaIdx||0));
  return items;
}

function renderHist(){
  const turmaF = document.getElementById('hf-turma')?.value||'';
  const bimF = document.getElementById('hf-bim')?.value||'';
  let items = getHistoricoAll();
  if(turmaF) items = items.filter(x=>x.turmaKey===turmaF);
  if(bimF) items = items.filter(x=>x.bim===bimF);
  const el = document.getElementById('hist-list');
  if(!el) return;
  if(!items.length){ el.innerHTML='<div class="al al-i">Nenhum plano encontrado.</div>'; return; }
  el.innerHTML = items.map(item=>{
    const dt = item.salvadoEm ? new Date(item.salvadoEm).toLocaleDateString('pt-BR') : '';
    return `<div class="hist-item" data-key="${item._key}" onclick="histItemClick(event,'${item._key}')">
      <span class="hrec-ic"><svg class="ic" style="width:16px;height:16px"><use href="#i-doc"/></svg></span>
      <div style="flex:1"><div class="hist-title">${item.label} — Semana ${item.semN} (${item.semLabel})</div>
      <div class="hist-meta">${item.bim} Bimestre · ${dt}</div></div>
      <span class="hist-bim">${item.bim} Bim</span>
      <button class="btn bo" style="padding:5px 10px;font-size:11px" onclick="event.stopPropagation();deleteHistItem('${item._key}')"><svg class="ic" style="width:13px;height:13px"><use href="#i-trash"/></svg></button>
    </div>`;
  }).join('');
}

function carregarDoHistorico(key){
  const raw = localStorage.getItem(key);
  if(!raw) return alert('Plano não encontrado.');
  const entry = JSON.parse(raw);
  const plano = {
    fileName:`[Histórico] ${entry.label} Sem ${entry.semN}`, turmaKey:entry.turmaKey, semanaIdx:entry.semanaIdx,
    cfg:entry.cfg||TURMAS[entry.turmaKey], sem:entry.sem||SEMANAS[entry.semanaIdx],
    dias:(entry.dias&&entry.dias.length===5)?entry.dias:getDatas((SEMANAS[entry.semanaIdx]||{}).s||'2026-01-19'),
    grade:entry.grade||{}, modo:entry.modo||'padrao', review:entry.review||{}
  };
  S.planos=[plano]; S.activePlan=0;
  renderPlanTabs(); loadPlanToReview(0); show('scr-rev');
}

function histItemClick(event, key){
  if(event.target.type==='checkbox'||event.target.closest('button')) return;
  carregarDoHistorico(key);
}

function deleteHistItem(key){
  if(!confirm('Remover este plano do histórico?')) return;
  localStorage.removeItem(key); renderHist();
}

function clearHist(){
  if(!confirm('Apagar TODO o histórico?')) return;
  const keys=[]; for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('er_hist_'))keys.push(k);}
  keys.forEach(k=>localStorage.removeItem(k)); renderHist();
}