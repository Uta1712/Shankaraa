/* Perpindahan halus antara beranda dan reservasi: tirai melengkung naik, lalu membuka halaman tujuan.
   Hanya memakai transform dan opacity supaya ringan di HP. */
(()=>{
const d=document.documentElement, KUNCI='shk-pindah';
let tenang=false;try{tenang=matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
if(tenang)return;
const css=document.createElement('style');
css.textContent=`
html.tirai-tutup::before,html.tirai-buka::before{content:"";position:fixed;left:0;right:0;top:0;height:136vh;z-index:999;border-radius:50%/18vh;background:#092b1e url(assets/shankara-wordmark-cream.webp) center/190px auto no-repeat;will-change:transform}
html.tirai-tutup::before{animation:tirai-tutup .5s cubic-bezier(.65,0,.3,1) both}
html.tirai-buka::before{animation:tirai-buka .75s cubic-bezier(.7,0,.2,1) .12s both;pointer-events:none}
@keyframes tirai-tutup{from{transform:translateY(100vh)}to{transform:translateY(-18vh)}}
@keyframes tirai-buka{from{transform:translateY(-18vh)}to{transform:translateY(-138vh)}}
@keyframes naik{from{opacity:0;transform:translateY(28px)}}
html.tirai-buka main>*{animation:naik .8s cubic-bezier(.16,1,.3,1) .4s backwards}
html.tirai-buka main>.stage{animation-delay:.5s}
`;
document.head.appendChild(css);
const bersih=()=>d.classList.remove('tirai-tutup','tirai-buka');
/* halaman tujuan: mulai dalam keadaan tertutup, lalu buka */
try{if(sessionStorage.getItem(KUNCI)){sessionStorage.removeItem(KUNCI);d.classList.add('tirai-buka');setTimeout(()=>d.classList.remove('tirai-buka'),1600)}}catch(e){}
addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a[href]');
  if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return;
  const tuju=a.getAttribute('href'), diReservasi=/reservasi(\.html)?$/.test(location.pathname);
  if(!(tuju==='reservasi.html'||(diReservasi&&tuju==='index.html')))return;
  e.preventDefault();
  if(d.classList.contains('tirai-tutup'))return;
  try{sessionStorage.setItem(KUNCI,'1');if(tuju==='index.html')sessionStorage.setItem('shk-intro','1')}catch(err){}
  d.classList.remove('tirai-buka');d.classList.add('tirai-tutup');
  setTimeout(()=>{location.href=a.href},500);
});
/* tombol kembali di HP bisa memulihkan halaman lama beserta tirainya */
addEventListener('pageshow',e=>{if(e.persisted){bersih();try{sessionStorage.removeItem(KUNCI)}catch(err){}}});
})();
