(function(){
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let V={};
const sfx=n=>{try{SFX[n]&&SFX[n]()}catch(e){}};
window.vsSetup=function(){
 let n1='',n2='';try{n1=localStorage.getItem('vsn1')||'';n2=localStorage.getItem('vsn2')||''}catch(e){}
 mod(`<div class="vs"><h3>⚔️ Mode Versus</h3><p class="fb">Isi nama kedua pemain dulu, lalu bergantian menjawab soal yang sama. Pemenang langsung diumumkan!</p>
 <input id="vn1" maxlength="14" placeholder="👤 Nama Pemain 1" autocomplete="off" value="${esc(n1)}"><input id="vn2" maxlength="14" placeholder="👤 Nama Pemain 2" autocomplete="off" value="${esc(n2)}">
 <select id="vt">${T.map((t,i)=>`<option value="${i}">${esc(t.name)}</option>`).join('')}</select>
 <select id="vl">${Array.from({length:10},(_,i)=>`<option value="${i+1}">Level ${i+1}</option>`).join('')}</select>
 <div id="ve" class="vse"></div><button class="btn p" onclick="vsGo()">Mulai Versus! ⚔️</button><button class="btn" onclick="closeMod()">Tutup</button></div>`)};
window.vsGo=function(re){
 if(re!==true){const a=$('#vn1').value.trim(),b=$('#vn2').value.trim(),e=$('#ve');
  if(!a||!b){e.textContent='Nama kedua pemain wajib diisi dulu ya.';return}
  if(a.toLowerCase()==b.toLowerCase()){e.textContent='Nama kedua pemain harus berbeda.';return}
  try{localStorage.setItem('vsn1',a);localStorage.setItem('vsn2',b)}catch(x){}
  V={n:[a,b],t:+$('#vt').value,L:+$('#vl').value}}
 V.qs=gen(T[V.t],V.L);V.i=0;V.p=0;V.sc=[0,0];V.tm=[0,0];sfx('ready');vsQ()};
function board(){return`<div class="vsb">${[0,1].map(k=>`<div class="${V.p==k&&V.i<10?'on':''}">${k?'🟣':'🔵'} ${esc(V.n[k])}<b>${V.sc[k]}</b></div>`).join('')}</div>`}
function vsQ(){const q=V.qs[V.i];V.t0=Date.now();
 mod(`<div class="vs"><p class="fb">${esc(T[V.t].name)} · Level ${V.L} · Soal ${V.i+1}/10</p>${board()}
 <h3 style="text-align:center">🎯 Giliran ${esc(V.n[V.p])}!</h3><div class="qs"><div class="t"><span>${ar(q.q)}</span></div><div class="os">${q.o.map((o,j)=>`<button class="o" id="vo${j}" onclick="vsA(${j})">${'ABCD'[j]}. ${ar(o)}</button>`).join('')}</div></div><div id="vf" class="fb" style="text-align:center;min-height:1.4em"></div></div>`)}
window.vsA=function(j){const q=V.qs[V.i];if(V.lock)return;V.lock=1;V.tm[V.p]+=Date.now()-V.t0;
 const ok=q.o[j]==q.a;q.o.forEach((o,k)=>{const b=$('#vo'+k);b.disabled=true;if(o==q.a)b.classList.add('ok');else if(k==j)b.classList.add('no')});
 if(ok){V.sc[V.p]++;sfx('ok')}else sfx('no');
 $('#vf').innerHTML=ok?`✅ Benar! +1 untuk ${esc(V.n[V.p])}`:`❌ Salah. Jawaban: ${ar(q.a)}`;
 setTimeout(()=>{V.lock=0;V.p^=1;if(!V.p)V.i++;V.i>=10?vsEnd():vsQ()},1100)};
function vsEnd(){const[a,b]=V.sc,[ta,tb]=V.tm;let w=a>b?0:b>a?1:ta<tb?0:tb<ta?1:-1;const tie=a==b;
 sfx('win');setTimeout(()=>{try{SFX.animal(['lion','elephant','unicorn','dog'][Math.floor(Math.random()*4)])}catch(e){}},500);
 for(let i=0;i<28;i++){const c=document.createElement('span');c.className='vsc';c.textContent=['🎉','⭐','🏆','✨','🎊'][i%5];c.style.left=Math.random()*100+'vw';c.style.animationDelay=Math.random()*1.2+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),4500)}
 const sec=t=>(t/1000).toFixed(1)+' dtk';
 const head=w<0?`<div class="vsw"><div class="big">🤝</div><h2>Seri total!</h2><p>Skor dan waktu sama persis.</p></div>`:`<div class="vsw"><div class="big">🏆</div><h2>👑 ${esc(V.n[w])} MENANG!</h2><p>${tie?`Skor sama ${a}-${b}, tapi ${esc(V.n[w])} lebih cepat menjawab.`:`Menang dengan skor ${V.sc[w]} lawan ${V.sc[w^1]}.`}</p></div>`;
 mod(`<div class="vs">${head}<div style="margin:10px 0">${[0,1].map(k=>`<div>${k?'🟣':'🔵'} <b>${esc(V.n[k])}</b> — ${V.sc[k]}/10 benar · ${sec(V.tm[k])}</div><div class="vsbar"><i style="width:0" data-w="${V.sc[k]*10}%"></i></div>`).join('')}</div>
 <button class="btn p" onclick="vsGo(true)">🔁 Main lagi (soal baru)</button><button class="btn" onclick="vsSetup()">⚙️ Ubah pengaturan</button><button class="btn" onclick="closeMod()">Tutup</button></div>`);
 setTimeout(()=>document.querySelectorAll('.vsbar i').forEach(i=>i.style.width=i.dataset.w),80)}
const fab=document.createElement('button');fab.className='vsfab';fab.textContent='⚔️ Versus';fab.onclick=vsSetup;document.body.appendChild(fab);
const hb=document.querySelector('.hb');if(hb){const b=document.createElement('button');b.className='btn p';b.style.margin='12px 0 2px';b.textContent='⚔️ Tantang Teman: Mode Versus';b.onclick=vsSetup;hb.appendChild(b)}
})();
