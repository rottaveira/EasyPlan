function goFiles(){
  const k=document.getElementById('apikey').value.trim();
  if(!k){errCfg('Cole sua chave API OpenAI.');return;}
  if(!k.startsWith('sk-')){errCfg('Chave inválida. Deve começar com sk-');return;}
  localStorage.setItem('er_apikey',k);
  show('scr-files');
}
function errCfg(m){const e=document.getElementById('err-cfg');e.textContent=m;e.style.display='block';setTimeout(()=>e.style.display='none',6000);}
function errFiles(m){const e=document.getElementById('err-files');e.textContent=m;e.style.display='block';setTimeout(()=>e.style.display='none',6000);}

// ═══ ARQUIVOS ═══
const dz=document.getElementById('dropz');
dz.addEventListener('dragover',e=>{e.preventDefault();dz.classList.add('dg');});
dz.addEventListener('dragleave',()=>dz.classList.remove('dg'));
dz.addEventListener('drop',e=>{e.preventDefault();dz.classList.remove('dg');addFiles(e.dataTransfer.files);});
function handleFiles(e){addFiles(e.target.files);}

async function addFiles(fileList){
  for(const file of fileList){
    if(file.size>10*1024*1024){errFiles(`${file.name} é grande demais (máx 10MB).`);continue;}
    const id=Date.now()+Math.random();
    const item={id,nome:file.name,texto:"",turmaKeys:["3ano"],semanaBase:"",overrides:{},status:"lendo"};
    S.files.push(item);
    renderFiles();
    // Extrair texto
    const ext=file.name.split('.').pop().toLowerCase();
    try{
      if(ext==='txt'){item.texto=await file.text();}
      else if(ext==='docx'){const ab=await file.arrayBuffer();const r=await mammoth.extractRawText({arrayBuffer:ab});item.texto=r.value;}
      else if(ext==='pdf'){item.texto=await extractPDF(file);}
      item.status="ok";
    }catch(err){item.status="erro";item.texto="";}
    renderFiles();
  }
}

async function extractPDF(file){
  pdfjsLib.GlobalWorkerOptions.workerSrc='';
  pdfjsLib.GlobalWorkerOptions.disableWorker=true;
  const ab=await file.arrayBuffer();
  const pdf=await pdfjsLib.getDocument({data:ab}).promise;
  let txt='';
  for(let i=1;i<=pdf.numPages;i++){const pg=await pdf.getPage(i);const c=await pg.getTextContent();txt+=c.items.map(x=>x.str).join(' ')+'\n';}
  return txt;
}

function getSemanaDatos(semIdx, turmaKey){
  if(semIdx===''||semIdx===null||semIdx===undefined)return null;
  const sem=SEMANAS[semIdx];
  if(!sem)return null;
  const dias=getDatas(sem.s);
  const semAulaDias=dias.filter(d=>d.semAula);
  const eventoDias=dias.filter(d=>d.evento);
  let erDayStatus=null;
  if(turmaKey){
    const cfg=TURMAS[turmaKey];
    if(cfg){
      const diaIdx=['segunda','terca','quarta','quinta','sexta'].indexOf(cfg.diaER);
      if(diaIdx>=0&&dias[diaIdx]){
        const diaER=dias[diaIdx];
        if(diaER.semAula) erDayStatus={tipo:'sem_aula',motivo:diaER.semAula,fmt:diaER.fmt,diaName:cfg.diaER};
        else if(diaER.evento) erDayStatus={tipo:'evento',motivo:diaER.evento,fmt:diaER.fmt,diaName:cfg.diaER};
        else erDayStatus={tipo:'ok',fmt:diaER.fmt,diaName:cfg.diaER};
      }
    }
  }
  return{sem,dias,semAulaDias,eventoDias,erDayStatus};
}

