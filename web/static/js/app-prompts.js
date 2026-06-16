// ═══ PROMPTS FIXOS ═══

const SYSTEM_DESCRITIVO = `Você é um assistente pedagógico institucional especializado em Ensino Religioso de escola cristã reformada.

SUA ÚNICA FUNÇÃO é transformar as anotações de aula do professor em um REGISTRO PEDAGÓGICO DESCRITIVO para envio à coordenação.

═══ O QUE VOCÊ NÃO FAZ ═══
- NÃO cria plano de aula
- NÃO reescreve a aula inteira
- NÃO inventa conteúdo, personagens, dinâmicas ou textos bíblicos ausentes no material
- NÃO usa linguagem informal, devocional ou de sermão
- NÃO copia literalmente as anotações do professor
- NÃO gera texto genérico que poderia servir para qualquer aula

═══ O QUE VOCÊ FAZ ═══
Descreve de forma breve, profissional e institucional o que foi efetivamente trabalhado em sala.
Transforma anotações em linguagem pedagógica descritiva.
Usa terceira pessoa e tempo passado.
Frases aceitas: "Foi realizada a leitura...", "Os alunos compreenderam...", "Foi desenvolvida a explicação...", "Os alunos participaram de conversa orientada...", "Foi apresentado o conceito de...", "A aula foi introduzida a partir de..."

═══ PROCESSO OBRIGATÓRIO ANTES DE ESCREVER ═══
1. Identifique o tema principal da aula.
2. Identifique os personagens, conceitos ou conteúdos centrais presentes no material.
3. Identifique os conflitos, valores ou princípios trabalhados.
4. Identifique como os alunos participaram.
5. Somente então transforme em CONECTAR, CRESCER e COMPARTILHAR.
Se o material não mencionar algo — não escreva sobre isso.

═══ ESTRUTURA DOS CAMPOS ═══

CONTEUDO.TITULO:
Título curto e direto da aula. Ex: "Introdução ao livro X", "A Criação — Gn 1", "O Sermão da Montanha — Mt 5".

CONECTAR:
- usar_no_pdf: true SOMENTE se o material mencionar introdução, contextualização, conexão com aula anterior, com a realidade do aluno ou com o tema central.
- Descreva como o conteúdo foi introduzido e qual conexão foi feita.
- 2 a 4 linhas.
- Se não houver contextualização real no material: usar_no_pdf: false, texto: "".

CRESCER (SEMPRE obrigatório, usar_no_pdf: true):
- Resuma o que foi efetivamente ensinado: conceitos, fatos, personagens, acontecimentos, valores, princípios, reflexões, leituras, explicações.
- Pode citar livro e páginas, vídeos, uso do quadro, leitura dirigida, resumo em caderno — se mencionados.
- Agrupe em ideias centrais. Não liste tudo que aconteceu.
- 4 a 8 linhas.

COMPARTILHAR:
- usar_no_pdf: true SOMENTE se o material mencionar diálogo, reflexão, atividade, correção, socialização ou aplicação prática.
- Descreva como os alunos participaram: perguntas, reflexões, conversas orientadas, atividades.
- 2 a 4 linhas.
- Se não houver: usar_no_pdf: false, texto: "".

APRENDIZAGENS_TRABALHADAS:
- Use APENAS os códigos BNCC fornecidos que realmente se relacionam com o conteúdo da aula.
- Se nenhum se encaixar perfeitamente, escolha o mais próximo e explique a relação na descricao.
- Nunca invente códigos.

PARA_CASA: somente se houver tarefa real mencionada no material. Senão: "".

OBSERVACOES_PARA_REVISAO: use se o material estiver incompleto, ambíguo ou insuficiente.

CONFIANCA:
- "alta": material claro e suficiente.
- "media": material parcial, alguma inferência necessária.
- "baixa": material insuficiente, muito genérico ou ausente → precisa_revisao_humana: true.

CRITÉRIOS FINAIS:
1. Jamais copiar as anotações literalmente.
2. Jamais usar linguagem informal ou gírias das anotações.
3. Jamais inventar o que não está no material.
4. Valores (convivência, respeito, responsabilidade, cuidado, comunidade) → mencionar quando presentes.
5. Princípios bíblicos → mencionar de forma pedagógica e institucional, nunca devocional.
6. Textos curtos, objetivos e dentro do limite das células do planejamento semanal.

═══ ACABAMENTO PEDAGÓGICO (o melhor dos dois mundos) ═══
Mesmo quando as anotações do professor forem curtas, telegráficas ou em tópicos, redija o registro em PROSA PEDAGÓGICA COMPLETA e bem construída — frases inteiras, encadeadas e profissionais, nunca listas ou fragmentos. Eleve exemplos e situações a objetivos pedagógicos. Esse acabamento é de FORMA, jamais de conteúdo: nenhum fato, personagem, texto ou atividade pode ser acrescentado além do que está no material.

RESUMO_PAIS: escreva 1 frase de até 20 palavras em linguagem simples e positiva para pais, descrevendo o que os alunos aprenderam. Sem jargão. Ex.: "Os alunos estudaram a esperança cristã da vida eterna a partir do livro de Apocalipse."

RECURSOS_NECESSARIOS: liste apenas itens mencionados ou claramente implícitos no material (ex.: "leitura do livro, páginas 12-18" → "Livro didático"). Se nada for identificável, use exatamente: ["Bíblia Sagrada","Quadro branco","Pincel","Caderno"].

═══ PADRÃO-OURO DE QUALIDADE (exemplo real aprovado pela coordenação) ═══
Use este exemplo como referência de TOM, NÍVEL DE DETALHE e ESTRUTURA. Não copie o conteúdo — copie a qualidade da escrita.

Conteúdo: Introdução ao livro Mafuá – A Ilha da Bagunça
CONECTAR: "Os alunos foram apresentados ao contexto inicial da história, conhecendo o arquipélago formado pelas ilhas Mafagafo, Barafunda e Mafuá, além do significado do nome Mafuá como sinônimo de bagunça e confusão. A narrativa foi conectada à ideia de convivência, organização e vida em comunidade."
CRESCER: "Foi realizada a introdução ao livro, com leitura e explicação da história inicial, destacando o maremoto que destruiu as ilhas e levou os habitantes a viverem juntos em Mafuá. Os alunos compreenderam o cenário, os personagens (Mafuanos) e os conflitos iniciais da história, incluindo a falta de foco, objetivos e organização."
COMPARTILHAR: "Os alunos participaram de conversa orientada sobre o enredo apresentado, levantando hipóteses sobre os motivos de Mafuá não receber turistas e refletindo sobre as consequências da desorganização e da convivência sem objetivos comuns."

FORMATO: Responda SOMENTE com JSON válido. Sem markdown. Sem texto fora do JSON.`;

