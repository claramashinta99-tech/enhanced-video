(()=>{
  if(window.__RVL_LIGHT_GLASS__) return;
  window.__RVL_LIGHT_GLASS__=true;
  window.__RVL_PIXEL__=true;

  const CSS=String.raw`
  :root{
    --lg-font:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","SF Pro Rounded","Helvetica Neue",system-ui,sans-serif;
    --lg-bg:#f5f5f7;
    --lg-border:rgba(0,0,0,.095);
    --lg-border-hi:rgba(0,0,0,.22);
    --lg-bevel:inset 0 1.5px 0 rgba(255,255,255,.96),inset 0 -1px 0 rgba(0,0,0,.05),inset 1px 0 0 rgba(255,255,255,.72),inset -1px 0 0 rgba(255,255,255,.5);
    --lg-shadow:0 20px 52px rgba(0,0,0,.075),0 2px 8px rgba(0,0,0,.04);
    --lg-text:#09090b;
    --lg-muted:#52525b;
    --lg-soft:#71717a;
    --lg-ease:cubic-bezier(.22,1,.36,1);
  }

  html{background:#f5f5f7!important;font-family:var(--lg-font)!important;max-width:100%!important;overflow-x:clip!important}
  body{
    background:linear-gradient(180deg,#ffffff 0%,#f5f5f7 52%,#ececf1 100%)!important;
    color:var(--lg-text)!important;
    font-family:var(--lg-font)!important;
    -webkit-font-smoothing:antialiased!important;
    -moz-osx-font-smoothing:grayscale!important;
    text-rendering:optimizeLegibility!important;
    letter-spacing:-.012em!important;
    max-width:100%!important;overflow-x:clip!important;
  }
  body *,button,input,select,textarea,.btn,h1,h2,h3,h4,.brand,.page-title,.home-title,.downloader-head h1{
    font-family:var(--lg-font)!important;
  }
  body:before,#rvl-ambient-bg{display:none!important}
  body>.shell,body>main,body>.toast,body>.rvl-credit{position:relative;z-index:2!important}

  /* ===== Interactive Light Liquid Silk Canvas ===== */
  #rvl-liquid-canvas{
    position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;
    display:block;background:transparent;
  }
  .rvl-light-vignette{
    position:fixed;inset:0;z-index:1;pointer-events:none;
    background:radial-gradient(ellipse 90% 75% at 50% 25%,transparent 45%,rgba(220,220,228,.32) 100%);
  }
  .clickable-rvl{position:relative;overflow:hidden;-webkit-tap-highlight-color:transparent}
  .clickable-rvl.rvl-press{transform:scale(.965)!important}
  .clickable-rvl .rvl-ripple{position:absolute;pointer-events:none;border-radius:50%;width:12px;height:12px;transform:translate(-50%,-50%) scale(0);background:radial-gradient(circle,rgba(0,0,0,.14),rgba(0,0,0,.05) 45%,transparent 70%);animation:rvlRipple .52s ease-out forwards;z-index:8}
  @keyframes rvlRipple{to{transform:translate(-50%,-50%) scale(12);opacity:0}}
  .rvl-credit{width:min(calc(100% - 32px),1160px);margin:18px auto 28px;text-align:center;color:#71717a;font-size:12px;letter-spacing:.01em}
  @keyframes rvlCredit{to{background-position:200% center}}

  /* ===== Architectural White Liquid Glass Intro ===== */
  .rvl-intro{
    position:fixed;inset:0;z-index:99999;display:grid;place-items:center;
    background:radial-gradient(circle at 50% 42%,#ffffff 0%,#f0f0f3 75%);
    transition:opacity .58s var(--lg-ease),transform .58s var(--lg-ease),filter .58s var(--lg-ease);
  }
  .rvl-intro.done{opacity:0;transform:scale(1.03);filter:blur(10px);pointer-events:none}
  .rvl-intro-core{
    position:relative;display:flex;flex-direction:column;align-items:center;gap:18px;
    animation:lgIntroIn .62s var(--lg-ease) both;
  }
  .rvl-intro-lens{
    position:relative;width:82px;height:82px;border-radius:26px;
    display:grid;place-items:center;
    background:linear-gradient(145deg,rgba(255,255,255,.95),rgba(236,236,240,.72));
    border:1px solid rgba(0,0,0,.11);
    box-shadow:0 24px 56px rgba(0,0,0,.10),var(--lg-bevel);
    backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);
    overflow:hidden;
  }
  .rvl-intro-lens:before{
    content:"";position:absolute;inset:-45%;
    background:linear-gradient(115deg,transparent 32%,rgba(255,255,255,.95) 50%,transparent 68%);
    transform:translateX(-115%);animation:lgSweep .85s var(--lg-ease) .1s forwards;
  }
  .rvl-intro-lens span{
    position:relative;font-size:34px;font-weight:700;letter-spacing:-.05em;color:#09090b;
  }
  .rvl-intro-halo{
    position:absolute;top:0;width:82px;height:82px;border-radius:26px;
    border:1px solid rgba(0,0,0,.18);
    animation:lgHalo .9s var(--lg-ease) .08s forwards;
  }
  .rvl-intro-label{
    font-size:13px;font-weight:600;letter-spacing:.32em;padding-left:.32em;color:#3f3f46;
  }
  .rvl-intro-track{
    width:96px;height:2.5px;border-radius:999px;background:rgba(0,0,0,.1);overflow:hidden;
  }
  .rvl-intro-track i{
    display:block;height:100%;width:100%;background:#09090b;
    transform-origin:left;animation:lgFill .74s var(--lg-ease) forwards;
  }
  @keyframes lgIntroIn{from{opacity:0;transform:translateY(14px) scale(.93)}to{opacity:1;transform:none}}
  @keyframes lgSweep{to{transform:translateX(125%)}}
  @keyframes lgHalo{from{transform:scale(1);opacity:.55}to{transform:scale(1.62);opacity:0}}
  @keyframes lgFill{from{transform:scaleX(0)}to{transform:scaleX(1)}}

  /* ===== Top Route Loading Bar ===== */
  .rvl-route-bar{
    position:fixed;top:0;left:0;right:0;height:2.5px;z-index:99990;pointer-events:none;
    opacity:0;transition:opacity .24s ease;
  }
  .rvl-route-bar.active{opacity:1}
  .rvl-route-bar i{
    display:block;height:100%;width:100%;transform-origin:left;transform:scaleX(0);
    background:linear-gradient(90deg,#71717a,#09090b);
    transition:transform .4s var(--lg-ease);
  }
  .rvl-route-bar.active i{transform:scaleX(.78)}
  .rvl-route-bar.finish i{transform:scaleX(1)}

  /* ===== Staggered Entrance Reveal ===== */
  .rvl-reveal{
    opacity:0;transform:translateY(16px);
    animation:lgReveal .56s var(--lg-ease) var(--rvl-d,0ms) forwards;
  }
  @keyframes lgReveal{to{opacity:1;transform:none}}

  /* ===== Floating White Liquid Glass Navbar ===== */
  .shell{width:min(calc(100% - 28px),1160px)!important}
  .nav{
    height:64px!important;margin-top:16px!important;padding:0 14px 0 18px!important;
    border-radius:999px!important;
    border:1px solid rgba(0,0,0,.09)!important;
    background:linear-gradient(180deg,rgba(255,255,255,.82),rgba(255,255,255,.62))!important;
    backdrop-filter:blur(28px) saturate(140%)!important;-webkit-backdrop-filter:blur(28px) saturate(140%)!important;
    box-shadow:0 12px 34px rgba(0,0,0,.06),var(--lg-bevel)!important;
  }
  .brand{font-size:18px!important;font-weight:700!important;letter-spacing:-.035em!important;color:#09090b!important;text-shadow:none!important}
  .brand-mark{
    width:32px!important;height:32px!important;border-radius:10px!important;
    border:1px solid rgba(0,0,0,.14)!important;
    background:linear-gradient(145deg,#ffffff,#e4e4e7)!important;
    box-shadow:var(--lg-bevel),0 4px 12px rgba(0,0,0,.08)!important;
    animation:none!important;
  }
  .brand-mark:before{display:none!important}
  .brand-mark:after{color:#09090b!important;font-size:14px!important;font-weight:700!important}
  .nav-link{
    border-radius:999px!important;border:1px solid transparent!important;background:transparent!important;
    box-shadow:none!important;color:#52525b!important;font-weight:500!important;padding:8px 14px!important;
  }
  .nav-link:hover{color:#09090b!important;background:rgba(0,0,0,.05)!important;border-color:rgba(0,0,0,.08)!important}
  .lang,.music-toggle{
    border-radius:999px!important;border:1px solid rgba(0,0,0,.1)!important;
    background:rgba(255,255,255,.72)!important;box-shadow:inset 0 1px 0 #fff!important;
    backdrop-filter:blur(16px)!important;-webkit-backdrop-filter:blur(16px)!important;
  }
  .lang button{border-radius:999px!important;color:#71717a!important;font-weight:600!important;padding:6px 11px!important}
  .lang button.active{background:#09090b!important;color:#ffffff!important;box-shadow:0 2px 8px rgba(0,0,0,.18)!important}
  .music-toggle{color:#52525b!important}
  .music-toggle:not(.off){background:#09090b!important;border-color:#09090b!important;color:#ffffff!important;box-shadow:0 4px 14px rgba(0,0,0,.16)!important}

  /* ===== Crisp Editorial Light Typography (Full iPhone SF Pro) ===== */
  h1,.page-title,.downloader-head h1,.home-title{
    font-weight:700!important;letter-spacing:-.045em!important;text-shadow:none!important;
    color:#09090b!important;background:none!important;-webkit-text-fill-color:initial!important;
  }
  .home-title-line:last-child{
    color:#71717a!important;background:none!important;-webkit-text-fill-color:initial!important;
    text-shadow:none!important;
  }
  .home-lead,.page-sub,.downloader-head p,.home-section-head p{color:#52525b!important;font-weight:400!important}
  .eyebrow{
    border-radius:999px!important;border:1px solid rgba(0,0,0,.1)!important;
    background:linear-gradient(180deg,rgba(255,255,255,.9),rgba(255,255,255,.68))!important;
    color:#27272a!important;box-shadow:var(--lg-bevel),0 4px 14px rgba(0,0,0,.04)!important;
    backdrop-filter:blur(20px)!important;-webkit-backdrop-filter:blur(20px)!important;
    padding:7px 14px!important;font-size:11px!important;font-weight:600!important;letter-spacing:.09em!important;
  }
  .small-label{
    border:0!important;background:transparent!important;box-shadow:none!important;padding:0!important;
    color:#71717a!important;font-size:11px!important;font-weight:600!important;letter-spacing:.14em!important;
  }
  .eyebrow-dot{
    border-radius:50%!important;background:#09090b!important;
    box-shadow:none!important;animation:lgBreath 2.6s ease-in-out infinite!important;
  }
  @keyframes lgBreath{0%,100%{opacity:1}50%{opacity:.32}}

  /* ===== Tactile Light Liquid Glass Buttons ===== */
  .btn{
    border-radius:999px!important;
    border:1px solid rgba(0,0,0,.12)!important;
    background:linear-gradient(180deg,rgba(255,255,255,.92),rgba(244,244,247,.76))!important;
    color:#09090b!important;
    box-shadow:0 8px 22px rgba(0,0,0,.06),var(--lg-bevel)!important;
    backdrop-filter:blur(22px)!important;-webkit-backdrop-filter:blur(22px)!important;
    font-weight:600!important;letter-spacing:-.01em!important;
    transition:transform .24s var(--lg-ease),background .2s ease,border-color .2s ease,box-shadow .24s ease!important;
  }
  .btn:hover{
    transform:translateY(-2px)!important;
    background:#ffffff!important;
    border-color:rgba(0,0,0,.24)!important;
    box-shadow:0 14px 30px rgba(0,0,0,.10),var(--lg-bevel)!important;
    filter:none!important;
  }
  .btn:active,.btn.rvl-press{transform:scale(.965)!important}
  .btn.primary{
    background:linear-gradient(180deg,#18181b 0%,#09090b 100%)!important;
    color:#ffffff!important;border-color:#09090b!important;
    box-shadow:0 12px 28px rgba(0,0,0,.20),inset 0 1px 0 rgba(255,255,255,.18)!important;
  }
  .btn.primary:hover{
    background:#000000!important;
    box-shadow:0 16px 36px rgba(0,0,0,.26),inset 0 1px 0 rgba(255,255,255,.22)!important;
  }

  /* ===== True White / Frosted Liquid Glass Surfaces ===== */
  .home-universal,.home-tool-card,.home-info-strip,.download-card,.panel,.feature,.spec,.mode,.file-meta,.dropzone,.result,.carousel-card{
    border-radius:26px!important;
    border:1px solid var(--lg-border)!important;
    background:linear-gradient(155deg,rgba(255,255,255,.82) 0%,rgba(255,255,255,.52) 55%,rgba(255,255,255,.70) 100%)!important;
    backdrop-filter:blur(28px) saturate(140%)!important;-webkit-backdrop-filter:blur(28px) saturate(140%)!important;
    box-shadow:var(--lg-shadow),var(--lg-bevel)!important;
  }
  .home-tool-card,.home-universal,.download-card{
    position:relative!important;overflow:hidden!important;
  }
  .home-tool-card:after,.home-universal:after,.download-card:after{
    content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;
    background:radial-gradient(280px circle at var(--mx,50%) var(--my,0%),rgba(255,255,255,.85),transparent 62%);
    opacity:0;transition:opacity .3s ease;
  }
  .home-tool-card:hover:after,.home-universal:hover:after,.download-card:hover:after{opacity:1}
  .home-tool-card:hover{
    transform:translateY(-4px)!important;
    border-color:var(--lg-border-hi)!important;
    background:linear-gradient(155deg,rgba(255,255,255,.94) 0%,rgba(255,255,255,.68) 55%,rgba(255,255,255,.84) 100%)!important;
    box-shadow:0 26px 60px rgba(0,0,0,.11),var(--lg-bevel)!important;
  }
  .download-card:before{display:none!important}
  .home-tool-symbol{
    width:54px!important;height:54px!important;border-radius:16px!important;
    border:1px solid rgba(0,0,0,.09)!important;
    background:linear-gradient(145deg,#ffffff,#ededf0)!important;
    box-shadow:var(--lg-bevel),0 6px 16px rgba(0,0,0,.06)!important;
  }
  .home-tool-symbol img{
    width:32px!important;height:32px!important;
    filter:grayscale(1) contrast(1.2) brightness(.35)!important;
    transition:filter .25s ease,transform .25s var(--lg-ease)!important;
  }
  .home-tool-symbol img[src*="x.svg"],.home-universal-platforms>span img[src*="x.svg"]{
    filter:invert(1) contrast(1.2)!important;
  }
  .home-tool-card:hover .home-tool-symbol img{filter:grayscale(0) contrast(1) brightness(1)!important;transform:scale(1.06)}
  .home-tool-card:hover .home-tool-symbol img[src*="x.svg"]{filter:invert(1) contrast(1.2)!important;transform:scale(1.06)}
  .home-universal-platforms>span{
    border-radius:16px!important;border:1px solid rgba(0,0,0,.08)!important;
    background:linear-gradient(180deg,rgba(255,255,255,.88),rgba(244,244,247,.65))!important;
    box-shadow:inset 0 1px 0 #fff,0 3px 10px rgba(0,0,0,.04)!important;
    transition:transform .22s var(--lg-ease),border-color .2s ease,background .2s ease!important;
  }
  .home-universal-platforms>span img{filter:grayscale(1) brightness(.35) contrast(1.2)!important;transition:filter .22s ease!important}
  .home-universal-platforms>span:hover{transform:translateY(-2px);border-color:rgba(0,0,0,.22)!important;background:#ffffff!important}
  .home-universal-platforms>span:hover img{filter:grayscale(0) brightness(1) contrast(1)!important}
  .home-universal-platforms>span:hover img[src*="x.svg"]{filter:invert(1) contrast(1.2)!important}
  .home-tool-status,.status-pill.live{
    border-radius:999px!important;border:1px solid rgba(0,0,0,.12)!important;
    background:rgba(0,0,0,.045)!important;color:#18181b!important;box-shadow:none!important;
  }
  .home-universal-types span{
    border-radius:999px!important;border:1px solid rgba(0,0,0,.09)!important;
    background:rgba(255,255,255,.72)!important;color:#3f3f46!important;
  }
  .home-info-item+.home-info-item{border-color:rgba(0,0,0,.08)!important}

  /* ===== Inputs, Selects & Media Cards ===== */
  .download-input,.quality-select,.audio-mode,input,select{
    border-radius:16px!important;
    border:1px solid rgba(0,0,0,.13)!important;
    background:rgba(255,255,255,.86)!important;
    color:#09090b!important;
    box-shadow:inset 0 1px 3px rgba(0,0,0,.05),0 1px 0 #ffffff!important;
    backdrop-filter:blur(16px)!important;-webkit-backdrop-filter:blur(16px)!important;
    transition:border-color .2s ease,box-shadow .2s ease,background .2s ease!important;
  }
  .download-input::placeholder,input::placeholder{color:#a1a1aa!important}
  .download-input:focus,.quality-select:focus,.audio-mode:focus,input:focus,select:focus{
    border-color:#09090b!important;
    background:#ffffff!important;
    box-shadow:0 0 0 3px rgba(0,0,0,.08),inset 0 1px 2px rgba(0,0,0,.04)!important;
  }
  select option{background:#ffffff;color:#09090b}
  .media-card.show{
    border-top:1px solid rgba(0,0,0,.09)!important;padding-top:18px!important;
    animation:lgReveal .4s var(--lg-ease) both;
  }
  .media-title{color:#09090b!important}
  .media-meta{color:#52525b!important}
  .media-thumb{
    border-radius:16px!important;border:1px solid rgba(0,0,0,.1)!important;
    box-shadow:0 12px 28px rgba(0,0,0,.12)!important;
  }
  .download-status-text{color:#52525b!important;font-size:13px!important;font-weight:500!important}
  .download-status-text.lg-busy{display:inline-flex;align-items:center;gap:9px;color:#09090b!important}
  .download-status-text.lg-busy:before{
    content:"";width:14px;height:14px;border-radius:50%;flex:none;
    border:2px solid rgba(0,0,0,.16);border-top-color:#09090b;
    animation:lgSpin .72s linear infinite;
  }
  .download-status-text.error{
    color:#b91c1c!important;background:rgba(239,68,68,.08)!important;
    border:1px solid rgba(239,68,68,.26)!important;border-radius:14px!important;
    padding:10px 14px!important;box-shadow:none!important;
  }
  @keyframes lgSpin{to{transform:rotate(360deg)}}

  /* ===== Monochrome Light Liquid Progress Bar & Spinner ===== */
  .rvl-job-progress,.progress-wrap{
    position:relative!important;border-top:1px solid rgba(0,0,0,.09)!important;
    padding-top:16px!important;margin-top:16px!important;
  }
  .rvl-job-progress.show,.progress-wrap.show{min-height:0!important;animation:lgReveal .34s var(--lg-ease) both}
  .rvl-job-track,.progress-bar{
    height:8px!important;border-radius:999px!important;
    border:1px solid rgba(0,0,0,.08)!important;
    background:rgba(0,0,0,.07)!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.08)!important;
    overflow:hidden!important;
  }
  .rvl-job-fill,.progress-fill{
    border-radius:999px!important;
    background:linear-gradient(90deg,#52525b,#09090b,#3f3f46)!important;
    background-size:200% 100%!important;
    transition:width .22s var(--lg-ease)!important;
    position:relative!important;overflow:hidden!important;
    animation:lgFlow 2s linear infinite!important;
  }
  .rvl-job-fill:after,.progress-fill:after{
    content:"";position:absolute;inset:0;width:42%;
    background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);
    animation:lgShimmer 1.25s ease-in-out infinite!important;
  }
  .rvl-job-head,.progress-row{
    padding-left:0!important;display:flex!important;align-items:center!important;
    justify-content:space-between!important;color:#52525b!important;font-size:12.5px!important;
  }
  .rvl-job-head strong,.progress-row span:first-child{color:#09090b!important;font-weight:600!important}
  .rvl-glass-spinner{
    display:inline-block;width:13px;height:13px;border-radius:50%;margin-right:8px;vertical-align:-2px;
    border:2px solid rgba(0,0,0,.16);border-top-color:#09090b;
    animation:lgSpin .72s linear infinite;
  }
  @keyframes lgFlow{0%{background-position:0 50%}100%{background-position:200% 50%}}
  @keyframes lgShimmer{from{transform:translateX(-140%)}to{transform:translateX(320%)}}

  /* ===== Clarity Studio & Inspector (Light Glass) ===== */
  .panel-head{border-bottom:1px solid rgba(0,0,0,.08)!important;background:rgba(255,255,255,.5)!important}
  .dropzone{border-style:dashed!important;border-color:rgba(0,0,0,.2)!important;background:rgba(255,255,255,.58)!important;border-radius:20px!important}
  .dropzone:hover,.dropzone.drag{background:rgba(255,255,255,.92)!important;border-color:#09090b!important}
  .drop-icon{border-radius:16px!important;border:1px solid rgba(0,0,0,.1)!important;background:#ffffff!important;color:#09090b!important;box-shadow:var(--lg-bevel),0 4px 12px rgba(0,0,0,.05)!important}
  .segmented,.mini-segmented{border-radius:14px!important;border:1px solid var(--lg-border)!important;background:rgba(0,0,0,.045)!important}
  .segmented button,.mini-segmented button{border-radius:10px!important;font-weight:600!important;color:#52525b!important}
  .segmented button.active,.mini-segmented button.active{background:#09090b!important;color:#ffffff!important;box-shadow:0 2px 8px rgba(0,0,0,.15)!important}
  .mode{border-radius:20px!important}
  .mode.active{border-color:#09090b!important;background:#ffffff!important;box-shadow:0 12px 30px rgba(0,0,0,.08)!important}
  .mode-badge{border-radius:999px!important}
  .mode-check,.switch,.switch i{border-radius:999px!important}
  .mode.active .mode-check{border-color:#09090b!important}
  .preview{border-radius:22px!important;border:1px solid var(--lg-border)!important;background:#e8e8ec!important;box-shadow:var(--lg-shadow)!important}
  .spec{border-radius:16px!important}
  .result{border-radius:20px!important;background:#ffffff!important;border-color:rgba(0,0,0,.18)!important}

  /* ===== Footer & Toast ===== */
  .footer{border-top:1px solid rgba(0,0,0,.08)!important;color:#71717a!important}
  .rvl-credit span{
    background:linear-gradient(90deg,#71717a,#09090b,#52525b,#71717a)!important;
    background-size:200% auto!important;-webkit-background-clip:text!important;background-clip:text!important;
    color:transparent!important;text-shadow:none!important;animation:rvlCredit 8s linear infinite!important;
  }
  .text-link{color:#52525b!important}
  .text-link:hover{color:#09090b!important}
  .toast{
    border-radius:999px!important;border:1px solid rgba(0,0,0,.12)!important;
    background:#09090b!important;color:#ffffff!important;
    box-shadow:0 16px 40px rgba(0,0,0,.22)!important;
  }

  /* ===== Cross-Device Responsive Guarantees ===== */
  @media(max-width:960px){.studio{grid-template-columns:1fr!important}}
  @media(max-width:700px){
    .shell{width:min(calc(100% - 24px),1160px)!important}
    .nav{height:58px!important;margin-top:12px!important;padding:0 10px 0 14px!important}
    .brand{font-size:17px!important}
    .brand-mark{width:28px!important;height:28px!important}
    .download-card{padding:18px!important;border-radius:22px!important}
    .home-info-item+.home-info-item{border-left:0!important;border-top:1px solid rgba(0,0,0,.08)!important}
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

  function stripOldTheme(){
    const old=document.querySelector('#rvl-modern-ui');
    if(old)old.remove();
  }
  function installStyle(){
    stripOldTheme();
    const existing=document.querySelector('#rvl-light-glass-style');
    if(existing){document.head.appendChild(existing);return}
    const style=document.createElement('style');
    style.id='rvl-light-glass-style';
    style.textContent=CSS;
    document.head.appendChild(style);
  }

  /* ===== Interactive White / Silver Liquid Silk Canvas ===== */
  function installInteractiveCanvas(){
    if(document.querySelector('#rvl-liquid-canvas'))return;
    const canvas=document.createElement('canvas');
    canvas.id='rvl-liquid-canvas';
    canvas.setAttribute('aria-hidden','true');
    const vig=document.createElement('div');
    vig.className='rvl-light-vignette';
    vig.setAttribute('aria-hidden','true');
    document.body.prepend(vig);
    document.body.prepend(canvas);

    const ctx=canvas.getContext('2d');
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

      ctx.clearRect(0,0,w,h);

      // Soft sculptural silver-shadow liquid caustics reacting to pointer
      const px=pointer.x*w, py=pointer.y*h;
      const g1=ctx.createRadialGradient(
        w*0.20+Math.sin(t*0.7)*w*0.08+(pointer.x-0.5)*85,
        h*0.18+Math.cos(t*0.6)*h*0.06+(pointer.y-0.5)*65,
        0,
        w*0.26,h*0.24,Math.max(w,h)*0.64
      );
      g1.addColorStop(0,'rgba(0,0,0,0.065)');
      g1.addColorStop(0.45,'rgba(0,0,0,0.022)');
      g1.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g1;
      ctx.fillRect(0,0,w,h);

      const g2=ctx.createRadialGradient(
        w*0.82+Math.cos(t*0.55)*w*0.07-(pointer.x-0.5)*75,
        h*0.72+Math.sin(t*0.5)*h*0.07-(pointer.y-0.5)*55,
        0,
        w*0.76,h*0.68,Math.max(w,h)*0.58
      );
      g2.addColorStop(0,'rgba(0,0,0,0.055)');
      g2.addColorStop(0.48,'rgba(0,0,0,0.018)');
      g2.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g2;
      ctx.fillRect(0,0,w,h);

      // Interactive pointer studio highlight
      if(pointer.active){
        const pg=ctx.createRadialGradient(px,py,0,px,py,Math.min(w,h)*0.38);
        pg.addColorStop(0,`rgba(255,255,255,${0.72+pointer.energy*0.22})`);
        pg.addColorStop(0.55,'rgba(255,255,255,0.22)');
        pg.addColorStop(1,'rgba(255,255,255,0)');
        ctx.fillStyle=pg;
        ctx.fillRect(0,0,w,h);
      }

      // Flowing monochrome silver-graphite silk ribbons (interactive with pointer)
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
        const alpha=0.075+(r%2)*0.045;
        ctx.strokeStyle=`rgba(0,0,0,${alpha})`;
        ctx.lineWidth=1.3;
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
    if(sessionStorage.getItem('rvl-light-intro')==='1')return;
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    sessionStorage.setItem('rvl-light-intro','1');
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
    new MutationObserver(stripOldTheme).observe(document.head,{childList:true});
    document.addEventListener('DOMContentLoaded',()=>setTimeout(installStyle,0),{once:true});
    window.addEventListener('load',installStyle,{once:true});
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
