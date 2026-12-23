/* Aprendiendo de la vida nómada: cinco paradas para jugar. Todo se guarda solo en el celular (claves nm-*). */
(()=>{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  if(!$('#nomada')) return;
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const leer = (k,d) => { try { const v = localStorage.getItem('nm-'+k); return v===null ? d : JSON.parse(v); } catch(e){ return d; } };
  const guardar = (k,v) => { try { localStorage.setItem('nm-'+k, JSON.stringify(v)); } catch(e){} };
  const esc = t => String(t).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const decir = (el,t) => { if(el.textContent===t) return; el.textContent = t; el.classList.remove('nuevo'); void el.offsetWidth; el.classList.add('nuevo'); };
  function avisar(t){
    if(typeof aviso==='function') return aviso(t);
    let a = $('.aviso'); if(!a){ a = document.createElement('div'); a.className='aviso'; a.setAttribute('role','status'); document.body.append(a); }
    a.textContent = t; void a.offsetWidth; a.classList.add('on'); clearTimeout(avisar.t); avisar.t = setTimeout(()=>a.classList.remove('on'),2600);
  }

  /* ---------- pasaporte ---------- */
  const TOTAL = 5;
  function pintarSellos(){
    const s = leer('sellos',[]);
    $$('.nm-pasaporte li').forEach(l=>l.classList.toggle('ya', s.includes(l.dataset.s)));
    /* el nómada guía comparte su aprendizaje cuando la parada ya se jugó */
    $$('#nomada .nm-guia').forEach(g=>{ const ya = s.includes(g.dataset.g); g.classList.toggle('habla', ya); g.querySelector('.espera').hidden = ya; g.querySelector('.dice').hidden = !ya; });
    const f = TOTAL - s.length;
    $('#nmPasP').textContent = f===0 ? 'Pasaporte completo. Buen camino.' : s.length===0 ? 'Cada parada de esta página te pone un sello.' : f===1 ? 'Te falta un sello.' : `Te faltan ${f} sellos.`;
  }
  function sello(k){
    const s = leer('sellos',[]); if(s.includes(k)) return;
    s.push(k); guardar('sellos',s); pintarSellos();
    avisar(s.length===TOTAL ? 'Quinto sello. Pasaporte completo' : `Sello ${s.length} de ${TOTAL}. El guía te comparte algo`);
    if(s.length===TOTAL && !quieto) papelitos();
  }
  function papelitos(){
    const c = ['#7A1A12','#C9A14A','#2846B8','#23A2C2','#C2603A','#3F6B4E'];
    for(let i=0;i<46;i++){
      const p = document.createElement('span'); p.className='nm-papel';
      p.style.cssText = `left:${Math.random()*100}vw;top:-24px;background:${c[i%c.length]};--dx:${Math.random()*160-80}px;animation-delay:${Math.random()*.9}s`;
      document.body.append(p); setTimeout(()=>p.remove(),4200);
    }
  }

  /* las escenas solo se mueven cuando están a la vista */
  const ojo = new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('ver', e.isIntersecting)));
  $$('.nm-vivo').forEach(v=>ojo.observe(v));

  /* la rueda avanza con la lectura */
  const huella = $('.nm-huella');
  if(huella){
    let espera = false;
    const mover = () => { espera = false; const h = document.documentElement.scrollHeight - innerHeight; huella.style.setProperty('--p', h>0 ? Math.min(1, scrollY/h).toFixed(4) : 0); };
    addEventListener('scroll', ()=>{ if(!espera){ espera = true; requestAnimationFrame(mover); } }, {passive:true});
    addEventListener('resize', mover); mover();
  }

  /* ---------- 1 · ¿huyes o vas hacia algo? ---------- */
  {
    const r = $('#nmRango'), movil = $('#nmMovil'), caja = $('#nmBalanza'), txt = $('#nmLectura'), b = $('#nmTrascender');
    r.value = leer('rango',50);
    let cielo = false;
    const pintar = () => {
      const v = +r.value; movil.style.transform = `translate(${165 + v*4.75}px,0)`;
      decir(txt, cielo ? 'Ahora, simplemente a disfrutar el privilegio y la oportunidad de moverte.'
        : v<12 ? 'Estabas huyendo de algo. ¿De qué?'
        : v<40 ? 'Más huyendo que yendo, aunque algo te llamaba.'
        : v<=60 ? 'Una mezcla poderosa de las dos.'
        : v<=88 ? 'Más yendo que huyendo, aunque algo dejabas atrás.'
        : 'Estabas yendo hacia algo. ¿Hacia qué?');
    };
    r.addEventListener('input', ()=>{ if(cielo){ cielo = false; caja.classList.remove('cielo'); b.textContent = 'Trascender la pregunta'; } guardar('rango', +r.value); pintar(); });
    b.addEventListener('click', ()=>{ cielo = !cielo; caja.classList.toggle('cielo', cielo); b.textContent = cielo ? 'Volver a la pregunta' : 'Trascender la pregunta'; pintar(); if(cielo) sello('pregunta'); });
    pintar();
  }

  /* ---------- 2 · butacas: una pieza que es cuadrado, triángulo y círculo ---------- */
  {
    const N = 48, R = 118, H = 236, g = $('#nmPieza'), arena = $('#nmArena'), txt = $('#nmVista'), NS = 'http://www.w3.org/2000/svg';
    const VISTAS = { frente:{az:0,el:0,t:'De frente parece un cuadrado.',f:'Un cuadrado'}, lado:{az:Math.PI/2,el:0,t:'De lado parece un triángulo.',f:'Un triángulo'}, arriba:{az:0,el:Math.PI/2,t:'Desde arriba parece un círculo.',f:'Un círculo'} };
    const gradas = $('#nmGradas');
    const caras = Array.from({length:N},()=>{ const p = document.createElementNS(NS,'polygon'); return p; });
    const arista = document.createElementNS(NS,'line'); arista.setAttribute('stroke','#C9A14A'); arista.setAttribute('stroke-width','5'); arista.setAttribute('stroke-linecap','round');
    let az = .6, el = .42, meta = null, vistas = new Set(leer('butacas',[])), anim = 0;
    const proy = (x,y,z) => { const X = x*Math.cos(az)+y*Math.sin(az), D = -x*Math.sin(az)+y*Math.cos(az), Z = z-H/2; return [300+X, 208-(Z*Math.cos(el)+D*Math.sin(el)), D*Math.cos(el)-Z*Math.sin(el)]; };
    /* el estadio se inclina y gira junto con la butaca */
    function estadio(){
      const s = Math.sin(el), k = .2+.8*s, esc = 1-.24*s, cy = 208+(H/2)*Math.cos(el);
      gradas.innerHTML = [286,246,206].map((a,i)=>`<ellipse cx="300" cy="${cy.toFixed(1)}" rx="${(a*esc).toFixed(1)}" ry="${(a*esc*k).toFixed(1)}" fill="${['#D9C3A0','#E8DCC6','#F3EADB'][i]}" stroke="#C9A14A" stroke-width="1.2"/>`).join('')
        + Array.from({length:34},(_,i)=>{ const a = i*2*Math.PI/34 + az, x = 300+266*esc*Math.cos(a), y = cy+266*esc*k*Math.sin(a); return `<path d="M${x.toFixed(1)} ${(y-6).toFixed(1)}l4 6-4 6-4-6z" fill="${['#7A1A12','#2846B8','#23A2C2','#C9A14A'][i%4]}"/>`; }).join('');
    }
    function dibujar(){
      estadio();
      const l = caras.map((c,i)=>{
        const a = i*2*Math.PI/N, b = (i+1)*2*Math.PI/N;
        const P = [proy(R*Math.cos(a),R*Math.sin(a),0),proy(R*Math.cos(b),R*Math.sin(b),0),proy(R*Math.cos(b),0,H),proy(R*Math.cos(a),0,H)];
        const m = (a+b)/2, luz = .5+.5*Math.cos(m-az+2.1), par = i%4<2;
        const base = par ? [35,162,194] : [40,70,184], k = .62+.5*luz, col = `rgb(${base.map(v=>Math.min(255,Math.round(v*k+luz*14))).join()})`;
        c.setAttribute('points', P.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')); c.setAttribute('fill',col); c.setAttribute('stroke',col); c.setAttribute('stroke-width','1');
        return [P.reduce((s,p)=>s+p[2],0)/4, c];
      }).sort((x,y)=>y[0]-x[0]);
      const p = proy(-R,0,H), q = proy(R,0,H);
      ['x1','y1','x2','y2'].forEach((k,i)=>arista.setAttribute(k,[p[0],p[1],q[0],q[1]][i].toFixed(1)));
      g.replaceChildren(...l.map(x=>x[1]), arista);
    }
    let tp = 0;
    function paso(t){
      if(!meta){ anim = 0; return; }
      const f = 1-Math.exp(-Math.min(80, tp ? t-tp : 16)/150); tp = t;
      const da = Math.atan2(Math.sin(meta.az-az),Math.cos(meta.az-az)), de = meta.el-el;
      if(quieto || Math.abs(da)+Math.abs(de)<.004){ az = meta.az; el = meta.el; const m = meta; meta = null; dibujar(); anim = 0; if(m.fin) m.fin(); return; }
      az += da*f; el += de*f; dibujar(); anim = requestAnimationFrame(paso);
    }
    const ir = m => { meta = m; if(!anim){ tp = 0; anim = requestAnimationFrame(paso); } };
    const bots = $$('.nm-butacas button');
    const pintar = () => bots.forEach(b=>{ if(vistas.has(b.dataset.b)){ b.classList.add('vista'); b.querySelector('em').textContent = VISTAS[b.dataset.b].f; } });
    let reloj;
    bots.forEach(b=>b.addEventListener('click',()=>{
      clearTimeout(reloj);
      const v = VISTAS[b.dataset.b]; bots.forEach(x=>x.classList.toggle('on',x===b));
      vistas.add(b.dataset.b); guardar('butacas',[...vistas]); pintar(); decir(txt, v.t);
      ir({az:v.az, el:v.el, fin:()=>{
        if(vistas.size===3) reloj = setTimeout(()=>{ bots.forEach(x=>x.classList.remove('on')); ir({az:.6,el:.5}); decir(txt,'Las tres vistas son ciertas y es la misma pieza. Lo que cambió fue tu butaca.'); sello('butaca'); }, 1900);
      }});
    }));
    let ult = null;
    arena.addEventListener('pointerdown', e=>{ clearTimeout(reloj); meta = null; ult = [e.clientX,e.clientY]; arena.setPointerCapture(e.pointerId); });
    arena.addEventListener('pointermove', e=>{ if(!ult) return; az += (e.clientX-ult[0])*.011; el = Math.max(0,Math.min(Math.PI/2, el+(e.clientY-ult[1])*.009)); ult = [e.clientX,e.clientY]; bots.forEach(x=>x.classList.remove('on')); $('#nmPista').style.opacity = 0; dibujar(); });
    ['pointerup','pointercancel'].forEach(t=>arena.addEventListener(t,()=>{ ult = null; }));
    pintar(); dibujar();
    if(vistas.size===3) txt.textContent = 'Es la misma pieza. Lo que cambia es tu butaca.';
  }

  /* siete años de cosas diferentes */
  $$('.nm-siete button').forEach(b=>b.addEventListener('click',()=>b.classList.toggle('on')));

  /* ---------- 3 · preguntas poderosas ---------- */
  {
    const P = ['¿Estoy huyendo de algo o estoy yendo hacia algo?','¿Qué es lo que quiero evolucionar en mí?','¿Qué es aquello que quiero reforzar?','¿En qué dimensión?','¿A qué le estoy teniendo miedo?','¿Qué estoy tratando de controlar?','¿Con qué cosas tengo la necesidad de sentir más control?','¿Cómo lo estoy sintiendo?'];
    const carta = $('#nmCarta'), llevar = $('#nmLlevar'), otra = $('#nmOtra'), lista = $('#nmLlevo');
    let mazo = [], act = -1, ocupada = false;
    const barajar = () => { mazo = P.map((_,i)=>i).sort(()=>Math.random()-.5); if(mazo[mazo.length-1]===act) mazo.reverse(); };
    function poner(){ if(!mazo.length) barajar(); act = mazo.pop(); $('#nmCartaT').textContent = P[act]; $('#nmCartaN').textContent = `Pregunta ${act+1} de ${P.length}`; botones(); }
    function botones(){ const l = leer('llevo',[]); llevar.disabled = act<0 || l.includes(act); llevar.textContent = act>=0 && l.includes(act) ? 'Ya la llevas' : 'Me la llevo'; }
    function sacar(){
      if(ocupada) return; ocupada = true;
      const vuelta = carta.classList.contains('volteada'); carta.classList.remove('volteada');
      setTimeout(()=>{ poner(); carta.classList.add('volteada'); otra.textContent = 'Otra carta'; setTimeout(()=>{ ocupada = false; }, quieto?0:500); }, vuelta && !quieto ? 520 : 20);
    }
    function pintar(){
      const l = leer('llevo',[]);
      lista.innerHTML = l.length ? l.map(i=>`<li><span>${P[i]}</span><button type="button" data-i="${i}" aria-label="Devolver esta pregunta">×</button></li>`).join('') : '<li class="vacio">Todavía no llevas ninguna.</li>';
      botones();
    }
    carta.addEventListener('click',sacar); otra.addEventListener('click',sacar);
    llevar.addEventListener('click',()=>{ const l = leer('llevo',[]); if(act<0||l.includes(act)) return; l.push(act); guardar('llevo',l); pintar(); sello('baraja'); });
    lista.addEventListener('click',e=>{ const b = e.target.closest('[data-i]'); if(!b) return; guardar('llevo', leer('llevo',[]).filter(i=>i!==+b.dataset.i)); pintar(); });
    pintar();
  }

  /* ---------- 4 · el tablero: se mueve una y se mueven todas ---------- */
  {
    const svg = $('#nmTab'), hilos = $('#nmHilos'), der = $('#nmTabDer');
    const p = $$('.nm-pieza').map((el,i)=>{ const a = -Math.PI/2 + i*Math.PI/3; return {el, d:el.dataset.d, n:el.querySelector('text').textContent, hx:320+168*Math.cos(a), hy:270+168*Math.sin(a), x:0, y:0, vx:0, vy:0}; });
    const pares = []; p.forEach((a,i)=>p.forEach((b,j)=>{ if(j>i) pares.push([a,b,(j-i===1||j-i===5)?2.4:1]); }));
    const lin = pares.map(([,,w])=>{ const q = document.createElementNS('http://www.w3.org/2000/svg','path'); q.setAttribute('stroke-width',w); q.setAttribute('opacity',w>2?.95:.45); hilos.append(q); return q; });
    let agarre = null, vivo = 0, sel = null, movio = false;
    function pintarPos(){ p.forEach(o=>o.el.setAttribute('transform',`translate(${(o.hx+o.x).toFixed(1)} ${(o.hy+o.y).toFixed(1)})`)); pares.forEach(([a,b],i)=>lin[i].setAttribute('d',`M${(a.hx+a.x).toFixed(1)} ${(a.hy+a.y).toFixed(1)}L${(b.hx+b.x).toFixed(1)} ${(b.hy+b.y).toFixed(1)}`)); }
    let tf = 0, e = 0;
    function fisica(t){
      const n = Math.max(1, Math.min(5, Math.round((tf ? t-tf : 16)/16))); tf = t;
      for(let i=0;i<n;i++) unPaso();
      pintarPos(); vivo = (agarre || e>.05) ? requestAnimationFrame(fisica) : 0;
    }
    function unPaso(){
      e = 0; const sx = p.reduce((s,o)=>s+o.x,0), sy = p.reduce((s,o)=>s+o.y,0);
      p.forEach(o=>{
        if(agarre===o) return;
        const ox = agarre ? agarre.x*.42 : (sx-o.x)/5*.45, oy = agarre ? agarre.y*.42 : (sy-o.y)/5*.45;
        o.vx = (o.vx + (ox-o.x)*.07)*.88; o.vy = (o.vy + (oy-o.y)*.07)*.88; o.x += o.vx; o.y += o.vy;
        e += Math.abs(o.vx)+Math.abs(o.vy)+(agarre?0:(Math.abs(o.x)+Math.abs(o.y))*.02);
      });
    }
    const despierta = () => { if(quieto){ if(!agarre) p.forEach(o=>{o.x=o.y=o.vx=o.vy=0}); pintarPos(); return; } if(!vivo){ tf = 0; vivo = requestAnimationFrame(fisica); } };
    const punto = e => { const m = svg.getScreenCTM().inverse(); return [e.clientX*m.a+m.e, e.clientY*m.d+m.f]; };
    const marcas = {evolucionar:'M0 6V-6M-5-1L0-6 5-1', reforzar:'M-6 0H6M0-6V6'};
    function panel(){
      const el = leer('dim',{}), por = k => p.filter(o=>el[o.d]===k).map(o=>o.n.toLowerCase());
      p.forEach(o=>{ o.el.classList.toggle('on', o===sel); o.el.classList.toggle('con', !!el[o.d]); o.el.querySelector('.marca path').setAttribute('d', marcas[el[o.d]]||''); });
      const ev = por('evolucionar'), re = por('reforzar');
      const res = ev.length||re.length ? `<div class="nm-resumen">${ev.length?`<div><b>Quiero evolucionar:</b> ${ev.join(', ')}</div>`:''}${re.length?`<div><b>Quiero reforzar:</b> ${re.join(', ')}</div>`:''}</div>` : '';
      der.innerHTML = sel ? `<small>Dimensión</small><h4>${sel.n}</h4><p>¿Qué quieres hacer con ella?</p><div class="nm-elige">${['evolucionar','reforzar'].map(k=>`<button type="button" data-k="${k}" class="${el[sel.d]===k?'on':''}" aria-pressed="${el[sel.d]===k}">${k}</button>`).join('')}</div>${res}`
        : `<small>Tu tablero</small><h4>¿En qué dimensión?</h4><p>Siempre que decidimos mover una pieza en este tablero, las demás son afectadas.</p>${res}`;
    }
    der.addEventListener('click',e=>{ const b = e.target.closest('[data-k]'); if(!b||!sel) return; const el = leer('dim',{}); if(el[sel.d]===b.dataset.k) delete el[sel.d]; else el[sel.d] = b.dataset.k; guardar('dim',el); panel(); sel.vy -= 16; despierta(); if(el[sel.d]) sello('tablero'); });
    p.forEach(o=>{
      let ini = null;
      o.el.addEventListener('pointerdown',e=>{ e.preventDefault(); o.el.setPointerCapture(e.pointerId); const [x,y] = punto(e); ini = [x-o.x,y-o.y,x,y]; agarre = o; movio = false; o.vx = o.vy = 0; despierta(); });
      o.el.addEventListener('pointermove',e=>{ if(agarre!==o||!ini) return; const [x,y] = punto(e); if(Math.hypot(x-ini[2],y-ini[3])>7) movio = true; let dx = x-ini[0], dy = y-ini[1]; const d = Math.hypot(dx,dy); if(d>130){ dx*=130/d; dy*=130/d; } o.x = dx; o.y = dy; if(quieto){ p.forEach(q=>{ if(q!==o){ q.x = dx*.42; q.y = dy*.42; } }); pintarPos(); } });
      const soltar = () => { if(agarre!==o) return; agarre = null; ini = null; if(sel!==o){ sel = o; panel(); } if(!movio) o.vy -= 14; despierta(); };
      o.el.addEventListener('pointerup',soltar); o.el.addEventListener('pointercancel',soltar);
      o.el.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); sel = o; panel(); o.vy -= 14; despierta(); } });
    });
    pintarPos(); panel();
  }

  /* ---------- el camino que se abre en dos ---------- */
  {
    const T = {miedo:'¿A qué le estás teniendo miedo?', control:'¿Con qué cosas tienes la necesidad de sentir más control?'}, L = $$('.nm-letrero');
    const ver = l => { L.forEach(x=>x.classList.toggle('on',x===l)); decir($('#nmCruce'), T[l.dataset.v]); };
    L.forEach(l=>{ l.addEventListener('click',()=>ver(l)); l.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); ver(l); } }); });
  }

  /* ---------- 5 · encuadrar, matizar, ecualizar ---------- */
  {
    const c = {sit:$('#nmSit'),mie:$('#nmMie'),con:$('#nmCon'),sen:$('#nmSen'),vm:$('#nmVolM'),vc:$('#nmVolC')}, ecu = $('#nmEcu'), cuadro = $('#nmCuadro');
    const g = leer('taller',{}); Object.keys(c).forEach(k=>{ if(g[k]!==undefined) c[k].value = g[k]; });
    ecu.innerHTML = Array.from({length:11},(_,i)=>`<i style="background:${i<5?'var(--majorelle)':i===5?'var(--oro)':'var(--granate)'}"></i>`).join('');
    const barras = [...ecu.children], perfil = [.62,.88,1,.8,.55];
    const peso = () => { const m = +c.vm.value, k = +c.vc.value; return m===0&&k===0 ? 'Todo bajito. ¿Cómo se ve la situación desde aquí?' : Math.abs(m-k)<=1 ? 'Miedo y control suenan parecido.' : m>k ? 'Hoy suena más fuerte el miedo.' : 'Hoy suena más fuerte la necesidad de control.'; };
    function pintar(){
      const m = +c.vm.value/10, k = +c.vc.value/10;
      barras.forEach((b,i)=>{ const v = i<5 ? m*perfil[i] : i===5 ? (m+k)/2 : k*perfil[10-i]; b.style.transform = `scaleY(${Math.max(.05,v).toFixed(2)})`; });
      $('#nmEcuT').textContent = peso();
    }
    Object.values(c).forEach(x=>x.addEventListener('input',()=>{ guardar('taller',Object.fromEntries(Object.entries(c).map(([k,v])=>[k,v.value]))); pintar(); }));
    const filas = () => [['La situación',c.sit.value],['Me da miedo',c.mie.value],['Estoy tratando de controlar',c.con.value],['Lo siento así',c.sen.value]].map(([a,b])=>[a,b.trim()]).filter(f=>f[1]);
    $('#nmVer').addEventListener('click',()=>{
      if(!c.sit.value.trim()){ avisar('Primero cuenta qué está pasando'); c.sit.focus(); return; }
      if(!c.mie.value.trim() && !c.con.value.trim()){ avisar('Escribe el miedo o lo que quieres controlar'); c.mie.focus(); return; }
      cuadro.innerHTML = filas().map(([a,b],i)=>`<small>${a}</small><p${i?'':' class="grande"'}>${esc(b)}</p>`).join('') + `<small>El volumen de hoy</small><p>${peso()}</p><button type="button" class="btn btn-link">Copiar</button>`;
      cuadro.hidden = false; cuadro.scrollIntoView({behavior:quieto?'auto':'smooth',block:'center'}); sello('camino');
      cuadro.querySelector('button').addEventListener('click',async()=>{ try { await navigator.clipboard.writeText([...filas().map(([a,b])=>`${a}: ${b}`),peso()].join('\n')); avisar('Copiado. Pégalo donde quieras'); } catch(e){ avisar('No se pudo copiar en este navegador'); } });
    });
    pintar();
  }

  /* pasaporte: ir a cada parada y borrar */
  $$('.nm-pasaporte li a').forEach(a=>a.addEventListener('click',e=>{ e.preventDefault(); $(a.getAttribute('href')).scrollIntoView({behavior:quieto?'auto':'smooth'}); }));
  let seguro = 0;
  $('#nmBorrar').addEventListener('click',e=>{
    if(Date.now()-seguro>5000){ seguro = Date.now(); e.target.textContent = 'Toca otra vez para borrar todo'; setTimeout(()=>{ e.target.textContent = 'Borrar mis respuestas de esta página'; },5000); return; }
    Object.keys(localStorage).filter(k=>k.startsWith('nm-')).forEach(k=>localStorage.removeItem(k)); scrollTo(0,0); location.reload();
  });
  pintarSellos();
})();