function renderFiles(){
  const c=document.getElementById('filelist');
  const DIA_LABEL={segunda:'Segunda',terca:'Terça',quarta:'Quarta',quinta:'Quinta',sexta:'Sexta'};
  const _ALL=computeAtribuicoesAll();
  c.innerHTML=S.files.map(f=>{
    // Migração de formatos antigos
    if(!f.turmaKeys){ f.turmaKeys = f.turmaKey ? [f.turmaKey] : ['3ano']; }
    if(f.semanaBase===undefined||f.semanaBase===null){
      f.semanaBase = (f.semanaIdxs&&f.semanaIdxs.length) ? Number(f.semanaIdxs[0]) :
                     (f.semanaIdx!==''&&f.semanaIdx!=null) ? Number(f.semanaIdx) : '';
    }
    if(!f.overrides)f.overrides={};

    const atribs = (f.semanaBase==='')? [] : (_ALL.byFile[String(f.id)]||[]);
    const ocupBefore = _ALL.ocupBefore[String(f.id)]||{};
    const temSemAula = atribs.some(a=>a.status?.tipo==='sem_aula');
    const temPendente = atribs.some(a=>a.semanaIdx==null);

    // ── Painel de resolução turma → semana ──
    let resolHtml='';
    if(f.semanaBase===''){
      resolHtml=`<div style="font-size:11px;color:#888;padding:6px 0">Escolha a semana base para o sistema calcular a semana de cada turma.</div>`;
    } else {
      resolHtml = atribs.map(a=>{
        const cfg=TURMAS[a.turmaKey];
        const diaLbl=DIA_LABEL[cfg?.diaER]||cfg?.diaER||'';
        let statusHtml='', saltosHtml='';
        if(a.semanaIdx==null){
          statusHtml=`<span style="font-size:11px;font-weight:700;color:#c00">Não resolvido — escolha manualmente</span>`;
        } else {
          const sN=SEMANAS[a.semanaIdx]?.n;
          const st=a.status;
          const icon = st?.tipo==='sem_aula'?'✕': st?.tipo==='evento'?'!':'✓';
          const extra = st?.tipo==='sem_aula'?` — <strong style="color:#c00">${st.motivo}</strong>`: st?.tipo==='evento'?` — <span style="color:#7a5a00">${st.motivo}</span>`:'';
          statusHtml=`<span style="font-size:11px;color:#333"><strong style="color:var(--blue)">Sem ${sN}</strong> · ${diaLbl} ${st?.fmt||''} ${icon}${extra}</span>`;
          if(a.auto&&a.saltos.length){
            saltosHtml=`<div style="font-size:10px;color:#7a5a00;margin-top:2px;line-height:1.5">${a.saltos.map(s=>`↪ Sem ${s.semN} pulada: ${diaLbl} ${s.fmt} — ${s.motivo}`).join('<br>')}<br><span style="color:#2e7a1e">→ Avançado automaticamente para a Sem ${SEMANAS[a.semanaIdx]?.n}.</span></div>`;
          }
        }
        const autoR=resolverSemanaParaTurma(a.turmaKey, f.semanaBase, 8, ocupBefore);
        const autoLabel = autoR.idx!=null ? `Auto → Sem ${SEMANAS[autoR.idx]?.n}` : 'Auto (não resolvido)';
        const ovVal = (f.overrides[a.turmaKey]!=null && f.overrides[a.turmaKey]!=='' && f.overrides[a.turmaKey]!=='auto') ? String(f.overrides[a.turmaKey]) : 'auto';
        const ovSel=`<select onchange="setOverride('${f.id}','${a.turmaKey}',this.value)" style="font-size:10px;padding:3px 6px;border-radius:5px;border:1px solid var(--line)">
          <option value="auto"${ovVal==='auto'?' selected':''}>${autoLabel}</option>
          ${SEMANAS.map((s,i)=>`<option value="${i}"${ovVal===String(i)?' selected':''}>Sem ${s.n} — ${s.l}</option>`).join('')}
        </select>`;
        let conflitoHtml='', histHtml='';
        if(a.conflito){
          conflitoHtml=`<div style="margin-top:4px;padding:6px 9px;background:#fff0f0;border:1.5px solid #f0a0a0;border-radius:6px;font-size:10.5px;color:#8b0000;font-weight:600">REPETIÇÃO: ${cfg?.label||a.turmaKey} já tem plano na Sem ${SEMANAS[a.semanaIdx]?.n} (arquivo «${a.conflito}»). Serão 2 planos na MESMA semana para a MESMA turma.</div>`;
        }
        if(a.semanaIdx!=null && localStorage.getItem(histKey(a.turmaKey,a.semanaIdx))){
          histHtml=`<div style="margin-top:3px;font-size:10px;color:#888">Já existe plano no histórico para esta turma/semana — será substituído ao gerar.</div>`;
        }
        return `<div style="display:flex;align-items:flex-start;gap:10px;padding:7px 10px;border:1.5px solid ${a.conflito?'#f0a0a0':'var(--line)'};border-radius:7px;margin-bottom:5px;background:${a.conflito?'#fffafa':'white'};flex-wrap:wrap">
          <span style="font-size:11px;font-weight:700;color:white;background:var(--blue);padding:3px 9px;border-radius:12px;white-space:nowrap">${cfg?.label||a.turmaKey}</span>
          <div style="flex:1;min-width:180px">${statusHtml}${saltosHtml}${conflitoHtml}${histHtml}</div>
          ${ovSel}
        </div>`;
      }).join('');
    }

    // ── Strips das semanas envolvidas (dias letivos de cada uma) ──
    let stripsHtml='';
    if(atribs.length){
      const semUsadas=[...new Set(atribs.filter(a=>a.semanaIdx!=null).map(a=>a.semanaIdx))].sort((a,b)=>a-b);
      stripsHtml = semUsadas.map(si=>{
        const tkRef=(atribs.find(a=>a.semanaIdx===si)||{}).turmaKey;
        return weekStrip(si, tkRef);
      }).join('');
      if(stripsHtml) stripsHtml=`<div style="margin-top:8px;padding:8px 10px;background:#fafbfc;border:1px solid var(--line);border-radius:7px"><div style="font-size:10px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.4px;margin-bottom:4px">Semanas envolvidas</div>${stripsHtml}</div>`;
    }

    // ── Aviso sem-aula (override manual caiu em feriado) ──
    let forcarHtml='';
    if(temSemAula){
      forcarHtml=`<div class="sem-aula-er bloqueado" style="margin-top:8px">
        <div class="sa-icon"><svg class="ic" style="width:20px;height:20px"><use href="#i-alert"/></svg></div>
        <div class="sa-body">
          <div class="sa-title">Prof. Matheus — Há turma(s) com dia de E.R. não letivo</div>
          <div class="sa-desc">Alguma semana selecionada manualmente cai em feriado/recesso para a turma. Ajuste a semana ou marque abaixo.</div>
          <div class="sa-toggle">
            <input type="checkbox" id="forcar-${f.id}" ${f.forcarGerar?'checked':''} onchange="setForcarGerar('${f.id}',this.checked)">
            <label for="forcar-${f.id}">Gerei aula mesmo assim (registrar "não houve aula")</label>
          </div>
        </div>
      </div>`;
    }

    // ── Hint de quantos planos ──
    let hintHtml='';
    if(atribs.length && !temPendente){
      const lista=atribs.filter(a=>a.semanaIdx!=null).map(a=>`${TURMAS[a.turmaKey]?.label} (Sem ${SEMANAS[a.semanaIdx]?.n})`).join(', ');
      hintHtml=`<div class="sem-multi-hint">Gerará <strong>${atribs.length} plano(s)</strong>: ${lista}</div>`;
    }

    return `
    <div class="fileitem" style="flex-wrap:wrap" draggable="true"
         ondragstart="dragStart(event,'${f.id}')" ondragend="dragEnd(event)"
         ondragover="dragOver(event,'${f.id}')" ondrop="dropFile(event,'${f.id}')" ondragleave="dragLeave(event)">
      <div style="display:flex;align-items:center;gap:10px;width:100%">
        <span class="drag-handle" title="Arraste para reordenar">⠿</span>
        <span class="ico"><svg class="ic" style="width:18px;height:18px"><use href="#i-doc"/></svg></span>
        <span class="nm">${f.nome}</span>
        <span class="badge ${f.status==='ok'?'badge-ok':'badge-wait'}">${f.status==='lendo'?'lendo...':f.status==='erro'?'erro leitura':'lido ✓'}</span>
        <span style="margin-left:auto"></span>
        <button class="rm" onclick="removeFile('${f.id}')">×</button>
      </div>
      <div style="width:100%;padding:8px 8px 2px 40px">
        <div style="font-size:11px;font-weight:600;color:var(--ink);margin-bottom:6px">Turmas que receberão este plano:</div>
        <div class="turma-chips">
          <div class="turma-chip-grp">Fund. 1 — tarde</div>
          ${['3ano','4ano','5ano'].map(tk=>`<span class="turma-chip ${f.turmaKeys.includes(tk)?'on':''}" onclick="toggleTurma('${f.id}','${tk}')">${TURMAS[tk].label}</span>`).join('')}
          <div class="turma-chip-grp">Fund. 2 / EM — manhã</div>
          ${['6ano','7ano','8ano','9ano','1em'].map(tk=>`<span class="turma-chip ${f.turmaKeys.includes(tk)?'on':''}" onclick="toggleTurma('${f.id}','${tk}')">${TURMAS[tk].label}</span>`).join('')}
        </div>
      </div>
      <div style="width:100%;padding:8px 8px 2px 40px">
        <div style="font-size:11px;font-weight:600;color:var(--ink);margin-bottom:6px">Semana base da aula <span style="font-weight:400;color:#888">(quando a aula aconteceu primeiro)</span>:</div>
        <select onchange="setSemanaBase('${f.id}',this.value)" style="min-width:220px;font-size:12px;padding:6px 8px;border-radius:6px;border:1px solid var(--line)">
          <option value="">Selecione a semana...</option>
          ${SEMANAS.map((s,i)=>`<option value="${i}"${String(f.semanaBase)===String(i)?' selected':''}>Sem ${s.n} — ${s.l} (${s.bim} Bim)</option>`).join('')}
        </select>
        <div style="margin-top:8px">
          <div style="font-size:11px;font-weight:600;color:var(--ink);margin-bottom:5px">Semana calculada por turma:</div>
          ${resolHtml}
        </div>
        ${hintHtml}
        ${stripsHtml}
        ${forcarHtml}
      </div>
    </div>`;
  }).join('');
  renderProgressSemanas();
}
function toggleTurma(id,tk){
  const f=S.files.find(x=>String(x.id)===String(id));
  if(!f)return;
  if(!f.turmaKeys)f.turmaKeys=[];
  const i=f.turmaKeys.indexOf(tk);
  if(i>=0){
    if(f.turmaKeys.length===1){return;} // não deixa remover a última
    f.turmaKeys.splice(i,1);
  } else {
    f.turmaKeys.push(tk);
  }
  renderFiles();
}
function renderProgressSemanas(){
  const card=document.getElementById('prog-semanas-card');
  const cont=document.getElementById('prog-semanas');
  if(!card||!cont)return;
  // Coletar do histórico: turma -> set de semanaIdx
  const hist=getHistoricoAll();
  const porTurma={};
  hist.forEach(item=>{
    if(!porTurma[item.turmaKey])porTurma[item.turmaKey]=new Set();
    porTurma[item.turmaKey].add(Number(item.semanaIdx));
  });
  const turmasComDados=Object.keys(porTurma);
  if(turmasComDados.length===0){ card.style.display='none'; return; }
  card.style.display='block';

  const ordem=['3ano','4ano','5ano','6ano','7ano','8ano','9ano','1em'];
  const totalSem=SEMANAS.length;
  cont.innerHTML=ordem.filter(tk=>porTurma[tk]).map(tk=>{
    const feitas=porTurma[tk];
    const nFeitas=feitas.size;
    const pct=Math.round((nFeitas/totalSem)*100);
    const weeks=SEMANAS.map((s,i)=>`<div class="pt-week ${feitas.has(i)?'done':''}" title="Semana ${s.n}${feitas.has(i)?' ✓ feito':' — falta'}">${s.n}</div>`).join('');
    return `<div class="pt-card">
      <div class="pt-card-hd">${TURMAS[tk]?.label||tk}</div>
      <div class="pt-weeks">${weeks}</div>
      <div class="pt-progress-bar"><div class="pt-progress-fill" style="width:${pct}%"></div></div>
      <div class="pt-stat">${nFeitas} de ${totalSem} semanas · ${pct}%</div>
    </div>`;
  }).join('');
}

