const translations={
  id:{tools:'Tools',homeBadge:'RVL TOOLS',homeTitle:'Tools buat video, tanpa ribet.',homeSub:'Clarity udah aktif. Tool lain nyusul.',openClarity:'Buka Clarity',viewTools:'Lihat tools',ourTools:'Pilih tool',toolsSub:'Satu tempat buat workflow media yang sering kepake.',clarityDesc:'Siapkan video tanpa encode ulang yang nggak perlu.',tiktokDesc:'Tool ini segera hadir.',youtubeDesc:'Tool ini segera hadir.',available:'AKTIF',soon:'SEGERA',openTool:'Buka tool',previewTool:'Lihat halaman',privacy:'Lokal',privacyDesc:'Clarity jalan di browser. File tetap di perangkat lu.',mobile:'Responsif',mobileDesc:'Nyaman dipakai dari HP sampai desktop.',simple:'Ringkas',simpleDesc:'Nggak ada menu yang nggak perlu.',back:'Balik ke RVL',tiktokPageSub:'Tool ini segera hadir.',youtubePageSub:'Tool ini segera hadir.',pasteTikTok:'Tempel link',pasteYouTube:'Tempel link',download:'Lanjut',comingShort:'Segera hadir',comingNote:'Belum tersedia. Lagi disiapin.',home:'Homepage'},
  en:{tools:'Tools',homeBadge:'RVL TOOLS',homeTitle:'Video tools, without the clutter.',homeSub:'Clarity is live. More tools are coming.',openClarity:'Open Clarity',viewTools:'View tools',ourTools:'Choose a tool',toolsSub:'One place for the media tasks you actually use.',clarityDesc:'Prepare video without unnecessary re-encoding.',tiktokDesc:'This tool is coming soon.',youtubeDesc:'This tool is coming soon.',available:'LIVE',soon:'SOON',openTool:'Open tool',previewTool:'View page',privacy:'Local',privacyDesc:'Clarity runs in your browser. Your file stays on your device.',mobile:'Responsive',mobileDesc:'Comfortable on mobile and desktop.',simple:'Simple',simpleDesc:'No unnecessary menus.',back:'Back to RVL',tiktokPageSub:'This tool is coming soon.',youtubePageSub:'This tool is coming soon.',pasteTikTok:'Paste link',pasteYouTube:'Paste link',download:'Continue',comingShort:'Coming soon',comingNote:'Not available yet. In progress.',home:'Homepage'}
};
function getLang(){return localStorage.getItem('reyval-lang')||'id'}
function applyBrand(){
  document.querySelectorAll('.brand').forEach(el=>{const text=[...el.children].find(x=>!x.classList.contains('brand-mark'));if(text)text.textContent='RVL'});
  document.querySelectorAll('.breadcrumbs a').forEach(a=>{if(/reyval/i.test(a.textContent))a.textContent='RVL'});
  document.querySelectorAll('.small-label').forEach(el=>{el.textContent=el.textContent.replace(/REYVAL/g,'RVL')});
  document.querySelectorAll('.footer span').forEach(el=>{el.textContent=el.textContent.replace(/Reyval/g,'RVL')});
  if(document.title.includes('Reyval'))document.title=document.title.replace(/Reyval/g,'RVL');
  const d=document.querySelector('meta[name="description"]');if(d&&d.content.includes('Reyval'))d.content=d.content.replace(/Reyval/g,'RVL');
}
function setLang(lang){
  localStorage.setItem('reyval-lang',lang);
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(translations[lang]?.[key])el.textContent=translations[lang][key]});
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{const key=el.dataset.i18nPlaceholder;if(translations[lang]?.[key])el.placeholder=translations[lang][key]});
  document.querySelectorAll('[data-lang]').forEach(btn=>btn.classList.toggle('active',btn.dataset.lang===lang));
  applyBrand();
  window.dispatchEvent(new CustomEvent('reyval:lang',{detail:{lang}}));
}
function installCredit(){
  if(!document.querySelector('.rvl-credit')){
    const credit=document.createElement('div');
    credit.className='rvl-credit';
    credit.innerHTML='<span>Made with ❤️ by Rey</span>';
    document.body.appendChild(credit);
  }
}
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-lang]').forEach(btn=>btn.addEventListener('click',()=>setLang(btn.dataset.lang)));
  setLang(getLang());
  applyBrand();
  installCredit();
});
