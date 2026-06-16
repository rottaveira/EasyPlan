function limparHistoricoTudo(){
  if(!confirm('Apagar TODO o histórico de planos? Esta ação não pode ser desfeita.'))return;
  Object.keys(localStorage).filter(k=>k.startsWith('er_hist_')).forEach(k=>localStorage.removeItem(k));
  try{renderProgressSemanas();}catch(e){}
  try{renderHist();}catch(e){}
  alert('✅ Histórico de planos apagado.');
}
function limparBancoTudo(){
  if(!confirm('Apagar TODO o banco de conteúdos? Esta ação não pode ser desfeita.'))return;
  localStorage.removeItem('er_banco');
  try{renderBanco();}catch(e){}
  alert('✅ Banco de conteúdos apagado.');
}
function limparTudo(){
  if(!confirm('⚠️ RESET TOTAL\n\nIsto vai apagar:\n• Todo o histórico de planos\n• Todo o banco de conteúdos\n• A chave API salva\n\nDeseja continuar?'))return;
  if(!confirm('Tem certeza? Esta ação é DEFINITIVA e não pode ser desfeita.'))return;
  Object.keys(localStorage).filter(k=>k.startsWith('er_')).forEach(k=>localStorage.removeItem(k));
  alert('✅ Tudo apagado. A página será recarregada.');
  location.reload();
}

// ── Backup / Restauração ──
function exportarBackup(){
  const dados={_app:'planejamento-er',_versao:1,_exportadoEm:new Date().toISOString(),itens:{}};
  for(let i=0;i<localStorage.length;i++){
    const k=localStorage.key(i);
    if(k && k.startsWith('er_')){ dados.itens[k]=localStorage.getItem(k); } // er_apikey incluída no backup
  }
  const n=Object.keys(dados.itens).length;
  if(n===0){alert('Nada para exportar ainda — gere alguns planos primeiro.');return;}
  const blob=new Blob([JSON.stringify(dados,null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=`backup-planejamento-er-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  alert(`✅ Backup exportado com ${n} item(ns). Guarde o arquivo em local seguro (Drive, e-mail, pendrive).`);
}
function importarBackup(inp){
  const file=inp.files&&inp.files[0]; if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const dados=JSON.parse(reader.result);
      if(!dados||dados._app!=='planejamento-er'||!dados.itens) throw new Error('formato');
      const n=Object.keys(dados.itens).length;
      const dt=dados._exportadoEm?new Date(dados._exportadoEm).toLocaleDateString('pt-BR'):'data desconhecida';
      if(!confirm(`Importar ${n} item(ns) do backup de ${dt}?\n\nItens com a mesma chave serão sobrescritos; o restante deste navegador é mantido.`)){inp.value='';return;}
      Object.entries(dados.itens).forEach(([k,v])=>{ if(k.startsWith('er_')) localStorage.setItem(k,v); }); // restaura chave também
      try{initCoordInputs();}catch(e){}
      try{renderProgressSemanas();}catch(e){}
      try{renderHist();}catch(e){}
      try{renderBanco();}catch(e){}
      alert('✅ Backup importado: '+n+' item(ns).');
    }catch(e){ alert('❌ Arquivo de backup inválido ou de outro aplicativo.'); }
    inp.value='';
  };
  reader.readAsText(file);
}