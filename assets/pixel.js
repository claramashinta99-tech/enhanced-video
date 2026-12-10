(()=>{
  if(window.__RVL_MONO_GLASS__) return;
  window.__RVL_MONO_GLASS__=true;
  window.__RVL_PIXEL__=true;

  const CSS=String.raw`
  :root{
    --mg-font:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","SF Pro Rounded","Helvetica Neue",system-ui,sans-serif;
    --mg-bg:#000000;
    --mg-glass:rgba(255,255,255,.046);
    --mg-glass-hi:rgba(255,255,255,.088);
    --mg-border:rgba(255,255,255,.16);
    --mg-border-hi:rgba(255,255,255,.38);
    --mg-bevel:inset 0 1px 0 rgba(255,255,255,.34),inset 0 -1px 0 rgba(255,255,255,.07),inset 1px 0 0 rgba(255,255,255,.10),inset -1px 0 0 rgba(255,255,255,.06);
    --mg-shadow:0 24px 64px rgba(0,0,0,.72),0 2px 10px rgba(0,0,0,.4);
    --mg-text:#ffffff;
    --mg-muted:#a1a1aa;
    --mg-soft:#71717a;
    --mg-ease:cubic-bezier(.22,1,.36,1);
  }

  html{background:#000!important;font-family:var(--mg-font)!important;max-width:100%!important;overflow-x:clip!important}
  body{
    background:#000!important;
    color:var(--mg-text)!important;
    font-family:var(--mg-font)!important;
    -webkit-font-smoothing:antialiased!important;
    -moz-osx-font-smoothing:grayscale!important;
    text-rendering:optimizeLegibility!important;
    letter-spacing:-.012em!important;
    max-width:100%!important;overflow-x:clip!important;
  }
  body *,button,input,select,textarea,.btn,h1,h2,h3,h4,.brand,.page-title,.home-title,.downloader-head h1{
    font-family:var(--mg-font)!important;
  }
  body:before,#rvl-ambient-bg{display:none!important}
  body>.shell,body>main,body>.toast,body>.rvl-credit{position:relative;z-index:2!important}

  /* ===== Interactive Monochrome Liquid Silk Canvas ===== */
  #rvl-liquid-canvas{
    position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;
    display:block;opacity:.92;
  }
  .rvl-mono-vignette{
    position:fixed;inset:0;z-index:1;pointer-events:none;
    background:
      radial-gradient(ellipse 85% 65% at 50% 20%,transparent 25%,rgba(0,0,0,.58) 100%),
      linear-gradient(180deg,rgba(0,0,0,.22) 0%,transparent 24%,rgba(0,0,0,.45) 100%);
  }

  /* ===== Architectural Monochrome Liquid Glass Intro ===== */
  .rvl-intro{
    position:fixed;inset:0;z-index:99999;display:grid;place-items:center;
    background:radial-gradient(circle at 50% 45%,#111113 0%,#000000 72%);
    transition:opacity .6s var(--mg-ease),transform .6s var(--mg-ease),filter .6s var(--mg-ease);
  }
  .rvl-intro.done{opacity:0;transform:scale(1.03);filter:blur(10px);pointer-events:none}
  .rvl-intro-core{
    position:relative;display:flex;flex-direction:column;align-items:center;gap:18px;
    animation:mgIntroIn .65s var(--mg-ease) both;
  }
  .rvl-intro-lens{
    position:relative;width:82px;height:82px;border-radius:26px;
    display:grid;place-items:center;
    background:linear-gradient(145deg,rgba(255,255,255,.22),rgba(255,255,255,.03) 60%,rgba(255,255,255,.10));
    border:1px solid rgba(255,255,255,.38);
    box-shadow:0 28px 70px rgba(0,0,0,.85),var(--mg-bevel);
    backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);
    overflow:hidden;
  }
  .rvl-intro-lens:before{
    content:"";position:absolute;inset:-45%;
    background:linear-gradient(115deg,transparent 32%,rgba(255,255,255,.68) 50%,transparent 68%);
    transform:translateX(-115%);animation:mgSweep .88s var(--mg-ease) .1s forwards;
  }
  .rvl-intro-lens span{
    position:relative;font-size:34px;font-weight:700;letter-spacing:-.05em;color:#fff;
  }
  .rvl-intro-halo{
    position:absolute;top:0;width:82px;height:82px;border-radius:26px;
    border:1px solid rgba(255,255,255,.42);
    animation:mgHalo .92s var(--mg-ease) .08s forwards;
  }
  .rvl-intro-label{
    font-size:13px;font-weight:600;letter-spacing:.32em;padding-left:.32em;color:rgba(255,255,255,.78);
  }
  .rvl-intro-track{
    width:96px;height:2px;border-radius:999px;background:rgba(255,255,255,.14);overflow:hidden;
  }
  .rvl-intro-track i{
    display:block;height:100%;width:100%;background:#ffffff;
    transform-origin:left;animation:mgFill .76s var(--mg-ease) forwards;
  }
  @keyframes mgIntroIn{from{opacity:0;transform:translateY(14px) scale(.93)}to{opacity:1;transform:none}}
  @keyframes mgSweep{to{transform:translateX(125%)}}
  @keyframes mgHalo{from{transform:scale(1);opacity:.7}to{transform:scale(1.62);opacity:0}}
  @keyframes mgFill{from{transform:scaleX(0)}to{transform:scaleX(1)}}

  /* ===== Top Route Loading Bar (Pure Silver-White) ===== */
  .rvl-route-bar{
    position:fixed;top:0;left:0;right:0;height:2.5px;z-index:99990;pointer-events:none;
    opacity:0;transition:opacity .24s ease;
  }
  .rvl-route-bar.active{opacity:1}
  .rvl-route-bar i{
    display:block;height:100%;width:100%;transform-origin:left;transform:scaleX(0);
    background:linear-gradient(90deg,rgba(255,255,255,.45),#ffffff);
    box-shadow:0 0 12px rgba(255,255,255,.7);
    transition:transform .4s var(--mg-ease);
  }
  .rvl-route-bar.active i{transform:scaleX(.78)}
  .rvl-route-bar.finish i{transform:scaleX(1)}

  /* ===== Staggered Entrance Reveal ===== */
  .rvl-reveal{
    opacity:0;transform:translateY(16px);
    animation:mgReveal .58s var(--mg-ease) var(--rvl-d,0ms) forwards;
  }
  @keyframes mgReveal{to{opacity:1;transform:none}}

  /* ===== Floating Monochrome Liquid Glass Navbar ===== */
  .shell{width:min(calc(100% - 28px),1160px)!important}
  .nav{
    height:64px!important;margin-top:16px!important;padding:0 14px 0 18px!important;
    border-radius:999px!important;
    border:1px solid rgba(255,255,255,.20)!important;
    background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(255,255,255,.028))!important;
    backdrop-filter:blur(32px) saturate(120%)!important;-webkit-backdrop-filter:blur(32px) saturate(120%)!important;
    box-shadow:0 18px 44px rgba(0,0,0,.6),var(--mg-bevel)!important;
  }
  .brand{font-size:18px!important;font-weight:700!important;letter-spacing:-.035em!important;color:#fff!important;text-shadow:none!important}
  .brand-mark{
    width:32px!important;height:32px!important;border-radius:10px!important;
    border:1px solid rgba(255,255,255,.36)!important;
    background:linear-gradient(145deg,rgba(255,255,255,.26),rgba(255,255,255,.04))!important;
    box-shadow:var(--mg-bevel),0 6px 16px rgba(0,0,0,.45)!important;
    animation:none!important;
  }
  .brand-mark:before{display:none!important}
  .brand-mark:after{color:#fff!important;font-size:14px!important;font-weight:700!important}
  .nav-link{
    border-radius:999px!important;border:1px solid transparent!important;background:transparent!important;
    box-shadow:none!important;color:#a1a1aa!important;font-weight:500!important;padding:8px 14px!important;
  }
  .nav-link:hover{color:#fff!important;background:rgba(255,255,255,.1)!important;border-color:rgba(255,255,255,.18)!important}
  .lang,.music-toggle{
    border-radius:999px!important;border:1px solid rgba(255,255,255,.18)!important;
    background:rgba(255,255,255,.05)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.22)!important;
    backdrop-filter:blur(16px)!important;-webkit-backdrop-filter:blur(16px)!important;
  }
  .lang button{border-radius:999px!important;color:#71717a!important;font-weight:600!important;padding:6px 11px!important}
  .lang button.active{background:#ffffff!important;color:#000000!important;box-shadow:0 2px 8px rgba(0,0,0,.35)!important}
  .music-toggle{color:#d4d4d8!important}
  .music-toggle:not(.off){background:rgba(255,255,255,.14)!important;border-color:rgba(255,255,255,.32)!important;color:#fff!important}

  /* ===== Monochrome Editorial Typography (Full iPhone SF Pro) ===== */
  h1,.page-title,.downloader-head h1,.home-title{
    font-weight:700!important;letter-spacing:-.045em!important;text-shadow:none!important;
    color:#ffffff!important;background:none!important;-webkit-text-fill-color:initial!important;
  }
  .home-title-line:last-child{
    color:#71717a!important;background:none!important;-webkit-text-fill-color:initial!important;
    text-shadow:none!important;
  }
  .home-lead,.page-sub,.downloader-head p,.home-section-head p{color:#a1a1aa!important;font-weight:400!important}
  .eyebrow{
    border-radius:999px!important;border:1px solid rgba(255,255,255,.20)!important;
    background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.03))!important;
    color:#e4e4e7!important;box-shadow:var(--mg-bevel)!important;
    backdrop-filter:blur(20px)!important;-webkit-backdrop-filter:blur(20px)!important;
    padding:7px 14px!important;font-size:11px!important;font-weight:600!important;letter-spacing:.09em!important;
  }
  .small-label{
    border:0!important;background:transparent!important;box-shadow:none!important;padding:0!important;
    color:#71717a!important;font-size:11px!important;font-weight:600!important;letter-spacing:.14em!important;
  }
  .eyebrow-dot{
    border-radius:50%!important;background:#ffffff!important;
    box-shadow:0 0 8px rgba(255,255,255,.65)!important;animation:mgBreath 2.6s ease-in-out infinite!important;
  }
  @keyframes mgBreath{0%,100%{opacity:1}50%{opacity:.35}}

  /* ===== Tactile Liquid Glass Buttons (Pure B&W) ===== */
  .btn{
    border-radius:999px!important;
    border:1px solid rgba(255,255,255,.22)!important;
    background:linear-gradient(180deg,rgba(255,255,255,.11),rgba(255,255,255,.035))!important;
    color:#ffffff!important;
    box-shadow:0 10px 28px rgba(0,0,0,.45),var(--mg-bevel)!important;
    backdrop-filter:blur(22px)!important;-webkit-backdrop-filter:blur(22px)!important;
    font-weight:600!important;letter-spacing:-.01em!important;
    transition:transform .24s var(--mg-ease),background .2s ease,border-color .2s ease,box-shadow .24s ease!important;
  }
  .btn:hover{
    transform:translateY(-2px)!important;
    background:linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,.06))!important;
    border-color:rgba(255,255,255,.45)!important;
    box-shadow:0 16px 38px rgba(0,0,0,.55),var(--mg-bevel)!important;
    filter:none!important;
  }
  .btn:active,.btn.rvl-press{transform:scale(.965)!important}
  .btn.primary{
    background:linear-gradient(180deg,#ffffff 0%,#e4e4e7 100%)!important;
    color:#000000!important;border-color:#ffffff!important;
    box-shadow:0 12px 32px rgba(255,255,255,.14),inset 0 1px 0 #ffffff!important;
  }
  .btn.primary:hover{
    background:#ffffff!important;
    box-shadow:0 16px 40px rgba(255,255,255,.22),inset 0 1px 0 #ffffff!important;
  }

  /* ===== True Black & White Liquid Glass Surfaces ===== */
  .home-universal,.home-tool-card,.home-info-strip,.download-card,.panel,.feature,.spec,.mode,.file-meta,.dropzone,.result,.carousel-card{
    border-radius:26px!important;
    border:1px solid var(--mg-border)!important;
    background:linear-gradient(155deg,rgba(255,255,255,.085) 0%,rgba(255,255,255,.022) 55%,rgba(255,255,255,.045) 100%)!important;
    backdrop-filter:blur(32px) contrast(1.04)!important;-webkit-backdrop-filter:blur(32px) contrast(1.04)!important;
    box-shadow:var(--mg-shadow),var(--mg-bevel)!important;
  }
  .home-tool-card,.home-universal,.download-card{
    position:relative!important;overflow:hidden!important;
  }
  .home-tool-card:after,.home-universal:after,.download-card:after{
    content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;
    background:radial-gradient(260px circle at var(--mx,50%) var(--my,0%),rgba(255,255,255,.16),transparent 62%);
    opacity:0;transition:opacity .32s ease;
  }
  .home-tool-card:hover:after,.home-universal:hover:after,.download-card:hover:after{opacity:1}
  .home-tool-card:hover{
    transform:translateY(-4px)!important;
    border-color:var(--mg-border-hi)!important;
    background:linear-gradient(155deg,rgba(255,255,255,.12) 0%,rgba(255,255,255,.035) 55%,rgba(255,255,255,.065) 100%)!important;
    box-shadow:0 30px 70px rgba(0,0,0,.8),var(--mg-bevel)!important;
  }
  .download-card:before{display:none!important}
  .home-tool-symbol{
    width:54px!important;height:54px!important;border-radius:16px!important;
    border:1px solid rgba(255,255,255,.22)!important;
    background:linear-gradient(145deg,rgba(255,255,255,.14),rgba(255,255,255,.03))!important;
    box-shadow:var(--mg-bevel),0 8px 20px rgba(0,0,0,.4)!important;
  }
  .home-tool-symbol img{
    width:32px!important;height:32px!important;
    filter:grayscale(1) brightness(1.35) contrast(1.1)!important;
    transition:filter .25s ease,transform .25s var(--mg-ease)!important;
  }
  .home-tool-card:hover .home-tool-symbol img{filter:grayscale(0) brightness(1.05)!important;transform:scale(1.06)}
  .home-universal-platforms>span{
    border-radius:16px!important;border:1px solid rgba(255,255,255,.14)!important;
    background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02))!important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.18)!important;
    transition:transform .22s var(--mg-ease),border-color .2s ease,background .2s ease!important;
  }
  .home-universal-platforms>span img{filter:grayscale(1) brightness(1.3)!important;transition:filter .22s ease!important}
  .home-universal-platforms>span:hover{transform:translateY(-2px);border-color:rgba(255,255,255,.32)!important;background:rgba(255,255,255,.1)!important}
  .home-universal-platforms>span:hover img{filter:grayscale(0)!important}
  .home-tool-status,.status-pill.live{
    border-radius:999px!important;border:1px solid rgba(255,255,255,.24)!important;
    background:rgba(255,255,255,.07)!important;color:#f4f4f5!important;box-shadow:none!important;
  }
  .home-universal-types span{
    border-radius:999px!important;border:1px solid rgba(255,255,255,.14)!important;
    background:rgba(255,255,255,.04)!important;color:#d4d4d8!important;
  }
  .home-info-item+.home-info-item{border-color:rgba(255,255,255,.1)!important}

  /* ===== Inputs, Selects & Media Cards ===== */
  .download-input,.quality-select,.audio-mode,input,select{
    border-radius:16px!important;
    border:1px solid rgba(255,255,255,.18)!important;
    background:rgba(0,0,0,.52)!important;
    color:#ffffff!important;
    box-shadow:inset 0 2px 6px rgba(0,0,0,.45),0 1px 0 rgba(255,255,255,.08)!important;
    backdrop-filter:blur(16px)!important;-webkit-backdrop-filter:blur(16px)!important;
    transition:border-color .2s ease,box-shadow .2s ease,background .2s ease!important;
  }
  .download-input:focus,.quality-select:focus,.audio-mode:focus,input:focus,select:focus{
    border-color:rgba(255,255,255,.65)!important;
    background:rgba(10,10,12,.72)!important;
    box-shadow:0 0 0 3px rgba(255,255,255,.12),inset 0 2px 6px rgba(0,0,0,.4)!important;
  }
  select option{background:#09090b;color:#ffffff}
  .media-card.show{
    border-top:1px solid rgba(255,255,255,.14)!important;padding-top:18px!important;
    animation:mgReveal .4s var(--mg-ease) both;
  }
  .media-thumb{
    border-radius:16px!important;border:1px solid rgba(255,255,255,.22)!important;
    box-shadow:0 16px 36px rgba(0,0,0,.6)!important;
  }
  .download-status-text{color:#a1a1aa!important;font-size:13px!important;font-weight:500!important}
  .download-status-text.lg-busy{display:inline-flex;align-items:center;gap:9px;color:#ffffff!important}
  .download-status-text.lg-busy:before{
    content:"";width:14px;height:14px;border-radius:50%;flex:none;
    border:2px solid rgba(255,255,255,.22);border-top-color:#ffffff;
    animation:mgSpin .72s linear infinite;
  }
  .download-status-text.error{
    color:#fecaca!important;background:rgba(239,68,68,.12)!important;
    border:1px solid rgba(252,165,165,.32)!important;border-radius:14px!important;
    padding:10px 14px!important;box-shadow:none!important;
  }
  @keyframes mgSpin{to{transform:rotate(360deg)}}

  /* ===== Monochrome Liquid Progress Bar & Spinner ===== */
  .rvl-job-progress,.progress-wrap{
    position:relative!important;border-top:1px solid rgba(255,255,255,.12)!important;
    padding-top:16px!important;margin-top:16px!important;
  }
  .rvl-job-progress.show,.progress-wrap.show{min-height:0!important;animation:mgReveal .34s var(--mg-ease) both}
  .rvl-job-track,.progress-bar{
    height:8px!important;border-radius:999px!important;
    border:1px solid rgba(255,255,255,.16)!important;
    background:rgba(255,255,255,.08)!important;box-shadow:inset 0 1px 3px rgba(0,0,0,.55)!important;
    overflow:hidden!important;
  }
  .rvl-job-fill,.progress-fill{
    border-radius:999px!important;
    background:linear-gradient(90deg,#a1a1aa,#ffffff,#d4d4d8)!important;
    background-size:200% 100%!important;
    transition:width .22s var(--mg-ease)!important;
    position:relative!important;overflow:hidden!important;
    animation:mgFlow 2s linear infinite!important;
  }
  .rvl-job-fill:after,.progress-fill:after{
    content:"";position:absolute;inset:0;width:42%;
    background:linear-gradient(90deg,transparent,rgba(255,255,255,.75),transparent);
    animation:mgShimmer 1.25s ease-in-out infinite!important;
  }
  .rvl-job-head,.progress-row{
    padding-left:0!important;display:flex!important;align-items:center!important;
    justify-content:space-between!important;color:#a1a1aa!important;font-size:12.5px!important;
  }
  .rvl-job-head strong,.progress-row span:first-child{color:#ffffff!important;font-weight:600!important}
  .rvl-glass-spinner{
    display:inline-block;width:13px;height:13px;border-radius:50%;margin-right:8px;vertical-align:-2px;
    border:2px solid rgba(255,255,255,.22);border-top-color:#ffffff;
    animation:mgSpin .72s linear infinite;
  }
  @keyframes mgFlow{0%{background-position:0 50%}100%{background-position:200% 50%}}
  @keyframes mgShimmer{from{transform:translateX(-140%)}to{transform:translateX(320%)}}

  /* ===== Clarity Studio & Inspector ===== */
  .panel-head{border-bottom:1px solid rgba(255,255,255,.1)!important;background:rgba(255,255,255,.025)!important}
  .dropzone{border-style:dashed!important;border-color:rgba(255,255,255,.24)!important;background:rgba(255,255,255,.025)!important;border-radius:20px!important}
  .dropzone:hover,.dropzone.drag{background:rgba(255,255,255,.07)!important;border-color:rgba(255,255,255,.55)!important}
  .drop-icon{border-radius:16px!important;border:1px solid rgba(255,255,255,.2)!important;background:rgba(255,255,255,.07)!important;color:#fff!important;box-shadow:var(--mg-bevel)!important}
  .segmented,.mini-segmented{border-radius:14px!important;border:1px solid var(--mg-border)!important;background:rgba(255,255,255,.03)!important}
  .segmented button,.mini-segmented button{border-radius:10px!important;font-weight:600!important}
  .segmented button.active,.mini-segmented button.active{background:#ffffff!important;color:#000000!important;box-shadow:none!important}
  .mode{border-radius:20px!important}
  .mode.active{border-color:rgba(255,255,255,.55)!important;background:rgba(255,255,255,.10)!important}
  .mode-badge{border-radius:999px!important}
  .mode-check,.switch,.switch i{border-radius:999px!important}
  .mode.active .mode-check{border-color:#fff!important}
  .preview{border-radius:22px!important;border:1px solid var(--mg-border)!important;background:#050505!important;box-shadow:var(--mg-shadow)!important}
  .spec{border-radius:16px!important}
  .result{border-radius:20px!important;background:rgba(255,255,255,.08)!important;border-color:rgba(255,255,255,.32)!important}

  /* ===== Footer & Toast ===== */
  .footer{border-top:1px solid rgba(255,255,255,.1)!important;color:#71717a!important}
  .rvl-credit span{
    background:linear-gradient(90deg,#71717a,#ffffff,#a1a1aa,#71717a)!important;
    background-size:200% auto!important;-webkit-background-clip:text!important;background-clip:text!important;
    color:transparent!important;text-shadow:none!important;animation:rvlCredit 8s linear infinite!important;
  }
  .text-link{color:#a1a1aa!important}
  .text-link:hover{color:#ffffff!important}
  .toast{
    border-radius:999px!important;border:1px solid rgba(255,255,255,.35)!important;
    background:#ffffff!important;color:#000000!important;
    box-shadow:0 18px 44px rgba(0,0,0,.6)!important;
  }

  /* ===== Cross-Device Responsive Guarantees ===== */
  @media(max-width:960px){.studio{grid-template-columns:1fr!important}}
  @media(max-width:700px){
    .shell{width:min(calc(100% - 24px),1160px)!important}
    .nav{height:58px!important;margin-top:12px!important;padding:0 10px 0 14px!important}
    .brand{font-size:17px!important}
    .brand-mark{width:28px!important;height:28px!important}
    .download-card{padding:18px!important;border-radius:22px!important}
    .home-info-item+.home-info-item{border-left:0!important;border-top:1px solid rgba(255,255,255,.1)!important}
  }
  @media(max-width:380px){
    .shell{width:min(calc(100% - 18px),1160px)!important}
    .lang button{padding:5px 8px!important;font-size:11px!important}
  }
  @media(prefers-reduced-motion:reduce){
    #rvl-liquid-canvas,.eyebrow-dot,.rvl-job-fill,.progress-fill,.rvl-job-fill:after,.progress-fill:after,.rvl-glass-spinner,.rvl-reveal,.rvl-intro,.rvl-intro-core,.rvl-intro-lens:before,.rvl-intro-halo,.rvl-intro-track i{animation:none!important;transition:none!important}
    .rvl-reveal{opacity:1!important;transform:none!important}
  }
  `;

  function installStyle(){
    const existing=document.querySelector('#rvl-mono-glass-style');
    if(existing){document.head.appendChild(existing);return}
    const style=document.createElement('style');
    style.id='rvl-mono-glass-style';
    style.textContent=CSS;
    document.head.appendChild(style);
  }

  /* ===== Interactive Monochrome Liquid Silk / Chrome Waves Canvas ===== */
  function installInteractiveCanvas(){
    if(document.querySelector('#rvl-liquid-canvas'))return;
    const canvas=document.createElement('canvas');
    canvas.id='rvl-liquid-canvas';
    canvas.setAttribute('aria-hidden','true');
    const vig=document.createElement('div');
    vig.className='rvl-mono-vignette';
    vig.setAttribute('aria-hidden','true');
    document.body.prepend(vig);
    document.body.prepend(canvas);

    const ctx=canvas.getContext('2d',{alpha:false});
    if(!ctx)return;

    const reduce=window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w=0,h=0,dpr=1;
    const pointer={x:.5,y:.4,tx:.5,ty:.4,active:false,energy:0};

    function resize(){
      dpr=Math.min(window.devicePixelRatio||1,1.75);
      w=window.innerWidth;h=window.innerHeight;
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    resize();
    window.addEventListener('resize',resize,{passive:true});

    const onMove=(cx,cy)=>{
      pointer.tx=cx/Math.max(w,1);
      pointer.ty=cy/Math.max(h,1);
      pointer.active=true;
      pointer.energy=Math.min(1,pointer.energy+0.25);
    };
    window.addEventListener('pointermove',e=>onMove(e.clientX,e.clientY),{passive:true});
    window.addEventListener('touchmove',e=>{
      if(e.touches && e.touches[0]) onMove(e.touches[0].clientX,e.touches[0].clientY);
    },{passive:true});

    let t=0,raf=0;
    function draw(){
      t+=0.0085;
      pointer.x+=(pointer.tx-pointer.x)*0.06;
      pointer.y+=(pointer.ty-pointer.y)*0.06;
      pointer.energy*=0.96;

      ctx.fillStyle='#000000';
      ctx.fillRect(0,0,w,h);

      // Soft sculptural liquid silver caustics that react to pointer
      const px=pointer.x*w, py=pointer.y*h;
      const g1=ctx.createRadialGradient(
        w*0.22+Math.sin(t*0.7)*w*0.08+(pointer.x-0.5)*90,
        h*0.18+Math.cos(t*0.6)*h*0.06+(pointer.y-0.5)*70,
        0,
        w*0.28,h*0.24,Math.max(w,h)*0.68
      );
      g1.addColorStop(0,'rgba(255,255,255,0.20)');
      g1.addColorStop(0.42,'rgba(215,215,222,0.075)');
      g1.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g1;
      ctx.fillRect(0,0,w,h);

      const g2=ctx.createRadialGradient(
        w*0.80+Math.cos(t*0.55)*w*0.07-(pointer.x-0.5)*80,
        h*0.72+Math.sin(t*0.5)*h*0.07-(pointer.y-0.5)*60,
        0,
        w*0.76,h*0.68,Math.max(w,h)*0.62
      );
      g2.addColorStop(0,'rgba(245,245,250,0.16)');
      g2.addColorStop(0.45,'rgba(170,170,180,0.055)');
      g2.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g2;
      ctx.fillRect(0,0,w,h);

      // Interactive pointer liquid glow
      if(pointer.active){
        const pg=ctx.createRadialGradient(px,py,0,px,py,Math.min(w,h)*0.42);
        pg.addColorStop(0,`rgba(255,255,255,${0.065+pointer.energy*0.04})`);
        pg.addColorStop(0.5,'rgba(255,255,255,0.018)');
        pg.addColorStop(1,'rgba(0,0,0,0)');
        ctx.fillStyle=pg;
        ctx.fillRect(0,0,w,h);
      }

      // Flowing monochrome glass ribbons (smooth sine harmonics + pointer repulsion/bend)
      const ribbons=w<700?4:6;
      const step=w<700?36:28;
      for(let r=0;r<ribbons;r++){
        const baseY=h*(0.16+r*(0.72/ribbons));
        const amp=26+r*11;
        ctx.beginPath();
        for(let x=-step;x<=w+step;x+=step){
          const nx=x/Math.max(w,1);
          let y=baseY
            +Math.sin(nx*4.2+t*(1.0+r*0.14)+r*1.3)*amp
            +Math.cos(nx*2.1-t*0.75+r)*amp*0.48;
          const dx=x-px, dy=y-py;
          const dist=Math.hypot(dx,dy);
          const radius=Math.min(w,h)*0.34;
          if(dist<radius){
            const pull=(1-dist/radius)*(1-dist/radius)*(34+pointer.energy*18);
            y+=(dy>=0?1:-1)*pull*0.65;
          }
          if(x===-step)ctx.moveTo(x,y);
          else ctx.lineTo(x,y);
        }
        const alpha=0.095+(r%2)*0.055;
        ctx.strokeStyle=`rgba(255,255,255,${alpha})`;
        ctx.lineWidth=1.35;
        ctx.stroke();
      }

      if(!reduce && !document.hidden) raf=requestAnimationFrame(draw);
    }

    draw();
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden){cancelAnimationFrame(raf)}
      else if(!reduce){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)}
    });
  }

  function playIntro(){
    if(sessionStorage.getItem('rvl-mono-intro')==='1')return;
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    sessionStorage.setItem('rvl-mono-intro','1');
    const el=document.createElement('div');
    el.id='rvl-intro-splash';
    el.className='rvl-intro';
    el.setAttribute('aria-hidden','true');
    el.innerHTML='<div class="rvl-intro-core"><div class="rvl-intro-halo"></div><div class="rvl-intro-lens"><span>R</span></div><div class="rvl-intro-label">RVL HD</div><div class="rvl-intro-track"><i></i></div></div>';
    document.body.appendChild(el);
    setTimeout(()=>el.classList.add('done'),840);
    setTimeout(()=>el.remove(),1480);
  }

  let routeBar=null,routeTimer=null;
  function ensureRouteBar(){
    if(routeBar && document.body.contains(routeBar))return routeBar;
    routeBar=document.createElement('div');
    routeBar.id='rvl-route-bar';
    routeBar.className='rvl-route-bar';
    routeBar.setAttribute('aria-hidden','true');
    routeBar.innerHTML='<i></i>';
    document.body.appendChild(routeBar);
    return routeBar;
  }
  function startRouteBar(){
    const b=ensureRouteBar();
    clearTimeout(routeTimer);
    b.classList.remove('finish');
    void b.offsetWidth;
    b.classList.add('active');
    routeTimer=setTimeout(finishRouteBar,2400);
  }
  function finishRouteBar(){
    const b=ensureRouteBar();
    clearTimeout(routeTimer);
    b.classList.add('finish');
    routeTimer=setTimeout(()=>b.classList.remove('active','finish'),360);
  }

  function applyStagger(){
    const targets=document.querySelectorAll('main .home-hero-copy, main .home-universal, main .home-tool-card, main .home-info-strip, main .downloader-head, main .download-card, main .page-hero, main .panel');
    targets.forEach((el,idx)=>{
      el.classList.remove('rvl-reveal');
      el.style.setProperty('--rvl-d',`${Math.min(idx*42,340)}ms`);
      void el.offsetWidth;
      el.classList.add('rvl-reveal');
    });
  }

  function decorateProgress(root=document){
    root.querySelectorAll?.('.rvl-job-head strong, .progress-row span:first-child').forEach(el=>{
      if(el.querySelector('.rvl-glass-spinner'))return;
      const sp=document.createElement('span');
      sp.className='rvl-glass-spinner';
      sp.setAttribute('aria-hidden','true');
      el.prepend(sp);
    });
  }

  function syncBusyStatus(){
    const busyRe=/memeriksa|mengecek|checking|loading|menyiapkan|memproses|mengunduh|downloading|converting|fetching|sedang/i;
    document.querySelectorAll('.download-status-text').forEach(el=>{
      const txt=(el.textContent||'').trim();
      const isBusy=Boolean(txt) && !el.classList.contains('error') && busyRe.test(txt);
      el.classList.toggle('lg-busy',isBusy);
    });
  }

  function bindGlassSheen(){
    document.addEventListener('pointermove',e=>{
      const card=e.target.closest?.('.home-tool-card,.home-universal,.download-card');
      if(!card)return;
      const r=card.getBoundingClientRect();
      card.style.setProperty('--mx',`${((e.clientX-r.left)/r.width)*100}%`);
      card.style.setProperty('--my',`${((e.clientY-r.top)/r.height)*100}%`);
    },{passive:true});
  }

  function install(){
    installStyle();
    setTimeout(installStyle,0);
    setTimeout(installStyle,120);
    installInteractiveCanvas();
    playIntro();
    ensureRouteBar();
    applyStagger();
    decorateProgress();
    syncBusyStatus();
    bindGlassSheen();

    document.addEventListener('click',e=>{
      const a=e.target.closest?.('a[href]');
      if(!a||a.target==='_blank'||a.hasAttribute('download'))return;
      const raw=a.getAttribute('href')||'';
      if(raw.startsWith('#')||raw.startsWith('mailto:')||raw.startsWith('tel:'))return;
      try{
        const u=new URL(raw,location.href);
        if(u.origin===location.origin && u.pathname!==location.pathname) startRouteBar();
      }catch{}
    },true);

    const observer=new MutationObserver(()=>{
      decorateProgress();
      syncBusyStatus();
    });
    observer.observe(document.body,{childList:true,subtree:true,characterData:true});

    window.addEventListener('rvl:route',()=>{
      finishRouteBar();
      setTimeout(()=>{
        applyStagger();
        decorateProgress();
        syncBusyStatus();
      },20);
    });
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
})();
