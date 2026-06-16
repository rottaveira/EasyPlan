// ═══════════════════════════════════════════════════
// BANCO DE CONTEÚDOS
// ═══════════════════════════════════════════════════

function getBancoAll(){
  const raw = localStorage.getItem('er_banco');
  try{ return JSON.parse(raw)||[]; }catch(e){ return []; }
}
function saveBancoAll(items){ localStorage.setItem('er_banco', JSON.stringify(items)); }

function saveBanco(){
  const titulo = document.getElementById('bc-titulo').value.trim();
  if(!titulo){ alert('Informe o título/tema.'); return; }
  const item = {
    id: Date.now(),
    turmaKey: document.getElementById('bc-turma').value,
    turmaLabel: TURMAS[document.getElementById('bc-turma').value]?.label||'',
    bim: document.getElementById('bc-bim').value, titulo,
    crescer: document.getElementById('bc-crescer').value.trim(),
    compartilhar: document.getElementById('bc-compartilhar').value.trim(),
    tags: document.getElementById('bc-tags').value.split(',').map(t=>t.trim()).filter(Boolean),
    obs: document.getElementById('bc-obs').value.trim(),
    criadoEm: new Date().toISOString()
  };
  const items = getBancoAll(); items.unshift(item); saveBancoAll(items);
  ['bc-titulo','bc-crescer','bc-compartilhar','bc-tags','bc-obs'].forEach(id=>document.getElementById(id).value='');
  renderBanco(); alert('✅ Salvo no banco de conteúdos!');
}

function salvarPlanosNoBanco(){
  let count=0;
  S.planos.forEach(p=>{
    const GRADE = p.cfg?.segTipo==='F2'?GRADE_F2:GRADE_F1;
    let conteudo=null;
    GRADE.forEach((row,hi)=>{
      if(row.tipo==='lanche') return;
      const v = p.grade[hi]?.[p.cfg?.diaER];
      if(v&&typeof v==='object'&&v.conteudo) conteudo=v;
    });
    if(!conteudo) return;
    const item = {
      id: Date.now()+Math.random(), turmaKey: p.turmaKey,
      turmaLabel: TURMAS[p.turmaKey]?.label||p.turmaKey,
      bim: p.sem?.bim||'', titulo: conteudo.conteudo||'Sem título',
      crescer: conteudo.crescer||'', compartilhar: conteudo.compartilhar||'',
      tags: [], obs: p.review?.obs||'', criadoEm: new Date().toISOString(), autoSalvo: true
    };
    const items = getBancoAll();
    const jaExiste = items.some(x=>x.turmaKey===p.turmaKey&&x.bim===p.sem?.bim&&x.titulo===item.titulo);
    if(!jaExiste){ items.unshift(item); saveBancoAll(items); count++; }
  });
  alert(count>0?`✅ ${count} plano(s) salvos no banco!`:'Nenhum conteúdo novo para salvar.');
}

function renderBanco(){
  const turmaF = document.getElementById('bf-turma')?.value||'';
  const bimF = document.getElementById('bf-bim')?.value||'';
  const busca = (document.getElementById('bf-busca')?.value||'').toLowerCase();
  let items = getBancoAll();
  if(turmaF) items = items.filter(x=>x.turmaKey===turmaF);
  if(bimF) items = items.filter(x=>x.bim===bimF);
  if(busca) items = items.filter(x=>(x.titulo+x.crescer+x.compartilhar+x.obs+(x.tags||[]).join(' ')).toLowerCase().includes(busca));
  const el = document.getElementById('banco-list');
  if(!el) return;
  if(!items.length){ el.innerHTML='<div class="al al-i">Nenhum conteúdo encontrado.</div>'; return; }
  el.innerHTML = items.map(item=>{
    const dt = item.criadoEm ? new Date(item.criadoEm).toLocaleDateString('pt-BR') : '';
    const tags = (item.tags||[]).map(t=>`<span class="bc-tag">${t}</span>`).join('');
    return `<div class="banco-card"><div class="bc-top"><div style="flex:1"><div class="bc-titulo">${item.titulo}</div>
      <div style="margin-top:3px"><span class="bc-turma">${item.turmaLabel||item.turmaKey}</span>
      <span class="bc-bim" style="margin-left:4px">${item.bim} Bim</span>
      ${item.autoSalvo?'<span style="font-size:10px;color:#aaa;margin-left:6px">auto</span>':''}
      <span style="font-size:10px;color:#aaa;margin-left:6px">${dt}</span></div></div>
      <button class="bc-rm" onclick="deleteBancoItem(${item.id})">×</button></div>
      ${item.crescer?`<div class="bc-body"><span class="rel-sec-lbl">CRESCER:</span> ${item.crescer}</div>`:''}
      ${item.compartilhar?`<div class="bc-body"><span class="rel-sec-lbl">COMPARTILHAR:</span> ${item.compartilhar}</div>`:''}
      ${tags?`<div style="margin-top:6px">${tags}</div>`:''}</div>`;
  }).join('');
}

function deleteBancoItem(id){
  if(!confirm('Remover este item?')) return;
  saveBancoAll(getBancoAll().filter(x=>x.id!==id)); renderBanco();
}