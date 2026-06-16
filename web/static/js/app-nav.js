// ═══ NAV ═══
const NAV_LABELS={'scr-home':'Início','scr-cfg':'Gerar Planos · Configuração','scr-files':'Gerar Planos · Arquivos & Semanas','scr-load':'Gerando planos…','scr-rev':'Revisão dos Planos','scr-pdf':'PDF & Exportação','scr-email':'Envio por E-mail','scr-hist':'Histórico de Planos','scr-banco':'Banco de Conteúdos','scr-construcao':'Em construção'};
function show(id){
  document.querySelectorAll('.scr').forEach(s=>s.classList.remove('on'));
  document.getElementById(id).classList.add('on');
  const map={'scr-cfg':0,'scr-files':1,'scr-load':2,'scr-rev':3,'scr-pdf':4,'scr-email':4};
  if(id==='scr-files'){ try{renderProgressSemanas();}catch(e){} }
  if(id==='scr-hist'){  try{renderHist();}catch(e){}  }
  if(id==='scr-home'){  try{renderHome();}catch(e){}  }
  const idx=map[id];
  document.querySelectorAll('.stp').forEach((t,i)=>{t.classList.remove('on','dn');if(i<idx)t.classList.add('dn');if(i===idx)t.classList.add('on');});
  // shell: título da topbar, stepper só no fluxo, item ativo na sidebar
  const tt=document.getElementById('tb-title'); if(tt) tt.textContent=NAV_LABELS[id]||'Plano Fácil';
  document.body.classList.toggle('fluxo-on', idx!==undefined);
  document.querySelectorAll('.snav').forEach(b=>{
    if(b.dataset.screen) b.classList.toggle('on', b.dataset.screen===id || (b.dataset.screen==='scr-cfg' && idx!==undefined));
    else if(id!=='scr-construcao') b.classList.remove('on');
  });
  window.scrollTo(0,0);
}

function showConstrucao(nome, el){
  const t=document.getElementById('constr-title'); if(t) t.textContent=nome;
  show('scr-construcao');
  if(el){ document.querySelectorAll('.snav').forEach(b=>b.classList.remove('on')); el.classList.add('on'); }
}