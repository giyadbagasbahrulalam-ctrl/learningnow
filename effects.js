(function(){
const KS='cat|rabbit|unicorn|dragon|fox|frog|owl|duck|dog|lion|koala|elephant|turtle',RE=new RegExp('\\b(?:an|k)-('+KS+')\\b');
const AKL=KS.split('|');
function key(el){let t=el.getAttribute&&el.getAttribute('class')||'',m=t.match(RE);if(m)return m[1];const q=el.querySelector&&el.querySelector('[class*="an-"],[class*="k-"]');if(q){m=(q.getAttribute('class')||'').match(RE);if(m)return m[1]}return null}
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('.an,.tile,.it,.hz button');if(!el)return;const k=key(el);if(k){try{SFX.animal(k)}catch(x){}const a=el.matches('.an')?el:el.querySelector('.an');if(a){a.classList.add('go');setTimeout(()=>a.classList.remove('go'),1300)}}});
document.addEventListener('mouseover',e=>{const a=e.target.closest&&e.target.closest('.an');if(a&&!a.contains(e.relatedTarget)){const m=(a.getAttribute('class')||'').match(RE);if(m)try{SFX.animal(m[1])}catch(x){}}});
const ch=document.getElementById('ch');if(ch)new MutationObserver(()=>{const a=ch.querySelector('svg.an');if(a){const m=(a.getAttribute('class')||'').match(RE);if(m)try{SFX.animal(m[1])}catch(x){}}}).observe(ch,{childList:true});
try{const t=document.getElementById('ttl');if(t&&window.animalSvg){const row=AKL.map((k,i)=>`<button style="--i:${i}" title="${k}" aria-label="${k}">${animalSvg(i,(i*2)%7,'width="58" height="58"',false)}</button>`).join('');
t.insertAdjacentHTML('beforebegin',`<div class="hb"><span class="st" style="left:8%;top:18%">✦</span><span class="st" style="right:10%;top:26%;animation-delay:-1s">✦</span><span class="st" style="left:22%;bottom:30%;animation-delay:-2s">✧</span><h2>Halo, Teman Belajar!</h2><p>Sentuh hewan lucu ini dan dengarkan suaranya</p><div class="hz">${row}</div></div>`)}}catch(e){}
})();