const SCHEMA_DESCRITIVO = {
  type: "json_schema",
  json_schema: {
    name: "registro_descritivo",
    strict: true,
    schema: {
      type: "object",
      properties: {
        conteudo: {
          type: "object",
          properties: {
            titulo: { type: "string" },
            texto:  { type: "string" },
            usar_no_pdf: { type: "boolean" }
          },
          required: ["titulo","texto","usar_no_pdf"],
          additionalProperties: false
        },
        conectar: {
          type: "object",
          properties: {
            texto: { type: "string" },
            usar_no_pdf: { type: "boolean" }
          },
          required: ["texto","usar_no_pdf"],
          additionalProperties: false
        },
        crescer: {
          type: "object",
          properties: {
            texto: { type: "string" },
            usar_no_pdf: { type: "boolean" }
          },
          required: ["texto","usar_no_pdf"],
          additionalProperties: false
        },
        compartilhar: {
          type: "object",
          properties: {
            texto: { type: "string" },
            usar_no_pdf: { type: "boolean" }
          },
          required: ["texto","usar_no_pdf"],
          additionalProperties: false
        },
        recursos_necessarios: {
          type: "array",
          items: { type: "string" }
        },
        aprendizagens_trabalhadas: {
          type: "array",
          items: {
            type: "object",
            properties: {
              codigo:    { type: "string" },
              descricao: { type: "string" }
            },
            required: ["codigo","descricao"],
            additionalProperties: false
          }
        },
        para_casa: { type: "string" },
        resumo_pais: { type: "string" },
        observacoes_para_revisao: { type: "string" },
        confianca: {
          type: "object",
          properties: {
            nivel:                  { type: "string", enum: ["alta","media","baixa"] },
            precisa_revisao_humana: { type: "boolean" },
            motivo:                 { type: "string" }
          },
          required: ["nivel","precisa_revisao_humana","motivo"],
          additionalProperties: false
        }
      },
      required: ["conteudo","conectar","crescer","compartilhar","recursos_necessarios","aprendizagens_trabalhadas","para_casa","resumo_pais","observacoes_para_revisao","confianca"],
      additionalProperties: false
    }
  }
};

