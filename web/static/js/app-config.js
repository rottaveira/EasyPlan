function setModelo(m,el){S.modelo=m;document.querySelectorAll('#m-mini,#m-4o,#m-o3').forEach(x=>x.classList.remove('on'));el.classList.add('on');}
// ── Coordenadora por turma (persistido em localStorage) ──
const COORD_DEFAULTS={
  "3ano":"Bruna Pereira da Silva Lannes","4ano":"Bruna Pereira da Silva Lannes","5ano":"Bruna Pereira da Silva Lannes",
  "6ano":"Aline Souza","7ano":"Aline Souza","8ano":"Aline Souza","9ano":"Aline Souza","1em":"Aline Souza"
};
function getCoordMap(){
  try{ return Object.assign({}, COORD_DEFAULTS, JSON.parse(localStorage.getItem('er_coords')||'{}')); }
  catch(e){ return Object.assign({}, COORD_DEFAULTS); }
}
function setCoordTurma(tk,v){
  const saved=(()=>{try{return JSON.parse(localStorage.getItem('er_coords')||'{}');}catch(e){return {};}})();
  saved[tk]=v.trim();
  localStorage.setItem('er_coords', JSON.stringify(saved));
}
function getCoordForTurma(tk){
  const m=getCoordMap();
  return (m[tk]&&m[tk].trim()) ? m[tk].trim() : (COORD_DEFAULTS[tk]||'—');
}
function initCoordInputs(){
  const m=getCoordMap();
  ['3ano','4ano','5ano','6ano','7ano','8ano','9ano','1em'].forEach(tk=>{
    const el=document.getElementById('coord-'+tk);
    if(el) el.value=m[tk]||'';
  });
}
window.addEventListener('load',initCoordInputs);
window.addEventListener('load',()=>{try{show('scr-home');}catch(e){}});