/* ═══ AUTENTICAÇÃO — preparada para multilogin ═══ */
const PF_USUARIOS = {
  // estrutura pronta para múltiplos usuários: basta adicionar entradas
  matheus: { senha:'matheus', nome:'Professor Matheus Gomes Da Silva', papel:'professor', escola:'Colégio Confessional Cristão' }
};
function pfSessao(){
  try{ return JSON.parse(localStorage.getItem('pf_session')||'null'); }catch(e){ return null; }
}
function pfLogin(){
  const u=(document.getElementById('login-user').value||'').trim().toLowerCase();
  const p=document.getElementById('login-pass').value||'';
  const err=document.getElementById('login-err');
  const conta=PF_USUARIOS[u];
  if(!conta || conta.senha!==p){
    if(err){ err.classList.add('on'); }
    const pw=document.getElementById('login-pass'); if(pw){ pw.value=''; pw.focus(); }
    return;
  }
  if(err) err.classList.remove('on');
  const inf=document.getElementById('login-info'); if(inf) inf.classList.remove('on');
  localStorage.setItem('pf_session', JSON.stringify({user:u, nome:conta.nome, ts:Date.now()}));
  document.body.classList.add('logged');
  document.getElementById('login-pass').value='';
}
function pfSoon(msg){
  const i=document.getElementById('login-info');
  if(i){ i.textContent=msg+' \u2728'; i.classList.add('on'); setTimeout(()=>i.classList.remove('on'),5000); }
}
function pfLogout(){
  localStorage.removeItem('pf_session');
  document.body.classList.remove('logged');
  const u=document.getElementById('login-user'); if(u){ u.value=''; u.focus(); }
  const p=document.getElementById('login-pass'); if(p) p.value='';
}
window.addEventListener('load',()=>{
  try{
    if(pfSessao()){ document.body.classList.add('logged'); }
    else{ const u=document.getElementById('login-user'); if(u) u.focus(); }
  }catch(e){}
});