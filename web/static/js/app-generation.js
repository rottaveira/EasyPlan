// ═══ GERAÇÃO ═══
function pararGeracao(){
  S.cancelGen=true;
  try{ if(S.genAbort) S.genAbort.abort(); }catch(e){}
  const b=document.getElementById('btn-stop');
  if(b){ b.disabled=true; b.textContent='Parando após o plano atual…'; }
}

async function startGenerate(){
  if(S.files.length===0){errFiles('Adicione pelo menos um arquivo.');return;}
  const semBaseFalta=S.files.filter(f=>f.semanaBase===''||f.semanaBase==null);
  if(semBaseFalta.length>0){errFiles('Escolha a semana base de todos os arquivos.');return;}
  const lendo=S.files.filter(f=>f.status==='lendo');
  if(lendo.length>0){errFiles('Aguarde a leitura dos arquivos terminar.');return;}
  const comErro=S.files.filter(f=>f.status==='erro');
  if(comErro.length>0){errFiles('Falha na leitura de: '+comErro.map(f=>f.nome).join(', ')+'. Remova o arquivo (×) e suba novamente — se for PDF escaneado (imagem), o texto não pode ser extraído.');return;}

  // Jobs a partir das atribuições turma → semana (auto-resolvidas ou manuais)
  const jobs=[];
  const pendentes=[];
  const conflitos=[];
  const _ALLG=computeAtribuicoesAll();
  S.files.forEach(f=>{
    const atribs=_ALLG.byFile[String(f.id)]||[];
    atribs.forEach(a=>{
      if(a.semanaIdx==null){
        pendentes.push(`${TURMAS[a.turmaKey]?.label||a.turmaKey} (${f.nome})`);
        return;
      }
      if(a.conflito){
        conflitos.push(`• ${TURMAS[a.turmaKey]?.label||a.turmaKey} — Sem ${SEMANAS[a.semanaIdx]?.n}: «${a.conflito}» e «${f.nome}»`);
      }
      jobs.push({jobId:f.id+'_'+a.turmaKey+'_'+a.semanaIdx, file:f, turmaKey:a.turmaKey, semanaIdx:a.semanaIdx, genStatus:'wait', genStep:''});
    });
  });
  if(pendentes.length>0){
    errFiles('Não foi possível resolver a semana automaticamente para: '+pendentes.join(', ')+'. Escolha manualmente no seletor da turma.');
    return;
  }
  if(conflitos.length>0){
    const ok=confirm('⚠️ SEMANA REPETIDA PARA A MESMA TURMA:\n\n'+conflitos.join('\n')+'\n\nIsso criará 2 planos para a mesma turma na mesma semana (no histórico, o segundo substituirá o primeiro).\n\nDeseja continuar mesmo assim?');
    if(!ok) return;
  }

  // Bloquear se dia de E.R. não teve aula e não foi forçado
  const semAulaER=jobs.filter(j=>{
    const sd=getSemanaDatos(j.semanaIdx,j.turmaKey);
    return sd?.erDayStatus?.tipo==='sem_aula'&&!j.file.forcarGerar;
  });
  if(semAulaER.length>0){
    const lista=semAulaER.map(j=>`${TURMAS[j.turmaKey]?.label||j.turmaKey} — Sem ${SEMANAS[j.semanaIdx]?.n||''}`).join(', ');
    errFiles(`Dia de E.R. não letivo para: ${lista}. Marque "Gerei aula mesmo assim" para prosseguir.`);
    return;
  }

  S.cancelGen=false;
  S.genAbort=(typeof AbortController!=='undefined')?new AbortController():null;
  S.compareOn=false;S.compareSel=[];
  const _ct=document.getElementById('cmp-toggle');if(_ct)_ct.checked=false;
  const _bs=document.getElementById('btn-stop');if(_bs){_bs.disabled=false;_bs.textContent='Parar geração';}
  show('scr-load');
  S.planos=[];
  S.jobs=jobs;
  const apikey=localStorage.getItem('er_apikey');
  const coord=null; // coordenadora agora é resolvida por turma via getCoordForTurma()
  const modelLabel={'gpt4omini':'GPT-4o mini','gpt4o':'GPT-4o','o3mini':'o3-mini'};
  const modoLabel={'descritivo':'Registro Pedagógico','padrao':'Registro Pedagógico'};
  const model=S.modelo;

  const totalPlanos=jobs.length;
  document.getElementById('load-sub').textContent=`Gerando ${totalPlanos} plano(s) — ${modoLabel[S.modo]||''} · ${modelLabel[S.modelo]||'GPT-4o mini'}`;
  renderProgress();

  for(let i=0;i<jobs.length;i++){
    if(S.cancelGen){
      for(let k=i;k<jobs.length;k++){jobs[k].genStatus='err';jobs[k].genStep='Cancelado pelo professor';jobs[k].genError='Cancelado pelo professor';}
      renderProgress();
      break;
    }
    const j=jobs[i];
    // Monta um objeto "arquivo" para esta turma+semana específica
    const f={...j.file, turmaKey:j.turmaKey, semanaIdx:j.semanaIdx, _job:j};
    j.genStatus='run';
    j.genStep='Extraindo conteúdo do arquivo…';renderProgress();
    await new Promise(r=>setTimeout(r,300));
    j.genStep='Identificando tema e conteúdo…';renderProgress();
    await new Promise(r=>setTimeout(r,300));
    const sdCheck=getSemanaDatos(f.semanaIdx,j.turmaKey);
    const isSemAula=sdCheck?.erDayStatus?.tipo==='sem_aula'&&!f.forcarGerar;
    if(isSemAula){
      j.genStep='Sem aula de E.R. nesta semana — registrando…';renderProgress();
      await new Promise(r=>setTimeout(r,300));
    } else {
      j.genStep=`${TURMAS[j.turmaKey]?.label}: enviando para a IA…`;renderProgress();
    }
    try{
      const plano=await gerarUmPlano(f,coord,apikey,model);
      j.genStep='Montando grade semanal…';renderProgress();
      await new Promise(r=>setTimeout(r,200));
      S.planos.push(plano);
      j.genStatus='done';j.genStep=isSemAula?`${TURMAS[j.turmaKey]?.label}: sem aula de E.R.`:`${TURMAS[j.turmaKey]?.label}: plano gerado!`;
    }catch(err){
      j.genStatus='err';
      j.genStep='Erro: '+err.message;
      j.genError=err.message;
      console.error('Erro ao gerar plano:', err);
    }
    renderProgress();
  }

  // Auto-salvar no histórico
  if(S.planos.length>0) salvarHistorico();

  if(S.planos.length===0){
    // Mostrar erros detalhados na tela de loading antes de voltar
    const erros = (S.jobs||[]).filter(j=>j.genStatus==='err');
    const msgErros = erros.map(j=>`• ${TURMAS[j.turmaKey]?.label||j.turmaKey}: ${j.genError||'Erro desconhecido'}`).join('\n');
    document.getElementById('load-sub').innerHTML=`<span style="color:#c00;font-weight:600">Nenhum plano foi gerado</span>`;
    document.getElementById('prog-list').innerHTML+=`
      <div style="margin-top:16px;padding:14px;background:#fff0f0;border:1px solid #f0b0b0;border-radius:8px;font-size:12px;color:#7a1e1e;white-space:pre-line">
        <strong>Erros encontrados:</strong>\n${msgErros||'Erro desconhecido'}
        <div style="margin-top:10px;font-size:11px;color:#555">
          Verifique:<br>
          1. Sua chave API (começa com <code>sk-</code>)<br>
          2. Se há créditos na sua conta OpenAI<br>
          3. Se o modelo selecionado está disponível para sua conta<br>
          <a href="https://platform.openai.com/usage" target="_blank" style="color:var(--blue)">→ Ver uso e créditos na OpenAI</a>
        </div>
      </div>
      <div style="margin-top:12px;display:flex;gap:10px">
        <button class="btn bo" onclick="show('scr-cfg')">← Reconfigurar</button>
        <button class="btn bo" onclick="show('scr-files')">← Voltar aos Arquivos</button>
      </div>`;
    return;
  }
  S.activePlan=0;
  renderPlanTabs();
  loadPlanToReview(0);
  setTimeout(()=>show('scr-rev'),800);
}