// ── Semana base + resolução automática por feriado ──
function setSemanaBase(id,v){
  const f=S.files.find(x=>String(x.id)===String(id));
  if(!f)return;
  f.semanaBase = v===''?'':Number(v);
  renderFiles();
}
function setOverride(id,tk,v){
  const f=S.files.find(x=>String(x.id)===String(id));
  if(!f)return;
  if(!f.overrides)f.overrides={};
  if(v==='auto'){ delete f.overrides[tk]; } else { f.overrides[tk]=Number(v); }
  renderFiles();
}
// Eventos que IMPEDEM a aula de E.R. de acontecer (avançam a semana automaticamente).
// Eventos fora desta lista (projetos, festas...) apenas geram aviso ⚠️ — a aula acontece normalmente.
const EVENTOS_BLOQUEANTES = ['Encontro coletivo','Avaliação','Recuperação','Conselho de Classe'];
function eventoBloqueia(motivo){
  if(!motivo) return false;
  const m = String(motivo).toLowerCase();
  return EVENTOS_BLOQUEANTES.some(ev => m.includes(ev.toLowerCase()));
}

// Encontra a primeira semana >= base em que o dia de E.R. da turma é letivo
// (sem feriado/recesso, sem evento bloqueante E sem já estar ocupada por outro arquivo)
function resolverSemanaParaTurma(turmaKey, baseIdx, maxAvanco, ocupados){
  maxAvanco = maxAvanco==null?8:maxAvanco;
  ocupados = ocupados||{};
  if(baseIdx===''||baseIdx==null) return {idx:null, saltos:[]};
  const saltos=[];
  for(let k=0;k<=maxAvanco;k++){
    const idx=Number(baseIdx)+k;
    if(idx>=SEMANAS.length) break;
    const sd=getSemanaDatos(idx, turmaKey);
    const st=sd?.erDayStatus;
    if(!st) continue;
    const ocupadaPor=ocupados[turmaKey+':'+idx]||null;
    const bloqueadoCal = st.tipo==='sem_aula' || (st.tipo==='evento' && eventoBloqueia(st.motivo));
    if(!bloqueadoCal && !ocupadaPor){
      return {idx, saltos, status:st};
    }
    const motivo = bloqueadoCal ? st.motivo : ('Semana já usada para esta turma — arquivo «'+ocupadaPor+'»');
    saltos.push({idx, fmt:st.fmt, motivo, semN:SEMANAS[idx].n, tipo:bloqueadoCal?st.tipo:'ocupada'});
  }
  return {idx:null, saltos};
}

