// ═══════════════════════════════════════════════════
// RELATÓRIO BIMESTRAL
// ═══════════════════════════════════════════════════

const BNS_DEFAULT=function(){return{}}();
const BNS_empty={};

function openRelat(){
  const hoje = new Date();
  const mes = hoje.getMonth()+1;
  let bim = '1º';
  if(mes>=4&&mes<=6) bim='2º';
  else if(mes>=8&&mes<=10) bim='3º';
  else if(mes>=10) bim='4º';
  const sel = document.getElementById('rf-bim');
  if(sel) sel.value = bim;
  renderRelat();
  show('scr-relat');
}

function renderRelat(){
  const bimF = document.getElementById('rf-bim')?.value||'1º';
  const turmaF = document.getElementById('rf-turma')?.value||'';
  const items = getHistoricoAll().filter(x=>x.bim===bimF&&(!turmaF||x.turmaKey===turmaF));
  const el = document.getElementById('relat-content');
  if(!el) return;
  if(!items.length){ el.innerHTML=`<div class="al al-w">Nenhum plano salvo para o ${bimF} Bimestre.</div>`; return; }

  const porTurma = {};
  items.forEach(item=>{
    if(!porTurma[item.turmaKey]) porTurma[item.turmaKey]={label:item.label,semanas:[]};
    porTurma[item.turmaKey].semanas.push(item);
  });
  Object.values(porTurma).forEach(t=>t.semanas.sort((a,b)=>(a.semanaIdx||0)-(b.semanaIdx||0)));

  const totalSem = items.length;
  const totalTurmas = Object.keys(porTurma).length;
  let html = `<div style="margin-bottom:14px;padding:10px 14px;background:#f5f6f8;border-radius:8px;font-size:12px">
    <strong>Resumo:</strong> ${totalSem} plano(s) · ${totalTurmas} turma(s) · ${bimF} Bimestre</div>`;

  Object.entries(porTurma).forEach(([turmaKey,data])=>{
    html += `<div class="rel-turma-block"><div class="rel-turma-hd">${data.label}</div>`;
    data.semanas.forEach(item=>{
      const r = item.review||{};
      const conteudos = [];
      const grade = item.grade||{};
      const cfg = item.cfg||TURMAS[turmaKey];
      const GRADE = cfg?.segTipo==='F2'?GRADE_F2:GRADE_F1;
      (GRADE||[]).forEach((row,hi)=>{
        if(row.tipo==='lanche') return;
        const v = grade[hi]?.[cfg?.diaER];
        if(v&&typeof v==='object') conteudos.push(v);
      });
      const principal = conteudos[0];
      html += `<div class="rel-sem-row">
        <div class="rel-sem-n">Semana ${item.semN} — ${item.semLabel}</div>
        ${principal?`<div class="rel-sec"><span class="rel-sec-lbl">Tema:</span> ${principal.conteudo||'—'}</div>
        ${principal.conectar?`<div class="rel-sec"><span class="rel-sec-lbl">Conectar:</span> ${principal.conectar}</div>`:''}
        ${principal.crescer?`<div class="rel-sec"><span class="rel-sec-lbl">Crescer:</span> ${principal.crescer}</div>`:''}
        ${principal.compartilhar?`<div class="rel-sec"><span class="rel-sec-lbl">Compartilhar:</span> ${principal.compartilhar}</div>`:''}
        `:`<div class="rel-sec" style="color:#aaa">Sem conteúdo registrado.</div>`}
        ${r.bncc?`<div class="rel-sec"><span class="rel-sec-lbl">BNCC:</span> ${r.bncc}</div>`:''}
      </div>`;
    });
    html += '</div>';
  });
  el.innerHTML = html;
}

function printRelat(){
  const content = document.getElementById('relat-content')?.innerHTML||'';
  const win = window.open('','_blank');
  win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Relatório Bimestral</title>
  <style>
    body{font-family:Arial,sans-serif;font-size:11px;padding:20px;color:#222;}
    .rel-turma-block{margin-bottom:18px;border:1px solid #ccc;page-break-inside:avoid;}
    .rel-turma-hd{background:#1e3a6e;color:white;padding:7px 12px;font-weight:700;font-size:12px;}
    .rel-sem-row{padding:8px 12px;border-bottom:1px solid #eee;}
    .rel-sem-n{font-weight:700;color:#1e3a6e;margin-bottom:3px;}
    .rel-sec{font-size:10px;margin-top:2px;line-height:1.5;}
    .rel-sec-lbl{font-weight:700;text-transform:uppercase;font-size:9px;color:#3d7a28;}
  </style></head><body>${content}</body></html>`);
  win.document.close(); win.print();
}