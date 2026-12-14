(()=>{
  const qs=s=>document.querySelector(s);
  const input=qs('#media-url'),inspectBtn=qs('#inspect-btn'),card=qs('#media-card'),statusEl=qs('#download-status'),thumb=qs('#media-thumb'),titleEl=qs('#media-title'),metaEl=qs('#media-meta'),quality=qs('#quality'),downloadBtn=qs('#download-btn');
  if(!input||!inspectBtn||!card||!statusEl||!quality||!downloadBtn)return;

  const platform=document.body.dataset.platform||'youtube';
  const RVL_API='https://rvl-api-production.up.railway.app';
  let current=null,inspectRun=0,inspectController=null,downloadRun=0;

  if(!document.querySelector('#rvl-downloader-style')){
    const css=document.createElement('style');css.id='rvl-downloader-style';css.textContent=`
      .media-card{display:none;margin-top:14px;border-top:1px solid var(--line);padding-top:16px}.media-card.show{display:grid;grid-template-columns:132px 1fr;gap:14px}.media-card.show.no-thumb{grid-template-columns:1fr}
      .media-thumb{width:132px;aspect-ratio:16/10;object-fit:cover;border-radius:13px;background:#171717;border:1px solid var(--line)}.media-card.no-thumb .media-thumb{display:none!important}.media-info{min-width:0}.media-title{font-weight:700;font-size:14px;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.media-meta{font-size:11px;color:var(--muted);margin-top:5px;line-height:1.45}.media-actions{display:grid;grid-template-columns:1fr auto;gap:8px;margin-top:13px}
      .quality-select{width:100%;border:1px solid #303030;background:#0a0a0a;color:#fff;border-radius:13px;padding:12px 13px;outline:none}.quality-select:disabled{opacity:.5}.download-status-text{margin-top:12px;font-size:11px;color:var(--muted);min-height:16px}.download-status-text:empty{display:none}.download-status-text.error{color:#ff9d9d}
      .rvl-job-progress{display:none;margin-top:14px;padding-top:14px;border-top:1px solid var(--line)}.rvl-job-progress.show{display:block}.rvl-job-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px;font-size:11px;color:#8d8d94}.rvl-job-head strong{color:#c9c9ce;font-weight:600}.rvl-job-track{height:7px;border-radius:999px;background:#1a1a1d;overflow:hidden;border:1px solid rgba(255,255,255,.04)}.rvl-job-fill{height:100%;width:0;border-radius:inherit;background:linear-gradient(90deg,#63c8ff,#8b7cff);box-shadow:0 0 16px rgba(139,124,255,.18);transition:width .28s ease}.rvl-job-progress.indeterminate .rvl-job-fill{width:42%!important;animation:rvlJobIndeterminate 1.05s ease-in-out infinite alternate}@keyframes rvlJobIndeterminate{from{transform:translateX(-40%)}to{transform:translateX(165%)}}
      /* slideshow */.rvl-slides{margin-top:14px}.rvl-slides-bar{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.rvl-slides-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px}.rvl-slides-grid img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:12px;background:#171717;margin-bottom:6px}.rvl-slides-grid .btn{width:100%}
      @media(max-width:600px){.media-card.show{grid-template-columns:92px 1fr}.media-card.show.no-thumb{grid-template-columns:1fr}.media-thumb{width:92px}.media-actions{grid-template-columns:1fr}.download-input-wrap{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.rvl-job-fill{transition:none}.rvl-job-progress.indeterminate .rvl-job-fill{animation:none;width:35%!important}}
    `;document.head.appendChild(css);
  }

  if(thumb){thumb.referrerPolicy='no-referrer';thumb.decoding='async'}
  document.querySelector('#rvl-download-frame')?.remove();const frame=document.createElement('iframe');frame.name='rvl-download-frame';frame.id='rvl-download-frame';frame.style.display='none';document.body.appendChild(frame);
  let progressWrap=qs('#rvl-job-progress');if(!progressWrap){progressWrap=document.createElement('div');progressWrap.id='rvl-job-progress';progressWrap.className='rvl-job-progress';progressWrap.innerHTML='<div class="rvl-job-head"><strong id="rvl-job-stage">Menyiapkan</strong><span id="rvl-job-percent">0%</span></div><div class="rvl-job-track"><div class="rvl-job-fill" id="rvl-job-fill"></div></div>';card.insertAdjacentElement('afterend',progressWrap)}
  const progressStage=qs('#rvl-job-stage'),progressPct=qs('#rvl-job-percent'),progressFill=qs('#rvl-job-fill');

  function lang(){return localStorage.getItem('reyval-lang')||'id'}function text(id,en){return lang()==='en'?en:id}
  function fmtDuration(s){if(!Number.isFinite(Number(s)))return'';s=Math.round(Number(s));const m=Math.floor(s/60),sec=s%60;return `${m}:${String(sec).padStart(2,'0')}`}
  function sleep(ms){return new Promise(r=>setTimeout(r,ms))}function setStatus(msg='',type=''){statusEl.textContent=msg;statusEl.className='download-status-text'+(type?' '+type:'')}
  function isShortUrl(url){try{const u=new URL(url);return /(^|\.)youtube\.com$/i.test(u.hostname)&&/^\/shorts\/[A-Za-z0-9_-]{11}(?:\/|$)/.test(u.pathname)}catch{return false}}
  function validForPlatform(url){try{const h=new URL(url).hostname.toLowerCase();return platform==='youtube'?(/(^|\.)youtube\.com$/.test(h)||h==='youtu.be'):(/(^|\.)tiktok\.com$/.test(h))}catch{return false}}
  function setProgress(value=0,stage='',opts={}){const pct=Math.max(0,Math.min(100,Math.round(Number(value)||0)));progressWrap.classList.add('show');progressWrap.classList.toggle('indeterminate',!!opts.indeterminate);progressFill.style.width=`${pct}%`;progressPct.textContent=opts.indeterminate?'':`${pct}%`;progressStage.textContent=stage||text('Menyiapkan','Preparing')}
  function hideProgress(){progressWrap.classList.remove('show','indeterminate');progressFill.style.width='0%';progressPct.textContent='0%'}
  // ---- TikTok foto/slideshow: gambar satuan, ZIP, atau audio saja ----
  let slides=null;
  function clearSlides(){slides?.remove();slides=null;const actions=quality.closest('.media-actions');if(actions)actions.style.display=''}
  async function fetchSlides(url,signal){
    try{const r=await fetch(`${RVL_API}/api/carousel/info`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url}),signal,cache:'no-store'});const data=await r.json().catch(()=>null);return r.ok&&data?.items?.length?data:null}catch(e){if(e.name==='AbortError')throw e;return null}
  }
  function renderSlides(url,data){
    current={url,data};setThumbnail(data.thumbnail,data.title);if(titleEl)titleEl.textContent=data.title||'TikTok slideshow';
    if(metaEl)metaEl.textContent=[data.uploader,`${data.items.length} ${text('gambar','images')}`].filter(Boolean).join(' · ');
    quality.closest('.media-actions').style.display='none';card.classList.add('show');
    slides=document.createElement('div');slides.className='rvl-slides';
    const bar=document.createElement('div');bar.className='rvl-slides-bar';slides.appendChild(bar);
    const add=(parent,label,path,body)=>{const b=document.createElement('button');b.type='button';b.className='btn';b.textContent=label;b.addEventListener('click',()=>downloadSlide(path,body,b,label));parent.appendChild(b)};
    add(bar,text('Semua gambar + audio (.zip)','All images + audio (.zip)'),'/api/carousel/jobs',{url,item:null});
    add(bar,text('Audio saja (MP3)','Audio only (MP3)'),'/api/jobs',{url,quality:'audio'});
    const grid=document.createElement('div');grid.className='rvl-slides-grid';slides.appendChild(grid);
    data.items.forEach(item=>{const box=document.createElement('div'),img=document.createElement('img');img.referrerPolicy='no-referrer';img.loading='lazy';img.alt=`${text('Gambar','Image')} ${item.index}`;if(item.thumbnail)img.src=item.thumbnail;box.appendChild(img);add(box,`${text('Gambar','Image')} ${item.index}`,'/api/carousel/jobs',{url,item:item.index});grid.appendChild(box)});
    card.insertAdjacentElement('afterend',slides);card.insertAdjacentElement('afterend',progressWrap);hideProgress();setStatus('');
  }
  async function downloadSlide(path,body,button,label){
    const run=++downloadRun,buttons=slides.querySelectorAll('button');buttons.forEach(b=>b.disabled=true);button.textContent=text('Proses…','Processing…');setStatus('');setProgress(3,text('Mulai proses','Starting'));
    try{
      const r=await fetch(RVL_API+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store'});const data=await r.json().catch(()=>({}));if(run!==downloadRun)return;if(!r.ok||!data.job_id)throw new Error(data.detail||text('Gagal memulai proses.','Could not start processing.'));
      await pollJob(data.job_id,run,path);
    }catch(e){if(run!==downloadRun)return;console.error(e);hideProgress();setStatus(e.message||text('Download gagal.','Download failed.'),'error')}
    finally{button.textContent=label;buttons.forEach(b=>b.disabled=false)}
  }

  function applyStaticCopy(){const en=lang();const sub=qs('#page-sub');if(sub)sub.textContent=en==='en'?(platform==='youtube'?'Paste a regular YouTube video link. Use YouTube Shorts for Shorts links.':'Paste a TikTok link, check it, then choose the video quality.'):(platform==='youtube'?'Tempel link video YouTube biasa. Link Shorts pakai tool YouTube Shorts.':'Tempel link TikTok, cek videonya, lalu pilih kualitas video.');input.placeholder=en==='en'?`Paste ${platform==='youtube'?'YouTube':'TikTok'} link`:`Tempel link ${platform==='youtube'?'YouTube':'TikTok'}`;inspectBtn.textContent=en==='en'?'Check':'Cek';if(!downloadBtn.disabled)downloadBtn.textContent='Download';if(!current)setStatus('')}
  function resetMediaCard(){current=null;clearSlides();card.classList.remove('show','no-thumb');downloadBtn.disabled=true;quality.disabled=true;if(thumb){thumb.onerror=null;thumb.onload=null;thumb.removeAttribute('src');thumb.style.display=''}if(titleEl)titleEl.textContent='';if(metaEl)metaEl.textContent='';quality.innerHTML='';hideProgress()}
  function setThumbnail(url,title){
    if(!thumb)return;
    if(!url){card.classList.add('no-thumb');thumb.removeAttribute('src');return}
    card.classList.remove('no-thumb');thumb.style.display='';thumb.alt=title||'Media thumbnail';
    thumb.onerror=()=>{card.classList.add('no-thumb');thumb.removeAttribute('src')};
    thumb.onload=()=>card.classList.remove('no-thumb');
    thumb.src=url;
  }

  async function inspect(){
    const url=input.value.trim();const run=++inspectRun;++downloadRun;if(inspectController)inspectController.abort();inspectController=new AbortController();resetMediaCard();setStatus('');
    if(platform==='youtube'&&isShortUrl(url)){setStatus(text('Ini link Shorts. Pakai tool YouTube Shorts.','This is a Shorts link. Use the YouTube Shorts tool.'),'error');return}
    if(!validForPlatform(url)){setStatus(text(platform==='youtube'?'Tempel link YouTube yang valid.':'Tempel link TikTok yang valid.',platform==='youtube'?'Paste a valid YouTube link.':'Paste a valid TikTok link.'),'error');return}
    inspectBtn.disabled=true;input.disabled=true;setProgress(25,text('Mengecek link','Checking link'),{indeterminate:true});
    try{
      const path=new URL(url).pathname,signal=inspectController.signal,isTikTok=platform==='tiktok';
      // Link pendek belum ketahuan jenisnya, jadi cek slideshow berbarengan dengan cek video.
      const slidesJob=isTikTok&&!path.includes('/video/')?fetchSlides(url,signal).catch(()=>null):null;
      if(slidesJob&&path.includes('/photo/')){const found=await slidesJob;if(run!==inspectRun)return;if(found){renderSlides(url,found);return}}
      const r=await fetch(`${RVL_API}/api/info`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url}),signal,cache:'no-store'});const data=await r.json().catch(()=>({}));if(run!==inspectRun)return;
      if(slidesJob&&(!r.ok||!data.max_height)){const found=await slidesJob;if(run!==inspectRun)return;if(found){renderSlides(url,found);return}}
      if(!r.ok)throw new Error(data.detail||text('Link nggak bisa dibaca.','Could not read this link.'));
      current={url,data};setThumbnail(data.thumbnail,data.title);if(titleEl)titleEl.textContent=data.title||'Untitled';const bits=[];if(data.uploader)bits.push(data.uploader);if(data.duration)bits.push(fmtDuration(data.duration));if(platform==='youtube'&&data.max_height)bits.push(`max ${data.max_height}p`);if(metaEl)metaEl.textContent=bits.join(' · ');
      const choices=(data.choices||[]).filter(c=>c.id!=='audio');if(!choices.length)throw new Error(text('Kualitas video tidak ditemukan.','No video quality found.'));choices.forEach(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.label;quality.appendChild(o)});quality.disabled=false;downloadBtn.disabled=false;downloadBtn.textContent='Download';card.classList.add('show');hideProgress();setStatus('');
    }catch(e){if(e.name==='AbortError'||run!==inspectRun)return;console.error(e);resetMediaCard();setStatus(e.message||text('Gagal mengecek link.','Failed to check link.'),'error')}finally{if(run===inspectRun){inspectBtn.disabled=false;input.disabled=false;inspectController=null}}
  }

  async function pollJob(jobId,run,base='/api/jobs'){
    while(run===downloadRun){
      await sleep(650);
      const r=await fetch(`${RVL_API}${base}/${encodeURIComponent(jobId)}?_=${Date.now()}`,{cache:'no-store'});
      const data=await r.json().catch(()=>({}));
      if(run!==downloadRun)return;
      if(!r.ok)throw new Error(data.detail||text('Proses download gagal.','Download process failed.'));
      setProgress(data.progress||0,data.stage||text('Menyiapkan','Preparing'));
      if(data.state==='ready'){
        setProgress(100,text('Selesai','Done'));
        const fileUrl=`${RVL_API}${base}/${encodeURIComponent(jobId)}/file?_=${Date.now()}`;
        try{const a=document.createElement('a');a.href=fileUrl;if(data.filename)a.download=data.filename;a.rel='noopener noreferrer';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),1000)}catch{}
        downloadBtn.disabled=false;quality.disabled=false;downloadBtn.textContent='Download';
        setTimeout(()=>{if(run===downloadRun)hideProgress()},2600);
        return;
      }
      if(data.state==='error')throw new Error(data.error||text('Download gagal.','Download failed.'));
    }
  }
  async function download(){if(!current)return;const run=++downloadRun;const selected=quality.value;setStatus('');downloadBtn.disabled=true;quality.disabled=true;downloadBtn.textContent=text('Proses…','Processing…');setProgress(3,text('Mulai proses','Starting'));try{const r=await fetch(`${RVL_API}/api/jobs`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:current.url,quality:selected}),cache:'no-store'});const data=await r.json().catch(()=>({}));if(run!==downloadRun)return;if(!r.ok||!data.job_id)throw new Error(data.detail||text('Gagal memulai proses.','Could not start processing.'));setProgress(data.progress||3,text('Antrean','Queued'));await pollJob(data.job_id,run)}catch(e){if(run!==downloadRun)return;console.error(e);hideProgress();setStatus(e.message||text('Download gagal.','Download failed.'),'error');downloadBtn.disabled=false;quality.disabled=false;downloadBtn.textContent='Download'}}
  inspectBtn.addEventListener('click',inspect);downloadBtn.addEventListener('click',download);input.addEventListener('keydown',e=>{if(e.key==='Enter')inspect()});input.addEventListener('input',()=>{if(current&&input.value.trim()!==current.url){++inspectRun;++downloadRun;if(inspectController)inspectController.abort();resetMediaCard();setStatus('')}});window.addEventListener('reyval:lang',applyStaticCopy);applyStaticCopy();
  const initial=new URLSearchParams(location.search).get('url');if(initial){input.value=initial;setTimeout(inspect,0)}
})();
