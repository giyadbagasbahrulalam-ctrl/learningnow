/* ===== 1) Karakter ===== */
/* karakter asli dipertahankan (topi, kacamata, ransel); mulut dihapus, rambut dan pakaian disederhanakan */
{const _o=sv,P=new DOMParser(),S=new XMLSerializer(),A=(e,k)=>e.getAttribute(k)||'';
 const HK=['M32 16q-1 4','M31.5 15a','M52 12h8','M43 16.4l-3.6','M45.2 17.5'];
 sv=function(k,n,a){
  const d=P.parseFromString(_o(k,n,a),'image/svg+xml'),r=d.documentElement;
  r.querySelectorAll('.hd').forEach(h=>[...h.children].forEach(e=>{
   const t=e.tagName,rr=A(e,'r'),dd=A(e,'d');
   const keep=(t=='circle'&&['11','2.2','1.7','.9','2.6','4.5','4.2'].includes(rr)&&!(rr=='2.6'&&A(e,'cy')!='3.2'))||(t=='ellipse'&&e.classList.contains('ey'))||(t=='path'&&HK.some(s=>dd.startsWith(s)));
   if(!keep)e.remove()}));
  r.querySelectorAll('rect,path').forEach(e=>{if(e.closest('.hd'))return;
   const t=e.tagName,x=A(e,'x'),y=A(e,'y'),dd=A(e,'d'),o=A(e,'opacity'),f=A(e,'fill');
   const bad=t=='rect'&&((x=='27.4')||(x=='28'&&(y=='31'||y=='36'))||(x=='34.4')||(x=='39.5')||(x=='34'&&y=='43')||(x=='43'&&y=='28')||(x=='36.2'&&f=='#000')||(x=='40.5'&&y=='40.6')||y=='65.6'||y=='66.8')||
    (t=='path'&&(dd.startsWith('M38.4 26.4')||dd.startsWith('M41 32l')));
   if(bad)e.remove()});

  /* kulit lebih halus + busana modern (hoodie, jogger, sneakers) */
  const SK={'#f6c9a0':'#fbd9bf','#e0a878':'#efbd92','#c68642':'#cf8f5a','#8d5524':'#94603f'},NS='http://www.w3.org/2000/svg',
   mk=(t,at)=>{const e=d.createElementNS(NS,t);for(const q in at)e.setAttribute(q,at[q]);return e};
  r.querySelectorAll('[fill]').forEach(e=>{const f=A(e,'fill');if(SK[f])e.setAttribute('fill',SK[f])});
  r.querySelectorAll('.hd').forEach(h=>{const c=[...h.children].find(e=>A(e,'r')=='11');if(!c)return;
   const sh=mk('ellipse',{cx:43,cy:26.2,rx:6,ry:2,fill:'#000',opacity:.12});h.parentNode.insertBefore(sh,h);
   const eye=h.querySelector('.ey');const ref=eye||h.lastChild;
   h.insertBefore(mk('ellipse',{cx:49.6,cy:22.4,rx:2.7,ry:1.6,fill:'#ff8fa3',opacity:.3}),ref);
   h.insertBefore(mk('ellipse',{cx:39,cy:11.5,rx:4.5,ry:2.2,fill:'#fff',opacity:.16,transform:'rotate(-25 39 11.5)'}),ref);
   h.insertBefore(mk('circle',{cx:33,cy:19,r:.9,fill:'#c2785a',opacity:.45}),ref)});
  r.querySelectorAll('rect').forEach(e=>{if(e.closest('.hd'))return;
   if(A(e,'x')=='34'&&A(e,'width')=='14'&&A(e,'height')=='22'){const g=e.parentNode,nx=e.nextSibling,col=A(e,'fill'),y=+A(e,'y');
    [mk('path',{d:`M37.5 ${y+.6}q5.500 6 11 0v3q-5.500 6-11 0z`,fill:'#000',opacity:.12}),
     mk('path',{d:`M38 ${y+1}q5 5 10 0`,stroke:'#fff','stroke-width':1.1,fill:'none',opacity:.55,'stroke-linecap':'round'}),
     mk('path',{d:`M41.200 ${y+5}v5M44.200 ${y+5}v4`,stroke:'#fff','stroke-width':.9,'stroke-linecap':'round',opacity:.85}),
     mk('path',{d:`M36.500 ${y+14}h9l1.600 6h-12.200z`,fill:'#000',opacity:.1}),
     mk('rect',{x:34,y:y+19.200,width:14,height:2.800,rx:1.4,fill:'#000',opacity:.14})].forEach(n=>g.insertBefore(n,nx))}});
  r.querySelectorAll('.wa').forEach(w=>{const c=w.querySelector('circle');if(c)w.insertBefore(mk('rect',{x:40.5,y:40.800,width:5,height:2.400,rx:1.200,fill:'#000',opacity:.15}),c)});
  r.querySelectorAll('.l1,.l2').forEach(l=>{
   l.appendChild(mk('rect',{x:38.500,y:63.800,width:5.500,height:2.400,rx:1.200,fill:'#000',opacity:.18}));
   l.appendChild(mk('rect',{x:42.600,y:58,width:1,height:6,rx:.5,fill:'#fff',opacity:.5}));
   l.appendChild(mk('rect',{x:36.500,y:72.200,width:13,height:1.600,rx:.8,fill:'#fff'}))});
  r.querySelectorAll('.u1,.u2').forEach(u=>u.insertBefore(mk('rect',{x:42.600,y:46,width:1,height:12,rx:.5,fill:'#fff',opacity:.5}),u.querySelector('.l1,.l2')));
  return S.serializeToString(r)}}

