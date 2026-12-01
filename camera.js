/* Kamera Soal (tanpa AI): kamera langsung, kamera bawaan HP, galeri, dan penjawab lokal */
function cam(){
 mod(`<h3>📷 Kamera Soal</h3><p class="fb">Foto soal sebagai acuan, lalu ketik soalnya di kolom bawah. Jawaban otomatis tersedia untuk hitungan dan kosakata.</p>
 <video id="v" autoplay playsinline muted style="width:100%;border-radius:14px;background:#000"></video><canvas id="c" hidden></canvas>
 <button class="btn p" onclick="snap()">📸 Ambil foto</button>
 <label class="btn camb">📱 Buka kamera bawaan HP<input type="file" accept="image/*" capture="environment" hidden onchange="askImg(this.files[0]);this.value=''"></label>
 <label class="btn camb">🖼️ Pilih dari galeri<input type="file" accept="image/*" hidden onchange="askImg(this.files[0]);this.value=''"></label>
 <img id="pv" alt="Foto soal" hidden>
 <input id="ti" placeholder="Ketik soal, mis. 12 × 4 + 3 atau kata bahasa Inggris"><button class="btn" onclick="solve()">Jawab soal yang diketik</button>
 <div id="rs" class="camrs"></div><button class="btn" onclick="closeMod()">Tutup</button>`);
 startCam()}
async function startCam(){
 const r=$('#rs');
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){r.textContent='Browser tidak mendukung kamera langsung. Pakai tombol “Buka kamera bawaan HP” atau galeri.';return}
 r.textContent='Meminta izin kamera… tekan “Izinkan” pada jendela yang muncul.';
 let err;
 for(const c of [{video:{facingMode:{ideal:'environment'},width:{ideal:1280}}},{video:true}]){
  try{if(stream)stream.getTracks().forEach(t=>t.stop());stream=await navigator.mediaDevices.getUserMedia(c);const v=$('#v');if(!v){stream.getTracks().forEach(t=>t.stop());stream=null;return}v.srcObject=stream;try{await v.play()}catch(x){}r.textContent='Kamera aktif. Arahkan ke soal lalu tekan Ambil foto.';return}catch(e){err=e}}
 const n=err&&err.name;
 r.textContent=n=='NotAllowedError'||n=='SecurityError'?'Izin kamera ditolak atau diblokir. Klik ikon gembok di address bar, pilih Izinkan untuk Kamera, lalu buka ulang. Kamera juga hanya jalan di alamat https. Atau pakai kamera bawaan HP / galeri.':n=='NotFoundError'?'Kamera tidak ditemukan di perangkat ini. Pakai galeri atau ketik soalnya.':n=='NotReadableError'?'Kamera sedang dipakai aplikasi lain. Tutup aplikasi itu lalu coba lagi.':'Kamera tidak dapat dibuka. Pakai kamera bawaan HP, galeri, atau ketik soalnya.'}
function showPhoto(b){const r=$('#rs'),p=$('#pv');if(!b||!r)return;try{p.src=URL.createObjectURL(b);p.hidden=false}catch(e){}r.textContent='Foto tersimpan sebagai acuan. Ketik soalnya di kolom bawah lalu tekan “Jawab”.'}
function askImg(b){showPhoto(b)}
function snap(){const v=$('#v'),c=$('#c');if(!v||!v.videoWidth){$('#rs').textContent='Kamera belum siap. Pilih foto dari galeri.';return}c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);c.toBlob(b=>showPhoto(b),'image/jpeg',.9)}
function solve(){const t=$('#ti').value.trim(),l=t.toLowerCase(),r=$('#rs');
 if(!t){r.textContent='Ketik soal terlebih dahulu.';return}
 const w=[].concat(...V).find(x=>x[0]==l||x[1]==l);if(w){r.textContent=w[0]+' = '+w[1];return}
 const e=l.replace(/[×x]/g,'*').replace(/[÷:]/g,'/').replace(/\^/g,'**').replace(/,/g,'.').replace(/=\s*\??$/,'');
 if(/^[\d\s+\-*/().]+$/.test(e)){try{const v=Function('return '+e)();if(Number.isFinite(v)){r.textContent='Jawaban: '+ +v.toFixed(6);return}}catch(x){}}
 r.textContent='Soal ini belum dikenali. Coba hitungan sederhana (mis. 12 × 4 + 3) atau satu kata bahasa Inggris/Indonesia.'}