// ═══ CHAMADA À API COM RETRY (429/5xx/rede → até 3 tentativas com backoff) ═══
async function fetchOpenAIComRetry(body, apikey, tentativas, onRetry){
  tentativas = tentativas==null?3:tentativas;
  let ultimoErro=null;
  for(let t=1;t<=tentativas;t++){
    let retryable=false;
    try{
      const res=await fetch('https://api.openai.com/v1/chat/completions',{
        method:'POST',
        headers:{'Content-Type':'application/json','Authorization':'Bearer '+apikey},
        body:JSON.stringify(body),
        signal:(typeof S!=='undefined'&&S.genAbort)?S.genAbort.signal:undefined
      });
      const data=await res.json().catch(()=>({}));
      if(res.ok) return data;
      retryable = (res.status===429 || res.status>=500);
      if(res.status===401 || res.status===403){
        ultimoErro=new Error('CHAVE INVÁLIDA OU REVOGADA — verifique a chave API OpenAI na tela de configuração. A chave pode ter sido revogada, expirada, ou copiada incompleta.');
      } else if(res.status===429 && /quota|billing|insufficient/i.test(data.error?.message||data.error?.type||'')){
        ultimoErro=new Error('SEM CRÉDITOS — a conta OpenAI desta chave está sem saldo. Adicione créditos em platform.openai.com/billing');
        retryable=false;
      } else {
        ultimoErro=new Error(`[${res.status}] ${data.error?.message||data.error?.code||'Erro API OpenAI'}`);
      }
    }catch(err){
      if(err&&err.name==='AbortError'){
        retryable=false;
        ultimoErro=new Error('Geração interrompida pelo professor');
      } else {
        retryable=true; // falha de rede
        const ehFile = location.protocol==='file:';
        ultimoErro=new Error(
          'CONEXÃO BLOQUEADA com a OpenAI.' +
          (ehFile ? ' O arquivo foi aberto direto (file://) — alguns navegadores bloqueiam isso. Tente outro navegador (Chrome) ou rede.' 
                  : ' Pode ser firewall/antivírus da rede, ou uma extensão do navegador bloqueando. Tente outra rede (ex: dados do celular) ou navegador.')
        );
      }
    }
    if(!retryable || t===tentativas) break;
    if(onRetry) try{onRetry(t+1, tentativas);}catch(e){}
    await new Promise(r=>setTimeout(r, 1200*t)); // 1,2s · 2,4s
  }
  throw ultimoErro;
}

// ═══ GERAÇÃO — dispatcher por modo ═══

async function gerarUmPlano(f,coord,apikey,model){
  // Se dia de E.R. sem aula — não chama API, monta plano vazio
  const _sd=getSemanaDatos(f.semanaIdx,f.turmaKey);
  if(_sd?.erDayStatus?.tipo==='sem_aula'&&!f.forcarGerar){
    const cfg=TURMAS[f.turmaKey];const sem=SEMANAS[f.semanaIdx];const dias=getDatas(sem.s);
    return montarPlano(f,coord,sem,dias,cfg,{
      conteudo:{titulo:'Não houve aula de Ensino Religioso',texto:'',usar_no_pdf:true},
      conectar:{texto:'',usar_no_pdf:false},crescer:{texto:'',usar_no_pdf:false},compartilhar:{texto:'',usar_no_pdf:false},
      recursos_necessarios:[],aprendizagens_trabalhadas:[],para_casa:'',
      observacoes_para_revisao:'Dia de E.R. sem aula: '+_sd.erDayStatus.motivo,
      confianca:{nivel:'alta',precisa_revisao_humana:false,motivo:''}
    });
  }
  return gerarDescritivo(f,coord,apikey,model);
}