/* ===== 2) Latar baru: semua objek berdiri tepat di garis tanah (y=356) ===== */
land=function(){
 const GY=356,FC=['#ff8fb1','#ffd84a','#fff','#ffb25b','#b79cff'];
 const mt=(x,y,w,c,cap)=>{const h=GY-y,d=h*.28;
  return`<path style="fill:var(--${c})" d="M${x-w} ${GY}L${x} ${y}L${x+w} ${GY}z"/><path d="M${x} ${y}L${x+w} ${GY}H${x+w*.15}z" fill="#000" opacity=".1"/>`+
  (cap?`<path class="snw" d="M${x} ${y}L${x-w*.28} ${y+d}L${x-w*.1} ${y+d*.8}L${x} ${y+d*1.15}L${x+w*.12} ${y+d*.8}L${x+w*.28} ${y+d}z"/>`:'')};
 const pine=(x,s)=>`<g transform="translate(${x} ${GY}) scale(${s})"><rect x="-2" y="-8" width="4" height="8" style="fill:var(--trunk)"/>
  <path style="fill:var(--trc1)" d="M-16 -6L0 -30L16 -6zM-13 -22L0 -44L13 -22zM-10 -36L0 -58L10 -36z"/>
  <path class="psn" style="fill:var(--snc)" d="M0 -30L8 -18L-8 -18zM0 -44L7 -32L-7 -32zM0 -58L5.500 -46L-5.500 -46z"/></g>`;
 const cloud=(x,y,s,d,dl,kind)=>{const E='<g class="fe"><circle cx="-8" cy="-2" r="1.9" fill="#2b3350"/><circle cx="7" cy="-2" r="1.9" fill="#2b3350"/><circle cx="-7.5" cy="-2.7" r=".6" fill="#fff"/><circle cx="7.5" cy="-2.7" r=".6" fill="#fff"/></g><ellipse cx="-14" cy="3" rx="3.2" ry="1.9" fill="#ff9db3" opacity=".7"/><ellipse cx="13" cy="3" rx="3.2" ry="1.9" fill="#ff9db3" opacity=".7"/>';
  const F=kind=='r'?`<g class="fh"><path d="M-3 3q3 3.5 6 0" stroke="#2b3350" stroke-width="1.3" fill="none" stroke-linecap="round"/></g><g class="fs"><path d="M-3 5.500q3 -3.500 6 0" stroke="#2b3350" stroke-width="1.3" fill="none" stroke-linecap="round"/><path class="tear" d="M-8.500 1q-1.400 2.600 0 3.400q1.400-.8 0-3.400z" fill="#7fc4ff"/></g>`:`<path d="M-3 3q3 3.500 6 0" stroke="#2b3350" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
  return`<g class="cl" style="animation-duration:${d}s;animation-delay:-${dl}s"><g transform="translate(${x} ${y}) scale(${s})"><g class="bobc"><ellipse class="cb" rx="34" ry="13"/><circle class="cb" cx="-12" cy="-8" r="11"/><circle class="cb" cx="8" cy="-11" r="14"/><ellipse cx="0" cy="8" rx="29" ry="5" fill="#000" opacity=".06"/><ellipse cx="6" cy="-15" rx="8" ry="3" fill="#fff" opacity=".35"/>${E}${F}</g></g></g>`};
 let ry='',fl='',gs='M0 356',rp='',ff='';
 for(let i=0;i<12;i++)ry+=`<path d="M0 -40v-9" transform="rotate(${i*30})" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>`;
 for(let i=0;i<40;i++)gs+='q10 -6 20 0';
 for(let i=0;i<30;i++){const x=14+i*26,y=372+((i*7)%4)*6;if(x>140&&x<360&&y<390)continue;
  fl+=`<g class="fw"><path d="M${x} ${y}v-10" stroke="#2e8b57" stroke-width="1.6"/><circle cx="${x}" cy="${y-11}" r="3.4" fill="${FC[i%5]}"/><circle cx="${x}" cy="${y-11}" r="1.3" fill="#ffd84a"/></g>`}
 for(let i=0;i<7;i++)rp+=`<ellipse cx="${60+i*108}" cy="${372+(i%3)*9}" rx="9" ry="2.6" style="animation-delay:-${(i*.37).toFixed(2)}s"/>`;
 for(let i=0;i<10;i++)ff+=`<circle class="ffl" cx="${30+i*78}" cy="${338+(i%3)*14}" r="1.8" fill="#ffe66d" style="animation-delay:-${(i*.6).toFixed(1)}s"/>`;
 return`<svg class="sc" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <g class="cel"><g class="fcD"><circle class="sunc" r="46" opacity=".2"/><g class="ray">${ry}</g><circle class="sunc" r="30"/><circle r="30" fill="#fff" opacity=".12" cy="-6"/>
  <g class="fo fe"><circle cx="-10" cy="-4" r="3" fill="#6b4a12"/><circle cx="10" cy="-4" r="3" fill="#6b4a12"/><circle cx="-9" cy="-5.2" r="1" fill="#fff"/><circle cx="11" cy="-5.2" r="1" fill="#fff"/></g>
  <g class="fsl"><path d="M-14 -3q4 4 8 0M6 -3q4 4 8 0" stroke="#6b4a12" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>
  <ellipse cx="-18" cy="6" rx="5.500" ry="3.200" fill="#ff8f6b" opacity=".6"/><ellipse cx="18" cy="6" rx="5.500" ry="3.200" fill="#ff8f6b" opacity=".6"/>
  <path d="M-9 7q9 9 18 0" stroke="#6b4a12" stroke-width="2.400" fill="none" stroke-linecap="round"/></g>
 <g class="fcN"><circle class="sunc" r="38" opacity=".18"/><circle class="sunc" r="24"/><circle cx="-12" cy="9" r="4" fill="#000" opacity=".07"/><circle cx="12" cy="-12" r="3" fill="#000" opacity=".07"/><circle cx="14" cy="10" r="2.200" fill="#000" opacity=".07"/>
  <path d="M-11 -2q3.500 3.500 7 0M4 -2q3.500 3.500 7 0" stroke="#4d5788" stroke-width="1.900" fill="none" stroke-linecap="round"/>
  <ellipse cx="-12" cy="6" rx="4" ry="2.300" fill="#ff9db3" opacity=".55"/><ellipse cx="12" cy="6" rx="4" ry="2.300" fill="#ff9db3" opacity=".55"/><path d="M-3.500 7q3.500 3 7 0" stroke="#4d5788" stroke-width="1.700" fill="none" stroke-linecap="round"/>
  <text class="zz" x="20" y="-18" font-size="11" font-weight="700" fill="#fff">z</text><text class="zz" style="animation-delay:-1.400s" x="30" y="-28" font-size="8" font-weight="700" fill="#fff">z</text></g></g>
 <g class="dc">${cloud(60,70,1,60,5,"d")}${cloud(40,128,.7,85,40,"d")}${cloud(30,48,.55,100,70,"d")}</g>
 <g class="rc">${cloud(100,52,1.5,95,10,"r")}${cloud(380,40,1.8,110,60,"r")}${cloud(620,64,1.5,100,30,"r")}</g>
 <g transform="translate(180 150)"><g class="bal"><path d="M0 0c-14 0-18 16-8 28l4 4h8l4-4c10-12 6-28-8-28z" fill="#ff8a65"/><path d="M0 0c-5 4-6 22 0 32c6-10 5-28 0-32z" fill="#ffd166"/><rect x="-4" y="38" width="8" height="5" rx="1" fill="#8b5a2b"/><path d="M-4 33l2 5M4 33l-2 5" stroke="#8b5a2b"/></g></g>
 ${mt(90,205,175,'m1a',1)}${mt(270,150,150,'m1a',1)}${mt(450,205,160,'m1a',1)}${mt(610,140,150,'m1a',1)}${mt(770,200,140,'m1a',1)}
 <path d="M610 140v-14" stroke="#8b5a2b" stroke-width="1.5"/><path class="fl" d="M610 126l12 4-12 4z" fill="#e63946"/>
 ${mt(40,285,110,'m2a',0)}${mt(200,262,130,'m2a',0)}${mt(370,278,120,'m2a',0)}${mt(530,266,125,'m2a',0)}${mt(700,282,130,'m2a',0)}
 <rect y="${GY}" width="800" height="44" style="fill:var(--h1a)"/><rect y="${GY}" width="800" height="3" fill="#fff" opacity=".25"/>
 <path class="gsn" fill="#fff" d="${gs}V400H0z"/>
 <ellipse cx="250" cy="376" rx="105" ry="11" style="fill:var(--lk1)"/><ellipse class="ice" cx="250" cy="376" rx="105" ry="11" fill="#e8f2ff" opacity=".85"/>
 <g class="shm"><path d="M190 376h24M250 373h34M300 378h18" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/></g>
 <g class="rip">${rp}</g>
 <g class="cabin"><circle cx="578" cy="347" r="18" style="fill:var(--win);opacity:var(--wg)"/><rect x="560" y="338" width="36" height="18" style="fill:var(--cab)"/>
  <path d="M554 339L578 320L602 339z" style="fill:var(--roof)"/><path class="rsn" style="fill:var(--snc)" d="M578 320L590 331L566 331z"/>
  <rect x="588" y="322" width="5" height="10" style="fill:var(--roof)"/><rect x="563" y="343" width="8" height="6" rx="1" style="fill:var(--win)"/><rect x="580" y="344" width="8" height="12" fill="#000" opacity=".35"/>
  <circle class="smk" cx="590.500" cy="319" r="3" fill="#fff"/><circle class="smk" style="animation-delay:-1.3s" cx="590.500" cy="319" r="3" fill="#fff"/></g>
 ${[[34,1.5],[84,1.05],[128,.8],[398,.9],[452,1.2],[528,.8],[640,1.1],[694,1.55],[748,1]].map(p=>pine(p[0],p[1])).join('')}
 ${fl}<g class="ffg">${ff}</g></svg>`};
try{document.querySelector('.land').innerHTML=land();const sc=document.querySelector('#intro svg.sc');if(sc)sc.outerHTML=land()}catch(e){}
try{T.forEach(t=>t.ic=sv(['s','j','w','r'][(t.g+t.s)%4],t.g+t.s*3));renderGrid();renderPop()}catch(e){}

/* ===== 3) Mesin cuaca: hujan & salju otomatis ===== */
(function(){
 const root=document.documentElement,rnd=(a,b)=>a+Math.random()*(b-a);
 let mode='auto',cur='clear',timer,run=false;const lv={rain:0,snow:0};
 document.body.insertAdjacentHTML('beforeend','<div id="wxt"></div><canvas id="wx" aria-hidden="true"></canvas>');
 const cv=document.getElementById('wx'),g=cv.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let W=0,H=0;const rain=[],snow=[],spl=[];
 const dr=i=>({x:rnd(0,W+90),y:i?rnd(0,H):rnd(-60,0),v:rnd(13,20),l:rnd(10,18)});
 const fk=i=>({x:rnd(0,W),y:i?rnd(0,H):rnd(-20,0),v:rnd(.7,1.7),r:rnd(1.3,3.4),ph:rnd(0,6.28),sw:rnd(.3,.9)});
 function size(){const D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;g.setTransform(D,0,0,D,0,0);
  const k=reduce?.4:1,nr=Math.round(Math.min(240,W*H/8000)*k),ns=Math.round(Math.min(170,W*H/11000)*k);
  while(rain.length<nr)rain.push(dr(1));rain.length=nr;while(snow.length<ns)snow.push(fk(1));snow.length=ns}
 addEventListener('resize',size);size();
 function tick(){
  lv.rain+=((cur=='rain'?1:0)-lv.rain)*.025;lv.snow+=((cur=='snow'?1:0)-lv.snow)*.025;
  g.clearRect(0,0,W,H);
  if(lv.rain>.01){const n=Math.floor(rain.length*lv.rain);g.strokeStyle='rgba(205,225,255,.6)';g.lineWidth=1.2;g.beginPath();
   for(let i=0;i<n;i++){const p=rain[i];p.y+=p.v;p.x-=p.v*.18;
    if(p.y>H){if(Math.random()<.3&&spl.length<40)spl.push({x:p.x,y:H-rnd(2,16),t:0});Object.assign(p,dr(0))}
    g.moveTo(p.x,p.y);g.lineTo(p.x+p.l*.18,p.y-p.l)}
   g.stroke();
   for(let i=spl.length-1;i>=0;i--){const s=spl[i];s.t+=.06;if(s.t>=1){spl.splice(i,1);continue}
    g.strokeStyle='rgba(205,225,255,'+(.5*(1-s.t)).toFixed(2)+')';g.beginPath();g.ellipse(s.x,s.y,2+s.t*7,1+s.t*2,0,0,6.283);g.stroke()}}
  if(lv.snow>.01){const n=Math.floor(snow.length*lv.snow);g.fillStyle='rgba(255,255,255,.94)';g.strokeStyle='rgba(140,168,205,.4)';g.lineWidth=.7;g.beginPath();
   for(let i=0;i<n;i++){const p=snow[i];p.y+=p.v;p.ph+=.02;p.x+=Math.sin(p.ph)*p.sw;
    if(p.y>H+4){Object.assign(p,fk(0));p.x=rnd(0,W)}
    g.moveTo(p.x+p.r,p.y);g.arc(p.x,p.y,p.r,0,6.283)}
   g.fill();g.stroke()}
  if(cur=='clear'&&lv.rain<.01&&lv.snow<.01){g.clearRect(0,0,W,H);run=false;return}
  requestAnimationFrame(tick)}
 function set(w){cur=w;root.dataset.weather=w;if(!run){run=true;requestAnimationFrame(tick)}}
 function auto(){clearTimeout(timer);if(mode!='auto')return;
  if(cur=='clear'){set(Math.random()<.5?'rain':'snow');timer=setTimeout(auto,rnd(22,32)*1e3)}
  else{set('clear');timer=setTimeout(auto,rnd(10,16)*1e3)}}
 const IC={auto:'<path d="M7 18h10a4 4 0 000-8 6 6 0 00-11.5 1.5A3.3 3.3 0 007 18z"/>',
  clear:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>',
  rain:'<path d="M7 15h10a4 4 0 000-8 6 6 0 00-11.5 1.5A3.3 3.3 0 007 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>',
  snow:'<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>'},
  LB={auto:'Auto',clear:'Cerah',rain:'Hujan',snow:'Salju'};
 function ui(){const b=document.getElementById('wxb');if(!b)return;
  b.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+IC[mode]+'</svg><span id="wxl">'+LB[mode]+'</span>';
  b.title='Cuaca: '+LB[mode]+' (klik untuk ganti)';b.setAttribute('aria-label',b.title)}
 window.wxCycle=function(){clearTimeout(timer);mode={auto:'clear',clear:'rain',rain:'snow',snow:'auto'}[mode];
  if(mode=='auto')auto();else set(mode);ui()};
 const mu=document.getElementById('mu');
 if(mu)mu.insertAdjacentHTML('beforebegin','<button class="btn sc" id="wxb" onclick="wxCycle()"></button>');
 ui();timer=setTimeout(auto,5000);
})();
