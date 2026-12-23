/* Desde el amor y hacia el amor. Todo se guarda solo en el celular (claves am-*). */
(()=>{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  if(!$('#amor')) return;
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, A = $('#amor .nm-guia-cara img').getAttribute('src').replace('guia-cara.webp','');
  const leer = (k,d) => { try { const v = localStorage.getItem('am-'+k); return v===null ? d : JSON.parse(v); } catch(e){ return d; } };
  const guardar = (k,v) => { try { localStorage.setItem('am-'+k, JSON.stringify(v)); } catch(e){} };
  const esc = t => String(t).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const decir = (el,t) => { if(el.textContent===t) return; el.textContent = t; el.classList.remove('nuevo'); void el.offsetWidth; el.classList.add('nuevo'); };
  const toque = (el,f) => { el.addEventListener('click',f); el.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); f(e); } }); };
  function avisar(t){
    if(typeof aviso==='function') return aviso(t);
    let a = $('.aviso'); if(!a){ a = document.createElement('div'); a.className='aviso'; a.setAttribute('role','status'); document.body.append(a); }
    a.textContent = t; void a.offsetWidth; a.classList.add('on'); clearTimeout(avisar.t); avisar.t = setTimeout(()=>a.classList.remove('on'),2600);
  }
  function habla(k){ const g = $(`.nm-guia[data-am=${k}]`); g.classList.add('habla'); g.querySelector('.espera').hidden = true; g.querySelector('.dice').hidden = false; }
  function lluvia(){
    if(quieto) return;
    for(let i=0;i<30;i++){
      const c = document.createElement('img'); c.src = A+(i%4?'corazoncito':'corazon-luz')+'.webp'; c.alt=''; c.className='am-vuela';
      c.style.cssText = `left:${Math.random()*94}vw;width:${20+Math.random()*26}px;--dx:${Math.random()*140-70}px;--g:${Math.random()*70-35}deg;animation-delay:${Math.random()*1.3}s`;
      document.body.append(c); setTimeout(()=>c.remove(),6200);
    }
  }

  /* las escenas solo se mueven cuando están a la vista */
  const ojo = new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('ver', e.isIntersecting)));
  $$('#amor .nm-vivo').forEach(v=>ojo.observe(v));

  /* ---------- multiplica la energía ---------- */
  {
    const T = {mirada:'Una mirada, y algo se enciende.', sonrisa:'Una sonrisa, y el otro crece.', palabra:'Una palabra, y la energía se multiplica.', apapacho:'Un apapacho, y el otro lo siente en el corazón.'};
    const caja = $('#amEnergia'), yo = $('#amYo'), otro = $('#amOtro'), vuelo = $('#amVuelo'), B = $$('.am-gestos button');
    let dados = leer('gestos',[]), x = 230;
    function pintar(){
      const n = dados.length, k = .56+n*.1; x = 230+n*36;
      yo.style.transform = `translate(${x}px,196px)`; otro.style.transform = `translate(${900-x}px,196px)`;
      [yo,otro].forEach(c=>c.querySelector('.esc').style.transform = `scale(${k})`);
      caja.classList.toggle('lleno', n===4);
      B.forEach(b=>b.classList.toggle('ya', dados.includes(b.dataset.k)));
    }
    function mandar(){
      if(quieto) return;
      for(let i=0;i<9;i++){
        const c = document.createElementNS('http://www.w3.org/2000/svg','image'), ida = i%3!==2, a = ida?x:900-x, b = 900-a, alto = 60+Math.random()*110;
        c.setAttribute('href',A+'corazoncito.webp'); c.setAttribute('width',34); c.setAttribute('height',34); c.setAttribute('x',-17); c.setAttribute('y',-17); c.style.opacity = 0; vuelo.append(c);
        const p = Array.from({length:9},(_,j)=>{ const t = j/8; return {transform:`translate(${a+(b-a)*t}px,${196-Math.sin(Math.PI*t)*alto}px) scale(${.6+Math.sin(Math.PI*t)*.7})`,opacity:j===0||j===8?0:1}; });
        const an = c.animate(p,{duration:1150,delay:i*75+(ida?0:350),easing:'ease-in-out'}); an.onfinish = an.oncancel = () => c.remove();
      }
    }
    B.forEach(b=>b.addEventListener('click',()=>{
      const k = b.dataset.k, nuevo = !dados.includes(k); mandar(); decir($('#amLee'),T[k]);
      if(nuevo){ dados.push(k); guardar('gestos',dados); }
      setTimeout(pintar, quieto?0:650);
      if(nuevo && dados.length===4) setTimeout(()=>{ decir($('#amLee'),'El uno en el otro, los unos en los otros.'); habla('energia'); }, quieto?0:2600);
    }));
    pintar(); if(dados.length===4){ $('#amLee').textContent = 'El uno en el otro, los unos en los otros.'; habla('energia'); }
  }

  /* ---------- corazón de cuatro piezas ---------- */
  {
    const P = $$('.am-pz'), N = {alma:'el alma',cerebro:'el cerebro',corazon:'el corazón',cuerpo:'el cuerpo'}, lee = $('#amPzLee');
    let en = leer('piezas',[]);
    const lista = a => a.length<2 ? a.join('') : a.slice(0,-1).join(', ')+' y '+a[a.length-1];
    function pintar(){
      P.forEach(p=>p.classList.toggle('en',en.includes(p.dataset.p))); $('#amRompe').classList.toggle('lleno',en.length===4);
      const t = lista(en.map(k=>N[k]));
      decir(lee, en.length===0 ? 'Cuatro piezas sueltas.' : en.length===4 ? 'Todo conectado, en ese amor.' : en.length===1 ? `Empiezas por ${t}.` : `Ya se conectan ${t}.`);
      if(en.length===4) habla('piezas');
    }
    P.forEach(p=>toque(p,()=>{ const k = p.dataset.p; en = en.includes(k) ? en.filter(x=>x!==k) : [...en,k]; guardar('piezas',en); pintar(); }));
    pintar();
  }

  /* ---------- desde y hacia ---------- */
  {
    const d = $('#amDesde'), h = $('#amHacia'), ruta = $('#amRuta'), anda = $('#amAnda'), cuadro = $('#amCuadro'), L = ruta.getTotalLength();
    const g = leer('camino',{}); d.value = g.d||''; h.value = g.h||'';
    const meta = () => (d.value.trim()?.5:0)+(h.value.trim()?.5:0);
    let p = meta(), cuadroId = 0, antes = 0;
    const poner = () => { const q = ruta.getPointAtLength(L*p), k = 1-.38*Math.max(0,(p-.5)*2); anda.setAttribute('transform',`translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) scale(${k.toFixed(3)})`); };
    function paso(t){
      const dt = Math.min(.05,(t-antes)/1000||0), m = meta(); antes = t;
      p = Math.abs(m-p)<.004 ? m : p+Math.sign(m-p)*Math.min(Math.abs(m-p),dt*.26); poner();
      if(p===m){ cuadroId = 0; anda.classList.remove('am-anda'); } else cuadroId = requestAnimationFrame(paso);
    }
    const seguir = () => { if(quieto){ p = meta(); return poner(); } if(!cuadroId && p!==meta()){ antes = performance.now(); anda.classList.add('am-anda'); cuadroId = requestAnimationFrame(paso); } };
    [d,h].forEach(c=>c.addEventListener('input',()=>{ guardar('camino',{d:d.value,h:h.value}); seguir(); }));
    $('#amVer').addEventListener('click',()=>{
      if(!d.value.trim()){ avisar('Primero escribe de qué amor vienes'); d.focus(); return; }
      if(!h.value.trim()){ avisar('Ahora escribe hacia qué amor caminas'); h.focus(); return; }
      cuadro.innerHTML = `<small>Vengo</small><p class="grande">${esc(d.value.trim())}</p><small>Camino</small><p class="grande">${esc(h.value.trim())}</p><button type="button" class="btn btn-link">Copiar</button>`;
      cuadro.hidden = false; cuadro.scrollIntoView({behavior:quieto?'auto':'smooth',block:'center'}); habla('camino');
      cuadro.querySelector('button').addEventListener('click',async()=>{ try { await navigator.clipboard.writeText(`Vengo: ${d.value.trim()}\nCamino: ${h.value.trim()}`); avisar('Copiado. Pégalo donde quieras'); } catch(e){ avisar('No se pudo copiar en este navegador'); } });
    });
    poner();
  }

  /* ---------- un corazón que sabe, quiere, desea, puede y decide amar ---------- */
  {
    const B = $$('.am-verbos button'); let on = leer('verbos',[]);
    const pintar = () => { B.forEach(b=>{ const y = on.includes(b.dataset.v); b.classList.toggle('ya',y); b.setAttribute('aria-pressed',y); }); $('#amNoche').style.setProperty('--a',(.35+on.length*.16).toFixed(2)); $('#amAmar').classList.toggle('ya',on.length===5); };
    B.forEach(b=>b.addEventListener('click',()=>{ const v = b.dataset.v, y = on.includes(v); on = y ? on.filter(x=>x!==v) : [...on,v]; guardar('verbos',on); pintar(); if(!y && on.length===5) lluvia(); }));
    pintar();
  }
})();
