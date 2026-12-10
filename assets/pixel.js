(()=>{
  if(window.__RVL_GREY_GLASS__) return;
  window.__RVL_GREY_GLASS__=true;
  window.__RVL_PIXEL__=true;

  const CSS=String.raw`
  :root{
    --lg-font:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","SF Pro Rounded","Helvetica Neue",system-ui,sans-serif;
    --lg-bg:#c7ccd6;
    --lg-glass-bg:linear-gradient(145deg,rgba(255,255,255,.58) 0%,rgba(255,255,255,.26) 52%,rgba(255,255,255,.44) 100%);
    --lg-glass-bg-hi:linear-gradient(145deg,rgba(255,255,255,.74) 0%,rgba(255,255,255,.38) 52%,rgba(255,255,255,.58) 100%);
    --lg-glass-pill:linear-gradient(180deg,rgba(255,255,255,.64) 0%,rgba(255,255,255,.32) 100%);
    --lg-border:rgba(255,255,255,.72);
    --lg-border-hi:rgba(255,255,255,.96);
    --lg-bevel:inset 0 2px 1px rgba(255,255,255,.94),inset 0 -2px 4px rgba(15,20,32,.08),inset 1.5px 0 1px rgba(255,255,255,.68),inset -1px 0 2px rgba(15,20,32,.05);
    --lg-shadow:0 22px 54px rgba(15,20,32,.15),0 4px 14px rgba(15,20,32,.07);
    --lg-blur:blur(20px) saturate(155%) brightness(1.03);
    --lg-text:#0b0c10;
    --lg-muted:#3f434e;
    --lg-soft:#5b606e;
    --lg-ease:cubic-bezier(.22,1,.36,1);
  }

  html{background:#c7ccd6!important;font-family:var(--lg-font)!important;max-width:100%!important;overflow-x:clip!important}
  body{
    background:linear-gradient(160deg,#d3d7e0 0%,#c5cbd6 50%,#bac1ce 100%)!important;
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

  /* ===== Interactive Cool-Grey Liquid Silk Canvas ===== */
  #rvl-liquid-canvas{
    position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;
    display:block;background:transparent;
  }
  .rvl-light-vignette{
    position:fixed;inset:0;z-index:1;pointer-events:none;
    background:radial-gradient(ellipse 90% 78% at 50% 25%,rgba(255,255,255,.12) 0%,rgba(130,138,154,.24) 100%);
  }
  .clickable-rvl{position:relative;overflow:hidden;-webkit-tap-highlight-color:transparent}
  .clickable-rvl.rvl-press{transform:scale(.965)!important}
  .clickable-rvl .rvl-ripple{position:absolute;pointer-events:none;border-radius:50%;width:12px;height:12px;transform:translate(-50%,-50%) scale(0);background:radial-gradient(circle,rgba(255,255,255,.6),rgba(0,0,0,.08) 48%,transparent 70%);animation:rvlRipple .52s ease-out forwards;z-index:8}
  @keyframes rvlRipple{to{transform:translate(-50%,-50%) scale(12);opacity:0}}
  .rvl-credit{width:min(calc(100% - 32px),1160px);margin:18px auto 28px;text-align:center;color:var(--lg-soft);font-size:12px;letter-spacing:.01em}
  @keyframes rvlCredit{to{background-position:200% center}}

  /* ===== Architectural Thick Liquid Glass Intro ===== */
  .rvl-intro{
    position:fixed;inset:0;z-index:99999;display:grid;place-items:center;
    background:radial-gradient(circle at 50% 42%,#dcdfe6 0%,#bcc3d0 78%);
    transition:opacity .58s var(--lg-ease),transform .58s var(--lg-ease),filter .58s var(--lg-ease);
  }
  .rvl-intro.done{opacity:0;transform:scale(1.03);filter:blur(10px);pointer-events:none}
  .rvl-intro-core{
    position:relative;display:flex;flex-direction:column;align-items:center;gap:18px;
    animation:lgIntroIn .62s var(--lg-ease) both;
  }
  .rvl-intro-lens{
    position:relative;width:86px;height:86px;border-radius:28px;
    display:grid;place-items:center;
    background:var(--lg-glass-bg);
    border:1.5px solid var(--lg-border-hi);
    box-shadow:0 26px 60px rgba(15,20,32,.18),var(--lg-bevel);
    backdrop-filter:var(--lg-blur);-webkit-backdrop-filter:var(--lg-blur);
    overflow:hidden;
  }
  .rvl-intro-lens:before{
    content:"";position:absolute;inset:-45%;
    background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.95) 50%,transparent 70%);
    transform:translateX(-115%);animation:lgSweep .85s var(--lg-ease) .1s forwards;
  }
  .rvl-intro-lens span{
    position:relative;font-size:35px;font-weight:700;letter-spacing:-.05em;color:#0b0c10;
  }
  .rvl-intro-halo{
    position:absolute;top:0;width:86px;height:86px;border-radius:28px;
    border:1.5px solid rgba(255,255,255,.8);
    animation:lgHalo .9s var(--lg-ease) .08s forwards;
  }
  .rvl-intro-label{
    font-size:13px;font-weight:600;letter-spacing:.32em;padding-left:.32em;color:#272a33;
  }
  .rvl-intro-track{
    width:98px;height:3px;border-radius:999px;background:rgba(15,20,32,.12);overflow:hidden;
  }
  .rvl-intro-track i{
    display:block;height:100%;width:100%;background:#0b0c10;
    transform-origin:left;animation:lgFill .74s var(--lg-ease) forwards;
  }
  @keyframes lgIntroIn{from{opacity:0;transform:translateY(14px) scale(.93)}to{opacity:1;transform:none}}
  @keyframes lgSweep{to{transform:translateX(125%)}}
  @keyframes lgHalo{from{transform:scale(1);opacity:.7}to{transform:scale(1.62);opacity:0}}
  @keyframes lgFill{from{transform:scaleX(0)}to{transform:scaleX(1)}}

  /* ===== Top Route Loading Bar ===== */
  .rvl-route-bar{
    position:fixed;top:0;left:0;right:0;height:3px;z-index:99990;pointer-events:none;
    opacity:0;transition:opacity .24s ease;
  }
  .rvl-route-bar.active{opacity:1}
  .rvl-route-bar i{
    display:block;height:100%;width:100%;transform-origin:left;transform:scaleX(0);
    background:linear-gradient(90deg,#52525b,#0b0c10);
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

  /* ===== Floating Thick Liquid Glass Navbar ===== */
  .shell{width:min(calc(100% - 28px),1160px)!important}
  .nav{
    height:66px!important;margin-top:16px!important;padding:0 14px 0 18px!important;
    border-radius:999px!important;
    border:1.5px solid var(--lg-border)!important;
    background:var(--lg-glass-bg)!important;
    backdrop-filter:var(--lg-blur)!important;-webkit-backdrop-filter:var(--lg-blur)!important;
    box-shadow:0 16px 40px rgba(15,20,32,.12),var(--lg-bevel)!important;
  }
  .brand{font-size:18px!important;font-weight:700!important;letter-spacing:-.035em!important;color:#0b0c10!important;text-shadow:none!important}
  .brand-mark{
    width:33px!important;height:33px!important;border-radius:11px!important;
    border:1.5px solid rgba(255,255,255,.88)!important;
    background:linear-gradient(145deg,rgba(255,255,255,.85),rgba(220,224,232,.55))!important;
    box-shadow:var(--lg-bevel),0 6px 14px rgba(15,20,32,.10)!important;
    animation:none!important;
  }
  .brand-mark:before{display:none!important}
  .brand-mark:after{color:#0b0c10!important;font-size:14px!important;font-weight:700!important}
  .nav-link{
    border-radius:999px!important;border:1px solid transparent!important;background:transparent!important;
    box-shadow:none!important;color:#272a33!important;font-weight:500!important;padding:8px 14px!important;
  }
  .nav-link:hover{color:#0b0c10!important;background:rgba(255,255,255,.5)!important;border-color:rgba(255,255,255,.75)!important}
  .lang,.music-toggle,.rvl-tools-btn{
    border-radius:999px!important;border:1.5px solid rgba(255,255,255,.75)!important;
    background:var(--lg-glass-pill)!important;box-shadow:var(--lg-bevel),0 4px 12px rgba(15,20,32,.07)!important;
    backdrop-filter:blur(18px)!important;-webkit-backdrop-filter:blur(18px)!important;
    color:#0b0c10!important;
  }
  .lang button{border-radius:999px!important;color:#4a4f5c!important;font-weight:600!important;padding:6px 11px!important}
  .lang button.active{background:#0b0c10!important;color:#ffffff!important;box-shadow:0 3px 10px rgba(0,0,0,.22)!important}
  .music-toggle{color:#3f434e!important}
  .music-toggle:not(.off){background:#0b0c10!important;border-color:#0b0c10!important;color:#ffffff!important;box-shadow:0 6px 16px rgba(0,0,0,.2)!important}
  .rvl-tools-panel{
    border-radius:20px!important;border:1.5px solid var(--lg-border)!important;
    background:var(--lg-glass-bg-hi)!important;backdrop-filter:var(--lg-blur)!important;
    box-shadow:var(--lg-shadow),var(--lg-bevel)!important;
  }
  .rvl-tools-panel a{border-radius:12px!important;border:1px solid rgba(255,255,255,.5)!important;background:rgba(255,255,255,.35)!important;color:#0b0c10!important}
  .rvl-tools-panel a:hover{background:rgba(255,255,255,.75)!important;border-color:#fff!important}

  /* ===== Crisp Editorial Typography (Full iPhone SF Pro) ===== */
  h1,.page-title,.downloader-head h1,.home-title{
    font-weight:700!important;letter-spacing:-.045em!important;text-shadow:none!important;
    color:#0b0c10!important;background:none!important;-webkit-text-fill-color:initial!important;
  }
  .home-title-line:last-child{
    color:#525866!important;background:none!important;-webkit-text-fill-color:initial!important;
    text-shadow:none!important;
  }
  .home-lead,.page-sub,.downloader-head p,.home-section-head p{color:#3f434e!important;font-weight:400!important}
  .eyebrow{
    border-radius:999px!important;border:1.5px solid var(--lg-border)!important;
    background:var(--lg-glass-pill)!important;
    color:#181a20!important;box-shadow:var(--lg-bevel),0 6px 16px rgba(15,20,32,.08)!important;
    backdrop-filter:blur(22px)!important;-webkit-backdrop-filter:blur(22px)!important;
    padding:7px 14px!important;font-size:11px!important;font-weight:600!important;letter-spacing:.09em!important;
  }
  .small-label{
    border:0!important;background:transparent!important;box-shadow:none!important;padding:0!important;
    color:#525866!important;font-size:11px!important;font-weight:600!important;letter-spacing:.14em!important;
  }
  .eyebrow-dot{
    border-radius:50%!important;background:#0b0c10!important;
    box-shadow:none!important;animation:lgBreath 2.6s ease-in-out infinite!important;
  }
  @keyframes lgBreath{0%,100%{opacity:1}50%{opacity:.32}}

  /* ===== Tactile Thick Liquid Glass Buttons ===== */
  .btn{
    border-radius:999px!important;
    border:1.5px solid rgba(255,255,255,.78)!important;
    background:var(--lg-glass-pill)!important;
    color:#0b0c10!important;
    box-shadow:0 8px 22px rgba(15,20,32,.10),var(--lg-bevel)!important;
    font-weight:600!important;letter-spacing:-.01em!important;
    transition:transform .22s var(--lg-ease),background .2s ease,border-color .2s ease,box-shadow .22s ease!important;
  }
  .btn:hover{
    transform:translateY(-2px)!important;
    background:linear-gradient(180deg,rgba(255,255,255,.86),rgba(255,255,255,.52))!important;
    border-color:#ffffff!important;
    box-shadow:0 16px 34px rgba(15,20,32,.14),var(--lg-bevel)!important;
    filter:none!important;
  }
  .btn:active,.btn.rvl-press{transform:scale(.965)!important}
  .btn.primary,#open-tiktok-studio{
    background:linear-gradient(180deg,#1d2028 0%,#0b0c10 100%)!important;
    color:#ffffff!important;border:1.5px solid rgba(255,255,255,.24)!important;
    box-shadow:0 14px 30px rgba(10,14,24,.28),inset 0 1.5px 0 rgba(255,255,255,.26)!important;
  }
  .btn.primary:hover,#open-tiktok-studio:hover{
    background:#000000!important;
    box-shadow:0 18px 38px rgba(10,14,24,.34),inset 0 1.5px 0 rgba(255,255,255,.32)!important;
  }

  /* ===== TOP-LEVEL THICK LIQUID GLASS SURFACES (GPU-safe: blur only on outer shell) ===== */
  .home-universal,.home-tool-card,.home-info-strip,.download-card,.panel,.media-inspect-card,.universal-platform,.guide-demo-dialog{
    border-radius:24px!important;
    border:1.5px solid var(--lg-border)!important;
    background:var(--lg-glass-bg)!important;
    backdrop-filter:var(--lg-blur)!important;-webkit-backdrop-filter:var(--lg-blur)!important;
    box-shadow:var(--lg-shadow),var(--lg-bevel)!important;
    color:#0b0c10!important;
  }
  /* ===== NESTED GLASS CARDS (no nested backdrop-filter to prevent GPU freeze) ===== */
  .feature,.spec,.mode,.file-meta,.dropzone,.result,.carousel-card,.media-file-line,.media-meta-box,.carousel-item,.upload-guide-step{
    border-radius:20px!important;
    border:1.5px solid rgba(255,255,255,.78)!important;
    background:linear-gradient(155deg,rgba(255,255,255,.62) 0%,rgba(255,255,255,.36) 100%)!important;
    box-shadow:0 10px 26px rgba(15,20,32,.08),var(--lg-bevel)!important;
    color:#0b0c10!important;
  }
  .home-tool-card,.home-universal,.download-card,.media-inspect-card{
    position:relative!important;overflow:hidden!important;border-radius:28px!important;
  }
  .home-tool-card:after,.home-universal:after,.download-card:after{
    content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;
    background:radial-gradient(280px circle at var(--mx,50%) var(--my,0%),rgba(255,255,255,.68),transparent 62%);
    opacity:0;transition:opacity .3s ease;
  }
  .home-tool-card:hover:after,.home-universal:hover:after,.download-card:hover:after{opacity:1}
  .home-tool-card:hover,.universal-platform:hover,.upload-guide-step:hover{
    transform:translateY(-4px)!important;
    border-color:var(--lg-border-hi)!important;
    background:var(--lg-glass-bg-hi)!important;
    box-shadow:0 28px 64px rgba(15,20,32,.18),var(--lg-bevel)!important;
  }
  .download-card:before{display:none!important}

  /* ===== Universal Downloader Platform Cards & Pills (ZERO DARK BOXES!) ===== */
  .universal-support{gap:10px!important}
  .universal-platform{
    border-radius:20px!important;padding:14px 10px!important;
    transition:transform .24s var(--lg-ease),background .22s ease,border-color .22s ease,box-shadow .24s ease!important;
  }
  .universal-platform b{color:#0b0c10!important;font-weight:650!important;font-size:12.5px!important}
  .universal-platform span{color:#4a4f5c!important;font-size:10.5px!important}
  .universal-platform.active{
    border-color:#0b0c10!important;background:rgba(255,255,255,.78)!important;
    box-shadow:0 16px 36px rgba(15,20,32,.16),var(--lg-bevel)!important;
  }
  .universal-note span,.detected-platform,.home-universal-types span{
    border-radius:999px!important;border:1.5px solid rgba(255,255,255,.72)!important;
    background:var(--lg-glass-pill)!important;
    backdrop-filter:blur(18px)!important;-webkit-backdrop-filter:blur(18px)!important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 4px 12px rgba(15,20,32,.06)!important;
    color:#1f222a!important;padding:6px 12px!important;font-size:11px!important;font-weight:600!important;
  }
  .detected-platform{
    border-color:#0b0c10!important;background:#0b0c10!important;color:#ffffff!important;
  }

  /* ===== Icons (Monochrome Crisp on Light Grey Glass) ===== */
  .home-tool-symbol{
    width:54px!important;height:54px!important;border-radius:16px!important;
    border:1.5px solid rgba(255,255,255,.85)!important;
    background:linear-gradient(145deg,rgba(255,255,255,.82),rgba(255,255,255,.42))!important;
    box-shadow:var(--lg-bevel),0 8px 18px rgba(15,20,32,.09)!important;
  }
  .home-tool-symbol img,.universal-platform img{
    filter:grayscale(1) contrast(1.2) brightness(.32)!important;
    transition:filter .24s ease,transform .24s var(--lg-ease)!important;
  }
  .home-tool-symbol img[src*="x.svg"],.home-universal-platforms>span img[src*="x.svg"],.universal-platform img[src*="x.svg"]{
    filter:invert(1) contrast(1.2)!important;
  }
  .home-tool-card:hover .home-tool-symbol img,.universal-platform:hover img,.universal-platform.active img{
    filter:grayscale(0) contrast(1) brightness(1)!important;transform:scale(1.06);
  }
  .home-tool-card:hover .home-tool-symbol img[src*="x.svg"],.universal-platform:hover img[src*="x.svg"],.universal-platform.active img[src*="x.svg"]{
    filter:invert(1) contrast(1.2)!important;transform:scale(1.06);
  }
  .home-universal-platforms>span{
    border-radius:16px!important;border:1.5px solid rgba(255,255,255,.72)!important;
    background:var(--lg-glass-pill)!important;
    box-shadow:var(--lg-bevel),0 5px 14px rgba(15,20,32,.07)!important;
    transition:transform .22s var(--lg-ease),border-color .2s ease,background .2s ease!important;
  }
  .home-universal-platforms>span img{filter:grayscale(1) brightness(.32) contrast(1.2)!important;transition:filter .22s ease!important}
  .home-universal-platforms>span:hover{transform:translateY(-2px);border-color:#ffffff!important;background:rgba(255,255,255,.82)!important}
  .home-universal-platforms>span:hover img{filter:grayscale(0) brightness(1) contrast(1)!important}
  .home-universal-platforms>span:hover img[src*="x.svg"]{filter:invert(1) contrast(1.2)!important}

  .home-tool-status,.status-pill.live{
    border-radius:999px!important;border:1px solid rgba(15,20,32,.14)!important;
    background:rgba(255,255,255,.55)!important;color:#111318!important;box-shadow:inset 0 1px 0 #fff!important;
  }
  .home-info-item+.home-info-item{border-color:rgba(255,255,255,.5)!important}

  /* ===== Media Inspector (Full Liquid Glass) ===== */
  .media-drop{
    border-radius:20px!important;border:1.5px dashed rgba(15,20,32,.26)!important;
    background:rgba(255,255,255,.46)!important;color:#0b0c10!important;
    transition:.22s var(--lg-ease)!important;
  }
  .media-drop:hover,.media-drop.drag{border-color:#0b0c10!important;background:rgba(255,255,255,.68)!important}
  .media-drop p,.media-file-line small,.media-inspect-status,.media-meta-box span{color:#4a4f5c!important}
  .media-file-line,.media-meta-box{border-radius:16px!important}
  .media-meta-box b,.media-file-line b{color:#0b0c10!important}
  .media-inspect-status.error{color:#b91c1c!important}

  /* ===== Carousel Results (Full Liquid Glass) ===== */
  .carousel-results{border-top:1px solid rgba(255,255,255,.55)!important}
  .carousel-head b{color:#0b0c10!important}
  .carousel-head span,.carousel-item-meta{color:#4a4f5c!important}
  .carousel-item{border-radius:18px!important;padding:10px!important}
  .carousel-preview{border-radius:12px!important;border:1px solid rgba(255,255,255,.7)!important;background:rgba(255,255,255,.4)!important}
  .carousel-audio-note{color:#181a20!important;font-weight:600!important}

  /* ===== Clarity Upload Guide & Modal (Full Liquid Glass) ===== */
  .upload-guide-step{border-radius:20px!important;padding:14px!important}
  .upload-step-num{
    border-radius:10px!important;border:1.5px solid rgba(255,255,255,.8)!important;
    background:rgba(255,255,255,.72)!important;color:#0b0c10!important;box-shadow:none!important;
  }
  .upload-step-head b{color:#0b0c10!important}
  .upload-guide-step>p,.upload-guide-action small{color:#3f434e!important}
  .upload-guide-action{border-top:1px solid rgba(255,255,255,.55)!important}
  .guide-key{background:none!important;-webkit-text-fill-color:#0b0c10!important;color:#0b0c10!important;filter:none!important}
  .guide-key:after{background:#0b0c10!important;box-shadow:none!important;opacity:.28!important}
  #open-tiktok-studio .guide-key{-webkit-text-fill-color:#ffffff!important;color:#ffffff!important}
  .guide-demo-backdrop{background:rgba(15,20,32,.48)!important;backdrop-filter:blur(14px)!important}
  .guide-demo-dialog{padding:18px!important;border-radius:26px!important}
  .guide-demo-close{border-radius:999px!important;border:1.5px solid rgba(255,255,255,.8)!important;background:rgba(255,255,255,.65)!important;color:#0b0c10!important}
  .guide-demo-foot{border-top-color:rgba(15,20,32,.12)!important;color:#3f434e!important}

  /* ===== Inputs, Selects & Media Cards ===== */
  .download-input,.quality-select,.audio-mode,input,select{
    border-radius:16px!important;
    border:1.5px solid rgba(255,255,255,.82)!important;
    background:rgba(255,255,255,.72)!important;
    color:#0b0c10!important;
    box-shadow:inset 0 2px 5px rgba(15,20,32,.07),0 1px 0 rgba(255,255,255,.9)!important;
    transition:border-color .2s ease,box-shadow .2s ease,background .2s ease!important;
  }
  .download-input::placeholder,input::placeholder{color:#6b7280!important}
  .download-input:focus,.quality-select:focus,.audio-mode:focus,input:focus,select:focus{
    border-color:#0b0c10!important;
    background:rgba(255,255,255,.88)!important;
    box-shadow:0 0 0 3px rgba(11,12,16,.10),inset 0 1px 3px rgba(15,20,32,.05)!important;
  }
  select option{background:#e5e7eb;color:#0b0c10}
  .media-card.show{
    border-top:1px solid rgba(255,255,255,.55)!important;padding-top:18px!important;
    animation:lgReveal .4s var(--lg-ease) both;
  }
  .media-title{color:#0b0c10!important}
  .media-meta{color:#4a4f5c!important}
  .media-thumb{
    border-radius:16px!important;border:1.5px solid rgba(255,255,255,.8)!important;
    box-shadow:0 12px 28px rgba(15,20,32,.16)!important;
  }
  .download-status-text{color:#3f434e!important;font-size:13px!important;font-weight:500!important}
  .download-status-text.lg-busy{display:inline-flex;align-items:center;gap:9px;color:#0b0c10!important}
  .download-status-text.lg-busy:before{
    content:"";width:14px;height:14px;border-radius:50%;flex:none;
    border:2px solid rgba(11,12,16,.18);border-top-color:#0b0c10;
    animation:lgSpin .72s linear infinite;
  }
  .download-status-text.error{
    color:#991b1b!important;background:rgba(254,226,226,.72)!important;
    border:1.5px solid rgba(239,68,68,.35)!important;border-radius:14px!important;
    padding:10px 14px!important;box-shadow:none!important;
  }
  @keyframes lgSpin{to{transform:rotate(360deg)}}

  /* ===== Monochrome Thick Liquid Progress Bar & Spinner ===== */
  .rvl-job-progress,.progress-wrap{
    position:relative!important;border-top:1px solid rgba(255,255,255,.55)!important;
    padding-top:16px!important;margin-top:16px!important;
  }
  .rvl-job-progress.show,.progress-wrap.show{min-height:0!important;animation:lgReveal .34s var(--lg-ease) both}
  .rvl-job-track,.progress-bar{
    height:9px!important;border-radius:999px!important;
    border:1px solid rgba(255,255,255,.65)!important;
    background:rgba(15,20,32,.12)!important;box-shadow:inset 0 1px 3px rgba(15,20,32,.14)!important;
    overflow:hidden!important;
  }
  .rvl-job-fill,.progress-fill{
    border-radius:999px!important;
    background:linear-gradient(90deg,#3f434e,#0b0c10,#272a33)!important;
    background-size:200% 100%!important;
    transition:width .22s var(--lg-ease)!important;
    position:relative!important;overflow:hidden!important;
    animation:lgFlow 2s linear infinite!important;
  }
  .rvl-job-fill:after,.progress-fill:after{
    content:"";position:absolute;inset:0;width:42%;
    background:linear-gradient(90deg,transparent,rgba(255,255,255,.6),transparent);
    animation:lgShimmer 1.25s ease-in-out infinite!important;
  }
  .rvl-job-head,.progress-row{
    padding-left:0!important;display:flex!important;align-items:center!important;
    justify-content:space-between!important;color:#3f434e!important;font-size:12.5px!important;
  }
  .rvl-job-head strong,.progress-row span:first-child{color:#0b0c10!important;font-weight:600!important}
  .rvl-glass-spinner{
    display:inline-block;width:13px;height:13px;border-radius:50%;margin-right:8px;vertical-align:-2px;
    border:2px solid rgba(11,12,16,.18);border-top-color:#0b0c10;
    animation:lgSpin .72s linear infinite;
  }
  @keyframes lgFlow{0%{background-position:0 50%}100%{background-position:200% 50%}}
  @keyframes lgShimmer{from{transform:translateX(-140%)}to{transform:translateX(320%)}}

  /* ===== Clarity Studio Panels ===== */
  .panel-head{border-bottom:1px solid rgba(255,255,255,.55)!important;background:rgba(255,255,255,.28)!important}
  .dropzone{border-style:dashed!important;border-color:rgba(15,20,32,.26)!important;background:rgba(255,255,255,.36)!important;border-radius:20px!important}
  .dropzone:hover,.dropzone.drag{background:rgba(255,255,255,.68)!important;border-color:#0b0c10!important}
  .drop-icon{border-radius:16px!important;border:1.5px solid rgba(255,255,255,.85)!important;background:rgba(255,255,255,.72)!important;color:#0b0c10!important;box-shadow:var(--lg-bevel),0 5px 14px rgba(15,20,32,.08)!important}
  .segmented,.mini-segmented{border-radius:14px!important;border:1.5px solid rgba(255,255,255,.7)!important;background:rgba(15,20,32,.07)!important}
  .segmented button,.mini-segmented button{border-radius:10px!important;font-weight:600!important;color:#3f434e!important}
  .segmented button.active,.mini-segmented button.active{background:#0b0c10!important;color:#ffffff!important;box-shadow:0 3px 10px rgba(0,0,0,.18)!important}
  .mode{border-radius:20px!important}
  .mode.active{border-color:#0b0c10!important;background:rgba(255,255,255,.78)!important;box-shadow:0 14px 32px rgba(15,20,32,.12),var(--lg-bevel)!important}
  .mode-badge{border-radius:999px!important}
  .mode-check,.switch,.switch i{border-radius:999px!important}
  .mode.active .mode-check{border-color:#0b0c10!important}
  .preview{border-radius:22px!important;border:1.5px solid var(--lg-border)!important;background:rgba(15,20,32,.14)!important;box-shadow:var(--lg-shadow)!important}
  .spec{border-radius:16px!important}
  .result{border-radius:20px!important;background:rgba(255,255,255,.74)!important;border-color:#0b0c10!important}

  /* ===== Footer & Toast ===== */
  .footer{border-top:1px solid rgba(255,255,255,.55)!important;color:#4a4f5c!important}
  .rvl-credit span{
    background:linear-gradient(90deg,#525866,#0b0c10,#3f434e,#525866)!important;
    background-size:200% auto!important;-webkit-background-clip:text!important;background-clip:text!important;
    color:transparent!important;text-shadow:none!important;animation:rvlCredit 8s linear infinite!important;
  }
  .text-link{color:#272a33!important}
  .text-link:hover{color:#0b0c10!important}
  .toast{
    border-radius:999px!important;border:1.5px solid rgba(255,255,255,.3)!important;
    background:#0b0c10!important;color:#ffffff!important;
    box-shadow:0 18px 44px rgba(10,14,24,.28)!important;
  }

  /* ===== Cross-Device Responsive Guarantees ===== */
  @media(max-width:960px){.studio{grid-template-columns:1fr!important}}
  @media(max-width:700px){
    .shell{width:min(calc(100% - 24px),1160px)!important}
    .nav{height:58px!important;margin-top:12px!important;padding:0 10px 0 14px!important}
    .brand{font-size:17px!important}
    .brand-mark{width:28px!important;height:28px!important}
    .download-card,.media-inspect-card{padding:18px!important;border-radius:22px!important}
    .home-info-item+.home-info-item{border-left:0!important;border-top:1px solid rgba(255,255,255,.5)!important}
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

  let headObs=null,inStyleSync=false;
  function stripOldTheme(){
    const old=document.querySelector('#rvl-modern-ui');
    if(old)old.remove();
  }
  function keepStyleOnTop(){
    if(inStyleSync)return;
    inStyleSync=true;
    try{
      if(headObs)headObs.disconnect();
      stripOldTheme();
      let style=document.querySelector('#rvl-grey-glass-style');
      if(!style){
        style=document.createElement('style');
        style.id='rvl-grey-glass-style';
        style.textContent=CSS;
        document.head.appendChild(style);
      }else if(document.head.lastElementChild!==style){
        document.head.appendChild(style);
      }
    }finally{
      if(headObs)headObs.observe(document.head,{childList:true});
      inStyleSync=false;
    }
  }

  /* ===== Interactive Cool-Grey Liquid Silk & Volumetric Mist Canvas ===== */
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
      dpr=1;
      w=window.innerWidth;h=window.innerHeight;
      canvas.width=w;canvas.height=h;
      ctx.setTransform(1,0,0,1,0,0);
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

    let t=0,raf=0,lastFrame=0;
    function draw(now=0){
      if(!reduce && !document.hidden) raf=requestAnimationFrame(draw);
      if(now && now-lastFrame<33)return;
      lastFrame=now;
      t+=0.014;
      pointer.x+=(pointer.tx-pointer.x)*0.06;
      pointer.y+=(pointer.ty-pointer.y)*0.06;
      pointer.energy*=0.96;

      ctx.clearRect(0,0,w,h);

      const px=pointer.x*w, py=pointer.y*h;

      // Sculptural silver-white highlight lobe (makes thick glass visibly refract!)
      const g1=ctx.createRadialGradient(
        w*0.22+Math.sin(t*0.65)*w*0.10+(pointer.x-0.5)*95,
        h*0.20+Math.cos(t*0.55)*h*0.08+(pointer.y-0.5)*75,
        0,
        w*0.26,h*0.24,Math.max(w,h)*0.56
      );
      g1.addColorStop(0,'rgba(255,255,255,0.62)');
      g1.addColorStop(0.48,'rgba(255,255,255,0.22)');
      g1.addColorStop(1,'rgba(255,255,255,0)');
      ctx.fillStyle=g1;
      ctx.fillRect(0,0,w,h);

      // Deep graphite shadow lobe for rich glass contrast
      const g2=ctx.createRadialGradient(
        w*0.78+Math.cos(t*0.5)*w*0.09-(pointer.x-0.5)*85,
        h*0.68+Math.sin(t*0.48)*h*0.08-(pointer.y-0.5)*65,
        0,
        w*0.74,h*0.64,Math.max(w,h)*0.58
      );
      g2.addColorStop(0,'rgba(28,34,46,0.20)');
      g2.addColorStop(0.48,'rgba(28,34,46,0.08)');
      g2.addColorStop(1,'rgba(28,34,46,0)');
      ctx.fillStyle=g2;
      ctx.fillRect(0,0,w,h);

      // Interactive pointer luminous mist
      if(pointer.active){
        const pg=ctx.createRadialGradient(px,py,0,px,py,Math.min(w,h)*0.36);
        pg.addColorStop(0,`rgba(255,255,255,${0.55+pointer.energy*0.22})`);
        pg.addColorStop(0.5,'rgba(255,255,255,0.16)');
        pg.addColorStop(1,'rgba(255,255,255,0)');
        ctx.fillStyle=pg;
        ctx.fillRect(0,0,w,h);
      }

      // Bold flowing monochrome liquid ribbons visible through thick glass
      const ribbons=w<700?4:6;
      const step=w<700?34:26;
      for(let r=0;r<ribbons;r++){
        const baseY=h*(0.15+r*(0.72/ribbons));
        const amp=28+r*12;
        ctx.beginPath();
        for(let x=-step;x<=w+step;x+=step){
          const nx=x/Math.max(w,1);
          let y=baseY
            +Math.sin(nx*4.0+t*(1.0+r*0.14)+r*1.3)*amp
            +Math.cos(nx*2.0-t*0.72+r)*amp*0.5;
          const dx=x-px, dy=y-py;
          const dist=Math.hypot(dx,dy);
          const radius=Math.min(w,h)*0.34;
          if(dist<radius){
            const pull=(1-dist/radius)*(1-dist/radius)*(38+pointer.energy*18);
            y+=(dy>=0?1:-1)*pull*0.65;
          }
          if(x===-step)ctx.moveTo(x,y);
          else ctx.lineTo(x,y);
        }
        ctx.strokeStyle=r%2===0?'rgba(255,255,255,0.48)':'rgba(24,28,38,0.16)';
        ctx.lineWidth=r%2===0?1.8:1.35;
        ctx.stroke();
      }
    }

    draw();
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden){cancelAnimationFrame(raf)}
      else if(!reduce){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)}
    });
  }

  function playIntro(){
    if(sessionStorage.getItem('rvl-grey-intro')==='1')return;
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    sessionStorage.setItem('rvl-grey-intro','1');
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
    const targets=document.querySelectorAll('main .home-hero-copy, main .home-universal, main .home-tool-card, main .home-info-strip, main .downloader-head, main .download-card, main .universal-platform, main .media-inspect-card, main .page-hero, main .panel');
    targets.forEach((el,idx)=>{
      el.classList.remove('rvl-reveal');
      el.style.setProperty('--rvl-d',`${Math.min(idx*36,320)}ms`);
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
    const busyRe=/memeriksa|mengecek|checking|loading|menyiapkan|memproses|mengunduh|downloading|converting|fetching|sedang|membaca/i;
    document.querySelectorAll('.download-status-text,.media-inspect-status').forEach(el=>{
      const txt=(el.textContent||'').trim();
      const isBusy=Boolean(txt) && !el.classList.contains('error') && busyRe.test(txt);
      el.classList.toggle('lg-busy',isBusy);
    });
  }

  function bindGlassSheen(){
    document.addEventListener('pointermove',e=>{
      const card=e.target.closest?.('.home-tool-card,.home-universal,.download-card,.media-inspect-card');
      if(!card)return;
      const r=card.getBoundingClientRect();
      card.style.setProperty('--mx',`${((e.clientX-r.left)/r.width)*100}%`);
      card.style.setProperty('--my',`${((e.clientY-r.top)/r.height)*100}%`);
    },{passive:true});
  }

  function install(){
    headObs=new MutationObserver(()=>{
      if(document.querySelector('#rvl-modern-ui') || document.head.lastElementChild?.id!=='rvl-grey-glass-style'){
        keepStyleOnTop();
      }
    });
    keepStyleOnTop();
    document.addEventListener('DOMContentLoaded',()=>setTimeout(keepStyleOnTop,0),{once:true});
    window.addEventListener('load',keepStyleOnTop,{once:true});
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

    let bodyTimer=null;
    const observer=new MutationObserver(()=>{
      if(bodyTimer)return;
      bodyTimer=setTimeout(()=>{
        bodyTimer=null;
        decorateProgress();
        syncBusyStatus();
      },120);
    });
    observer.observe(document.body,{childList:true,subtree:true});

    window.addEventListener('rvl:route',()=>{
      finishRouteBar();
      setTimeout(()=>{
        keepStyleOnTop();
        applyStagger();
        decorateProgress();
        syncBusyStatus();
      },30);
    });
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
})();
