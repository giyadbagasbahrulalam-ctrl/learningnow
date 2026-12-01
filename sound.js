/* ===== Efek suara baru: lonceng, pop lembut, whoosh, fanfare ===== */
(function(){
let MG=null,NB=null;
function A(){if(mute)return null;try{
 ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume();
 if(!MG){MG=ac.createGain();MG.gain.value=.85;const cp=ac.createDynamicsCompressor(),dl=ac.createDelay(.6),fb=ac.createGain(),wt=ac.createGain(),lp=ac.createBiquadFilter();
  dl.delayTime.value=.16;fb.gain.value=.3;wt.gain.value=.24;lp.type='lowpass';lp.frequency.value=3000;
  MG.connect(cp);MG.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(wt);wt.connect(cp);cp.connect(ac.destination)}
 return ac}catch(e){return null}}
function note(f,w=0,d=.5,v=.2,type='sine',o={}){const c=A();if(!c)return;try{const t=c.currentTime+w+.005,os=c.createOscillator(),g=c.createGain();os.type=type;
 os.frequency.setValueAtTime(o.f0||f,t);if(o.f0)os.frequency.exponentialRampToValueAtTime(f,t+(o.sl||.08));
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(o.at||.008));g.gain.exponentialRampToValueAtTime(.0001,t+d);
 let n=os;if(o.lp){const b=c.createBiquadFilter();b.type='lowpass';b.frequency.value=o.lp;os.connect(b);n=b}
 n.connect(g);g.connect(MG);os.start(t);os.stop(t+d+.05)}catch(e){}}
function noise(w,d,v,f0,f1,q=1.2,type='bandpass'){const c=A();if(!c)return;try{
 if(!NB){NB=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=NB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
 const t=c.currentTime+w+.005,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=NB;s.loop=true;b.type=type;b.Q.value=q;
 b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+d);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+d*.35);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 s.connect(b);b.connect(g);g.connect(MG);s.start(t);s.stop(t+d+.05)}catch(e){}}
const bell=(f,w=0,d=.9,v=.16)=>{note(f,w,d,v);note(f*2,w,d*.55,v*.32);note(f*3.01,w,d*.28,v*.1);note(f*.5,w,d*.4,v*.25,'triangle',{lp:1200})};
const boom=(w=0,v=.5)=>{note(45,w,.7,v,'sine',{f0:140,sl:.25});noise(w,.5,v*.4,900,60,.8,'lowpass')};
const tick=(w,f=1900,v=.1)=>note(f,w,.04,v,'square',{f0:f*1.3,sl:.02,lp:4000});
const PEN=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5,1568,1760];
SFX.tap=()=>{note(720,0,.07,.11,'sine',{f0:1150,sl:.035});noise(0,.025,.03,3500,3500,1,'highpass')};
SFX.ok=()=>{[1046.5,1318.5,1568].forEach((f,i)=>bell(f,i*.07,.8,.13));noise(.18,.4,.04,5000,9000,2,'highpass')};
SFX.no=()=>{note(300,0,.3,.2,'triangle',{f0:420,sl:.14,lp:900});note(220,.15,.4,.2,'triangle',{f0:300,sl:.18,lp:800});try{navigator.vibrate&&navigator.vibrate(50)}catch(e){}};
SFX.win=()=>{[523.25,659.25,783.99,1046.5].forEach((f,i)=>{bell(f,i*.12,.9,.15);note(f/2,i*.12,.5,.12,'triangle',{lp:1500})});
 [1046.5,1318.5,1568,2093].forEach(f=>bell(f,.56,1.6,.13));noise(.5,.9,.06,2500,9000,1.5,'highpass');boom(.55,.28)};
SFX.ready=()=>{bell(880,0,.7,.12);bell(1318.5,.09,.9,.13);noise(0,.18,.04,4000,8000,2,'highpass')};
SFX.lv=L=>{noise(0,.55,.11,260,2600,1.4);
 if(L<=4){[0,1,2].forEach(i=>bell(PEN[Math.min(9,L-1+i*2)],.12+i*.14,.7,.1))}
 else if(L<=7){for(let i=0;i<7;i++)tick(.1+i*.09,1700+L*60);note(PEN[L-1]/2,.1,1.3,.1,'sine',{f0:PEN[L-1]/2*1.04,sl:1.2,lp:900})}
 else if(L<=9){note(98,0,1.9,.16,'sawtooth',{lp:420});note(104,0,1.9,.12,'sawtooth',{lp:420});boom(.15,.35);boom(.45,.3);noise(.3,1.4,.1,200,4200,2.5);for(let i=0;i<9;i++)tick(.4+i*.1,1200+i*220,.08)}
 else{noise(0,1.2,.14,180,6000,2.5);for(let i=0;i<8;i++)tick(.1+i*.07,900+i*300,.08);boom(1.05,.55);[1046.5,1568,2093,3136].forEach((f,i)=>bell(f,1.1+i*.05,1.5,.11))}};

/* ===== Suara khas tiap hewan ===== */
let _la=0;
const P=(f,w=0,d=.5,v=.07)=>note(f,w,d,v,'sine',{lp:2400,at:.02});
const G=(f0,f,w=0,d=.5,v=.08,lp=1800)=>note(f,w,d,v,'sine',{f0,sl:d*.55,lp,at:.025});
const AS={
cat(){G(700,1050,0,.3,.07);G(1050,720,.26,.38,.06)},
rabbit(){P(1319,0,.12,.05);P(1319,.14,.16,.045)},
unicorn(){[784,1175,1568].forEach((f,i)=>P(f,i*.14,.9,.05))},
dragon(){G(150,95,0,.9,.1,420)},
fox(){G(880,1175,0,.16,.06);P(1319,.2,.3,.05)},
frog(){G(330,220,0,.14,.09,700);G(330,220,.2,.18,.08,700)},
owl(){G(420,392,0,.5,.08,700);G(370,330,.6,.7,.08,700)},
duck(){note(520,0,.13,.06,'triangle',{f0:700,sl:.08,lp:1000});note(440,.19,.16,.05,'triangle',{f0:600,sl:.09,lp:1000})},
dog(){G(330,220,0,.16,.1,800);G(300,200,.24,.2,.09,800)},
lion(){G(160,95,0,1.1,.11,420)},
koala(){G(240,200,0,.9,.07,500)},
elephant(){G(330,523,0,.7,.07,1500)},
turtle(){P(440,0,.5,.07);P(330,.28,.7,.05)}
};
/* efek suara antarmuka: minimalis & lembut */
SFX.tap=()=>P(1318,0,.09,.035);
SFX.ok=()=>{P(784,0,.3,.06);P(1175,.1,.5,.06)};
SFX.no=()=>{G(330,262,0,.3,.06,900);G(262,220,.14,.4,.05,900)};
SFX.win=()=>{[523,659,784,1047].forEach((f,i)=>P(f,i*.12,.9,.06))};
SFX.ready=()=>P(659,0,.4,.05);
SFX.lv=()=>{P(523,0,.5,.06);P(784,.12,.8,.06)};
SFX.animal=k=>{const n=Date.now();if(n-_la<380)return;_la=n;try{(AS[k]||AS.cat)()}catch(e){}};
})();
