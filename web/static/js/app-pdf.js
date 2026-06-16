// ═══ PDF ═══
function goPDF(){
  saveReviewToPlan(S.activePlan);
  const pdft=document.getElementById('pdft');
  pdft.innerHTML=S.planos.map((p,i)=>renderPlanPDF(p,i)).join('');
  renderEmails();
  document.getElementById('em-data').textContent=new Date().toLocaleString('pt-BR');
  show('scr-pdf');
}

function renderPlanPDF(p, idx){
  const r=p.review;const d=p.dias;
  const GRADE=p.cfg.segTipo==='F2'?GRADE_F2:GRADE_F1;
  const entradaLabel=p.cfg.segTipo==='F2'?'Entrada dos Alunos (a partir de 07h00min):':'Entrada dos Alunos (a partir de 13h15min):';
  const recList=r.rec.split('\n').filter(Boolean).map(x=>`<li>${x}</li>`).join('');
  let rows='';
  GRADE.forEach((row,hi)=>{
    let cells='';
    if(row.tipo==='lanche'){cells=DIAS.map(()=>`<td class="ptl">${row.aula}</td>`).join('');}
    else{cells=DIAS.map(dia=>{const v=p.grade[hi]?.[dia];if(v&&typeof v==='object'){
      if(v._semAula) return `<td class="pta" style="background:#fff8e0"><div style="font-size:7px;font-weight:700;color:#7a5a00;text-transform:uppercase">⛔ Não houve aula de E.R.</div><div style="font-size:7px;color:#7a5a00;margin-top:2px">${v._motivoSemAula||''}</div></td>`;
      return `<td class="pta"><div class="pterb">Ens. Religioso</div><div class="tp">${v.conteudo||''}</div>${v.conectar?`<div class="sl">CONECTAR</div><div class="sx">${v.conectar}</div>`:''}${v.crescer?`<div class="sl">CRESCER</div><div class="sx">${v.crescer}</div>`:''}${v.compartilhar?`<div class="sl">COMPARTILHAR</div><div class="sx">${v.compartilhar}</div>`:''}</td>`;}return '<td class="pta"></td>';}).join('');}
    rows+=`<tr><td class="pthr"><strong>${row.horario}</strong><br>${row.aula}</td>${cells}</tr>`;
  });
  const _nomeArq = (typeof nomePlanoArquivo==='function') ? nomePlanoArquivo(p) : '';
  const _btnSolo = (idx!=null) ? `<button class="btn bo" style="padding:3px 10px;font-size:10px;flex-shrink:0" onclick="imprimirUmPlano(${idx})"><svg class="ic" style="width:12px;height:12px"><use href="#i-printer"/></svg> Imprimir só este</button>` : '';
  return `<div class="ptpg">
    <div class="no-print" style="font-size:10px;color:#999;margin-bottom:6px;padding:4px 8px;background:#f5f6f8;border-radius:4px;display:flex;align-items:center;gap:10px"><span style="flex:1">${_nomeArq}</span>${_btnSolo}</div>
    <div class="pth"><div class="pthl"><div class="pthli">C3</div></div><div class="pthc">
      <div class="pthi"><strong>Segmento</strong><span>${r.seg}</span></div>
      <div class="pthi"><strong>Turma</strong><span>${r.turma}</span></div>
      <div class="pthi"><strong>Entrada do Professor</strong><span>${r.ent}</span></div>
      <div class="pthi"><strong>Semana Letiva</strong><span>${r.sem}</span></div>
      <div class="pthi"><strong>Professor(a)</strong><span>${r.prof}</span></div>
      <div class="pthi" style="grid-column:2/-1"><strong>Coordenadora Pedagógica</strong><span>${r.coord}</span></div>
    </div></div>
    <div class="pto"><strong>${entradaLabel}</strong> ${r.ori}</div>
    <table class="ptg"><thead><tr><th>HORÁRIO</th>${DIAS_PT.map((l,i)=>`<th>${l}<br>(${d[i].fmt})</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>
    <div class="ptfg"><div class="ptfb"><div class="ptfl">Recursos Necessários</div><div class="ptfc"><ul>${recList}</ul></div></div><div class="ptfb"><div class="ptfl">Aprendizagens Trabalhadas</div><div class="ptfc">${r.bncc}</div></div></div>
    <div class="ptpc"><div class="ptpb"><div class="ptpl">Para Casa</div><div style="font-size:8px;color:#444">${r.casa}</div></div><div class="ptpb"><div class="ptpl">Contribuições da Coordenação</div><div style="font-size:8px;color:#444">${r.contrib}</div></div></div>
    <div class="ptdp"><strong>Dentro do plano do dia incluir:</strong> Cabeçalho (Colégio, Caldas Novas, dia, mês e ano) escrito na lousa. Chamada (Realizar todos os dias). Rotina (1º e 2º ano: Escrita na lousa).</div>
  </div>`;
}