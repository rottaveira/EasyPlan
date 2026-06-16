function renderHome(){
  const $=id=>document.getElementById(id);
  if(!$('home-stat-planos'))return;
  const hist=(typeof getHistoricoAll==='function')?getHistoricoAll():[];
  const semS=new Set(hist.map(h=>Number(h.semanaIdx)));
  const turS=new Set(hist.map(h=>h.turmaKey));
  $('home-stat-planos').textContent=hist.length;
  $('home-stat-semanas').textContent=semS.size+' de '+SEMANAS.length;
  $('home-stat-turmas').textContent=turS.size+' de 8';
  const pct=(v,t)=>Math.min(100,Math.round(v/t*100))+'%';
  if($('home-bar-planos'))$('home-bar-planos').style.width=pct(hist.length,SEMANAS.length*8);
  if($('home-bar-semanas'))$('home-bar-semanas').style.width=pct(semS.size,SEMANAS.length);
  if($('home-bar-turmas'))$('home-bar-turmas').style.width=pct(turS.size,8);
  const rec=[...hist].sort((a,b)=>new Date(b.salvadoEm||0)-new Date(a.salvadoEm||0)).slice(0,5);
  const cont=$('home-recentes');
  if(cont){
    cont.innerHTML = rec.length
      ? rec.map(it=>`<div class="hrec" onclick="carregarDoHistorico('${it._key}')"><span class="hrec-ic"><svg class="ic"><use href="#i-doc"/></svg></span><div style="flex:1"><div class="hrec-t">${it.label} — Semana ${it.semN}</div><div class="hrec-m">${it.bim} Bimestre · ${it.salvadoEm?new Date(it.salvadoEm).toLocaleDateString('pt-BR'):''}</div></div><span class="badge-st st-ok"><svg class="ic" style="width:11px;height:11px"><use href="#i-check"/></svg> Concluído</span></div>`).join('')
      : '<div class="al al-i" style="margin:0">Nenhum plano ainda. Clique em <b>Gerar Planos</b> para criar o primeiro!</div>';
  }
  const tcont=$('home-tarefas');
  if(tcont){
    const ordem=['3ano','4ano','5ano','6ano','7ano','8ano','9ano','1em'];
    const porTurma={};
    hist.forEach(h=>{ (porTurma[h.turmaKey]=porTurma[h.turmaKey]||new Set()).add(Number(h.semanaIdx)); });
    const tarefas=[];
    ordem.forEach(tk=>{
      const set=porTurma[tk]; if(!set)return;
      let nx=-1;
      for(let i=0;i<SEMANAS.length;i++){ if(!set.has(i)){ nx=i; break; } }
      if(nx>=0) tarefas.push({tk,nx});
    });
    tcont.innerHTML = tarefas.length
      ? tarefas.slice(0,4).map(t=>`<div class="task" onclick="show('scr-cfg')"><span class="task-dot"></span><div style="flex:1"><div class="task-t">Gerar plano · ${TURMAS[t.tk].label}</div><div class="task-m">Próxima: Semana ${SEMANAS[t.nx].n} (${SEMANAS[t.nx].l})</div></div><span class="badge-st st-rev">Pendente</span></div>`).join('')
      : '<div class="al al-i" style="margin:0">Sem pendências calculadas — gere seu primeiro plano para começar o acompanhamento.</div>';
  }
}