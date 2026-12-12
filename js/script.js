/* hauteur du header, utilisée par le CSS pour décaler les ancres */
const hdr=document.querySelector('header'),setH=()=>document.documentElement.style.setProperty('--hh',hdr.offsetHeight+'px');setH();addEventListener('resize',setH);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let mx=0,my=0,t=false;
function frame(){t=false;const sy=scrollY,vh=innerHeight;
 $$('.stk').forEach(e=>{const d=+e.dataset.d,r=+e.dataset.r;e.style.transform=`translate3d(${mx*d*40}px,${my*d*40-sy*d*.25}px,0) rotate(${r+sy*d*.06}deg)`});
 $('#pw').style.transform=`translateY(${Math.min(sy,900)*.18}px)`;
 $$('.word').forEach(w=>{const r=w.getBoundingClientRect(),p=(r.top+r.height/2-vh/2)/vh;w.style.transform=`translateX(${p*w.dataset.dir*-14}vw)`;$$('.m',w).forEach(m=>m.style.rotate=p*60*w.dataset.dir+'deg')});
 const c=$$('.collection');c.forEach((d,i)=>{const n=c[i+1];if(!n)return;const p=Math.min(1,Math.max(0,(vh-n.getBoundingClientRect().top)/(vh-130)));d.style.transform=`scale(${1-.05*p})`});
 /* carrousels : le défilement horizontal suit le scroll vertical de la page */
 $$('.car').forEach(car=>{const tr=$('.track',car),max=tr.scrollWidth-tr.clientWidth;if(max<=0)return;const r=car.getBoundingClientRect(),q=Math.min(1,Math.max(0,(vh*.9-r.top)/(vh*.65+r.height)));tr.scrollLeft=max*(car.dataset.dir==='rev'?1-q:q)});
 const s=$('#sun').getBoundingClientRect();$('#sunm').style.rotate=(-(s.top+s.height/2-vh/2)/vh*140)+'deg'}
