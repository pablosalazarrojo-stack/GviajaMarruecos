/* Operación Anti-búho — página interactiva */
(()=>{
const q = s => document.querySelector(s), qq = s => [...document.querySelectorAll(s)];
const avisar = t => (typeof aviso==='function') ? aviso(t) : null;

/* tiempo: minutos desde el 17 dic 00:00 en Casablanca (UTC+1). CDMX = CAS−7 h, Canadá (ET) = CAS−6 h */
const T = (d,h,m=0) => (d-17)*1440 + h*60 + m;
const CERO = Date.UTC(2026,11,16,23,0);           // 17 dic 00:00 en Casablanca
const ahoraT = () => (Date.now()-CERO)/60000;
const DIAS = ['','','','','','','','','','','','','','','','','','miércoles','jueves','viernes','sábado','domingo','lunes','martes'];
function reloj(t){ const d = 17+Math.floor(t/1440), r=((t%1440)+1440)%1440; return {hm:`${String(Math.floor(r/60)).padStart(2,'0')}:${String(r%60).padStart(2,'0')}`, dia:`${DIAS[d]||''} ${d} dic`}; }

/* ---------- el viaje, momento a momento ---------- */
const TRAMOS = [['casa','En casa'],['v1','Vuelo 1'],['escala','Escala'],['v2','Transatlántico'],['cas','Casablanca'],['vie','Viernes 19']];
const M = [
 {t:T(17,14),tr:'casa',fase:'Hoy, antes de salir',tit:'Sal a la calle',cosas:['30 a 45 minutos afuera. Afuera de verdad: ni ventana ni foco. Aunque esté nublado hay 10 a 50 veces más luz que adentro, y eso adelanta tu reloj.','Desayuno fuerte: será tu comida grande del día.','Mateada libre, pero el último sorbo es a las 10:00.'],luz:'busca',mate:'libre',sueno:'despierta'},
 {t:T(17,17),tr:'casa',fase:'Hoy, antes de salir',tit:'Último café',cosas:['Son las 10:00 en México. Después de este, cero café hasta mañana.','Programa tus alarmas (capítulo 8).'],luz:'normal',mate:'no',sueno:'despierta'},
 {t:T(17,18),tr:'casa',fase:'Hoy, antes de salir',tit:'Empaca el kit en la mano',cosas:['Revisa tu maleta de mano (capítulo 5).','La botella de agua va vacía para pasar seguridad.'],luz:'normal',mate:'no',sueno:'despierta'},
 {t:T(17,20),tr:'v1',fase:'Vuelo a Canadá',tit:'¡Despegas!',cosas:['Cambia el reloj del celular a hora de Casablanca. Desde aquí ya no conviertes nada.','Calcetines de compresión puestos.','Cero café en todo el vuelo. Agua: unos 250 ml por hora.','En Casablanca ya son las 8 de la noche: tu primera noche empieza en este avión.'],luz:'tenue',mate:'no',sueno:'despierta'},
 {t:T(17,20,30),tr:'v1',fase:'Vuelo a Canadá',tit:'Cena ligera',cosas:['Proteína con algo de carbohidrato.','Cero alcohol: rompe el sueño profundo.'],luz:'tenue',mate:'no',sueno:'despierta'},
 {t:T(17,21),tr:'v1',fase:'Vuelo a Canadá',tit:'Melatonina 1',cosas:['0.5 a 1 mg.','En México son las 14:00, pero para tu plan ya son las 21:00.'],luz:'evita',mate:'no',sueno:'despierta',pill:1},
 {t:T(17,21,30),tr:'v1',fase:'Vuelo a Canadá',tit:'A dormir: ventana de sueño 1',cosas:['Antifaz, tapones, asiento reclinado, cobija. Nada de películas.','Meta: 2 a 3 horas. Aunque sean 90 minutos, cuentan.','Si no te duermes, quédate en penumbra con los ojos cerrados. La oscuridad sola ya ayuda.'],luz:'evita',mate:'no',sueno:'duerme'},
 {t:T(18,1),tr:'escala',fase:'Escala en Canadá',tit:'Modo cueva',cosas:['Es plena madrugada para tu cuerpo, en una terminal iluminada como quirófano.','Lentes de sol puestos todo el tiempo. Sí, te vas a ver rara. Vale la pena.','Busca la sala más oscura y tranquila. Lejos del duty-free y de la comida.','Camina 10 minutos cada hora y luego siéntate con los ojos cerrados.','Nada de pantallas brillantes. Pasa al baño antes de abordar.'],luz:'evita',mate:'no',sueno:'dormita'},
 {t:T(18,4),tr:'v2',fase:'Transatlántico',tit:'Ventana de sueño 2, la grande',cosas:['Meta: 3.5 a 4 horas.','Antifaz y tapones desde que apagan las luces.','Si te ofrecen cena, no la pidas: duerme.'],luz:'evita',mate:'no',sueno:'duerme'},
 {t:T(18,7,30),tr:'v2',fase:'Transatlántico',tit:'Despierta',cosas:['Agua y desayuno con proteína.','Café con el desayuno, cuando pase el carrito.','Muévete por el pasillo y estírate.','Nada de melatonina aunque tengas sueño.'],luz:'tenue',mate:'si',sueno:'despierta'},
 {t:T(18,8,25),tr:'v2',fase:'Transatlántico',tit:'Persiana abajo y lentes oscuros',cosas:['La alarma más importante del viaje.','No veas el amanecer.','Penumbra hasta aterrizar: lee con la luz de lectura tenue o escucha algo con los ojos cerrados.'],luz:'evita',mate:'si',sueno:'despierta',clave:1},
 {t:T(18,11),tr:'cas',fase:'Jueves 18 · Llegada',tit:'Aterrizas en Casablanca',cosas:['Tu cuerpo cree que son las 04:00 de la madrugada.','Migración, maleta y traslado con los lentes oscuros puestos.','Agua.'],luz:'evita',mate:'si',sueno:'despierta'},
 {t:T(18,11,30),tr:'cas',fase:'Jueves 18 · Llegada',tit:'Café al aterrizar',cosas:['Uno o dos mientras esperas la maleta o en el traslado. Todavía no necesitas luz.','Último café a las 13:00, sin excepción.'],luz:'evita',mate:'si',sueno:'despierta'},
 {t:T(18,12),tr:'cas',fase:'Jueves 18 · Llegada',tit:'¡Fuera lentes!',cosas:['Empieza la carga de luz.','Caminata al aire libre de 45 a 60 minutos.'],luz:'busca',mate:'si',sueno:'despierta',clave:1},
 {t:T(18,13),tr:'cas',fase:'Jueves 18 · Llegada',tit:'Último café y comida',cosas:['Se acabó el café por hoy.','Comida local, moderada. Nada pesado.'],luz:'busca',mate:'no',sueno:'despierta'},
 {t:T(18,14),tr:'cas',fase:'Jueves 18 · Llegada',tit:'Exprime el sol',cosas:['Afuera todo lo que puedas: el sol se mete a las 17:25.','Ejercicio suave si aguantas.','¿Estás por colapsar? Siesta de 25 minutos con alarma, entre 14:00 y 14:30. Nunca después de las 15:00. Si puedes evitarla, evítala.'],luz:'busca',mate:'no',sueno:'resiste'},
 {t:T(18,15),tr:'cas',fase:'Jueves 18 · Llegada',tit:'El bajón de las 15:00',cosas:['Va a pegar fuerte. La tentación será otro café: no. Y el té de menta también tiene cafeína.','Sal a la luz, camina, mójate la cara. La luz despierta más que la cafeína.'],luz:'busca',mate:'no',sueno:'resiste'},
 {t:T(18,17,25),tr:'cas',fase:'Jueves 18 · Llegada',tit:'Se mete el sol',cosas:['La luz útil del día se acabó.','Sigue activa: la noche larga se gana aguantando.'],luz:'normal',mate:'no',sueno:'resiste'},
 {t:T(18,19),tr:'cas',fase:'Jueves 18 · Llegada',tit:'Cena ligera… y resiste',cosas:['Aquí llega un sueño enorme. Resiste hasta las 21:00 como mínimo.','Dormirte a las 19:00 te despierta a las 3 de la mañana.'],luz:'normal',mate:'no',sueno:'resiste'},
 {t:T(18,20),tr:'cas',fase:'Jueves 18 · Llegada',tit:'Modo noche',cosas:['Luces bajas, lentes ámbar si los traes, pantallas fuera.'],luz:'evita',mate:'no',sueno:'resiste'},
 {t:T(18,21),tr:'cas',fase:'Jueves 18 · Llegada',tit:'Melatonina 2',cosas:['0.5 a 1 mg.'],luz:'evita',mate:'no',sueno:'resiste',pill:2},
 {t:T(18,21,30),tr:'cas',fase:'Jueves 18 · Llegada',tit:'Luces fuera',cosas:['Cuarto oscuro y fresco, de 18 a 19 grados.','Duerme de corrido hasta las 07:00. Son 9 horas: ahí pagas la deuda del viaje.'],luz:'evita',mate:'no',sueno:'duerme',clave:1},
 {t:T(19,7),tr:'vie',fase:'Viernes 19 · El día objetivo',tit:'Arriba, sin snooze',cosas:['Agua y proteína.','Lentes oscuros si sales antes de las 09:15.','Café con el desayuno.'],luz:'evita',mate:'si',sueno:'despierta'},
 {t:T(19,9,30),tr:'vie',fase:'Viernes 19 · El día objetivo',tit:'Dosis fuerte de luz',cosas:['60 a 90 minutos afuera. Es lo que amarra todo el plan.','Si quieres, otro café para la caminata.'],luz:'busca',mate:'si',sueno:'despierta',clave:1},
 {t:T(19,10),tr:'vie',fase:'Viernes 19 · El día objetivo',tit:'Tu mejor horario',cosas:['De 10:00 a 14:00 rindes mejor. Si tienes algo importante, ponlo aquí.'],luz:'busca',mate:'si',sueno:'despierta'},
 {t:T(19,13),tr:'vie',fase:'Viernes 19 · El día objetivo',tit:'Último café del día',cosas:['Se acabó el café por hoy. Si se te antoja, descafeinado.','Ejercicio o caminata larga.','Comidas en horario local, sin excepciones.'],luz:'busca',mate:'no',sueno:'despierta'},
 {t:T(19,14),tr:'vie',fase:'Viernes 19 · El día objetivo',tit:'Si llega el bajón',cosas:['Sal a la luz, no a la cama.','Siesta de 20 minutos máximo y antes de las 15:00.'],luz:'busca',mate:'no',sueno:'resiste'},
 {t:T(19,21),tr:'vie',fase:'Viernes 19 · El día objetivo',tit:'Melatonina 3',cosas:['0.5 mg. Sigue tres noches más, siempre a las 21:00.'],luz:'evita',mate:'no',sueno:'despierta',pill:3},
 {t:T(19,22,30),tr:'vie',fase:'Viernes 19 · El día objetivo',tit:'A dormir',cosas:['Lo lograste. El búho perdió.','Los días siguientes empieza la luz cada vez más temprano: 09:00 el 20, 08:30 el 21.'],luz:'evita',mate:'no',sueno:'duerme'}
];

const ESTADOS = {
  luz:{busca:['ab-sol','Busca la luz','on-sol'],evita:['ab-lentes','Evita la luz: lentes o penumbra','on-noche'],tenue:['ab-luna','Luz tenue','on-tenue'],normal:['ab-ojo','Luz normal','']},
  mate:{libre:['ab-mate','Café libre','on-si'],si:['ab-mate','Café permitido','on-si'],no:['ab-mate','Cero café','on-no']},
  sueno:{despierta:['ab-ojo','Despierta',''],duerme:['ab-zzz','A dormir','on-noche'],dormita:['ab-zzz','Dormita si puedes','on-tenue'],resiste:['ab-ojo','Resiste despierta','on-no']}
};
const barra=q('#mBarra'); barra.max = M.length-1;
q('#tramo').innerHTML = TRAMOS.map(([k,n])=>`<li data-tr="${k}">${n}</li>`).join('');
let enVivo=false;

function pintarSem(el,[ic,txt,cls]){ el.className='s '+cls; el.querySelector('use').setAttribute('href','#'+ic); el.querySelector('span').textContent=txt; }
function mostrar(i){
  i=Math.max(0,Math.min(M.length-1,i)); barra.value=i;
  const m=M[i], cd=reloj(m.t-420), ca=reloj(m.t-360), cs=reloj(m.t);
  q('#rCdmx').textContent=cd.hm; q('#dCdmx').textContent=cd.dia;
  q('#rCan').textContent=ca.hm;  q('#dCan').textContent=ca.dia;
  q('#rCas').textContent=cs.hm;  q('#dCas').textContent=cs.dia;
  q('#mFase').textContent=m.fase; q('#mTit').textContent=m.tit;
  q('#mCosas').innerHTML=m.cosas.map(c=>`<li>${c}</li>`).join('');
  q('#tablero').dataset.luz=m.luz; q('#tablero').classList.toggle('clave',!!m.clave);
  pintarSem(q('#sLuz'),ESTADOS.luz[m.luz]); pintarSem(q('#sMate'),ESTADOS.mate[m.mate]); pintarSem(q('#sSueno'),ESTADOS.sueno[m.sueno]);
  qq('#tramo li').forEach(s=>s.classList.toggle('on',s.dataset.tr===m.tr));
  const c=q('#mCuenta');
  if(enVivo){
    const t=ahoraT(), sig=M[i+1];
    if(t<M[0].t){ c.textContent=`Todavía no empieza: faltan ${dur(M[0].t-t)}.`; }
    else if(sig){ c.textContent=`Siguiente en ${dur(sig.t-t)}: ${sig.tit}.`; }
    else c.textContent='';
  } else c.textContent='';
}
const dur = mins => { mins=Math.max(0,Math.round(mins)); const h=Math.floor(mins/60), m=mins%60; return h? `${h} h ${m} min` : `${m} min`; };
function indiceAhora(){ const t=ahoraT(); let i=0; M.forEach((m,k)=>{ if(m.t<=t) i=k; }); return i; }
barra.addEventListener('input',()=>{enVivo=false;q('#mAhora').classList.remove('on');mostrar(+barra.value)});
q('#mAnt').addEventListener('click',()=>{enVivo=false;q('#mAhora').classList.remove('on');mostrar(+barra.value-1)});
q('#mSig').addEventListener('click',()=>{enVivo=false;q('#mAhora').classList.remove('on');mostrar(+barra.value+1)});
q('#mAhora').addEventListener('click',()=>{enVivo=true;q('#mAhora').classList.add('on');mostrar(indiceAhora())});
/* al abrir: si el viaje ya está en curso, muestra el momento actual */
(()=>{ const t=ahoraT(); if(t>-1440 && t<T(20,8)){ enVivo=true; q('#mAhora').classList.add('on'); mostrar(indiceAhora()); } else mostrar(0); })();
setInterval(()=>{ if(enVivo) mostrar(indiceAhora()); },60000);

/* ---------- la trampa de la luz ---------- */
const RESP = {
  no1:['La trampa','Esa luz llega antes de tu amanecer biológico y te retrasa el reloj. Empeoras el jet lag el mismo día que llegas.'],
  si:['¡Exacto!','Lentes hasta las 12:00 y luego toda la luz que puedas. Así el sol te empuja en la dirección correcta.'],
  no2:['Lo peor que puedes hacer','Una siesta larga al llegar te arruina la noche. Máximo 25 minutos con alarma y antes de las 15:00.']
};
qq('#quiz .ops button').forEach(b=>b.addEventListener('click',()=>{
  qq('#quiz .ops button').forEach(x=>x.classList.remove('bien','mal'));
  const r=b.dataset.r; b.classList.add(r==='si'?'bien':'mal');
  q('#quizRes').innerHTML=`<b>${RESP[r][0]}.</b> ${RESP[r][1]}`;
  if(r==='si') avisar('¡Bien! El búho no te engaña');
}));
const cb=q('#cieloBarra'), cielo=q('#cielo');
const P = x => `<g filter="url(#pp)">${x}</g>`;
const casaB = (x,y,w,h,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x+w/2-7} ${y+h}v-15a7 7 0 0 1 14 0v15z" fill="#2846B8"/><rect x="${x+7}" y="${y+9}" width="8" height="11" rx="4" fill="#2846B8" opacity=".85"/><rect x="${x+w-15}" y="${y+9}" width="8" height="11" rx="4" fill="#2846B8" opacity=".85"/>`;
q('#escenaLuz').innerHTML = `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
  <rect id="cieloFondo" width="400" height="300" fill="#1F2550" style="transition:fill .5s"/>
  <g id="estrellasL" style="transition:opacity .5s">${[[40,40],[90,90],[150,30],[260,60],[330,40],[370,110],[210,100]].map(([x,y])=>`<rect x="${x-3}" y="${y-3}" width="6" height="6" fill="#E6C875" transform="rotate(45 ${x} ${y})"/>`).join('')}</g>
  <g id="astro">${P('<circle r="24" fill="#EDB92E"/><circle r="17" fill="#F2D36A"/>')}</g>
  <g id="lunaL">${P('<path d="M330 40a30 30 0 1 0 24 50a25 25 0 1 1-24-50z" fill="#F3EADB"/>')}</g>
  ${P('<path d="M0 225c60-14 120-10 190-4s150 2 210-8V300H0z" fill="#D9C3A0"/>')}
  ${P('<rect x="250" y="120" width="26" height="110" fill="#EFE6D6"/><rect x="250" y="134" width="26" height="9" fill="#3F6B4E"/><path d="M247 120h32l-6-10h-20z" fill="#3F6B4E"/><rect x="259" y="96" width="8" height="14" fill="#EFE6D6"/><circle cx="263" cy="92" r="4" fill="#C9A14A"/><path d="M258 160v-10a5 5 0 0 1 10 0v10z M258 190v-10a5 5 0 0 1 10 0v10z" fill="#2846B8"/>')}
  ${P(casaB(20,180,70,52,'#F7F1E6')+casaB(96,166,64,66,'#EFE6D6')+casaB(168,186,70,46,'#F7F1E6')+casaB(290,176,80,56,'#EFE6D6'))}
  ${P('<path d="M0 255c90-12 200-8 400 0V300H0z" fill="#C9A27A"/>')}
  ${P('<path d="M352 268c3-30 2-58-4-80" stroke="#6B4A32" stroke-width="6" fill="none"/><path d="M348 190c-14-16-36-16-52-6M348 190c14-16 36-16 52-6M348 190c-8-20-22-32-40-32M348 190c8-20 22-32 40-32" stroke="#4F5A2C" stroke-width="7" fill="none" stroke-linecap="round"/>')}
</svg>`;
function pintarCielo(){
  const v=+cb.value, h=`${String(Math.floor(v/60)).padStart(2,'0')}:${String(v%60).padStart(2,'0')}`;
  q('#cieloHora').textContent=h;
  let z,msg,fondo;
  if(v<505){z='noche';fondo='#1F2550';msg='Todavía no amanece. Vas en el avión, en penumbra.';}
  else if(v<720){z='retrasa';fondo='#F2D3B8';msg='Esta luz retrasa tu reloj. Persiana abajo y lentes oscuros.';}
  else if(v<1045){z='adelanta';fondo='#CFE3F0';msg='Esta luz adelanta tu reloj. ¡Fuera lentes y a la calle!';}
  else {z='noche';fondo='#1F2550';msg='Ya se metió el sol (17:25). Se acabó la luz útil del día.';}
  cielo.dataset.z=z; q('#cieloMsg').textContent=msg;
  q('#cieloFondo').setAttribute('fill',fondo);
  const noche = z==='noche';
  q('#estrellasL').style.opacity = noche?1:0; q('#lunaL').style.opacity = noche?1:0; q('#astro').style.opacity = noche?0:1;
  const p=Math.min(1,Math.max(0,(v-505)/(1045-505)));
  q('#astro').setAttribute('transform',`translate(${30+340*p} ${236-176*Math.sin(Math.PI*p)})`);
}
cb.addEventListener('input',pintarCielo); pintarCielo();

/* ---------- 5 reglas ---------- */
qq('#reglas .ab-regla').forEach(c=>c.addEventListener('click',()=>c.classList.toggle('vuelta')));

/* ---------- maleta ---------- */
const KIT=[
 ['Lentes de sol oscuros y envolventes','La pieza más importante. Que cubran por los lados.',1],
 ['Antifaz que selle de verdad','Si puedes, con hueco para los ojos.',1],
 ['Tapones o audífonos con cancelación de ruido','',1],
 ['Melatonina de 0.5 a 1 mg','Liberación inmediata, en blíster o frasco. No suelta.',1],
 ['Botella de agua rellenable','',1],
 ['Calcetines de compresión','Puestos desde el despegue.',1],
 ['Sobres de manzanilla','Algo caliente sin cafeína para la escala.',0],
 ['Lentes ámbar o blue blockers','Para las noches del 17 y 18.',0],
 ['Snacks de proteína','Para no depender de la comida del avión.',0],
 ['Cepillo de dientes y crema','A la mano, para arreglarte antes de aterrizar.',0],
 ['Almohada de cuello inflable','No ocupa nada.',0],
 ['Suéter o pashmina','El frío te despierta más que el ruido.',0]
];
let kit=new Set(JSON.parse(localStorage.getItem('ab-kit2')||'[]'));
q('#kit').innerHTML = `<h4>Imprescindibles</h4>`+KIT.map((k,i)=>(i===6?'<h4>Convenientes</h4>':'')+`<label class="item"><input type="checkbox" data-i="${i}"><span class="caja"></span><span><b>${k[0]}</b>${k[1]?`<small>${k[1]}</small>`:''}</span></label>`).join('');
function pintarKit(){
  qq('#kit input').forEach(x=>x.checked=kit.has(+x.dataset.i));
  q('#kitCuenta').textContent=`${kit.size} de ${KIT.length}`;
  q('#kitBarra').style.width=`${kit.size/KIT.length*100}%`;
  const ok=KIT.every((k,i)=>!k[2]||kit.has(i));
  q('#kitSello').classList.toggle('ver',ok);
  return ok;
}
qq('#kit input').forEach(x=>x.addEventListener('change',()=>{
  const antes=KIT.every((k,i)=>!k[2]||kit.has(i));
  x.checked?kit.add(+x.dataset.i):kit.delete(+x.dataset.i);
  localStorage.setItem('ab-kit2',JSON.stringify([...kit]));
  if(pintarKit() && !antes) avisar('¡Lo imprescindible ya está empacado!');
}));
pintarKit();

/* ---------- medidor del café ---------- */
const taza = (f=1) => `<svg viewBox="0 0 48 48" class="taza"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 16h26v12a12 12 0 0 1-12 12h-2A12 12 0 0 1 8 28z"/><path d="M34 19h3.5a5 5 0 0 1 0 10H33"/><path d="M5 44h34"/><path d="M16 4c-2 3 2 5 0 8M23 4c-2 3 2 5 0 8"/></g><rect x="10.5" y="${19+17*(1-f)}" width="21" height="${17*f}" rx="${f<1?3:7}" fill="#A36E3C" opacity=".8"/><path d="M21 24l1.6 2.4-1.6 2.4-1.6-2.4z" fill="#C9A14A"/></svg>`;
function pintarTazas(m){
  qq('.ab-tazas .tabs button').forEach(b=>b.classList.toggle('on',b.dataset.m==m));
  if(m=='1'){ q('#tazas').innerHTML=taza(); q('#tazasTxt').innerHTML='<b>Una taza de café ≈ 95 mg de cafeína.</b> Un espresso, unos 65.'; }
  else { q('#tazas').innerHTML=taza()+taza()+taza(); q('#tazasTxt').innerHTML='<b>Un café grande de cadena llega a unos 300 mg.</b> Son tres tazas, no una. Cuéntalo así.'; }
}
qq('.ab-tazas .tabs button').forEach(b=>b.addEventListener('click',()=>pintarTazas(b.dataset.m)));
pintarTazas('1');

/* ---------- pastillero ---------- */
const NOCHES=[['17','En el vuelo 1','0.5 a 1 mg'],['18','Casablanca','0.5 a 1 mg'],['19','Casablanca','0.5 mg'],['20','Casablanca','0.5 mg'],['21','Casablanca','0.5 mg'],['22','Casablanca','0.5 mg']];
let tomadas=new Set(JSON.parse(localStorage.getItem('ab-mela')||'[]'));
q('#pastillero').innerHTML=NOCHES.map(([d,l,mg])=>`<button class="casilla" data-d="${d}"><small>${DIAS[+d]}</small><b>${d} dic</b><svg><use href="#ab-pastilla"/></svg><span>21:00 · ${mg}</span><em>${l}</em></button>`).join('');
function pintarMela(){ qq('#pastillero .casilla').forEach(c=>c.classList.toggle('tomada',tomadas.has(c.dataset.d))); }
qq('#pastillero .casilla').forEach(c=>c.addEventListener('click',()=>{
  const d=c.dataset.d; tomadas.has(d)?tomadas.delete(d):(tomadas.add(d),avisar(`Melatonina del ${d}: tomada`));
  localStorage.setItem('ab-mela',JSON.stringify([...tomadas])); pintarMela();
}));
pintarMela();

/* ---------- alarmas ---------- */
const AL=[
 ['Melatonina 1','21:00','17 dic','Tómala en el vuelo 1'],
 ['Dormir ahora','21:30','17 dic','Antifaz y tapones'],
 ['Despertar','07:30','18 dic','Desayuno y café en el vuelo 2'],
 ['PERSIANA ABAJO, LENTES','08:25','18 dic','La más importante del viaje',1],
 ['Quítate los lentes','12:00','18 dic','Empieza la carga de luz',1],
 ['Último café','13:00','18 dic','Se acabó el café por hoy'],
 ['Fin de siesta','14:30','18 dic','Solo si hiciste siesta'],
 ['Modo noche','20:00','18 dic','Luces bajas, pantallas fuera'],
 ['Melatonina 2','21:00','18 dic',''],
 ['Dormir','21:30','18 dic',''],
 ['Arriba sin snooze','07:00','19 dic','Quítale el snooze a esta'],
 ['Salir a la luz','09:30','19 dic','60 a 90 minutos afuera'],
 ['Último café','13:00','19 dic','Se acabó el café por hoy'],
 ['Melatonina 3','21:00','19 dic','Y las tres noches siguientes']
];
q('#alarmas').innerHTML=AL.map(a=>`<li class="${a[4]?'top':''}"><b class="h">${a[1]}</b><span class="d">${a[2]}</span><span class="n"><b>${a[0]}</b>${a[3]?`<small>${a[3]}</small>`:''}</span></li>`).join('');

/* ---------- misión ---------- */
q('#mision').addEventListener('click',()=>{ q('#selloFinal').classList.add('ver'); avisar('Búho, quedas avisado'); });
})();
