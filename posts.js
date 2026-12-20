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

/* ---------- Viajar: el mapa de afuera y adentro ---------- */
const LUGARES = {
  nuevo:      ['Casablanca · lo nuevo',        'assets/iconos.svg#i-minarete', 'Externamente nuestro sistema está recibiendo nuevas sensaciones, está alerta a lo nuevo, a lo diferente, a lo interesante.'],
  diferente:  ['El Atlas · unir los puntos',    'assets/iconos.svg#i-montanas', 'Nos hacen recorrer experiencias y encontrar varias maneras de unir los puntos que quizás antes no habíamos encontrado.'],
  interesante:['El Sahara · dejarse ir',        'assets/iconos.svg#i-duna',     'También de dejarnos ir, de fluir, de no pensar, de no juzgarnos.'],
  puerta:     ['La puerta · viajar en conciencia','#vj-puerta',                    'Regresamos siempre siendo personas distintas si ese viaje se hace en conciencia, si se hace con la intención de crecer.'],
  pasado:     ['El mar del pasado',            '#vj-pasado',   'Afloran de vez en cuando algunos recuerdos, algunos sentimientos que nos conectan con otros espacios y tiempos en nuestras vidas.'],
  luces:      ['Luces y sombras',              '#vj-luces',    'Nos ayudan a identificar aquellas luces y aquellas sombras que forman parte de nosotros.'],
  suman:      ['Los que suman',                '#vj-personas', 'Nos ayudan a identificar a las personas, aquellas que nos están sumando día a día y aquellas que no.'],
  faro:       ['El faro de los principios',    '#vj-faro',     'Nos damos cuenta de verdades que empiezan a regir nuestras vidas, de principios que se convierten en nuestro faro.'],
  futuro:     ['El catalejo del futuro',       '#vj-futuro',   'También viajamos hacia el futuro: empezamos a imaginar, empezamos a proyectar, empezamos a visualizarnos.'],
  gracia:     ['El estado de gracia',          '#vj-alma',     'Esos viajes hacia afuera y hacia adentro generan un estado de gracia muy particular para conocernos mejor.']
};
(()=>{
  const ley = document.getElementById('vjLeyenda'); if(!ley) return;
  const lugares = [...document.querySelectorAll('.vj-lugar')];
  function ver(k){
    const [t,ico,q] = LUGARES[k];
    lugares.forEach(l=>l.classList.toggle('on', l.dataset.l===k));
    ley.classList.remove('nuevo'); void ley.offsetWidth; ley.classList.add('nuevo');
    ley.innerHTML = `<span class="vj-ley-ico"><svg><use href="${ico}"/></svg></span><div><b>${t}</b><p>«${q}»</p></div>`;
  }
  lugares.forEach(l=>{
    l.addEventListener('click',()=>ver(l.dataset.l));
    l.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); ver(l.dataset.l); } });
  });
})();

/* ---------- Viajar: ejercicio «¿Para qué Marruecos?» ---------- */
(()=>{
  const cols = [...document.querySelectorAll('.vj-col')]; if(!cols.length) return;
  const leer = k => { try { return JSON.parse(localStorage.getItem('vj-'+k)||'[]'); } catch(e){ return []; } };
  const esc = t => t.replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function pintar(){
    let llenas = 0;
    cols.forEach(c=>{
      const k = c.dataset.col, items = leer(k);
      if(items.length) llenas++;
      c.querySelector('.vj-items').innerHTML = items.length
        ? items.map((t,i)=>`<li><span>${esc(t)}</span><button type="button" data-i="${i}" aria-label="Borrar «${esc(t)}»">×</button></li>`).join('')
        : `<li class="vacio">Todavía nada. Empieza con una sola palabra.</li>`;
    });
    document.getElementById('vjSello').classList.toggle('ver', llenas===2);
  }
  function agregar(k, t){
    t = t.trim(); if(!t) return;
    const items = leer(k); if(items.some(x=>x.toLowerCase()===t.toLowerCase())) return;
    items.push(t); localStorage.setItem('vj-'+k, JSON.stringify(items)); pintar();
  }
  cols.forEach(c=>{
    const k = c.dataset.col, inp = c.querySelector('input');
    c.querySelector('form').addEventListener('submit', e=>{ e.preventDefault(); agregar(k, inp.value); inp.value=''; inp.focus(); });
    c.querySelectorAll('.vj-ideas button').forEach(b=>b.addEventListener('click', ()=>agregar(k, b.textContent)));
    c.querySelector('.vj-items').addEventListener('click', e=>{
      const b = e.target.closest('button[data-i]'); if(!b) return;
      const items = leer(k); items.splice(+b.dataset.i, 1); localStorage.setItem('vj-'+k, JSON.stringify(items)); pintar();
    });
  });
  document.getElementById('vjCopiar').addEventListener('click', async ()=>{
    const d = leer('dentro'), f = leer('fuera');
    const txt = `¿Para qué Marruecos?\n\nHacia adentro, busco:\n${d.map(x=>'· '+x).join('\n')||'·'}\n\nDe afuera hacia mí, quiero experimentar y sentir:\n${f.map(x=>'· '+x).join('\n')||'·'}`;
    try { await navigator.clipboard.writeText(txt); if(typeof aviso==='function') aviso('Copiado. Pégalo donde quieras'); }
    catch(e){ if(typeof aviso==='function') aviso('No se pudo copiar en este navegador'); }
  });
  pintar();
})();