const go=()=>{if(!t&&!rm){t=true;requestAnimationFrame(frame)}};
addEventListener('scroll',go,{passive:true});addEventListener('resize',go);
addEventListener('mousemove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;go()});go();
/* apparitions au scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.25});
$$('.rv,#sun').forEach(e=>io.observe(e));
const sun=$('#sun'),replay=()=>{sun.classList.remove('in');void sun.offsetWidth;sun.classList.add('in')};
sun.onclick=replay;sun.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();replay()}};
/* glyphes : grille 6 x 4 découpée dans l’image */
const gg=$('#gg');for(let r=0;r<4;r++)for(let c=0;c<6;c++){const s=document.createElement('span');s.className='m gc';s.style.cssText=`--c:${c};--r:${r}`;gg.append(s)}
/* musique : pour ajouter une chanson, ajoute une ligne dans TRACKS (title, sub, src, date, lab, vspin).
   src = fichier audio, à déposer dans assets/audios/ (mp3). lab = couleur de l’étiquette du vinyle. vspin = vitesse de rotation (en s).
   date = date de sortie (AAAA-MM-JJ) : la chanson la plus récente s’affiche en premier, et c’est elle qui est chargée dans le lecteur. */
const TRACKS=[
// Ligne 1
 {title:'Sable du Soir',sub:'Instrumentale',src:'assets/audios/Sable du Soir.wav',date:'2026-04-05',lab:'#E86A6A',vspin:'8s'},
 {title:'Disco Blues',sub:'Instrumentale',src:'assets/audios/Disco Blues.wav',date:'2026-05-20',lab:'#B77FF0',vspin:'6s'},
 {title:'Azur Carmin',sub:'Instrumentale',src:'assets/audios/Azur Carmin.wav',date:'2026-06-01',lab:'#F4D8CD',vspin:'7s'},
 {title:'Fièvre Minuit',sub:'Instrumentale',src:'assets/audios/Fièvre Minuit.wav',date:'2026-09-10',lab:'#7FD8C8',vspin:'10s'},
 {title:'Choux Acidulé',sub:'Instrumentale',src:'assets/audios/Choux Acide.wav',date:'2026-10-15',lab:'#E8B24A',vspin:'9s'},
 // {title:'Titre suivant',sub:'Sous-titre',src:'assets/audios/nom.mp3',date:'2027-01-15',lab:'#F4D8CD',vspin:'7s'},
//  Ligne 2
 // {title:'Choux Acide',sub:'Instrumentale',src:'assets/audios/Choux Acide.wav',date:'2026-10-15',lab:'#E8B24A',vspin:'9s',row:2},
];
/* tri : la plus récente d’abord (les titres sans date passent en dernier) */
TRACKS.sort((a,b)=>(b.date||'').localeCompare(a.date||''));
const au=new Audio();au.preload='none';const mu=$('#mu'),sec=$('#musique');let ti=0;
const fmt=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
const eq=$('#eq');for(let i=0;i<32;i++){const b=document.createElement('i');b.style.cssText=`--d:${(Math.random()*-1).toFixed(2)}s;--s:${(.7+Math.random()*.9).toFixed(2)}s`;eq.append(b)}
$('#pl').innerHTML=TRACKS.map((k,i)=>`<li><button data-i="${i}"><span>${k.title}</span><small>${k.sub}</small></button></li>`).join('');
/* cartes titres du carrousel */
const tcard=(k,i)=>`<button class="tcard rv" data-i="${i}" style="--lab:${k.lab};--d:${i*.4}s" aria-label="Écouter ${k.title}"><span class="top"><span class="mini" aria-hidden="true"><i></i></span><span><b>${k.title}</b><br><small>${k.sub}</small></span></span><small style="opacity:.6">Écouter →</small></button>`;
/* ligne 1 : titres sans "row" (ou row:1) ; ligne 2, qui défile dans l’autre sens : titres avec row:2. Une ligne vide est masquée. */
[['#trktrack','#trk-car',1],['#trktrack2','#trk-car2',2]].forEach(([t,c,n])=>{const el=$(t);if(!el)return;const own=TRACKS.map((k,i)=>[k,i]).filter(([k])=>((k.row===2&&$('#trktrack2'))?2:1)===n);el.innerHTML=own.map(([k,i])=>tcard(k,i)).join('');$(c).hidden=!own.length});
document.addEventListener('click',e=>{const b=e.target.closest('.tcard');if(b)load(+b.dataset.i,true)});
$$('.tcard.rv').forEach(e=>io.observe(e));
function load(i,play){ti=(i+TRACKS.length)%TRACKS.length;const k=TRACKS[ti];$('#ptitle').textContent=k.title;$('#psub').textContent=k.sub;
 /* le vinyle change avec chaque titre : couleur d’étiquette + vitesse de rotation */
 const disc=$('.discw',mu);disc.classList.remove('swap');void disc.offsetWidth;disc.classList.add('swap');
 mu.style.setProperty('--lab',k.lab||'');mu.style.setProperty('--vspin',k.vspin||'7s');
 if(k.src){au.src=k.src}else{au.removeAttribute('src');au.load()}
 $$('#pl button').forEach((b,j)=>b.setAttribute('aria-current',j===ti));
 $$('.tcard').forEach(b=>b.setAttribute('aria-current',+b.dataset.i===ti));
 $('#pmsg').textContent=k.src?'':'Le fichier audio de ce titre sera ajouté bientôt.';
 $('#seek').value=0;$('#cur').textContent='0:00';$('#dur').textContent='0:00';if(play&&k.src)au.play().catch(()=>{})}
$('#pp').onclick=()=>{if(!TRACKS[ti].src){$('#pmsg').textContent='Le fichier audio de ce titre sera ajouté bientôt.';return}au.paused?au.play():au.pause()};
$('#prev').onclick=()=>load(ti-1,!au.paused);$('#next').onclick=()=>load(ti+1,!au.paused);
$('#pl').onclick=e=>{const b=e.target.closest('button');if(b)load(+b.dataset.i,true)};
const state=on=>{mu.classList.toggle('playing',on);sec.classList.toggle('playing',on)};
au.onerror=()=>{if(au.getAttribute('src'))$('#pmsg').textContent='Fichier audio introuvable : '+TRACKS[ti].src};
au.onplay=()=>state(true);au.onpause=()=>state(false);au.onended=()=>{state(false);if(TRACKS.length>1)load(ti+1,true)};
au.onloadedmetadata=()=>$('#dur').textContent=fmt(au.duration);
au.ontimeupdate=()=>{$('#cur').textContent=fmt(au.currentTime);if(au.duration)$('#seek').value=au.currentTime/au.duration*1000};
$('#seek').oninput=e=>{if(au.duration)au.currentTime=e.target.value/1000*au.duration};
$('#vol').oninput=e=>au.volume=e.target.value/100;au.volume=.8;
load(0,false);
/* effet de vague sur les titres : chaque lettre monte puis retombe, l’une après l’autre.
   Se déclenche quand le titre apparaît à l’écran, et au survol (pour les titres des cards : au survol de la card). */
if(!rm)$$('.sec-h,.collection h3').forEach(h=>{
 const txt=h.textContent;h.setAttribute('aria-label',txt);h.textContent='';let n=0;
 txt.split(' ').forEach((w,k,a)=>{const wd=document.createElement('span');wd.className='wvl';wd.setAttribute('aria-hidden','true');
  [...w].forEach(ch=>{const s=document.createElement('span');s.className='wvc';s.style.setProperty('--i',n++);s.textContent=ch;wd.append(s)});
  h.append(wd);if(k<a.length-1)h.append(' ')});
 const play=()=>{h.classList.remove('wave-on');void h.offsetWidth;h.classList.add('wave-on')};
 (h.closest('.collection')||h).addEventListener('mouseenter',play);
 if(h.classList.contains('sec-h'))new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){play();o.disconnect()}},{threshold:.8}).observe(h)});
