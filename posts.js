/* Publicaciones: una página a la vez. La más nueva va PRIMERO en esta lista:
   es la que Georgina ve al entrar y la que aparece hasta arriba en el menú. */
const POSTS = [
  {id:'miradas',  fecha:'25 dic', titulo:'Miradas',            ar:'نظرات',          desc:'Un collage para caminar',      ico:'#mi-mirada',                   c:'#187F88'},
  {id:'nomada',   fecha:'23 dic', titulo:'Vida nómada',         ar:'حياة الترحال',    desc:'Lo que aprendí en el camino',  ico:'#nmi-rueda',                   c:'var(--granate)'},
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
  document.getElementById('postOtras').innerHTML = otras.length ? `<div class="wrap"><span class="etq">${id===POSTS[0].id?'Publicaciones anteriores':'Más publicaciones'}</span><div class="po-lista">${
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
  casablanca: ["Casablanca · 19–20 dic", "assets/iconos.svg#i-minarete", "Externamente nuestro sistema está recibiendo nuevas sensaciones, está alerta a lo nuevo, a lo diferente, a lo interesante.", "Parada 1 de 15"],
  rabat: ["Rabat · 20 dic", "assets/iconos.svg#i-arco", "", "Parada 2 de 15"],
  chefchaouen: ["Chefchaouen · 20–21 dic", "#vj-puerta", "", "Parada 3 de 15"],
  meknes: ["Meknes · 21 dic", "assets/iconos.svg#i-llave", "", "Parada 4 de 15"],
  fez: ["Fez · 21–23 dic", "assets/iconos.svg#i-vasija", "Nos hacen recorrer experiencias y encontrar varias maneras de unir los puntos que quizás antes no habíamos encontrado.", "Parada 5 de 15"],
  ifrane: ["Ifrane · 23 dic", "assets/iconos.svg#i-montanas", "", "Parada 6 de 15"],
  azrou: ["Azrou · 23 dic", "assets/iconos.svg#i-montanas", "", "Parada 7 de 15"],
  midelt: ["Midelt · 23 dic", "assets/iconos.svg#i-brujula", "", "Parada 8 de 15"],
  erfoud: ["Erfoud · 23 y 25 dic", "assets/iconos.svg#i-palmera", "", "Parada 9 de 15"],
  merzouga: ["Merzouga · 23–25 dic", "assets/iconos.svg#i-duna", "También de dejarnos ir, de fluir, de no pensar, de no juzgarnos.", "Parada 10 de 15"],
  khamlia: ["Khamlia · 24 dic", "assets/iconos.svg#u-audio", "", "Parada 11 de 15"],
  rissani: ["Rissani · 25 dic", "assets/iconos.svg#i-babucha", "", "Parada 12 de 15"],
  ouarzazate: ["Ouarzazate · 26 dic", "assets/iconos.svg#i-estrella", "", "Parada 13 de 15"],
  aitbenhaddou: ["Aït Ben Haddou · 26 dic", "assets/iconos.svg#i-arco", "", "Parada 14 de 15"],
  marrakech: ["Marrakech · 26–29 dic", "assets/iconos.svg#i-tetera", "", "Parada 15 de 15"],
  puerta:     ['La puerta · viajar en conciencia','#vj-puerta',                    'Regresamos siempre siendo personas distintas si ese viaje se hace en conciencia, si se hace con la intención de crecer.'],
  pasado:     ['El mar del pasado',            '#vj-pasado',   'Afloran de vez en cuando algunos recuerdos, algunos sentimientos que nos conectan con otros espacios y tiempos en nuestras vidas.'],
  luces:      ['Luces y sombras',              '#vj-luces',    'Nos ayudan a identificar aquellas luces y aquellas sombras que forman parte de nosotros.'],
  suman:      ['Los que suman',                '#vj-personas', 'Nos ayudan a identificar a las personas, aquellas que nos están sumando día a día y aquellas que no.'],
  faro:       ['El faro de los principios',    '#vj-faro',     'Nos damos cuenta de verdades que empiezan a regir nuestras vidas, de principios que se convierten en nuestro faro.'],
  futuro:     ['El catalejo del futuro',       '#vj-futuro',   'También viajamos hacia el futuro: empezamos a imaginar, empezamos a proyectar, empezamos a visualizarnos.'],
  gracia:     ['El estado de gracia',          '#vj-alma',     'Esos viajes hacia afuera y hacia adentro generan un estado de gracia muy particular para conocernos mejor.']
};
const FRASES = {
 "casablanca": "La mezquita Hassan II está construida sobre el mar, frente al Atlántico. Tu viaje empieza con los pies en el agua y la mirada hacia arriba.",
 "rabat": "La Torre Hassan se quedó sin terminar hace más de ochocientos años y sigue en pie. No todo tiene que estar completo para tener sentido.",
 "chefchaouen": "Aquí casi todo está pintado de azul. Camina sin prisa, que esta ciudad se disfruta mirando despacio.",
 "meknes": "Bab Mansour es una de las puertas más bellas de Marruecos. ¿Qué puerta quieres abrir tú en este viaje?",
 "fez": "La universidad más antigua del mundo que sigue abierta la fundó una mujer, Fátima al‑Fihri, en el año 859. En esta medina perderse también es una forma de encontrarse.",
 "ifrane": "Le dicen la Suiza de Marruecos por sus techos inclinados y su nieve en pleno Atlas. A veces lo que no esperabas es justo lo que necesitabas ver.",
 "azrou": "En sus bosques de cedros viven los monos de Berbería, y algunos cedros tienen siglos. Piensa dónde quieres echar raíz.",
 "midelt": "Queda entre dos cordilleras, a medio camino de todo. Aquí se toma aire antes de entrar al desierto.",
 "erfoud": "Sus piedras guardan fósiles de un mar de hace cientos de millones de años. Donde hoy hay desierto hubo océano, y tú también puedes cambiar.",
 "merzouga": "Las dunas de Erg Chebbi llegan a 150 metros de alto. Sube a ver el amanecer y quédate un rato callada.",
 "khamlia": "La música gnawa la trajeron personas que llegaron aquí sin elegirlo. Escúchala con calma, porque es dolor que se volvió ritmo y sanación.",
 "rissani": "Aquí estuvo Sijilmasa, por donde pasaban las caravanas que cruzaban el Sahara con sal y oro. Los grandes caminos empiezan en un oasis.",
 "ouarzazate": "Le dicen el Hollywood de África porque aquí se han filmado decenas de películas. En esta historia la protagonista eres tú.",
 "aitbenhaddou": "Este pueblo de barro lleva siglos en pie y es Patrimonio de la Humanidad. Lo que se construye con paciencia dura, aunque sea de tierra.",
 "marrakech": "El viaje cierra con la plaza Jemaa el‑Fna de noche y el azul del Jardín Majorelle. Llévate el ruido y también el silencio."
};
(()=>{
  const ley = document.getElementById('vjLeyenda'); if(!ley) return;
  const lugares = [...document.querySelectorAll('.vj-lugar')];
  function ver(k, desde){
    const [t,ico,q,meta] = LUGARES[k];
    lugares.forEach(l=>l.classList.toggle('on', l.dataset.l===k));
    if(FRASES[k]){ abrirGlobo(k, desde); return; }
    cerrarGlobo();
    ley.classList.remove('nuevo'); void ley.offsetWidth; ley.classList.add('nuevo');
    ley.innerHTML = `<span class="vj-ley-ico"><svg><use href="${ico}"/></svg></span><div>${meta?`<small class="vj-ley-meta">${meta}</small>`:''}<b>${t}</b>${q?`<p>«${q}»</p>`:''}</div>`;
    if(desde && desde.closest('.vj-ruta')){ const r = ley.getBoundingClientRect(); if(r.top < 70 || r.bottom > innerHeight) ley.scrollIntoView({behavior:'smooth', block:'center'}); }
  }
  const globo = document.getElementById('vjGlobo'), caja = document.querySelector('.vj-mitades');
  function cerrarGlobo(){ if(!globo.hidden){ globo.hidden = true; } }
  function abrirGlobo(k, desde){
    const [t,ico,,meta] = LUGARES[k], [nom,fe] = t.split(' · ');
    const pin = document.querySelector('.vj-parada[data-l="'+k+'"] .pin');
    globo.innerHTML = `<button type="button" class="vj-globo-x" aria-label="Cerrar">×</button>
      <div class="vj-globo-cab"><span class="vj-globo-ico"><svg><use href="${ico}"/></svg></span>
      <div><small>${meta} · ${fe}</small><b>${nom}</b></div></div><p>${FRASES[k]}</p>`;
    globo.hidden = false;
    const c = caja.getBoundingClientRect(), p = pin.getBoundingClientRect();
    const px = p.left + p.width/2 - c.left, w = globo.offsetWidth, h = globo.offsetHeight;
    const left = Math.max(8, Math.min(c.width - w - 8, px - w/2));
    const arriba = (p.top - c.top) > h + 24;
    globo.classList.toggle('abajo', !arriba);
    globo.style.left = left + 'px';
    globo.style.top = (arriba ? p.top - c.top - h - 14 : p.bottom - c.top + 14) + 'px';
    globo.style.setProperty('--flecha', (px - left) + 'px');
    globo.querySelector('.vj-globo-x').addEventListener('click', cerrarGlobo);
    if(desde && desde.closest('.vj-ruta')) globo.scrollIntoView({behavior:'smooth', block:'center'});
  }
  document.addEventListener('click', e=>{ if(!globo.hidden && !e.target.closest('#vjGlobo,.vj-lugar')) cerrarGlobo(); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') cerrarGlobo(); });
  addEventListener('resize', cerrarGlobo);
  lugares.forEach(l=>{
    l.addEventListener('click',()=>ver(l.dataset.l, l));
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
        : `<li class="vacio">Empieza con una sola frase y suma las que quieras. Son solamente para ti.</li>`;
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
