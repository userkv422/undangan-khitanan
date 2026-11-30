let main = false;

function bukaUndangan(){
  document.getElementById('isi').innerHTML = `
    <div class="kotak">
      <h2>Menuju Hari Bahagia</h2>
      <div class="count">
        <div><b id="d">0</b><span>Hari</span></div>
        <div><b id="h">0</b><span>Jam</span></div>
        <div><b id="m">0</b><span>Menit</span></div>
        <div><b id="s">0</b><span>Detik</span></div>
      </div>
      <p style="margin-top:16px">Dengan memohon rahmat Allah SWT,<br>kami mengundang Bapak / Ibu / Saudara/i<br>untuk hadir di acara khitanan putra kami.</p>
      <p style="margin-top:10px">Putra dari<br><b>Bapak ... & Ibu ...</b></p>
    </div>

    <div class="kotak">
      <h2>Acara</h2>
      <p><b>Tasyakuran Khitanan</b></p>
      <p style="margin-top:10px">Kamis, 31 Desember 2026<br>Pukul 10.00 WIB - Selesai</p>
      <div class="divider"></div>
      <p style="margin-top:14px"><b>Lokasi</b></p>
      <p>Isi alamat lengkap di sini</p>
      <a class="btn outline" href="https://maps.google.com/?q=Bandung" target="_blank">📍 Lihat Google Maps</a>
    </div>

    <div class="kotak">
      <h2>Konfirmasi Kehadiran</h2>
      <input id="nama" placeholder="Nama Kamu">
      <select id="hadir"><option>Hadir</option><option>Berhalangan</option></select>
      <textarea id="pesan" rows="3" placeholder="Ucapan untuk Nadhif..."></textarea>
      <button class="btn" onclick="kirimWA()">Kirim via WhatsApp</button>
      <p class="small" style="margin-top:12px">- Keluarga Nadhif Muhammad Restu -</p>
    </div>
  `;
  document.getElementById('isi').scrollIntoView({behavior:'smooth'});

  // GULIR OTOMATIS KE BAWAH
  let pos = window.scrollY;
  let auto = setInterval(()=>{
    pos += 2;
    window.scrollTo(0, pos);
    // berhenti kalo udah mentok bawah atau user sentuh layar
    if(pos >= document.body.scrollHeight - window.innerHeight) clearInterval(auto);
  }, 20);
  document.addEventListener('touchstart', ()=> clearInterval(auto), {once:true});
}

function toggleMusik(){
  const l = document.getElementById('lagu');
  if(main){ l.pause(); main=false; document.getElementById('musikBtn').innerText='🎵'; }
  else{ l.play(); main=true; document.getElementById('musikBtn').innerText='⏸️'; }
}

function startCountdown(){
  const target = new Date('2026-12-31T10:00:00').getTime();
  setInterval(()=>{
    const s = target - new Date().getTime(); if(s<0) return;
    document.getElementById('d').innerText = Math.floor(s/(1000*60*60*24));
    document.getElementById('h').innerText = Math.floor((s%(1000*60*60*24))/(1000*60*60));
    document.getElementById('m').innerText = Math.floor((s%(1000*60*60))/(1000*60));
    document.getElementById('s').innerText = Math.floor((s%(1000*60))/1000);
  },1000);
}

function kirimWA(){
  const n = document.getElementById('nama').value || 'Tamu';
  const h = document.getElementById('hadir').value;
  const p = document.getElementById('pesan').value || '-';
  window.open('https://wa.me/6281234567890?text='+encodeURIComponent(`Halo, saya ${n}, konfirmasi ${h} di acara Khitanan Nadhif. Pesan: ${p}`),'_blank');
}