au.onerror=()=>{if(au.getAttribute('src'))$('#pmsg').textContent='Fichier audio introuvable : '+TRACKS[ti].src};
au.onplay=()=>state(true);au.onpause=()=>state(false);au.onended=()=>{state(false);if(TRACKS.length>1)load(ti+1,true)};
au.onloadedmetadata=()=>$('#dur').textContent=fmt(au.duration);
au.ontimeupdate=()=>{$('#cur').textContent=fmt(au.currentTime);if(au.duration)$('#seek').value=au.currentTime/au.duration*1000};
$('#seek').oninput=e=>{if(au.duration)au.currentTime=e.target.value/1000*au.duration};
$('#vol').oninput=e=>au.volume=e.target.value/100;au.volume=.8;
load(0,false);
/* barres de fréquence réactives à la musique (Web Audio) : uniquement via http(s) ; en double-clic (file://) l’animation CSS reste en place */
const bars=[...eq.children];let ac,an,fd,raf;
function initViz(){if(ac||rm||!/^https?:$/.test(location.protocol))return;
 try{ac=new(window.AudioContext||window.webkitAudioContext)();const src=ac.createMediaElementSource(au);an=ac.createAnalyser();an.fftSize=256;an.smoothingTimeConstant=.78;src.connect(an);an.connect(ac.destination);fd=new Uint8Array(an.frequencyBinCount);eq.classList.add('live')}catch(e){ac=null}}
function viz(){if(!ac||au.paused)return;
 an.getByteFrequencyData(fd);
 bars.forEach((b,i)=>{const a=Math.round(Math.pow(110,i/bars.length)),z=Math.max(a+1,Math.round(Math.pow(110,(i+1)/bars.length)));let m=0;for(let k=a;k<z;k++)m=Math.max(m,fd[k]);b.style.scale='1 '+Math.min(1,Math.max(.06,Math.pow(m/255,1.4)*(1+i/bars.length*.9)))});
 raf=requestAnimationFrame(viz)}
