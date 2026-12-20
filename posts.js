/* Publicaciones: una página a la vez. La más nueva va PRIMERO en esta lista:
   es la que Georgina ve al entrar y la que aparece hasta arriba en el menú. */
const POSTS = [
  {id:'viajar',   fecha:'19 dic', titulo:'Viajar',             ar:'السفر',          desc:'Hacia afuera y hacia adentro', ico:'assets/iconos.svg#khatam', c:'var(--c-chaouen)'},
  {id:'antibuho', fecha:'17 dic', titulo:'Operación Anti‑búho', ar:'عملية ضد البومة', desc:'Tu plan contra el jet lag',    ico:'#ab-luna',                    c:'var(--c-essaouira)'}
];

function postDe(el){ return el && el.closest ? el.closest("section[data-post],article[data-post]") : null; }

function verPost(id, ir){
  if(!POSTS.some(p=>p.id===id)) id = POSTS[0].id;
  document.querySelectorAll("section[data-post],article[data-post]").forEach(s=>s.classList.toggle('post-off', s.id!==id));
  document.body.dataset.actual = id;
  document.querySelectorAll('#posts li').forEach(li=>li.classList.toggle('actual', li.dataset.id===id));
  pintarOtras(id);
  const enHash = postDe(document.getElementById(location.hash.slice(1)));
  if(!enHash || enHash.id!==id) history.replaceState(null,'','#'+id);
  if(ir) document.getElementById(id).scrollIntoView({behavior:'smooth'});
}

function pintarOtras(id){
  const otras = POSTS.filter(p=>p.id!==id);
  document.getElementById('postOtras').innerHTML = otras.length ? `<div class="wrap"><span class="etq">Más publicaciones</span><div class="po-lista">${
    otras.map(p=>`<a class="po" href="#${p.id}" data-ver="${p.id}"><span class="p" style="background:${p.c}"><svg><use href="${p.ico}"/></svg></span><span><small>${p.fecha}</small><b>${p.titulo}</b><em>${p.desc}</em></span><span class="po-ar" dir="rtl" lang="ar">${p.ar}</span></a>`).join('')
  }</div></div>` : '';
}

/* menú: lo más nuevo hasta arriba */
document.getElementById('posts').innerHTML = POSTS.map((p,i)=>`<li data-id="${p.id}"><a href="#${p.id}" data-ver="${p.id}" data-cierra>
  <span class="n">${p.fecha}</span>
  <span class="p" style="background:${p.c}"><svg><use href="${p.ico}"/></svg></span>
  <span class="t">${p.titulo} <span dir="rtl" lang="ar">${p.ar}</span><small>${p.desc}</small></span>
  <span class="e">${i===0?'Lo más nuevo':''}</span></a></li>`).join('');

document.addEventListener('click', e=>{
  const a = e.target.closest('[data-ver]'); if(!a) return;
  e.preventDefault(); history.replaceState(null,'','#'+a.dataset.ver);
  verPost(a.dataset.ver); setTimeout(()=>document.getElementById(a.dataset.ver).scrollIntoView({behavior:'smooth'}),60);
});

/* un enlace dentro de otra publicación (por ejemplo #ab-kit) abre esa publicación */
function segunHash(){
  const el = document.getElementById(location.hash.slice(1));
  const p = postDe(el);
  if(p) verPost(p.id);
  else if(!document.body.dataset.actual) verPost(POSTS[0].id);
}
addEventListener('hashchange', segunHash);
segunHash();
