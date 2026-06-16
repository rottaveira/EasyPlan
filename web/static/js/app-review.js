// ═══ MODAL ═══
function openMod(hi,dia,aula,horario){
  const v=S.planos[S.activePlan].grade[hi]?.[dia];
  if(!v||typeof v!=='object')return;
  S.editCell={hi,dia};
  document.getElementById('mod-title').textContent=`${aula} · ${horario}`;
  document.getElementById('m-cont').value=v.conteudo||'';
  document.getElementById('m-con').value=v.conectar||'';
  document.getElementById('m-cre').value=v.crescer||'';
  document.getElementById('m-com').value=v.compartilhar||'';
  document.getElementById('modal').classList.add('on');
}
function closeMod(){document.getElementById('modal').classList.remove('on');}
function saveMod(){
  const{hi,dia}=S.editCell;
  S.planos[S.activePlan].grade[hi][dia]={conteudo:document.getElementById('m-cont').value,conectar:document.getElementById('m-con').value,crescer:document.getElementById('m-cre').value,compartilhar:document.getElementById('m-com').value};
  renderGrade(S.planos[S.activePlan]);
  closeMod();
}