function renderProgress(){
  const list = S.jobs && S.jobs.length ? S.jobs : [];
  document.getElementById('prog-list').innerHTML=list.map((j,i)=>{
    const st=j.genStatus||'wait';
    const lbl={wait:'aguardando',run:'processando...',done:'pronto ✓',err:'erro'}[st];
    const cls={wait:'st-wait',run:'st-run',done:'st-done',err:'st-err'}[st];
    const f=j.file||{};
    const sem=(j.semanaIdx!==''&&j.semanaIdx!=null)?`Sem ${SEMANAS[j.semanaIdx].n}`:'';
    const step=j.genStep||'';
    return `<div class="prog-item" style="flex-wrap:wrap">
      <span class="hrec-ic" style="width:30px;height:30px"><svg class="ic" style="width:15px;height:15px"><use href="#i-doc"/></svg></span>
      <span style="flex:1">${f.nome||''} <span style="color:#999">— ${TURMAS[j.turmaKey]?.label||j.turmaKey}, ${sem}</span></span>
      <span class="st ${cls}">${lbl}</span>
      ${step?`<div style="width:100%;padding:4px 0 0 28px;font-size:11px;color:${st==='err'?'#c00':st==='done'?'var(--green)':'var(--gold)'};font-weight:500">${step}</div>`:''}
    </div>`;
  }).join('');
}