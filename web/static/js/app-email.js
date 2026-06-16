// ═══ EMAIL ═══
function renderEmails(){
  const emails=document.getElementById('emails').value||'(preencha os e-mails na config)';
  document.getElementById('email-list').innerHTML=S.planos.map(p=>{
    const r=p.review;
    const assunto=`Planejamento Semanal — E.R. — ${r.sem} — ${r.turma} — Prof. Matheus`;
    const corpo=`Olá, coordenadoras.\n\nSegue em anexo o planejamento semanal de Ensino Religioso referente à ${r.sem}, turma ${r.turma}.\n\nAtenciosamente,\nProfessor Matheus Gomes Da Silva`;
    return `<div class="ebox" style="margin-bottom:14px">
      <div style="font-size:13px;margin-bottom:8px"><strong style="color:var(--muted);font-size:11px">PARA:</strong> ${emails}</div>
      <div style="font-size:13px;margin-bottom:8px"><strong style="color:var(--muted);font-size:11px">ASSUNTO:</strong> ${assunto}</div>
      <div class="ebp">${corpo}</div>
      <div style="margin-top:10px"><button class="btn bb" onclick="openGmail('${encodeURIComponent(assunto)}','${encodeURIComponent(corpo)}','${encodeURIComponent(document.getElementById('emails').value||'')}')"><svg class="ic" style="width:13px;height:13px"><use href="#i-mail"/></svg> Abrir no Gmail</button></div>
    </div>`;
  }).join('');
}
function openGmail(a,b,p){window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${p}&su=${a}&body=${b}`,'_blank');}