au.addEventListener('play',()=>{initViz();if(ac){ac.resume();cancelAnimationFrame(raf);viz()}});
['pause','ended'].forEach(ev=>au.addEventListener(ev,()=>{cancelAnimationFrame(raf);bars.forEach(b=>b.style.scale='')}));
if($('#news'))$('#news').onsubmit=e=>{e.preventDefault();$('#nmsg').textContent='Merci, vous êtes sur la liste.';e.target.reset()};
/* BOUTIQUE ET MUR D’AIGA (désactivés) : scripts du mur de polaroïds et du panier
// mur de polaroïds
const wall=$('#wall'),pols=$$('.pol');let seen=false;
function layout(){const W=wall.clientWidth,cols=W<700?2:4,rows=Math.ceil(pols.length/cols),cw=W/cols,pw=cw*.84;
 wall.style.height=rows*cw*1.12+'px';
 const cells=[...pols.keys()].sort(()=>Math.random()-.5);
 pols.forEach((p,i)=>{p.style.width=pw+'px';const c=cells[i],x=(c%cols)*cw+(cw-pw)/2+(Math.random()-.5)*cw*.12,y=Math.floor(c/cols)*cw*1.12+(Math.random()-.5)*cw*.1;
  p.style.transitionDelay=seen?'0s':i*80+'ms';p.style.zIndex=Math.floor(Math.random()*9);
  p.style.transform=`translate(${x}px,${y}px) rotate(${(Math.random()-.5)*22}deg)`})}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){wall.classList.add('in');layout();seen=true;o.disconnect()}},{threshold:.25}).observe(wall);
$('#shuf').onclick=()=>{if(seen)layout()};
// panier
const cart={};
function draw(){const ids=Object.keys(cart);let tot=0,n=0;
 $('#lines').innerHTML=ids.length?ids.map(id=>{const l=cart[id];tot+=l.price*l.qty;n+=l.qty;return `<li><span>${l.name}<br><small>${eur(l.price)}</small></span><span class="q"><button data-a="-" data-id="${id}" aria-label="Retirer un">−</button><span>${l.qty}</span><button data-a="+" data-id="${id}" aria-label="Ajouter un">+</button></span></li>`}).join(''):'<li>Ton panier est vide.</li>';
 $('#tot').textContent=eur(tot);const c=$('#count');c.textContent=n;c.classList.remove('bump');void c.offsetWidth;if(n)c.classList.add('bump');$('#msg').textContent=''}
$$('.add').forEach(b=>b.onclick=()=>{const e=b.closest('[data-id]'),id=e.dataset.id;cart[id]=cart[id]||{name:e.dataset.name,price:+e.dataset.price,qty:0};cart[id].qty++;draw();b.textContent='Ajouté';setTimeout(()=>b.textContent=b.closest('.drop')?'Ajouter au panier':'Ajouter',1200)});
$('#lines').onclick=e=>{const b=e.target.closest('button');if(!b)return;const l=cart[b.dataset.id];l.qty+=b.dataset.a==='+'?1:-1;if(l.qty<1)delete cart[b.dataset.id];draw()};
const tog=o=>{document.body.classList.toggle('open',o);$('#cart').setAttribute('aria-hidden',!o);if(o)$('#x').focus()};
$('#open').onclick=()=>tog(true);$('#x').onclick=$('#ov').onclick=()=>tog(false);
addEventListener('keydown',e=>{if(e.key==='Escape')tog(false)});
$('#pay').onclick=()=>{$('#msg').textContent=Object.keys(cart).length?'Le paiement sera activé à l’ouverture de la boutique.':'Ajoute d’abord un article.'};
$('#news').onsubmit=e=>{e.preventDefault();$('#nmsg').textContent='Merci, vous êtes sur la liste.';e.target.reset()};

*/