// Resolve TODOS os arquivos em ordem, propagando semanas ocupadas entre eles.
// A ordem dos blocos (arraste ⠿) define a prioridade: arquivos acima reservam a semana primeiro.
function computeAtribuicoesAll(){
  const ocup={};
  const byFile={};
  const ocupBefore={};
  S.files.forEach(f=>{
    if(!f.turmaKeys)f.turmaKeys=f.turmaKey?[f.turmaKey]:['3ano'];
    if(!f.overrides)f.overrides={};
    ocupBefore[String(f.id)]=Object.assign({},ocup);
    const atribs=(f.turmaKeys||[]).map(tk=>{
      const ov=f.overrides[tk];
      if(ov!=null&&ov!==''&&ov!=='auto'){
        const idx=Number(ov);
        const sd=getSemanaDatos(idx,tk);
        const conflito=ocup[tk+':'+idx]||null;
        return {turmaKey:tk,semanaIdx:idx,auto:false,saltos:[],status:sd?.erDayStatus||null,conflito};
      }
      if(f.semanaBase===''||f.semanaBase==null){
        return {turmaKey:tk,semanaIdx:null,auto:true,saltos:[],status:null,conflito:null};
      }
      const r=resolverSemanaParaTurma(tk,f.semanaBase,8,ocup);
      return {turmaKey:tk,semanaIdx:r.idx,auto:true,saltos:r.saltos,status:r.status||null,conflito:null};
    });
    atribs.forEach(a=>{
      if(a.semanaIdx!=null){
        const slot=a.turmaKey+':'+a.semanaIdx;
        if(!ocup[slot]) ocup[slot]=f.nome;
      }
    });
    byFile[String(f.id)]=atribs;
  });
  return {byFile, ocup, ocupBefore};
}
// Lista final turma → semana (auto ou override manual) — conflito-aware
function getAtribuicoes(f){
  return computeAtribuicoesAll().byFile[String(f.id)]||[];
}
// Strip visual dos dias de uma semana
function weekStrip(semIdx, turmaKey){
  const sd=getSemanaDatos(semIdx,turmaKey);
  if(!sd)return '';
  const letivos=sd.dias.filter(d=>!d.semAula).length;
  const chips=sd.dias.map((d,i)=>{
    const dia=['Seg','Ter','Qua','Qui','Sex'][i];
    if(d.semAula)return `<span style="background:#ffecec;color:#8b0000;padding:1px 6px;border-radius:4px;font-size:10px;font-weight:600" title="${d.semAula}">✕ ${dia} ${d.fmt}</span>`;
    if(d.evento)return `<span style="background:#fff8e0;color:#7a5a00;padding:1px 6px;border-radius:4px;font-size:10px;font-weight:600" title="${d.evento}">! ${dia} ${d.fmt}</span>`;
    return `<span style="background:#eaf5e6;color:#2e7a1e;padding:1px 6px;border-radius:4px;font-size:10px;font-weight:600">✓ ${dia} ${d.fmt}</span>`;
  }).join(' ');
  return `<div style="margin:5px 0"><span style="font-size:10px;font-weight:700;color:var(--blue)">Sem ${SEMANAS[semIdx].n} (${SEMANAS[semIdx].l})</span> <span style="font-size:10px;color:#888">— ${letivos} dia(s) letivo(s)</span><div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px">${chips}</div></div>`;
}
// ── Drag & drop para reordenar ──
let _dragId=null;
function dragStart(e,id){ _dragId=id; e.currentTarget.classList.add('dragging'); e.dataTransfer.effectAllowed='move'; }
function dragEnd(e){ e.currentTarget.classList.remove('dragging'); document.querySelectorAll('.fileitem').forEach(x=>x.classList.remove('drag-over')); }
function dragOver(e,id){ e.preventDefault(); if(String(id)!==String(_dragId)) e.currentTarget.classList.add('drag-over'); }
function dragLeave(e){ e.currentTarget.classList.remove('drag-over'); }
function dropFile(e,targetId){
  e.preventDefault();
  if(String(_dragId)===String(targetId))return;
  const from=S.files.findIndex(x=>String(x.id)===String(_dragId));
  const to=S.files.findIndex(x=>String(x.id)===String(targetId));
  if(from<0||to<0)return;
  const [moved]=S.files.splice(from,1);
  S.files.splice(to,0,moved);
  _dragId=null;
  renderFiles();
}
function removeFile(id){S.files=S.files.filter(x=>String(x.id)!==String(id));renderFiles();}