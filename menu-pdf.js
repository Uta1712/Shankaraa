/* Membuat PDF menu di browser dari menu-data.js, jadi harga di PDF selalu sama dengan di web. */
(()=>{
const tombol=document.getElementById('unduhMenu'), status=document.getElementById('unduhStatus');
if(!tombol)return;
const W=1240,H=1754,TEPI=90,SELA=70,KOLOM=(W-TEPI*2-SELA)/2,BAWAH=H-130;
const DISPLAY='Righteous, "Trebuchet MS", sans-serif', SANS='"DM Sans", Arial, sans-serif', SERIF='Fraunces, Georgia, serif';
const BAGIAN=[
  ['pastry',['','daftar'],['subjudul','daftar2']],
  ['signature',['','daftar'],['subjudul','daftar2'],['subjudul2','daftar3']],
  ['main',['','daftar']],
  ['bowl',['','daftar']],
  ['snack',['','daftar'],['judul2','daftar2']],
  ['mocktail',['','daftar']],
  ['cloudy',['','daftar']],
  ['coffee',['','tabel'],['subjudul','tabel2'],['subjudul2','tabel3'],['judul2','tabel4']],
  ['psbox',['','daftar']]
];
const baris=t=>String(t||'').split('\n').map(l=>l.trim()).filter(l=>l&&l.slice(0,2)!=='//').map(l=>l.split('|').map(x=>x.trim()));
const harga=v=>/^\d+$/.test(v||'')?v+'k':(v||'');
function bungkus(c,teks,lebar){
  const out=[];let l='';
  for(const k of teks.split(/\s+/)){const coba=l?l+' '+k:k;if(l&&c.measureText(coba).width>lebar){out.push(l);l=k}else l=coba}
  out.push(l);return out;
}
/* tiap potongan: tinggi, fungsi gambar, dan apakah harus menempel ke potongan berikutnya */
function potongan(c,M){
  const P=[];
  const judul=(t,besar)=>P.push({t:besar?92:58,nempel:true,g:(x,y,c)=>{
    c.textAlign='left';
    if(besar){c.fillStyle='#103d2b';c.font='40px '+DISPLAY;c.fillText(t,x,y+56);c.fillStyle='#edc65b';c.fillRect(x,y+72,KOLOM,5)}
    else{c.fillStyle='#8a641a';c.font='italic 500 27px '+SERIF;c.fillText(t,x,y+40)}
  }});
  const item=(nama,h1,h2)=>{
    c.font='500 24px '+SANS;
    const n=bungkus(c,nama,KOLOM-(h2===undefined?90:190));
    P.push({t:n.length*30+12,g:(x,y,c)=>{
      c.textAlign='left';c.fillStyle='#10291e';c.font='500 24px '+SANS;n.forEach((s,i)=>c.fillText(s,x,y+28+i*30));
      c.textAlign='right';c.font='700 24px '+SANS;
      if(h2===undefined)c.fillText(h1,x+KOLOM,y+28);
      else{c.fillText(h1,x+KOLOM-95,y+28);c.fillText(h2||'-',x+KOLOM,y+28)}
    }});
  };
  for(const [id,...kelompok] of BAGIAN){
    if(!M[id+'.judul'])continue;
    judul(M[id+'.judul'],true);
    for(const [kunciJudul,kunci] of kelompok){
      const rows=baris(M[id+'.'+kunci]);if(!rows.length)continue;
      /* subbagian non-coffee dipindah utuh ke kolom berikutnya */
      if(kunciJudul==='judul2')P.push({t:0,utuh:58+34+rows.length*42,g:()=>{}});
      if(kunciJudul&&M[id+'.'+kunciJudul])judul(M[id+'.'+kunciJudul],false);
      let dua=false;
      if(rows[0][0].charAt(0)==='#'){
        const h=rows.shift();dua=true;
        P.push({t:34,nempel:true,g:(x,y,c)=>{c.fillStyle='#566049';c.font='400 19px '+SANS;c.textAlign='right';c.fillText(h[0].slice(1).trim(),x+KOLOM-95,y+24);c.fillText(h[1]||'',x+KOLOM,y+24)}});
      }
      rows.forEach(r=>dua?item(r[0],harga(r[1]),harga(r[2])):item(r[0],harga(r[1])));
    }
    P.push({t:26,jarak:true,g:()=>{}});
  }
  return P;
}
const muat=src=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src});
async function halaman(){
  const M=window.MENU;if(!M)throw new Error('menu-data.js tidak terbaca');
  if(document.fonts)await Promise.race([Promise.all(['40px Righteous','500 24px "DM Sans"','700 24px "DM Sans"','italic 500 27px Fraunces'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,2500))]).catch(()=>{});
  const logo=location.protocol==='file:'?null:await muat('assets/shankara-wordmark-cream.webp');
  const semua=[];let cv,c,kol,y,atas;
  const baru=()=>{
    cv=document.createElement('canvas');cv.width=W;cv.height=H;c=cv.getContext('2d');semua.push(cv);
    c.fillStyle='#f9f3da';c.fillRect(0,0,W,H);
    const pertama=semua.length===1, tinggi=pertama?250:70;
    c.fillStyle='#103d2b';c.fillRect(0,0,W,tinggi);
    if(pertama){
      if(logo)c.drawImage(logo,TEPI,78,400,400*logo.height/logo.width);
      else{c.fillStyle='#f5edcf';c.font='72px '+DISPLAY;c.textAlign='left';c.fillText('Shankara',TEPI,150)}
      c.textAlign='right';c.fillStyle='#edc65b';c.font='64px '+DISPLAY;c.fillText('MENU',W-TEPI,128);
      const jam=n=>String(n).padStart(2,'0')+'.00';
      c.fillStyle='#f5edcf';c.font='400 23px '+SANS;
      c.fillText('Karang Jawa, Batulicin',W-TEPI,172);
      c.fillText('Buka '+jam(M['jam.buka']??8)+' sampai '+jam(M['jam.tutup']??24)+' WITA',W-TEPI,206);
    }
    c.fillStyle='#566049';c.font='400 20px '+SANS;
    c.textAlign='left';c.fillText('Harga dalam ribuan rupiah: 28k berarti Rp28.000.',TEPI,H-60);
    c.textAlign='right';c.fillText('WhatsApp +62 838-9009-5758',W-TEPI,H-60);
    kol=0;atas=y=tinggi+30;
  };
  baru();
  const P=potongan(c,M);
  for(let i=0;i<P.length;i++){
    let butuh=P[i].utuh||P[i].t;
    for(let j=i;P[j]&&P[j].nempel&&P[j+1];j++)butuh+=P[j+1].t;
    if(!P[i].jarak&&y+butuh>BAWAH){if(kol===0){kol=1;y=atas}else baru()}
    if(P[i].jarak&&y===atas)continue;
    P[i].g(TEPI+kol*(KOLOM+SELA),y,c);y+=P[i].t;
  }
  return semua;
}
/* PDF sederhana: satu gambar JPEG per halaman A4 */
function jadiPdf(semua){
  const enc=new TextEncoder(), bagian=[], posisi=[];let panjang=0;
  const tulis=d=>{const b=typeof d==='string'?enc.encode(d):d;bagian.push(b);panjang+=b.length};
  const objek=(n,isi,data)=>{posisi[n]=panjang;tulis(n+' 0 obj\n'+isi);if(data){tulis('\nstream\n');tulis(data);tulis('\nendstream')}tulis('\nendobj\n')};
  tulis('%PDF-1.4\n');
  objek(1,'<</Type/Catalog/Pages 2 0 R>>');
  objek(2,'<</Type/Pages/Count '+semua.length+'/Kids['+semua.map((_,i)=>(3+i*3)+' 0 R').join(' ')+']>>');
  semua.forEach((cv,i)=>{
    const n=3+i*3, jpg=Uint8Array.from(atob(cv.toDataURL('image/jpeg',.92).split(',')[1]),x=>x.charCodeAt(0));
    const isi='q 595 0 0 842 0 0 cm /G Do Q';
    objek(n,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</G '+(n+2)+' 0 R>>>>/Contents '+(n+1)+' 0 R>>');
    objek(n+1,'<</Length '+isi.length+'>>',isi);
    objek(n+2,'<</Type/XObject/Subtype/Image/Width '+W+'/Height '+H+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+jpg.length+'>>',jpg);
  });
  const xref=panjang, total=posisi.length;
  tulis('xref\n0 '+total+'\n0000000000 65535 f \n'+posisi.slice(1).map(p=>String(p).padStart(10,'0')+' 00000 n \n').join(''));
  tulis('trailer\n<</Size '+total+'/Root 1 0 R>>\nstartxref\n'+xref+'\n%%EOF');
  return new Blob(bagian,{type:'application/pdf'});
}
tombol.addEventListener('click',async()=>{
  tombol.disabled=true;status.textContent='Menyiapkan menu...';
  try{
    const url=URL.createObjectURL(jadiPdf(await halaman()));
    const a=document.createElement('a');a.href=url;a.download='Menu Shankara.pdf';document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
    status.textContent='Menu diunduh. Cek folder Download di perangkatmu.';
  }catch(e){
    console.error(e);status.textContent='Menu gagal dibuat. Muat ulang halaman, lalu coba lagi.';
  }
  tombol.disabled=false;
});
})();
