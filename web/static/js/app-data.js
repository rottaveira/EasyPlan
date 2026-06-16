// ═══ DADOS ═══
const SEMANAS=[
  // 1º Bimestre
  {n:"01",l:"12/01 a 16/01",s:"2026-01-12",bim:"1º"},{n:"02",l:"19/01 a 23/01",s:"2026-01-19",bim:"1º"},
  {n:"03",l:"26/01 a 30/01",s:"2026-01-26",bim:"1º"},{n:"04",l:"02/02 a 06/02",s:"2026-02-02",bim:"1º"},
  {n:"05",l:"09/02 a 13/02",s:"2026-02-09",bim:"1º"},{n:"06",l:"16/02 a 20/02",s:"2026-02-16",bim:"1º"},
  {n:"07",l:"23/02 a 27/02",s:"2026-02-23",bim:"1º"},{n:"08",l:"02/03 a 06/03",s:"2026-03-02",bim:"1º"},
  {n:"09",l:"09/03 a 13/03",s:"2026-03-09",bim:"1º"},{n:"10",l:"16/03 a 20/03",s:"2026-03-16",bim:"1º"},
  {n:"11",l:"23/03 a 27/03",s:"2026-03-23",bim:"1º"},{n:"12",l:"30/03 a 03/04",s:"2026-03-30",bim:"1º"},
  // 2º Bimestre
  {n:"13",l:"06/04 a 10/04",s:"2026-04-06",bim:"2º"},{n:"14",l:"13/04 a 17/04",s:"2026-04-13",bim:"2º"},
  {n:"15",l:"20/04 a 24/04",s:"2026-04-20",bim:"2º"},{n:"16",l:"27/04 a 01/05",s:"2026-04-27",bim:"2º"},
  {n:"17",l:"04/05 a 08/05",s:"2026-05-04",bim:"2º"},{n:"18",l:"11/05 a 15/05",s:"2026-05-11",bim:"2º"},
  {n:"19",l:"18/05 a 22/05",s:"2026-05-18",bim:"2º"},{n:"20",l:"25/05 a 29/05",s:"2026-05-25",bim:"2º"},
  {n:"21",l:"01/06 a 05/06",s:"2026-06-01",bim:"2º"},{n:"22",l:"08/06 a 12/06",s:"2026-06-08",bim:"2º"},
  {n:"23",l:"15/06 a 19/06",s:"2026-06-15",bim:"2º"},{n:"24",l:"22/06 a 26/06",s:"2026-06-22",bim:"2º"},
  {n:"25",l:"29/06 a 30/06",s:"2026-06-29",bim:"2º"},
  // 3º Bimestre
  {n:"26",l:"01/07 a 01/07",s:"2026-07-01",bim:"3º"},
  {n:"27",l:"03/08 a 07/08",s:"2026-08-03",bim:"3º"},{n:"28",l:"10/08 a 14/08",s:"2026-08-10",bim:"3º"},
  {n:"29",l:"17/08 a 21/08",s:"2026-08-17",bim:"3º"},{n:"30",l:"24/08 a 28/08",s:"2026-08-24",bim:"3º"},
  {n:"31",l:"31/08 a 04/09",s:"2026-08-31",bim:"3º"},{n:"32",l:"08/09 a 12/09",s:"2026-09-08",bim:"3º"},
  {n:"33",l:"15/09 a 19/09",s:"2026-09-15",bim:"3º"},{n:"34",l:"21/09 a 25/09",s:"2026-09-21",bim:"3º"},
  {n:"35",l:"28/09 a 02/10",s:"2026-09-28",bim:"3º"},
  // 4º Bimestre
  {n:"36",l:"05/10 a 09/10",s:"2026-10-05",bim:"4º"},{n:"37",l:"13/10 a 17/10",s:"2026-10-13",bim:"4º"},
  {n:"38",l:"19/10 a 23/10",s:"2026-10-19",bim:"4º"},{n:"39",l:"26/10 a 30/10",s:"2026-10-26",bim:"4º"},
  {n:"40",l:"03/11 a 07/11",s:"2026-11-03",bim:"4º"},{n:"41",l:"09/11 a 13/11",s:"2026-11-09",bim:"4º"},
  {n:"42",l:"16/11 a 20/11",s:"2026-11-16",bim:"4º"},{n:"43",l:"23/11 a 27/11",s:"2026-11-23",bim:"4º"},
  {n:"44",l:"30/11 a 04/12",s:"2026-11-30",bim:"4º"},{n:"45",l:"07/12 a 11/12",s:"2026-12-07",bim:"4º"},
  {n:"46",l:"14/12 a 17/12",s:"2026-12-14",bim:"4º"},
];
// ═══ CALENDÁRIO ESCOLAR 2026 ═══
// Dias SEM AULA (feriados + recessos + férias + planejamento sem alunos)
const SEM_AULA={
  // Janeiro (antes de 12/01 = sem atividade escolar)
  "2026-01-01":"Feriado: Confraternização Universal",
  "2026-01-02":"Recesso","2026-01-05":"Recesso","2026-01-06":"Recesso",
  "2026-01-07":"Recesso","2026-01-08":"Recesso","2026-01-09":"Recesso",
  // Fevereiro
  "2026-02-16":"Recesso (Carnaval)","2026-02-17":"Feriado: Carnaval","2026-02-18":"Recesso (Carnaval)",
  // Abril
  "2026-04-03":"Feriado: Paixão de Cristo","2026-04-20":"Recesso","2026-04-21":"Feriado: Tiradentes",
  // Maio
  "2026-05-01":"Feriado: Dia do Trabalho",
  // Junho
  "2026-06-04":"Feriado: Corpus Christi","2026-06-05":"Recesso",
  // Julho (férias exceto 01/07)
  "2026-07-02":"Férias","2026-07-03":"Férias","2026-07-06":"Férias","2026-07-07":"Férias",
  "2026-07-08":"Férias","2026-07-09":"Férias","2026-07-10":"Férias","2026-07-13":"Férias",
  "2026-07-14":"Férias","2026-07-15":"Férias","2026-07-16":"Férias","2026-07-17":"Férias",
  "2026-07-20":"Férias","2026-07-21":"Férias","2026-07-22":"Férias","2026-07-23":"Férias",
  "2026-07-24":"Férias","2026-07-27":"Férias","2026-07-28":"Férias","2026-07-29":"Férias",
  "2026-07-30":"Férias","2026-07-31":"Recesso coletivo",
  // Setembro
  "2026-09-07":"Feriado: Independência","2026-09-14":"Recesso","2026-09-15":"Feriado: Padroeira Caldas Novas",
  // Outubro
  "2026-10-12":"Feriado: N.S. Aparecida","2026-10-21":"Feriado: Aniv. Caldas Novas","2026-10-28":"Feriado: Dia Servidor Público",
  // Novembro
  "2026-11-02":"Feriado: Finados","2026-11-15":"Feriado: Proclamação da República","2026-11-20":"Feriado: Consciência Negra",
  // Dezembro
  "2026-12-21":"Recesso","2026-12-22":"Recesso","2026-12-23":"Recesso","2026-12-24":"Recesso",
  "2026-12-25":"Feriado: Natal","2026-12-28":"Recesso","2026-12-29":"Recesso","2026-12-30":"Recesso","2026-12-31":"Recesso",
};
// Eventos especiais em dias LETIVOS (professor precisa saber)
const EVENTOS={
  "2026-01-12":"📋 Planejamento (sem alunos)","2026-01-13":"📋 Planejamento (sem alunos)",
  "2026-01-14":"📋 Planejamento (sem alunos)","2026-01-15":"📋 Planejamento (sem alunos)","2026-01-16":"📋 Planejamento (sem alunos)",
  "2026-01-19":"☺ Início do ano letivo | 🎉 Projeto Boas Vindas | 👨‍👩‍👧 Reunião de pais 19h30",
  "2026-01-20":"🎉 Projeto Boas Vindas","2026-01-21":"🎉 Projeto Boas Vindas","2026-01-22":"🎉 Projeto Boas Vindas","2026-01-23":"🎉 Projeto Boas Vindas",
  "2026-02-06":"♣ Encontro coletivo",
  "2026-02-09":"♣ Encontro coletivo",
  "2026-03-23":"📝 Semana de Avaliação","2026-03-24":"📝 Semana de Avaliação","2026-03-25":"📝 Semana de Avaliação","2026-03-26":"📝 Semana de Avaliação","2026-03-27":"📝 Semana de Avaliação",
  "2026-03-30":"📝 Avaliação 2ª chamada","2026-03-31":"🔄 Recuperação bimestral",
  "2026-04-01":"🔄 Recuperação bimestral","2026-04-02":"🔄 Recuperação bimestral",
  "2026-04-06":"🐣 Projeto Páscoa","2026-04-07":"🐣 Projeto Páscoa","2026-04-08":"🐣 Projeto Páscoa","2026-04-09":"🐣 Projeto Páscoa","2026-04-10":"🐣 Projeto Páscoa | 📋 Conselho de Classe",
  "2026-04-13":"📋 Reunião de Pais + Conselho de Classe",
  "2026-04-30":"📚 Exposição Literária",
  "2026-05-01":"🌸 Projeto Dia das Mães","2026-05-04":"🌸 Projeto Dia das Mães","2026-05-05":"🌸 Projeto Dia das Mães","2026-05-06":"🌸 Projeto Dia das Mães","2026-05-07":"🌸 Projeto Dia das Mães","2026-05-08":"🌸 Festa de Dia das Mães",
  "2026-05-22":"♣ Encontro coletivo",
  "2026-05-25":"♣ Encontro coletivo","2026-05-29":"🔬 Feira de Ciências",
  "2026-06-01":"🌱 Projeto Cultivar e Guardar","2026-06-02":"🌱 Projeto Cultivar e Guardar","2026-06-03":"🌱 Projeto Cultivar e Guardar",
  "2026-06-15":"📝 Avaliação 2 (AV2) | 👴 Projeto Vovós","2026-06-16":"📝 Avaliação 2 (AV2) | 👴 Projeto Vovós","2026-06-17":"📝 Avaliação 2 (AV2) | 👴 Projeto Vovós","2026-06-18":"📝 Avaliação 2 (AV2) | 👴 Projeto Vovós","2026-06-19":"📝 Avaliação 2 (AV2) | 👴 Projeto Vovós",
  "2026-06-22":"📝 Avaliação 2ª chamada","2026-06-23":"📝 Avaliação 2ª chamada",
  "2026-06-24":"🔄 Recuperação Semestral","2026-06-25":"🔄 Recuperação Semestral","2026-06-26":"🔄 Recuperação Semestral",
  "2026-06-29":"📋 Reunião de Pais + Conselho de Classe",
  "2026-06-30":"📋 Conselho de Classe",
  "2026-07-01":"Último dia letivo 1º sem.",
  "2026-08-03":"☺ Início do 2º semestre","2026-08-11":"🎓 Dia do Estudante","2026-08-31":"♣ Encontro coletivo",
  "2026-09-21":"📝 Semana de Avaliação","2026-09-22":"📝 Semana de Avaliação","2026-09-23":"📝 Semana de Avaliação","2026-09-24":"📝 Semana de Avaliação","2026-09-25":"📝 Semana de Avaliação",
  "2026-09-28":"📝 Avaliação 2ª chamada","2026-09-29":"📝 Avaliação 2ª chamada",
  "2026-10-02":"🔄 Recuperação bimestral","2026-10-05":"📋 Reunião de Pais + Conselho de Classe",
  "2026-11-09":"♣ Encontro coletivo",
  "2026-11-23":"📝 Semana de Avaliação","2026-11-24":"📝 Semana de Avaliação","2026-11-25":"📝 Semana de Avaliação","2026-11-26":"📝 Semana de Avaliação","2026-11-27":"📝 Semana de Avaliação",
  "2026-11-30":"📝 Avaliação 2ª chamada","2026-12-01":"📝 Avaliação 2ª chamada",
  "2026-12-02":"📄 Recuperação Final","2026-12-03":"📄 Recuperação Final","2026-12-04":"📄 Recuperação Final + ♠ Formatura",
  "2026-12-07":"📋 Reunião + Conselho Final + 🔄 Rec. Final","2026-12-08":"🔄 Recuperação Final","2026-12-09":"🔄 Recuperação Final",
  "2026-12-14":"📄 Recuperação Final","2026-12-15":"📄 Recuperação Final",
  "2026-12-16":"* Conselho Final + ← Término do ano letivo","2026-12-17":"Dia letivo",
};
const TURMAS={
  // Fundamental 1 — tarde
  "3ano":{label:"3º Ano",seg:"ENSINO FUNDAMENTAL 1",segTipo:"F1",ano:"3º",entrada:"16h25",diaER:"quinta",horarioER:"16h25 às 17h10"},
  "4ano":{label:"4º Ano",seg:"ENSINO FUNDAMENTAL 1",segTipo:"F1",ano:"4º",entrada:"17h10",diaER:"quinta",horarioER:"17h10 às 17h55"},
  "5ano":{label:"5º Ano",seg:"ENSINO FUNDAMENTAL 1",segTipo:"F1",ano:"5º",entrada:"17h10",diaER:"quinta",horarioER:"17h10 às 17h55"},
  // Fundamental 2 + EM — manhã
  "6ano":{label:"6º Ano",seg:"ENSINO FUNDAMENTAL 2",segTipo:"F2",ano:"6º",entrada:"09h30",diaER:"sexta",horarioER:"09h30 às 10h10",coord:"Aline Souza"},
  "7ano":{label:"7º Ano",seg:"ENSINO FUNDAMENTAL 2",segTipo:"F2",ano:"7º",entrada:"09h30",diaER:"sexta",horarioER:"09h30 às 10h10",coord:"Aline Souza"},
  "8ano":{label:"8º Ano",seg:"ENSINO FUNDAMENTAL 2",segTipo:"F2",ano:"8º",entrada:"11h10",diaER:"quinta",horarioER:"11h10 às 11h55",coord:"Aline Souza"},
  "9ano":{label:"9º Ano",seg:"ENSINO FUNDAMENTAL 2",segTipo:"F2",ano:"9º",entrada:"11h10",diaER:"quinta",horarioER:"11h10 às 11h55",coord:"Aline Souza"},
  "1em" :{label:"1º E.M.",seg:"ENSINO MÉDIO",segTipo:"F2",ano:"1EM",entrada:"11h55",diaER:"sexta",horarioER:"11h55 às 12h25",coord:"Aline Souza"},
};
const BNCC={
  "3º":[
    {c:"EF03ER01",h:"Identificar e respeitar os diferentes espaços e territórios religiosos de diferentes tradições e movimentos religiosos."},
    {c:"EF03ER02",h:"Caracterizar os espaços e territórios religiosos como locais de realização das práticas celebrativas."},
    {c:"EF03ER03",h:"Identificar e respeitar práticas celebrativas (cerimônias, orações, festividades, peregrinações, entre outras) de diferentes tradições religiosas."},
    {c:"EF03ER04",h:"Caracterizar as práticas celebrativas como parte integrante do conjunto das manifestações religiosas de diferentes culturas e sociedades."},
    {c:"EF03ER05",h:"Reconhecer as indumentárias (roupas, acessórios, símbolos, pinturas corporais) utilizadas em diferentes manifestações e tradições religiosas."},
    {c:"EF03ER06",h:"Caracterizar as indumentárias como elementos integrantes das identidades religiosas."}
  ],
  "4º":[
    {c:"EF04ER01",h:"Identificar ritos presentes no cotidiano pessoal, familiar, escolar e comunitário."},
    {c:"EF04ER02",h:"Identificar ritos e suas funções em diferentes manifestações e tradições religiosas."},
    {c:"EF04ER03",h:"Caracterizar ritos de iniciação e de passagem em diversos grupos religiosos (nascimento, casamento e morte)."},
    {c:"EF04ER04",h:"Identificar as diversas formas de expressão da espiritualidade (orações, cultos, gestos, cantos, dança, meditação) nas diferentes tradições religiosas."},
    {c:"EF04ER05",h:"Identificar representações religiosas em diferentes expressões artísticas (pinturas, arquitetura, esculturas, ícones, símbolos, imagens), reconhecendo-as como parte da identidade de diferentes culturas e tradições religiosas."},
    {c:"EF04ER06",h:"Identificar nomes, significados e representações de divindades nos contextos familiar e comunitário."},
    {c:"EF04ER07",h:"Reconhecer e respeitar as ideias de divindades de diferentes manifestações e tradições religiosas."}
  ],
  "5º":[
    {c:"EF05ER01",h:"Identificar e respeitar acontecimentos sagrados de diferentes culturas e tradições religiosas como recurso para preservar a memória."},
    {c:"EF05ER02",h:"Identificar mitos de criação em diferentes culturas e tradições religiosas."},
    {c:"EF05ER03",h:"Reconhecer funções e mensagens religiosas contidas nos mitos de criação (concepções de mundo, natureza, ser humano, divindades, vida e morte)."},
    {c:"EF05ER04",h:"Reconhecer a importância da tradição oral para preservar memórias e acontecimentos religiosos."},
    {c:"EF05ER05",h:"Identificar elementos da tradição oral nas culturas e religiosidades indígenas, afro-brasileiras, ciganas, entre outras."},
    {c:"EF05ER06",h:"Identificar o papel dos sábios e anciãos na comunicação e preservação da tradição oral."},
    {c:"EF05ER07",h:"Reconhecer, em textos orais, ensinamentos relacionados a modos de ser e viver."}
  ],
  "6º":[
    {c:"EF06ER01",h:"Reconhecer o papel da tradição escrita na preservação de memórias, acontecimentos e ensinamentos religiosos."},
    {c:"EF06ER02",h:"Reconhecer e valorizar a diversidade de textos religiosos escritos (textos do Budismo, Cristianismo, Espiritismo, Hinduísmo, Islamismo, Judaísmo, entre outros)."},
    {c:"EF06ER03",h:"Reconhecer, em textos escritos, ensinamentos relacionados a modos de ser e viver."},
    {c:"EF06ER04",h:"Reconhecer que os textos escritos são utilizados pelas tradições religiosas de maneiras diversas."},
    {c:"EF06ER05",h:"Discutir como o estudo e a interpretação dos textos religiosos influenciam os adeptos a vivenciarem os ensinamentos das tradições religiosas."},
    {c:"EF06ER06",h:"Reconhecer a importância dos mitos, ritos, símbolos e textos na estruturação das diferentes crenças, tradições e movimentos religiosos."},
    {c:"EF06ER07",h:"Exemplificar a relação entre mito, rito e símbolo nas práticas celebrativas de diferentes tradições religiosas."}
  ],
  "7º":[
    {c:"EF07ER01",h:"Reconhecer e respeitar as práticas de comunicação com as divindades em distintas manifestações e tradições religiosas."},
    {c:"EF07ER02",h:"Identificar práticas de espiritualidade utilizadas pelas pessoas em determinadas situações (acidentes, doenças, fenômenos climáticos)."},
    {c:"EF07ER03",h:"Reconhecer os papéis atribuídos às lideranças de diferentes tradições religiosas."},
    {c:"EF07ER04",h:"Exemplificar líderes religiosos que se destacaram por suas contribuições à sociedade."},
    {c:"EF07ER05",h:"Discutir estratégias que promovam a convivência ética e respeitosa entre as religiões."},
    {c:"EF07ER06",h:"Identificar princípios éticos em diferentes tradições religiosas e filosofias de vida, discutindo como podem influenciar condutas pessoais e práticas sociais."},
    {c:"EF07ER07",h:"Identificar e discutir o papel das lideranças religiosas e seculares na defesa e promoção dos direitos humanos."},
    {c:"EF07ER08",h:"Reconhecer o direito à liberdade de consciência, crença ou convicção, questionando concepções e práticas sociais que a violam."}
  ],
  "8º":[
    {c:"EF08ER01",h:"Discutir como as crenças e convicções podem influenciar escolhas e atitudes pessoais e coletivas."},
    {c:"EF08ER02",h:"Analisar filosofias de vida, manifestações e tradições religiosas destacando seus princípios éticos."},
    {c:"EF08ER03",h:"Analisar doutrinas das diferentes tradições religiosas e suas concepções de mundo, vida e morte."},
    {c:"EF08ER04",h:"Discutir como filosofias de vida, tradições e instituições religiosas podem influenciar diferentes campos da esfera pública (política, saúde, educação, economia)."},
    {c:"EF08ER05",h:"Debater sobre as possibilidades e os limites da interferência das tradições religiosas na esfera pública."},
    {c:"EF08ER06",h:"Analisar práticas, projetos e políticas públicas que contribuem para a promoção da liberdade de pensamento, crenças e convicções."},
    {c:"EF08ER07",h:"Analisar as formas de uso das mídias e tecnologias pelas diferentes denominações religiosas."}
  ],
  "9º":[
    {c:"EF09ER01",h:"Analisar princípios e orientações para o cuidado da vida e nas diversas tradições religiosas e filosofias de vida."},
    {c:"EF09ER02",h:"Discutir as diferentes expressões de valorização e de desrespeito à vida, por meio da análise de matérias nas diferentes mídias."},
    {c:"EF09ER03",h:"Identificar sentidos do viver e do morrer em diferentes tradições religiosas, através do estudo de mitos fundantes."},
    {c:"EF09ER04",h:"Identificar concepções de vida e morte em diferentes tradições religiosas e filosofias de vida, por meio da análise de diferentes ritos fúnebres."},
    {c:"EF09ER05",h:"Analisar as diferentes ideias de imortalidade elaboradas pelas tradições religiosas (ancestralidade, reencarnação, transmigração e ressurreição)."},
    {c:"EF09ER06",h:"Reconhecer a coexistência como uma atitude ética de respeito à vida e à dignidade humana."},
    {c:"EF09ER07",h:"Identificar princípios éticos (familiares, religiosos e culturais) que possam alicerçar a construção de projetos de vida."},
    {c:"EF09ER08",h:"Construir projetos de vida assentados em princípios e valores éticos."}
  ],
  "1EM":[
    {c:"EF01ER01",h:"Identificar e acolher as semelhanças e diferenças entre o eu, o outro e o nós."},
    {c:"EF01ER02",h:"Reconhecer que o seu nome e o das demais pessoas os identificam e os diferenciam."},
    {c:"EF01ER03",h:"Reconhecer e respeitar as características físicas e subjetivas de cada um."},
    {c:"EF01ER04",h:"Valorizar a diversidade de formas de vida."},
    {c:"EF01ER05",h:"Identificar e acolher sentimentos, lembranças, memórias e saberes de cada um."},
    {c:"EF01ER06",h:"Identificar as diferentes formas pelas quais as pessoas manifestam sentimentos, ideias, memórias, gostos e crenças em diferentes espaços."}
  ],
};
// Grade Fundamental 1 — tarde
const GRADE_F1=[
  {horario:"13h30 às 14h15",aula:"1ª aula",tipo:"aula"},{horario:"14h15 às 15h",aula:"2ª aula",tipo:"aula"},
  {horario:"15h às 15h15",aula:"Lanche",tipo:"lanche"},{horario:"15h15 às 15h40",aula:"Intervalo",tipo:"lanche"},
  {horario:"15h40 às 16h25",aula:"4ª aula",tipo:"aula"},{horario:"16h25 às 17h10",aula:"5ª aula",tipo:"aula"},
  {horario:"17h10 às 17h55",aula:"6ª aula",tipo:"aula"},
];
// Grade Fundamental 2 + EM — manhã
const GRADE_F2=[
  {horario:"07h00 às 07h45",aula:"1ª aula",tipo:"aula"},{horario:"07h45 às 08h30",aula:"2ª aula",tipo:"aula"},
  {horario:"08h30 às 08h45",aula:"1º Intervalo",tipo:"lanche"},
  {horario:"08h45 às 09h30",aula:"3ª aula",tipo:"aula"},{horario:"09h30 às 10h10",aula:"4ª aula",tipo:"aula"},
  {horario:"10h10 às 10h25",aula:"2º Intervalo",tipo:"lanche"},
  {horario:"10h25 às 11h10",aula:"5ª aula",tipo:"aula"},{horario:"11h10 às 11h55",aula:"6ª aula",tipo:"aula"},
  {horario:"11h55 às 12h25",aula:"7ª aula",tipo:"aula"},
];
const DIAS=["segunda","terca","quarta","quinta","sexta"];
const DIAS_PT=["SEGUNDA","TERÇA","QUARTA","QUINTA","SEXTA"];

// ═══ STATE ═══
let S={modelo:"gpt4omini",modo:"descritivo",files:[],planos:[],jobs:[],activePlan:0,editCell:null};

function getDatas(iso){
  const b=new Date(iso+"T12:00:00");
  return Array.from({length:5},(_,i)=>{const d=new Date(b);d.setDate(b.getDate()+i);const is=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;return{iso:is,fmt:`${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")}`,semAula:SEM_AULA[is]||null,evento:EVENTOS[is]||null};});
}