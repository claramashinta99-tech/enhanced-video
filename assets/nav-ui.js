(()=>{
  if(window.__RVL_NAV_UI__)return;window.__RVL_NAV_UI__=true;
  function install(){
    const navRight=document.querySelector('.nav-right');if(!navRight)return;
    navRight.querySelectorAll('.rvl-tools-wrap,.music-toggle,#mp3-music').forEach(el=>el.remove());
    if(!document.querySelector('#rvl-back-link-size')){
      const style=document.createElement('style');
      style.id='rvl-back-link-size';
      style.textContent='.back-row .text-link{font-size:14px!important;font-weight:600;line-height:1.5}';
      document.head.appendChild(style);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
  window.addEventListener('rvl:route',()=>setTimeout(install,0));
})();