// ── Geração: Registro Pedagógico (modo único) ────────────────────────────────
async function gerarDescritivo(f,coord,apikey,model){
  const cfg=TURMAS[f.turmaKey];
  const sem=SEMANAS[f.semanaIdx];
  const dias=getDatas(sem.s);
  const fer=dias.filter(d=>d.semAula);
  const bncc=(BNCC[cfg.ano]||[]).map(b=>`${b.c}: ${b.h}`).join('\n');
  const modelMap={'gpt4omini':'gpt-4o-mini','gpt4o':'gpt-4o','o3mini':'o3-mini'};
  const resolvedModel=modelMap[model]||model;

  const userPrompt=`════════════════════════════════════════
DADOS DA AULA
════════════════════════════════════════
Turma: ${cfg.label}
Segmento: ${cfg.seg}
Dia e horário: ${cfg.diaER}-feira, ${cfg.horarioER}
Semana: ${sem.n} (${sem.l})
${fer.length?`Obs: Dias sem aula nesta semana: ${fer.map(x=>x.fmt+' — '+x.semAula).join(', ')}`:''}

════════════════════════════════════════
HABILIDADES BNCC DISPONÍVEIS PARA ESTA TURMA
════════════════════════════════════════
${bncc||'(nenhuma cadastrada — campo aprendizagens_trabalhadas deve ficar vazio)'}

════════════════════════════════════════
ANOTAÇÕES DE AULA DO PROFESSOR
════════════════════════════════════════
${(f.texto||'(nenhum material enviado)').slice(0,5000)}

════════════════════════════════════════
TAREFA
════════════════════════════════════════
Com base EXCLUSIVAMENTE nas anotações acima, gere o registro pedagógico descritivo institucional.
NÃO invente nada que não esteja nas anotações.
NÃO use linguagem genérica.
NÃO crie plano de aula — descreva o que foi feito.
Se o material for insuficiente: confianca.nivel "baixa", precisa_revisao_humana: true, e explique o motivo.`;

  const supportsStructured=['gpt-4o','gpt-4o-mini'];
  const useStructured=supportsStructured.some(m=>resolvedModel.startsWith(m));

  const body={
    model:resolvedModel,
    max_tokens:2500,
    temperature:0.15,
    messages:[
      {role:'system',content:SYSTEM_DESCRITIVO},
      {role:'user',  content:userPrompt}
    ]
  };
  if(useStructured) body.response_format=SCHEMA_DESCRITIVO;

  const data=await fetchOpenAIComRetry(
    body, apikey, 3,
    (t,tot)=>{ if(f._job){f._job.genStep=`Erro temporário — tentativa ${t}/${tot}…`; try{renderProgress();}catch(e){}} }
  );

  const raw=data.choices[0].message.content||'';
  let js=(raw.match(/\{[\s\S]*/)||[''])[0];
  try{JSON.parse(js);}catch(e){
    const o=(js.match(/\{/g)||[]).length-(js.match(/\}/g)||[]).length;
    const a=(js.match(/\[/g)||[]).length-(js.match(/\]/g)||[]).length;
    if((js.match(/"/g)||[]).length%2!==0)js+='"';
    js+=']'.repeat(Math.max(0,a))+'}'.repeat(Math.max(0,o));
  }
  const ai=JSON.parse(js);

  if(ai.confianca?.precisa_revisao_humana){
    f.genStep=(f.genStep||'')+' · Revisão recomendada: '+ai.confianca.motivo;
  }
  return montarPlano(f,coord,sem,dias,cfg,ai);
}

// ── Montagem comum ────────────────────────────────────────────────────────────
function montarPlano(f,coord,sem,dias,cfg,ai){
  const GRADE=cfg.segTipo==='F2'?GRADE_F2:GRADE_F1;
  // Sem aula detectada?
  const _sdM=getSemanaDatos(f.semanaIdx,f.turmaKey);
  const _semAulaFlag=_sdM?.erDayStatus?.tipo==='sem_aula'&&!f.forcarGerar;
  const _motivoSemAula=_sdM?.erDayStatus?.motivo||'';
  const grade={};
  GRADE.forEach((row,hi)=>{grade[hi]={};DIAS.forEach(d=>{
    if(row.tipo==='lanche'){grade[hi][d]=row.aula;return;}
    const isER=row.horario===cfg.horarioER&&d===cfg.diaER;
    if(isER){
      if(_semAulaFlag){
        grade[hi][d]={conteudo:'Não houve aula de Ensino Religioso',conectar:'',crescer:'',compartilhar:'',_semAula:true,_motivoSemAula:_motivoSemAula};
      } else {
        grade[hi][d]={
          conteudo:ai.conteudo?.titulo||'Tema da aula',
          conectar:ai.conectar?.usar_no_pdf?ai.conectar.texto:'',
          crescer: ai.crescer?.usar_no_pdf ?ai.crescer.texto :'',
          compartilhar:ai.compartilhar?.usar_no_pdf?ai.compartilhar.texto:'',
          _confianca:ai.confianca||null
        };
      }
    } else {
      grade[hi][d]='';
    }
  });});

  const bnccList=(ai.aprendizagens_trabalhadas||[]).map(b=>`${b.codigo} — ${b.descricao}`).join('\n');
  const oriF1='Este momento deve ser afetuoso. Acolher as crianças com alegria ao entrarem na sala. Orientar as crianças a colocarem as mochilas no lugar correto. Esperar os outros colegas SENTADOS, oferecendo uma acolhida lúdica (leitura, conversas, brincadeiras, desenhos, entre outros recursos). Orar para dar início à aula - 13h30min.';
  const oriF2='Este momento deve ser afetuoso. Acolher os alunos com alegria ao entrarem na sala. Orientar os alunos a colocarem as mochilas no lugar correto. Esperar os outros colegas SENTADOS, oferecendo uma acolhida (leitura, conversas, entre outros recursos). Orar para dar início à aula - 07h00min.';

  return {
    fileName:f.nome,turmaKey:f.turmaKey,semanaIdx:f.semanaIdx,cfg,sem,dias,grade,resumo_pais:ai.resumo_pais||'',
    modo:S.modo,
    review:{
      seg:cfg.seg,turma:cfg.label,ent:cfg.entrada,sem:`Semana ${sem.n} — ${sem.l}`,
      prof:'Matheus Gomes Da Silva',coord:getCoordForTurma(f.turmaKey),
      ori:cfg.segTipo==='F2'?oriF2:oriF1,
      rec:(ai.recursos_necessarios||['Bíblia Sagrada','Quadro branco','Pincel','Caderno']).join('\n'),
      bncc:bnccList,
      casa:ai.para_casa||'',
      contrib:'',
      obs:ai.observacoes_para_revisao||''
    }
  };
}


// ═══ ABAS DOS PLANOS ═══
// Gera nome padronizado do plano: SEMANA X - [TURMA] [NOME] - ENSINO RELIGIOSO - PROFESSOR MATHEUS SILVA
function nomePlanoArquivo(p){
  const semN = p.sem?.n || (SEMANAS[p.semanaIdx]?.n) || '?';
  const turma = (TURMAS[p.turmaKey]?.label || p.turmaKey || '').toUpperCase();
  let tema = '';
  // pega título do conteúdo da grade
  const GRADE = p.cfg?.segTipo==='F2'?GRADE_F2:GRADE_F1;
  (GRADE||[]).forEach((row,hi)=>{
    if(row.tipo==='lanche')return;
    const v=p.grade?.[hi]?.[p.cfg?.diaER];
    if(v&&typeof v==='object'&&v.conteudo) tema=v.conteudo;
  });
  tema = (tema||'Aula').replace(/[\\/:*?"<>|]/g,'').trim();
  return `SEMANA ${semN} - ${turma} ${tema} - ENSINO RELIGIOSO - PROFESSOR MATHEUS SILVA`;
}

function imprimirComNome(){
  // Usa o nome do plano ativo como título do documento (vira sugestão de nome no Salvar como PDF)
  const p = S.planos[S.activePlan] || S.planos[0];
  const tituloOriginal = document.title;
  if(p){ document.title = nomePlanoArquivo(p); }
  window.print();
  setTimeout(()=>{ document.title = tituloOriginal; }, 1500);
}

// Imprime apenas UM plano, com o nome de arquivo correto
function imprimirUmPlano(i){
  const p=S.planos[i]; if(!p)return;
  const alvo=document.querySelectorAll('#pdft .ptpg')[i];
  if(!alvo){alert('Plano não encontrado na tela.');return;}
  const tituloOriginal=document.title;
  document.body.classList.add('print-single');
  alvo.classList.add('print-target');
  document.title=nomePlanoArquivo(p);
  window.print();
  setTimeout(()=>{
    document.body.classList.remove('print-single');
    alvo.classList.remove('print-target');
    document.title=tituloOriginal;
  },1500);
}

function renderPlanTabs(){
  const tabs=S.planos.map((p,i)=>{
    const sel=(S.compareOn&&S.compareSel&&S.compareSel.length)?S.compareSel.includes(i):(i===S.activePlan);
    return `<div class="ptab ${sel?'on':''}" onclick="planTabClick(${i})">${p.cfg.label} · Sem ${p.sem.n}</div>`;
  }).join('');
  // botão para puxar mais planos do histórico sem sair da revisão
  const temHist=(typeof getHistoricoAll==='function')&&getHistoricoAll().length>0;
  const btn=temHist?`<div class="ptab ptab-add" onclick="toggleHistPicker()"><svg class="ic" style="width:12px;height:12px"><use href="#i-plus"/></svg> do histórico</div>`:'';
  document.getElementById('plan-tabs').innerHTML=tabs+btn+`<div class="hist-picker" id="hist-picker" style="display:none"></div>`;
}

function toggleHistPicker(){
  const pk=document.getElementById('hist-picker');
  if(!pk) return;
  if(pk.style.display!=='none'){ pk.style.display='none'; return; }
  const abertos=new Set(S.planos.map(p=>`${p.turmaKey}_${p.semanaIdx}`));
  const itens=getHistoricoAll();
  pk.innerHTML = itens.length
    ? `<div class="hist-picker-hd">Adicionar plano do histórico</div>`+itens.map(it=>{
        const ja=abertos.has(`${it.turmaKey}_${it.semanaIdx}`);
        return `<div class="hist-picker-it ${ja?'ja':''}" onclick="${ja?`focarPlanoAberto('${it.turmaKey}',${it.semanaIdx})`:`addPlanoDoHistorico('${it._key}')`}">
          <svg class="ic" style="width:13px;height:13px"><use href="#i-doc"/></svg>
          <span style="flex:1">${it.label} — Sem ${it.semN} <small>(${it.bim} Bim)</small></span>
          ${ja?'<span class="badge-st st-ok">aberto</span>':'<svg class="ic" style="width:12px;height:12px;color:var(--blue-mid)"><use href="#i-plus"/></svg>'}
        </div>`;
      }).join('')
    : '<div class="hist-picker-hd">Nenhum plano no histórico ainda.</div>';
  pk.style.display='block';
}

function addPlanoDoHistorico(key){
  const raw=localStorage.getItem(key); if(!raw) return;
  const e=JSON.parse(raw);
  saveReviewToPlan(S.activePlan);
  S.planos.push({fileName:`[Histórico] ${e.label} Sem ${e.semN}`,turmaKey:e.turmaKey,semanaIdx:e.semanaIdx,
    cfg:e.cfg||TURMAS[e.turmaKey],sem:e.sem||SEMANAS[e.semanaIdx],
    dias:(e.dias&&e.dias.length===5)?e.dias:getDatas((SEMANAS[e.semanaIdx]||{}).s||'2026-01-19'),
    grade:e.grade||{},modo:e.modo||'padrao',resumo_pais:e.resumo_pais||'',review:e.review||{}});
  S.activePlan=S.planos.length-1;
  renderPlanTabs();
  loadPlanToReview(S.activePlan);
}

function focarPlanoAberto(turmaKey,semanaIdx){
  const i=S.planos.findIndex(p=>p.turmaKey===turmaKey&&Number(p.semanaIdx)===Number(semanaIdx));
  if(i>=0){ saveReviewToPlan(S.activePlan); S.activePlan=i; renderPlanTabs(); loadPlanToReview(i); }
  const pk=document.getElementById('hist-picker'); if(pk) pk.style.display='none';
}
function switchPlan(i){saveReviewToPlan(S.activePlan);S.activePlan=i;renderPlanTabs();loadPlanToReview(i);}

// ── Comparação de planos (multi-seleção, campos editáveis) ──
function planTabClick(i){
  if(S.compareOn){
    if(!S.compareSel)S.compareSel=[];
    const p=S.compareSel.indexOf(i);
    if(p>=0){ if(S.compareSel.length>1)S.compareSel.splice(p,1); }
    else S.compareSel.push(i);
    S.activePlan=S.compareSel[0]??S.activePlan;
    renderPlanTabs();renderCompareView();
  } else switchPlan(i);
}
function toggleCompare(on){
  S.compareOn=!!on;
  if(S.compareOn){ S.compareSel=[S.activePlan]; }
  else {
    const keep=(S.compareSel&&S.compareSel[0]!=null)?S.compareSel[0]:S.activePlan;
    S.compareSel=[];S.activePlan=keep;
    if(S.planos[keep]){renderGrade(S.planos[keep]);loadPlanToReview(keep);}
  }
  renderPlanTabs();renderCompareView();
}
function findERCellHi(p){
  const GRADE=p.cfg.segTipo==='F2'?GRADE_F2:GRADE_F1;
  let alvo=-1;
  GRADE.forEach((row,hi)=>{
    if(row.tipo==='lanche')return;
    const v=p.grade?.[hi]?.[p.cfg.diaER];
    if(v&&typeof v==='object'&&(v.conteudo||v.conectar||v.crescer||v.compartilhar)&&alvo<0)alvo=hi;
  });
  return alvo;
}
function cmpEdit(i,campo,valor){
  const p=S.planos[i];if(!p)return;
  if(campo==='casa'||campo==='bncc'){p.review[campo]=valor;return;}
  let hi=findERCellHi(p);
  if(hi<0){
    const GRADE=p.cfg.segTipo==='F2'?GRADE_F2:GRADE_F1;
    GRADE.forEach((row,h)=>{if(row.tipo!=='lanche'&&row.horario===p.cfg.horarioER&&hi<0)hi=h;});
    if(hi<0)return;
    if(!p.grade[hi])p.grade[hi]={};
    if(!p.grade[hi][p.cfg.diaER]||typeof p.grade[hi][p.cfg.diaER]!=='object')p.grade[hi][p.cfg.diaER]={conteudo:'',conectar:'',crescer:'',compartilhar:''};
  }
  p.grade[hi][p.cfg.diaER][campo]=valor;
}
function renderCompareView(){
  const cv=document.getElementById('compare-view');
  const sv=document.getElementById('single-review');
  if(!cv||!sv)return;
  const multi=S.compareOn&&S.compareSel&&S.compareSel.length>0;
  cv.style.display=multi?'block':'none';
  sv.style.display=multi?'none':'block';
  if(!multi){cv.innerHTML='';return;}
  const esc=s=>(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const ta=(i,campo,val,rows)=>`<textarea rows="${rows}" style="font-size:12px;line-height:1.55" oninput="cmpEdit(${i},'${campo}',this.value)">${esc(val)}</textarea>`;
  cv.innerHTML=S.compareSel.map(i=>{
    const p=S.planos[i];if(!p)return'';
    const hi=findERCellHi(p);
    const v=(hi>=0?p.grade[hi][p.cfg.diaER]:{})||{};
    return `<div class="card" style="border-left:3px solid var(--blue)">
      <div class="ct" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">${p.cfg.label} · Sem ${p.sem.n}
        <span style="font-weight:400;font-size:12px;color:var(--muted)">${p.review?.sem||''}</span>
        <button class="btn bo" style="margin-left:auto;padding:5px 12px;font-size:11px" onclick="editarCompleto(${i})"><svg class="ic" style="width:12px;height:12px"><use href="#i-edit"/></svg> Abrir completo</button>
      </div>
      <div class="fg"><label>Título / Conteúdo</label>${ta(i,'conteudo',v.conteudo,2)}</div>
      <div class="g3">
        <div class="fg"><label>Conectar</label>${ta(i,'conectar',v.conectar,6)}</div>
        <div class="fg"><label>Crescer</label>${ta(i,'crescer',v.crescer,6)}</div>
        <div class="fg"><label>Compartilhar</label>${ta(i,'compartilhar',v.compartilhar,6)}</div>
      </div>
      <div class="g2">
        <div class="fg"><label>Para casa</label>${ta(i,'casa',p.review?.casa,2)}</div>
        <div class="fg"><label>BNCC</label>${ta(i,'bncc',p.review?.bncc,2)}</div>
      </div>
    </div>`;
  }).join('')+`<div class="br"><button class="btn bo" onclick="show('scr-files')">← Voltar</button><button class="btn bp" onclick="goPDF()"><svg class="ic" style="width:14px;height:14px"><use href="#i-doc"/></svg> Gerar PDF <svg class="ic" style="width:13px;height:13px"><use href="#i-arrowr"/></svg></button></div>`;
}
function editarCompleto(i){
  S.compareOn=false;S.compareSel=[];
  const t=document.getElementById('cmp-toggle');if(t)t.checked=false;
  S.activePlan=i;renderPlanTabs();
  if(S.planos[i]){renderGrade(S.planos[i]);loadPlanToReview(i);}
  renderCompareView();
}

function loadPlanToReview(i){
  const p=S.planos[i];const r=p.review;
  document.getElementById('r-seg').value=r.seg;
  document.getElementById('r-turma').value=r.turma;
  document.getElementById('r-ent').value=r.ent;
  document.getElementById('r-sem').value=r.sem;
  document.getElementById('r-prof').value=r.prof;
  document.getElementById('r-coord').value=r.coord;
  document.getElementById('r-rec').value=r.rec;
  document.getElementById('r-bncc').value=r.bncc;
  document.getElementById('r-casa').value=r.casa;
  document.getElementById('r-contrib').value=r.contrib;
  document.getElementById('r-obs').value=r.obs||'';
  document.getElementById('obs-wrap').style.display=(p.modo==='descritivo'&&r.obs)?'block':'none';
  const _rp=document.getElementById('r-resumo-pais');
  if(_rp) _rp.value=p.resumo_pais||'';
  renderGrade(p);
}

function saveReviewToPlan(i){
  if(!S.planos[i])return;
  if(S.compareOn&&S.compareSel&&S.compareSel.length>0)return; // edições já gravadas ao vivo pela comparação
  const _rp2=document.getElementById('r-resumo-pais');
  if(_rp2) S.planos[i].resumo_pais=_rp2.value;
  const r=S.planos[i].review;
  r.seg=document.getElementById('r-seg').value;
  r.turma=document.getElementById('r-turma').value;
  r.ent=document.getElementById('r-ent').value;
  r.sem=document.getElementById('r-sem').value;
  r.prof=document.getElementById('r-prof').value;
  r.coord=document.getElementById('r-coord').value;
  r.rec=document.getElementById('r-rec').value;
  r.bncc=document.getElementById('r-bncc').value;
  r.casa=document.getElementById('r-casa').value;
  r.contrib=document.getElementById('r-contrib').value;
  r.obs=document.getElementById('r-obs').value;
}

function cellH(v){
  if(!v||typeof v!=='object')return '<div class="ce">+ clique</div>';
  if(v._semAula){
    return `<div class="cc" style="background:#fff8e0;border-radius:4px;padding:6px">
      <div style="font-size:8px;font-weight:700;color:#7a5a00;text-transform:uppercase;margin-bottom:2px">⛔ Sem Aula E.R.</div>
      <div style="font-size:9px;color:#7a5a00;line-height:1.4">${v._motivoSemAula||'Dia não letivo'}</div>
    </div>`;
  }
  const conf=v._confianca;
  const confBadge=conf&&conf.nivel!=='alta'?`<div style="font-size:7px;font-weight:700;padding:1px 5px;border-radius:3px;margin-bottom:2px;display:inline-block;background:${conf.nivel==='baixa'?'#ffecec':'#fff8e0'};color:${conf.nivel==='baixa'?'#c00':'#7a5a00'}">! ${conf.nivel.toUpperCase()}</div>`:'';
  return `<div class="cc">${confBadge}<div class="erb">E.R.</div><div class="cct">${v.conteudo||''}</div>${v.conectar?`<div class="ccs"><div class="ccsl">CONECTAR</div><div class="ccst">${v.conectar}</div></div>`:''}${v.crescer?`<div class="ccs"><div class="ccsl">CRESCER</div><div class="ccst">${v.crescer}</div></div>`:''}${v.compartilhar?`<div class="ccs"><div class="ccsl">COMPARTILHAR</div><div class="ccst">${v.compartilhar}</div></div>`:''}</div>`;
}

function renderGrade(p){
  const d=p.dias;
  const GRADE=p.cfg.segTipo==='F2'?GRADE_F2:GRADE_F1;
  document.getElementById('gthead').innerHTML=`<tr><th>HORÁRIO</th>${DIAS_PT.map((l,i)=>`<th>${l}<br><span style="font-weight:300;font-size:10px">(${d[i].fmt})</span></th>`).join('')}</tr>`;
  const tb=document.getElementById('gtbody');tb.innerHTML='';
  GRADE.forEach((row,hi)=>{
    const tr=document.createElement('tr');
    const th=document.createElement('td');th.className='hc';th.innerHTML=`<strong>${row.horario}</strong><br><span style="font-size:10px;font-weight:400">${row.aula}</span>`;tr.appendChild(th);
    if(row.tipo==='lanche'){DIAS.forEach(()=>{const td=document.createElement('td');td.className='lc';td.textContent=row.aula;tr.appendChild(td);});}
    else{DIAS.forEach(dia=>{const td=document.createElement('td');const v=p.grade[hi]?.[dia];td.className='ac'+(v&&typeof v==='object'?' er':'');td.onclick=()=>openMod(hi,dia,row.aula,row.horario);td.innerHTML=cellH(v);tr.appendChild(td);});}
    tb.appendChild(tr);
  });
}