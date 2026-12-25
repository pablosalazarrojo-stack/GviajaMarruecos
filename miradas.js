/* Miradas: collage para caminar. Los favoritos se guardan solo en el celular (clave mi-mias). */
(()=>{
  if(!document.querySelector('#miCaja')) return;
  const $ = s => document.querySelector(s), A = 'assets/miradas/', N = 'assets/nomada/', IC = 'assets/iconos.svg#';
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* n: foto · t: título · a: descripción · f: frase · q: temas (m mirada, s sombrero, t tela, h mano, z azul, o noche) */
  const F = [
    {n:1,  t:'Tres gatos y un callejón', a:'Un callejón de noche en blanco y negro con tres gatos', f:'Cuenta los gatos. Son tres.', q:'o'},
    {n:9,  t:'De frente', a:'Retrato de una persona con sombrero claro y pañuelo negro que mira a la cámara', f:'Una mirada de frente. Sostenla un momento.', q:'mst'},
    {n:3,  t:'Hacia arriba', a:'Una persona con sombrero de palma mira hacia arriba y sostiene una herramienta', f:'¿Qué estará mirando allá arriba?', q:'shz'},
    {n:14, t:'Granate', a:'Retrato de una persona mayor con velo granate', f:'Este granate también es el nuestro.', q:'mt'},
    {n:10, t:'Hilo por hilo', a:'Una persona de barba gris con gorro blanco y túnica bordada', f:'Sigue el bordado con los ojos, de arriba abajo.', q:'st'},
    {n:16, t:'Entre tazas y tajines', a:'Una persona sonríe detrás de tazas y tajines de barro', f:'Una sonrisa entre tazas y tajines.', q:'mh'},
    {n:7,  t:'Azul con capucha', a:'Una persona con chilaba azul y lentes oscuros mira hacia un lado en el mercado', f:'El azul se lleva toda la calle.', q:'tz'},
    {n:20, t:'Sobre la moto', a:'Una persona con sombrero de palma conduce una moto', f:'Pasa, saluda con la mirada y sigue.', q:'ms'},
    {n:19, t:'Morado y oliva', a:'Una persona con velo morado y verde oliva camina entre la gente', f:'Dos colores se encuentran en la misma tela.', q:'mt'},
    {n:17, t:'Gorro amarillo', a:'Perfil de una persona de barba gris con gorro tejido amarillo', f:'Busca las figuras tejidas en el gorro.', q:'st'},
    {n:12, t:'De reojo', a:'Una persona con chilaba azul, pañuelo blanco y gorra de flores mira hacia un lado', f:'¿Qué habrá del otro lado?', q:'stz'},
    {n:5,  t:'Una mano que ayuda', a:'Una persona con sombrero de palma carga una caja al hombro', f:'Fíjate en el anillo de la otra mano.', q:'sh'},
    {n:8,  t:'Flores rojas', a:'Una persona mayor con pañuelo de flores rojas mira a lo lejos', f:'El pañuelo florece, la mirada viaja.', q:'t'},
    {n:4,  t:'Rayas y sombra', a:'Una persona mayor con túnica de rayas junto a unas plantas', f:'La luz le llega por detrás.', q:'mt'},
    {n:15, t:'Sombrero sobre sombrero', a:'Una persona de camiseta roja lleva varios sombreros apilados en la cabeza', f:'¿Cuántos sombreros alcanzas a contar?', q:'ms'},
    {n:13, t:'Un trago de agua', a:'Una persona con gorra y túnica de rayas azules bebe agua', f:'Un trago de agua y todo se detiene.', q:'shz'},
    {n:11, t:'La mano en la mejilla', a:'Una persona mayor con pañuelo negro apoya la cara en la mano', f:'La mano sostiene la cara y también el pensamiento.', q:'th'},
    {n:18, t:'Palma tejida', a:'Perfil de una persona de barba blanca bajo un sombrero de palma', f:'Mira el tejido: nadie lo hizo con prisa.', q:'st'},
    {n:6,  t:'El casco', a:'Una persona de bigote blanco con casco oscuro', f:'Cada rayón del casco es un camino.', q:'s'},
    {n:2,  t:'Puertas cerradas', a:'Una calle de noche en blanco y negro con puertas de madera cerradas y una persona sentada', f:'La calle ya cerró. Alguien se quedó un rato más.', q:'o'}
  ];
  const T = [['','todo','Todas','#7A1A12'],['m','mirada','Miradas','#187F88'],['s','sombrero','Sombreros','#A36E3C'],['t','tela','Telas','#C2603A'],['h','mano','Manos','#3F6B4E'],['z','azul','Azul','#2846B8'],['o','noche','Noche','#2B2F5E'],['c','mia','Tuyas','#7A1A12']];
  const caja = $('#miCaja'), visor = $('#miVisor'), mundo = $('#miMundo'), globo = $('#miGlobo'), ico = k => `<svg aria-hidden="true"><use href="#mi-${k}"/></svg>`;
  let mias; try { mias = JSON.parse(localStorage.getItem('mi-mias'))||[]; } catch(e){ mias = []; }
  const azar = (s => () => (s = (s*16807)%2147483647)/2147483647)(77);
  F.forEach((p,i)=>{ p.i = i; p.dx = azar()*60-30; p.dy = azar()*64-32; p.r = azar()*13-6.5; p.s = 1.06+azar()*.24; });

  /* ---------- se arma el mundo ---------- */
  mundo.innerHTML = `<div class="mi-tapete"><i></i></div><svg class="mi-ruta" width="1" height="1"><path/></svg>`+
    F.map(p=>`<button class="mi-pz" data-i="${p.i}" aria-label="${p.t}. ${p.a}"><span><img data-src="${A}m${String(p.n).padStart(2,'0')}-c.webp" alt="" draggable="false"></span><i class="cor">${ico('mia')}</i></button>`).join('')+
    `<div id="miDecos"></div><div class="mi-per" id="miPrin"><button aria-label="La princesa: llévame a una foto por sorpresa"><img data-src="${A}princesa.webp" alt="" draggable="false"></button></div><div class="mi-per" id="miGuia"><button aria-label="El nómada guía: caminar por todas las fotos"><img data-src="${N}guia.webp" alt="" draggable="false"></button></div>`;
  const PZ = [...mundo.querySelectorAll('.mi-pz')], tap = mundo.querySelector('.mi-tapete'), ruta = mundo.querySelector('.mi-ruta path');
  PZ.forEach((e,i)=>F[i].e = e);
  $('#miDock').innerHTML = T.map(t=>`<button data-q="${t[0]}" aria-pressed="${!t[0]}" style="--c:${t[3]}"><span>${ico(t[1])}</span><b>${t[2]}</b></button>`).join('');
  const per = {p:{e:$('#miPrin'),x:-105,y:235,k:1}, g:{e:$('#miGuia'),x:118,y:235,k:1}};
  Object.values(per).forEach(c=>{ const im = c.e.querySelector('img'), f = ()=>{ c.w = 460*im.naturalWidth/im.naturalHeight; c.e.firstChild.style.left = -c.w/2+'px'; }; im.complete&&im.naturalWidth ? f() : im.onload = f; });

  let dentro = false;
  const cargar = () => mundo.querySelectorAll('img[data-src]').forEach(i=>{ i.src = i.dataset.src; i.removeAttribute('data-src'); });
  let W, H, alto, R, filtro = '', sel = null, lista = F, paseo = 0;
  const cam = {x:0,y:0,k:.3};
  function medir(){
    W = caja.clientWidth; H = caja.clientHeight; const v = W/H<.95;
    if(v===alto) return false; alto = v;
    const C = alto?3:7, L = alto?7:3, cw = 490, ch = 612; let i = 0;
    for(let f=0;f<L;f++) for(let c=0;c<C;c++){
      const cc = f%2 ? C-1-c : c; if(f===(L-1)/2 && cc===(C-1)/2) continue;
      const p = F[i++]; p.cx = (cc-(C-1)/2)*cw+p.dx; p.cy = (f-(L-1)/2)*ch+p.dy+((cc%2)?16:-16);
    }
    R = {w:C*cw+300, h:L*ch+330};
    Object.assign(tap.style,{left:-R.w/2+'px',top:-R.h/2+'px',width:R.w+'px',height:R.h+'px'});
    ruta.setAttribute('d', F.map((p,i)=>(i?'L':'M')+p.cx.toFixed()+' '+p.cy.toFixed()).join(''));
    /* iconos y adornos sobre los cruces */
    const K = ['i-tetera','i-farol','i-jamsa','i-llave','i-brujula','i-palmera','i-babucha','i-vasija','i-estrella','i-minarete','i-duna','i-montanas'], Q = ['#7A1A12','#2846B8','#187F88','#C2603A','#3F6B4E','#B98B32'];
    let h = '', j = 0;
    for(let f=0;f<L-1;f++) for(let c=0;c<C-1;c++){ const x = (c-(C-2)/2)*cw+(j%3-1)*14, y = (f-(L-2)/2)*ch+(j%2?16:-12); h += `<i class="mi-ic${j%3===1?' r':''}" style="left:${x}px;top:${y}px;--c:${Q[(j*5)%6]};rotate:${(j%5-2)*4}deg"><svg><use href="${IC}${K[j%12]}"/></svg></i>`; j++; }
    const bx = R.w/2, by = R.h/2;
    h += `<img class="mi-deco" src="${N}camello-granate.webp" style="width:420px;left:${-bx-60}px;top:${by-235}px" alt=""><img class="mi-deco" src="${N}carro.webp" style="width:480px;left:${bx-400}px;top:${-by-150}px" alt=""><img class="mi-deco" src="${N}follaje-izq.webp" style="height:640px;left:${-bx-120}px;top:${-by-190}px" alt=""><img class="mi-deco" src="${N}follaje-der.webp" style="height:640px;left:${bx-190}px;top:${by-450}px" alt="">`;
    $('#miDecos').innerHTML = h;
    $('#miMini').innerHTML = `<svg viewBox="${-bx} ${-by} ${R.w} ${R.h}"><rect x="${-bx}" y="${-by}" width="${R.w}" height="${R.h}" rx="60" fill="#E8DCC6"/>${F.map(p=>`<rect class="p" data-i="${p.i}" width="330" height="420" rx="70" fill="#A36E3C"/>`).join('')}<path d="M0-150l110 150-110 150-110-150z" fill="#C9A14A"/><rect id="miVista" fill="rgba(40,70,184,.14)" stroke="#2846B8" stroke-width="26" rx="40"/></svg>`;
    return true;
  }

  /* ---------- cámara ---------- */
  const margen = () => sel ? {a:W<761?84:46, b:W<761?214:188, l:18} : {a:W<761?82:58, b:W<761?118:128, l:W<761?10:46};
  function encuadre(b){
    const m = margen(), k = Math.min((W-2*m.l)/b.w,(H-m.a-m.b)/b.h), cy = (m.a+H-m.b)/2;
    return {k, x:b.x, y:b.y-(cy-H/2)/k};
  }
  const todo = () => encuadre({x:0,y:0,w:R.w-(alto?120:60),h:alto?Math.min(R.h,(R.w-120)*(H-200)/(W-20)):R.h-60});
  const kMin = () => encuadre({x:0,y:0,w:R.w,h:R.h}).k*.82;
  let vuelo = null, inercia = null, pinta = 0, tMov;
  const suave = t => t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
  function volar(d, ms=1300){
    inercia = null; const o = {...cam}, dist = Math.hypot(d.x-o.x,d.y-o.y)*Math.min(o.k,d.k)/Math.max(W,H);
    vuelo = {o, d, t0:performance.now(), ms:quieto?1:ms, baja:Math.min(.55,dist*.32)}; pedir();
  }
  function acotar(){
    cam.k = Math.min(2.4,Math.max(kMin(),cam.k)); const mx = Math.max(0,R.w/2-W*.25/cam.k), my = Math.max(0,R.h/2-H*.25/cam.k);
    cam.x = Math.max(-mx,Math.min(mx,cam.x)); cam.y = Math.max(-my,Math.min(my,cam.y));
  }
  function pedir(){ if(!pinta) pinta = requestAnimationFrame(cuadro); mundo.classList.add('va'); clearTimeout(tMov); tMov = setTimeout(()=>{ mundo.classList.remove('va'); nitidez(); },260); }
  function cuadro(t){
    pinta = 0; let sigue = false;
    if(vuelo){
      const u = Math.min(1,Math.max(0,(t-vuelo.t0)/vuelo.ms)), e = suave(u), {o,d} = vuelo;
      cam.x = o.x+(d.x-o.x)*e; cam.y = o.y+(d.y-o.y)*e;
      cam.k = Math.exp(Math.log(o.k)+(Math.log(d.k)-Math.log(o.k))*e-Math.sin(Math.PI*e)*vuelo.baja);
      if(u<1) sigue = true; else vuelo = null;
    }
    if(inercia){
      cam.x -= inercia.x/cam.k; cam.y -= inercia.y/cam.k; inercia.x *= .93; inercia.y *= .93; acotar();
      if(Math.hypot(inercia.x,inercia.y)>.3) sigue = true; else inercia = null;
    }
    for(const c of Object.values(per)) if(c.v){
      const u = Math.min(1,Math.max(0,(t-c.v.t0)/c.v.ms)), e = suave(u);
      ['x','y','k'].forEach(z=>c[z] = c.v.o[z]+(c.v.d[z]-c.v.o[z])*e);
      if(u<1) sigue = true; else { c.v = null; c.e.classList.remove('anda'); }
    }
    dibujar(); if(sigue) pedir();
  }
  function dibujar(){
    mundo.style.transform = `translate(${W/2-cam.x*cam.k}px,${H/2-cam.y*cam.k}px) scale(${cam.k})`;
    for(const c of Object.values(per)) c.e.style.transform = `translate(${c.x}px,${c.y}px) scale(${c.k})`;
    const v = $('#miVista'); if(v){ const w = W/cam.k, h = H/cam.k; v.setAttribute('x',cam.x-w/2); v.setAttribute('y',cam.y-h/2); v.setAttribute('width',w); v.setAttribute('height',h); }
    if(globo.c){
      const c = globo.c, x = W/2+(c.x-cam.x)*cam.k, y = H/2+(c.y-460*c.k-cam.y)*cam.k, w = globo.offsetWidth, h = globo.offsetHeight;
      const gx = Math.max(14,Math.min(W-w-14,x-w/2)), gy = Math.max(W<761?80:20,y-h-16);
      globo.style.translate = `${gx}px ${gy}px`; globo.style.setProperty('--p',Math.max(24,Math.min(w-24,x-gx))+'px');
    }
  }
  function nitidez(){ /* carga la foto grande solo cuando hace falta */
    const g = cam.k*devicePixelRatio; if(g<1.15) return;
    F.forEach(p=>{ if(p.gr||p.e.classList.contains('fuera')) return; const o = p.pos; if(Math.abs(o.x-cam.x)*cam.k<W/2+150*cam.k && Math.abs(o.y-cam.y)*cam.k<H/2+190*cam.k) grande(p); });
  }
  function grande(p){ if(p.gr) return; p.gr = 1; const u = `${A}m${String(p.n).padStart(2,'0')}.webp`, i = new Image(); i.onload = ()=>p.e.querySelector('img').src = u; i.onerror = ()=>p.gr = 0; i.src = u; }

  /* ---------- acomodos ---------- */
  const en = p => !filtro || (filtro==='c' ? mias.includes(p.n) : p.q.includes(filtro));
  let grupo;
  function acomodar(){
    lista = F.filter(en); const n = lista.length;
    if(!filtro){ F.forEach(p=>p.pos = {x:p.cx,y:p.cy,r:p.r,s:p.s}); grupo = null; }
    else {
      const cw = 440, ch = 545; let m = {k:0};
      for(let c=1;c<=Math.min(n,7);c++){ const f = Math.ceil(n/c), w = c*cw+(alto?40:640), h = f*ch+(alto?400:40), e = encuadre({x:0,y:0,w,h}).k; if(e>m.k) m = {k:e,c,f,w,h}; }
      lista.forEach((p,i)=>{ const f = Math.floor(i/m.c), q = Math.min(m.c,n-f*m.c); p.pos = {x:(i%m.c-(q-1)/2)*cw, y:(f-(m.f-1)/2)*ch-(alto?170:0), r:p.r*.45, s:1}; });
      grupo = {x:0,y:0,...m,cw,ch};
    }
    F.forEach(p=>p.e.classList.toggle('fuera',!en(p))); colocar();
  }
  function colocar(){
    F.forEach((p,i)=>{
      const o = p.pos, s = p===sel, on = en(p);
      p.e.style.transform = `translate(${o.x}px,${o.y}px) rotate(${s?0:o.r}deg) scale(${on?(s?1.12:o.s):.4})`; p.e.style.transitionDelay = sel?'0s':(i*.012)+'s';
      p.e.classList.toggle('sel',s); p.e.classList.toggle('mia',mias.includes(p.n)); p.e.tabIndex = on?0:-1;
      const r = document.querySelector(`#miMini rect.p[data-i="${i}"]`); if(r){ r.setAttribute('x',o.x-165); r.setAttribute('y',o.y-210); r.style.opacity = on?1:.0; r.setAttribute('fill',s?'#7A1A12':mias.includes(p.n)?'#C2603A':'#A36E3C'); }
    });
    caja.classList.toggle('mi-fil',!!filtro); caja.classList.toggle('mi-enfoca',!!sel);
  }
  function caminar(c,x,y,k,ms=1400){ c.v = {o:{x:c.x,y:c.y,k:c.k},d:{x,y,k},t0:performance.now(),ms:quieto?1:ms}; if(Math.hypot(x-c.x,y-c.y)>40) c.e.classList.add('anda'); pedir(); }
  function aCasa(){
    if(!grupo){ caminar(per.p,-105,235,1); caminar(per.g,118,235,1); }
    else if(alto){ const y = grupo.h/2-10; caminar(per.p,-105,y,.74); caminar(per.g,105,y,.74); }
    else { const x = grupo.c*grupo.cw/2+150, y = grupo.f*grupo.ch/2-20; caminar(per.p,-x,y,1); caminar(per.g,x-10,y,1); }
  }
  function decir(c,t,ms=0){
    clearTimeout(decir.t); globo.classList.remove('on');
    decir.t = setTimeout(()=>{ globo.textContent = t; globo.c = c; dibujar(); globo.classList.add('on'); if(ms) decir.t = setTimeout(()=>globo.classList.remove('on'),ms); }, quieto?0:c.v?1000:200);
  }
  const callar = () => { clearTimeout(decir.t); globo.classList.remove('on'); };

  /* ---------- ir a una foto ---------- */
  function ir(p){
    sel = p; grande(p); colocar(); const o = p.pos, h = 540;
    volar(encuadre({x:o.x,y:o.y,w:450,h}), 1400); callar();
    const j = lista.indexOf(p); $('#miNum').textContent = `${j+1} de ${lista.length}`; $('#miTit').textContent = p.t; $('#miFra').textContent = p.f; fichar();
    const s = lista[(j+1)%lista.length]; setTimeout(()=>grande(s),1500);
  }
  function fichar(){
    const mia = mias.includes(sel.n);
    $('#miTemas').innerHTML = T.filter(t=>t[0]&&sel.q.includes(t[0])).map(t=>`<button data-q="${t[0]}" aria-label="Ver ${t[2].toLowerCase()}" title="${t[2]}">${ico(t[1])}</button>`).join('')+`<i></i><button data-mia aria-pressed="${mia}" aria-label="Guardar entre tus fotos" title="Guardar en Tuyas">${ico('mia')}</button><button data-fin aria-label="Volver al collage" title="Volver al collage">${ico('cierra')}</button>`;
  }
  function volver(){ const p = sel; sel = null; parar(); callar(); if(filtro==='c'&&!lista.every(en)){ if(!mias.length) return filtrar(''); acomodar(); } colocar(); volar(vista()); aCasa(); if(p&&caja.contains(document.activeElement)&&document.activeElement.closest('.mi-ficha')) p.e.focus({preventScroll:true}); }
  const vista = () => grupo ? encuadre(grupo) : todo();
  const paso = d => { const j = lista.indexOf(sel); ir(lista[(j+d+lista.length)%lista.length]); };
  function filtrar(q){
    parar(); sel = null; filtro = q; callar();
    if(q==='c'&&!mias.length){ filtro = ''; acomodar(); marcar(); volar(todo()); aCasa(); return decir(per.p,'Toca el corazón de una foto y la guardo aquí para ti.',5200); }
    acomodar(); marcar(); volar(vista(),1500); aCasa();
    const t = T.find(t=>t[0]===q); if(q) decir(per.g, q==='c' ? 'Estas son las tuyas.' : `${t[2]}: ${lista.length} fotos.`, 3600);
  }
  const marcar = () => document.querySelectorAll('#miDock button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.q===filtro));
  function parar(){ if(!paseo) return; clearInterval(paseo); paseo = 0; botonPaseo(); }
  function botonPaseo(){ const b = $('#miAnda'); b.innerHTML = ico(paseo?'pausa':'anda'); b.setAttribute('aria-label',paseo?'Pausar la caminata':'Caminar por todas las fotos'); }
  function pasear(){ if(paseo) return parar(); paseo = setInterval(()=>paso(1),5600); botonPaseo(); sel ? paso(1) : ir(lista[0]); }

  /* ---------- dedos, ratón y teclado ---------- */
  const D = new Map(); let movio = false, vel = {x:0,y:0}, ini, pz0;
  visor.addEventListener('pointerdown',e=>{ if(e.button) return; D.set(e.pointerId,{x:e.clientX,y:e.clientY}); vuelo = inercia = null; if(D.size===1){ movio = false; vel = {x:0,y:0}; ini = {x:e.clientX,y:e.clientY}; } else pz0 = null; });
  addEventListener('pointermove',e=>{
    const a = D.get(e.pointerId); if(!a) return; const dx = e.clientX-a.x, dy = e.clientY-a.y;
    if(!movio && D.size===1 && Math.hypot(e.clientX-ini.x,e.clientY-ini.y)<7) return;
    if(!movio){ movio = true; visor.classList.add('jala'); parar(); try{ visor.setPointerCapture(e.pointerId); }catch(_){} }
    if(D.size===2){
      const [p,q] = [...D.values()], d0 = Math.hypot(p.x-q.x,p.y-q.y), m0 = {x:(p.x+q.x)/2,y:(p.y+q.y)/2}; a.x = e.clientX; a.y = e.clientY;
      const d1 = Math.hypot(p.x-q.x,p.y-q.y), m1 = {x:(p.x+q.x)/2,y:(p.y+q.y)/2}; cam.x -= (m1.x-m0.x)/cam.k; cam.y -= (m1.y-m0.y)/cam.k; zoom(d1/Math.max(1,d0),m1.x,m1.y); vel = {x:0,y:0};
    } else { a.x = e.clientX; a.y = e.clientY; cam.x -= dx/cam.k; cam.y -= dy/cam.k; vel = {x:vel.x*.6+dx*.4,y:vel.y*.6+dy*.4,t:e.timeStamp}; acotar(); pedir(); }
  });
  const suelta = e => {
    if(!D.delete(e.pointerId)||D.size) return; visor.classList.remove('jala'); if(!movio) return; setTimeout(()=>{ if(!D.size) movio = false; },60);
    if(sel){ const dx = e.clientX-ini.x; if(cam.k<encuadre({x:0,y:0,w:450,h:540}).k*1.25){ Math.abs(dx)>55 && Math.abs(dx)>Math.abs(e.clientY-ini.y) ? paso(dx<0?1:-1) : ir(sel); } return; }
    if(!quieto && e.timeStamp-(vel.t||0)<60 && Math.hypot(vel.x,vel.y)>1.5){ inercia = {x:vel.x,y:vel.y}; pedir(); }
  };
  addEventListener('pointerup',suelta); addEventListener('pointercancel',suelta);
  function zoom(f,x=W/2,y=H/2){ const k = cam.k, n = Math.min(2.4,Math.max(kMin(),k*f)); cam.x += (x-W/2)*(1/k-1/n); cam.y += (y-H/2)*(1/k-1/n); cam.k = n; acotar(); pedir(); }
  visor.addEventListener('wheel',e=>{ e.preventDefault(); vuelo = inercia = null; parar(); if(e.ctrlKey||e.metaKey) zoom(Math.exp(-e.deltaY*.01),e.clientX,e.clientY); else { const m = e.deltaMode?30:1; cam.x += e.deltaX*m/cam.k; cam.y += e.deltaY*m/cam.k; acotar(); pedir(); } },{passive:false});
  visor.addEventListener('click',e=>{
    if(movio){ movio = false; return; }
    const p = e.target.closest('.mi-pz'), q = e.target.closest('.mi-per');
    if(q){ if(q.id==='miGuia') return pasear(); parar(); let r; do r = lista[Math.floor(Math.random()*lista.length)]; while(r===sel&&lista.length>1); return ir(r); }
    parar(); if(p && F[p.dataset.i]!==sel) ir(F[p.dataset.i]); else if(sel) volver();
  });
  visor.addEventListener('scroll',()=>{ visor.scrollLeft = visor.scrollTop = 0; }); caja.addEventListener('scroll',()=>{ caja.scrollLeft = caja.scrollTop = 0; });
  visor.addEventListener('focusin',e=>{ const p = e.target.closest('.mi-pz'); if(!p||sel||!p.matches(':focus-visible')) return; const o = F[p.dataset.i].pos; volar({x:o.x,y:o.y,k:Math.max(cam.k,vista().k)},500); });
  addEventListener('keydown',e=>{
    if(teclaIntro(e)||caja.classList.contains('mi-puerta-on')||e.metaKey||e.ctrlKey||e.altKey) return; const k = e.key, f = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];
    if(k==='Escape'){ if(sel) volver(); else if(filtro) filtrar(''); else irse(); }
    else if(f){ e.preventDefault(); if(sel){ parar(); paso(f[0]||f[1]); } else volar((()=>{ const c = {...cam}; cam.x += f[0]*W*.3/cam.k; cam.y += f[1]*H*.3/cam.k; acotar(); const d = {...cam}; Object.assign(cam,c); return d; })(),380); }
    else if(k==='+'||k==='=') $('#miMas').click(); else if(k==='-') $('#miMenos').click();
  });
  const acercar = f => { const c = {...cam}; zoom(f); const d = {...cam}; Object.assign(cam,c); volar(d,420); };
  $('#miMas').onclick = ()=>acercar(1.6); $('#miMenos').onclick = ()=>acercar(1/1.6);
  $('#miVer').onclick = ()=>{ sel ? volver() : filtro ? filtrar('') : volar(todo()); };
  $('#miAnda').onclick = pasear; $('#miSig').onclick = ()=>{ parar(); paso(1); }; $('#miAnt').onclick = ()=>{ parar(); paso(-1); };
  $('#miDock').onclick = e => { const b = e.target.closest('button'); if(b) filtrar(b.dataset.q===filtro?'':b.dataset.q); };
  $('#miTemas').onclick = e => {
    const b = e.target.closest('button'); if(!b) return; parar();
    if('fin' in b.dataset) return volver(); if(b.dataset.q) return filtrar(b.dataset.q);
    const ya = mias.includes(sel.n); mias = ya ? mias.filter(n=>n!==sel.n) : [...mias,sel.n]; try{ localStorage.setItem('mi-mias',JSON.stringify(mias)); }catch(_){}
    colocar(); fichar(); $('#miTemas [data-mia]').focus({preventScroll:true}); $('#miFra').textContent = ya?'Listo, ya no está entre las tuyas.':'La guardé entre las tuyas.';
  };
  { const mini = $('#miMini'), a = e => { const r = mini.querySelector('svg').getBoundingClientRect(); return {x:((e.clientX-r.left)/r.width-.5)*R.w,y:((e.clientY-r.top)/r.height-.5)*R.h}; }; let on = 0;
    mini.addEventListener('pointerdown',e=>{ on = 1; mini.setPointerCapture(e.pointerId); parar(); volar({...a(e),k:Math.max(cam.k,todo().k*1.9)},600); });
    mini.addEventListener('pointermove',e=>{ if(!on||vuelo) return; Object.assign(cam,a(e)); acotar(); pedir(); }); mini.addEventListener('pointerup',()=>on = 0); }
  let tr; addEventListener('resize',()=>{ clearTimeout(tr); if(!dentro) return; tr = setTimeout(()=>{ medir(); acomodar(); if(sel) ir(sel); else { Object.assign(cam,vista()); Object.values(per).forEach(c=>c.v = null); aCasa(); pedir(); } },160); });

  /* ---------- la intro: el texto de Pablo, por pasos ---------- */
  const intro = $('#miIntro'), PASOS = [...intro.querySelectorAll('.paso')], pun = $('#miPuntos'); let ip = 0, leida = false;
  pun.innerHTML = PASOS.map((_,i)=>`<button aria-label="Parte ${i+1} de ${PASOS.length}"></button>`).join('');
  function pasoIntro(i,foco){
    ip = Math.max(0,Math.min(PASOS.length-1,i)); const fin = ip===PASOS.length-1;
    PASOS.forEach((p,k)=>{ p.classList.toggle('on',k===ip); p.classList.toggle('ya',k<ip); p.inert = k!==ip; });
    [...pun.children].forEach((b,k)=>b.setAttribute('aria-current',k===ip));
    $('#miIAnt').style.visibility = ip?'visible':'hidden'; $('#miISig').hidden = fin; $('#miCaminar').hidden = !fin; $('#miSaltar').style.visibility = fin?'hidden':'visible';
    if(foco) (fin?$('#miCaminar'):$('#miISig')).focus({preventScroll:true});
  }
  function abrirIntro(){ parar(); callar(); if(sel) volver(); pasoIntro(0); intro.inert = false; intro.classList.add('on'); caja.classList.add('mi-puerta-on'); visor.inert = true; }
  function cerrarIntro(){
    intro.classList.remove('on'); intro.inert = true; visor.inert = false; caja.classList.remove('mi-puerta-on');
    if(!leida) Object.assign(cam,{x:0,y:-20,k:todo().k*2.6}); volar(vista(),leida?900:2800);
    decir(per.g,'Toca una foto para acercarte.',leida?1:7000); if(leida) callar(); leida = true;
  }
  function teclaIntro(e){
    if(!intro.classList.contains('on')) return false;
    if(e.key==='ArrowRight') pasoIntro(ip+1,1); else if(e.key==='ArrowLeft') pasoIntro(ip-1,1); else if(e.key==='Escape') cerrarIntro(); return true;
  }
  $('#miISig').onclick = ()=>pasoIntro(ip+1,ip+1===PASOS.length-1); $('#miIAnt').onclick = ()=>pasoIntro(ip-1); $('#miSaltar').onclick = $('#miCaminar').onclick = cerrarIntro; $('#miLeer').onclick = abrirIntro;
  pun.onclick = e => { const k = [...pun.children].indexOf(e.target); if(k>=0) pasoIntro(k); };
  { let x0 = null, y0; intro.addEventListener('pointerdown',e=>{ x0 = e.clientX; y0 = e.clientY; }); intro.addEventListener('pointerup',e=>{ if(x0===null) return; const dx = e.clientX-x0; x0 = null; if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(e.clientY-y0)) pasoIntro(ip+(dx<0?1:-1)); }); intro.addEventListener('pointercancel',()=>x0 = null); }

  /* ---------- la puerta: se entra a pantalla completa y se sale con la X, Esc o «atrás» ---------- */
  const puerta = $('#miPuerta'), html = document.documentElement; let tE;
  new IntersectionObserver((es,o)=>{ if(es.some(e=>e.isIntersecting)){ o.disconnect(); cargar(); } },{rootMargin:'200px'}).observe(caja);
  function entrar(){
    if(dentro) return; dentro = true; clearTimeout(tE); cargar(); $('#miradas').scrollIntoView({behavior:'instant'});
    caja.classList.add('dentro'); html.classList.add('mi-quieta'); history.pushState({miradas:1},'',location.href);
    filtro = ''; sel = null; leida = false; medir(); acomodar(); marcar(); Object.assign(cam,{x:0,y:-20,k:todo().k*2.6}); aCasa(); pedir();
    puerta.classList.add('mi-abre'); puerta.inert = true; tE = setTimeout(abrirIntro,quieto?0:500);
  }
  function salir(){
    if(!dentro) return; dentro = false; clearTimeout(tE); parar(); callar(); vuelo = inercia = null; sel = null; colocar();
    intro.classList.remove('on'); intro.inert = true; visor.inert = true; caja.classList.add('mi-puerta-on'); puerta.classList.remove('mi-abre'); puerta.inert = false;
    tE = setTimeout(()=>{ caja.classList.remove('dentro'); html.classList.remove('mi-quieta'); $('#miEntrar').focus({preventScroll:true}); },quieto?0:1150);
  }
  const irse = () => history.state&&history.state.miradas ? history.back() : salir();
  addEventListener('popstate',salir);
  $('#miEntrar').onclick = entrar; document.querySelectorAll('.mi-salir').forEach(b=>b.onclick = irse);
})();
