(()=>{
  if(window.__RVL_GREY_GLASS__) return;
  window.__RVL_GREY_GLASS__=true;
  window.__RVL_PIXEL__=true;

  const CSS=String.raw`
  :root{
    --lg-font:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","SF Pro Rounded","Helvetica Neue",system-ui,sans-serif;
    --lg-bg:#c7ccd6;
    --lg-glass-bg:linear-gradient(145deg,rgba(255,255,255,.62) 0%,rgba(255,255,255,.32) 52%,rgba(255,255,255,.48) 100%);
    --lg-glass-bg-hi:linear-gradient(145deg,rgba(255,255,255,.78) 0%,rgba(255,255,255,.46) 52%,rgba(255,255,255,.64) 100%);
    --lg-glass-pill:linear-gradient(180deg,rgba(255,255,255,.68) 0%,rgba(255,255,255,.38) 100%);
    --lg-border:rgba(255,255,255,.74);
    --lg-border-hi:rgba(255,255,255,.96);
    --lg-bevel:inset 0 2px 1px rgba(255,255,255,.94),inset 0 -2px 4px rgba(15,20,32,.07),inset 1.5px 0 1px rgba(255,255,255,.68);
    --lg-shadow:0 16px 38px rgba(15,20,32,.12),0 3px 10px rgba(15,20,32,.06);
    --lg-blur:blur(14px) saturate(145%);
    --lg-text:#0b0c10;
    --lg-muted:#3f434e;
    --lg-soft:#5b606e;
    --lg-ease:cubic-bezier(.22,1,.36,1);
  }

  html{background:#c7ccd6!important;font-family:var(--lg-font)!important;max-width:100%!important;overflow-x:clip!important}
  body{
    background:linear-gradient(180deg,#d3d7e0 0%,#c5cbd6 55%,#bcc3cf 100%)!important;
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

  .rvl-credit{width:min(calc(100% - 32px),1160px);margin:18px auto 28px;text-align:center;color:var(--lg-soft);font-size:12px;letter-spacing:.01em}

  /* ===== Lightweight CSS-Only Intro Splash (auto-removed after 1.15s) ===== */
  .rvl-intro{
    position:fixed;inset:0;z-index:99999;display:grid;place-items:center;
    background:radial-gradient(circle at 50% 42%,#dcdfe6 0%,#bcc3d0 78%);
    transition:opacity .45s var(--lg-ease),transform .45s var(--lg-ease);
  }
  .rvl-intro.done{opacity:0;transform:scale(1.025);pointer-events:none}
  .rvl-intro-core{
    position:relative;display:flex;flex-direction:column;align-items:center;gap:16px;
    animation:lgIntroIn .48s var(--lg-ease) both;
  }
  .rvl-intro-lens{
    position:relative;width:78px;height:78px;border-radius:24px;
    display:grid;place-items:center;
    background:var(--lg-glass-bg);
    border:1.5px solid var(--lg-border-hi);
    box-shadow:0 20px 44px rgba(15,20,32,.15),var(--lg-bevel);
    overflow:hidden;
  }
  .rvl-intro-lens:before{
    content:"";position:absolute;inset:-45%;
    background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.92) 50%,transparent 70%);
    transform:translateX(-115%);animation:lgSweep .7s var(--lg-ease) .08s forwards;
  }
  .rvl-intro-lens span{position:relative;font-size:32px;font-weight:700;letter-spacing:-.05em;color:#0b0c10}
  .rvl-intro-label{font-size:12px;font-weight:600;letter-spacing:.3em;padding-left:.3em;color:#272a33}
  .rvl-intro-track{width:92px;height:2.5px;border-radius:999px;background:rgba(15,20,32,.12);overflow:hidden}
  .rvl-intro-track i{display:block;height:100%;width:100%;background:#0b0c10;transform-origin:left;animation:lgFill .6s var(--lg-ease) forwards}
  @keyframes lgIntroIn{from{opacity:0;transform:translateY(10px) scale(.94)}to{opacity:1;transform:none}}
  @keyframes lgSweep{to{transform:translateX(125%)}}
  @keyframes lgFill{from{transform:scaleX(0)}to{transform:scaleX(1)}}

  /* ===== Top Route Loading Bar ===== */
  .rvl-route-bar{position:fixed;top:0;left:0;right:0;height:2.5px;z-index:99990;pointer-events:none;opacity:0;transition:opacity .2s ease}
  .rvl-route-bar.active{opacity:1}
  .rvl-route-bar i{display:block;height:100%;width:100%;transform-origin:left;transform:scaleX(0);background:#0b0c10;transition:transform .34s var(--lg-ease)}
  .rvl-route-bar.active i{transform:scaleX(.78)}
  .rvl-route-bar.finish i{transform:scaleX(1)}

  /* ===== Lightweight Entrance Reveal ===== */
  .rvl-reveal{opacity:0;transform:translateY(12px);animation:lgReveal .42s var(--lg-ease) var(--rvl-d,0ms) forwards}
  @keyframes lgReveal{to{opacity:1;transform:none}}

  /* ===== Floating Liquid Glass Navbar ===== */
  .shell{width:min(calc(100% - 28px),1160px)!important}
  .nav{
    height:64px!important;margin-top:16px!important;padding:0 14px 0 18px!important;
    border-radius:999px!important;
    border:1.5px solid var(--lg-border)!important;
    background:var(--lg-glass-bg)!important;
    backdrop-filter:var(--lg-blur)!important;-webkit-backdrop-filter:var(--lg-blur)!important;
    box-shadow:0 12px 30px rgba(15,20,32,.10),var(--lg-bevel)!important;
  }
  .brand{font-size:18px!important;font-weight:700!important;letter-spacing:-.035em!important;color:#0b0c10!important;text-shadow:none!important}
  .brand-mark{
    width:32px!important;height:32px!important;border-radius:10px!important;
    border:1.5px solid rgba(255,255,255,.88)!important;
    background:linear-gradient(145deg,rgba(255,255,255,.86),rgba(220,224,232,.56))!important;
    box-shadow:var(--lg-bevel),0 4px 12px rgba(15,20,32,.09)!important;
    animation:none!important;
  }
  .brand-mark:before{display:none!important}
  .brand-mark:after{color:#0b0c10!important;font-size:14px!important;font-weight:700!important}
  .nav-link{border-radius:999px!important;border:1px solid transparent!important;background:transparent!important;box-shadow:none!important;color:#272a33!important;font-weight:500!important;padding:8px 14px!important}
  .nav-link:hover{color:#0b0c10!important;background:rgba(255,255,255,.52)!important;border-color:rgba(255,255,255,.78)!important}
  .lang,.rvl-tools-btn{
    border-radius:999px!important;border:1.5px solid rgba(255,255,255,.76)!important;
    background:var(--lg-glass-pill)!important;box-shadow:var(--lg-bevel),0 4px 10px rgba(15,20,32,.06)!important;
    color:#0b0c10!important;
  }
  .lang button{border-radius:999px!important;color:#4a4f5c!important;font-weight:600!important;padding:6px 11px!important}
  .lang button.active{background:#0b0c10!important;color:#ffffff!important;box-shadow:0 2px 8px rgba(0,0,0,.18)!important}

  /* ===== Editorial Typography (Full iPhone SF Pro) ===== */
  h1,.page-title,.downloader-head h1,.home-title{
    font-weight:700!important;letter-spacing:-.045em!important;text-shadow:none!important;
    color:#0b0c10!important;background:none!important;-webkit-text-fill-color:initial!important;
  }
  .home-title-line:last-child{color:#525866!important;background:none!important;-webkit-text-fill-color:initial!important;text-shadow:none!important}
  .home-lead,.page-sub,.downloader-head p,.home-section-head p{color:#3f434e!important;font-weight:400!important}
  .eyebrow{
    border-radius:999px!important;border:1.5px solid var(--lg-border)!important;
    background:var(--lg-glass-pill)!important;color:#181a20!important;
    box-shadow:var(--lg-bevel),0 4px 12px rgba(15,20,32,.07)!important;
    padding:7px 14px!important;font-size:11px!important;font-weight:600!important;letter-spacing:.09em!important;
  }
  .small-label{border:0!important;background:transparent!important;box-shadow:none!important;padding:0!important;color:#525866!important;font-size:11px!important;font-weight:600!important;letter-spacing:.14em!important}
  .eyebrow-dot{border-radius:50%!important;background:#0b0c10!important;box-shadow:none!important}

  /* ===== Tactile Glass Buttons ===== */
  .btn{
    border-radius:999px!important;border:1.5px solid rgba(255,255,255,.78)!important;
    background:var(--lg-glass-pill)!important;color:#0b0c10!important;
    box-shadow:0 8px 20px rgba(15,20,32,.09),var(--lg-bevel)!important;
    font-weight:600!important;letter-spacing:-.01em!important;
    transition:transform .18s var(--lg-ease),background .18s ease,border-color .18s ease!important;
  }
  .btn:hover{transform:translateY(-1.5px)!important;background:linear-gradient(180deg,rgba(255,255,255,.88),rgba(255,255,255,.58))!important;border-color:#ffffff!important;filter:none!important}
  .btn:active{transform:scale(.97)!important}
  .btn.primary,#open-tiktok-studio{
    background:linear-gradient(180deg,#1d2028 0%,#0b0c10 100%)!important;
    color:#ffffff!important;border:1.5px solid rgba(255,255,255,.22)!important;
    box-shadow:0 10px 24px rgba(10,14,24,.22),inset 0 1.5px 0 rgba(255,255,255,.24)!important;
  }
  .btn.primary:hover,#open-tiktok-studio:hover{background:#000000!important}

  /* ===== Primary Glass Shells (light GPU blur only on main containers) ===== */
  .home-universal,.download-card,.panel,.media-inspect-card,.guide-demo-dialog{
    border-radius:26px!important;border:1.5px solid var(--lg-border)!important;
    background:var(--lg-glass-bg)!important;
    backdrop-filter:var(--lg-blur)!important;-webkit-backdrop-filter:var(--lg-blur)!important;
    box-shadow:var(--lg-shadow),var(--lg-bevel)!important;
    color:#0b0c10!important;
  }
  /* ===== High-Count & Nested Glass Cards (Zero GPU blur overhead, crisp 60fps scroll) ===== */
  .home-tool-card,.home-info-strip,.universal-platform,.feature,.spec,.mode,.file-meta,.dropzone,.result,.carousel-card,.media-file-line,.media-meta-box,.carousel-item,.upload-guide-step{
    border-radius:22px!important;border:1.5px solid rgba(255,255,255,.78)!important;
    background:linear-gradient(150deg,rgba(255,255,255,.66) 0%,rgba(255,255,255,.40) 55%,rgba(255,255,255,.54) 100%)!important;
    box-shadow:0 12px 28px rgba(15,20,32,.09),var(--lg-bevel)!important;
    color:#0b0c10!important;
  }
  .home-tool-card:hover,.universal-platform:hover,.upload-guide-step:hover{
    transform:translateY(-3px)!important;border-color:var(--lg-border-hi)!important;
    background:var(--lg-glass-bg-hi)!important;
    box-shadow:0 18px 38px rgba(15,20,32,.13),var(--lg-bevel)!important;
  }
  .download-card:before{display:none!important}

  /* ===== Universal Downloader Platforms & Pills ===== */
  .universal-support{gap:10px!important}
  .universal-platform{border-radius:20px!important;padding:14px 10px!important;transition:transform .18s var(--lg-ease),background .18s ease,border-color .18s ease!important}
  .universal-platform b{color:#0b0c10!important;font-weight:650!important;font-size:12.5px!important}
  .universal-platform span{color:#4a4f5c!important;font-size:10.5px!important}
  .universal-platform.active{border-color:#0b0c10!important;background:rgba(255,255,255,.84)!important}
  .universal-note span,.detected-platform,.home-universal-types span{
    border-radius:999px!important;border:1.5px solid rgba(255,255,255,.75)!important;
    background:var(--lg-glass-pill)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 3px 10px rgba(15,20,32,.05)!important;
    color:#1f222a!important;padding:6px 12px!important;font-size:11px!important;font-weight:600!important;
  }
  .detected-platform{border-color:#0b0c10!important;background:#0b0c10!important;color:#ffffff!important}

  /* ===== Icons ===== */
  .home-tool-symbol{
    width:52px!important;height:52px!important;border-radius:16px!important;
    border:1.5px solid rgba(255,255,255,.85)!important;
    background:linear-gradient(145deg,rgba(255,255,255,.86),rgba(255,255,255,.46))!important;
    box-shadow:var(--lg-bevel),0 6px 14px rgba(15,20,32,.07)!important;
  }
  .home-tool-symbol img,.universal-platform img,.home-universal-platforms>span img{
    filter:grayscale(1) contrast(1.2) brightness(.32)!important;
    transition:filter .2s ease,transform .2s var(--lg-ease)!important;
  }
  .home-tool-symbol img[src*="x.svg"],.home-universal-platforms>span img[src*="x.svg"],.universal-platform img[src*="x.svg"]{
    filter:invert(1) contrast(1.2)!important;
  }
  .home-tool-card:hover .home-tool-symbol img,.universal-platform:hover img,.universal-platform.active img,.home-universal-platforms>span:hover img{
    filter:grayscale(0) contrast(1) brightness(1)!important;transform:scale(1.05);
  }
  .home-tool-card:hover .home-tool-symbol img[src*="x.svg"],.universal-platform:hover img[src*="x.svg"],.universal-platform.active img[src*="x.svg"],.home-universal-platforms>span:hover img[src*="x.svg"]{
    filter:invert(1) contrast(1.2)!important;transform:scale(1.05);
  }
  .home-universal-platforms>span{
    border-radius:16px!important;border:1.5px solid rgba(255,255,255,.74)!important;
    background:var(--lg-glass-pill)!important;box-shadow:var(--lg-bevel),0 4px 10px rgba(15,20,32,.06)!important;
    transition:transform .18s var(--lg-ease),background .18s ease!important;
  }
  .home-universal-platforms>span:hover{transform:translateY(-2px);background:rgba(255,255,255,.84)!important}
  .home-tool-status,.status-pill.live{
    border-radius:999px!important;border:1px solid rgba(15,20,32,.14)!important;
    background:rgba(255,255,255,.6)!important;color:#111318!important;box-shadow:inset 0 1px 0 #fff!important;
  }
  .home-info-item+.home-info-item{border-color:rgba(255,255,255,.55)!important}

  /* ===== Media Inspector & Carousel ===== */
  .media-drop{border-radius:20px!important;border:1.5px dashed rgba(15,20,32,.26)!important;background:rgba(255,255,255,.46)!important;color:#0b0c10!important;transition:.18s ease!important}
  .media-drop:hover,.media-drop.drag{border-color:#0b0c10!important;background:rgba(255,255,255,.74)!important}
  .media-drop p,.media-file-line small,.media-inspect-status,.media-meta-box span{color:#4a4f5c!important}
  .media-file-line,.media-meta-box{border-radius:16px!important}
  .media-meta-box b,.media-file-line b{color:#0b0c10!important}
  .media-inspect-status.error{color:#b91c1c!important}
  .carousel-results{border-top:1px solid rgba(255,255,255,.55)!important}
  .carousel-head b{color:#0b0c10!important}
  .carousel-head span,.carousel-item-meta{color:#4a4f5c!important}
  .carousel-item{border-radius:18px!important;padding:10px!important}
  .carousel-preview{border-radius:12px!important;border:1px solid rgba(255,255,255,.75)!important;background:rgba(255,255,255,.45)!important}
  .carousel-audio-note{color:#181a20!important;font-weight:600!important}

  /* ===== Clarity Upload Guide & Modal ===== */
  .upload-guide-step{border-radius:20px!important;padding:14px!important}
  .upload-step-num{border-radius:10px!important;border:1.5px solid rgba(255,255,255,.82)!important;background:rgba(255,255,255,.76)!important;color:#0b0c10!important;box-shadow:none!important}
  .upload-step-head b{color:#0b0c10!important}
  .upload-guide-step>p,.upload-guide-action small{color:#3f434e!important}
  .upload-guide-action{border-top:1px solid rgba(255,255,255,.55)!important}
  .guide-key{background:none!important;-webkit-text-fill-color:#0b0c10!important;color:#0b0c10!important;filter:none!important}
  .guide-key:after{background:#0b0c10!important;box-shadow:none!important;opacity:.28!important}
  #open-tiktok-studio .guide-key{-webkit-text-fill-color:#ffffff!important;color:#ffffff!important}
  .guide-demo-backdrop{background:rgba(15,20,32,.46)!important;backdrop-filter:blur(8px)!important}
  .guide-demo-dialog{padding:18px!important;border-radius:26px!important}
  .guide-demo-close{border-radius:999px!important;border:1.5px solid rgba(255,255,255,.82)!important;background:rgba(255,255,255,.7)!important;color:#0b0c10!important}
  .guide-demo-foot{border-top-color:rgba(15,20,32,.12)!important;color:#3f434e!important}

  /* ===== Inputs, Selects & Media Cards ===== */
  .download-input,.quality-select,.audio-mode,input,select{
    border-radius:16px!important;border:1.5px solid rgba(255,255,255,.82)!important;
    background:rgba(255,255,255,.74)!important;color:#0b0c10!important;
    box-shadow:inset 0 2px 4px rgba(15,20,32,.06),0 1px 0 rgba(255,255,255,.92)!important;
    transition:border-color .18s ease,box-shadow .18s ease,background .18s ease!important;
  }
  .download-input::placeholder,input::placeholder{color:#6b7280!important}
  .download-input:focus,.quality-select:focus,.audio-mode:focus,input:focus,select:focus{
    border-color:#0b0c10!important;background:#ffffff!important;
    box-shadow:0 0 0 3px rgba(11,12,16,.10)!important;
  }
  select option{background:#e5e7eb;color:#0b0c10}
  .media-card.show{border-top:1px solid rgba(255,255,255,.55)!important;padding-top:18px!important;animation:lgReveal .32s var(--lg-ease) both}
  .media-title{color:#0b0c10!important}
  .media-meta{color:#4a4f5c!important}
  .media-thumb{border-radius:16px!important;border:1.5px solid rgba(255,255,255,.82)!important;box-shadow:0 10px 24px rgba(15,20,32,.14)!important}
  .download-status-text{color:#3f434e!important;font-size:13px!important;font-weight:500!important}
  .download-status-text.error{color:#991b1b!important;background:rgba(254,226,226,.76)!important;border:1.5px solid rgba(239,68,68,.34)!important;border-radius:14px!important;padding:10px 14px!important;box-shadow:none!important}

  /* ===== Pure CSS Liquid Progress Bar & Spinner (Zero JS overhead!) ===== */
  .rvl-job-progress,.progress-wrap{position:relative!important;border-top:1px solid rgba(255,255,255,.55)!important;padding-top:16px!important;margin-top:16px!important}
  .rvl-job-progress.show,.progress-wrap.show{min-height:0!important}
  .rvl-job-track,.progress-bar{height:9px!important;border-radius:999px!important;border:1px solid rgba(255,255,255,.68)!important;background:rgba(15,20,32,.12)!important;overflow:hidden!important}
  .rvl-job-fill,.progress-fill{border-radius:999px!important;background:#0b0c10!important;transition:width .2s var(--lg-ease)!important;position:relative!important;overflow:hidden!important}
  .rvl-job-fill:after,.progress-fill:after{content:"";position:absolute;inset:0;width:40%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);animation:lgShimmer 1.3s ease-in-out infinite!important}
  .rvl-job-head,.progress-row{padding-left:0!important;display:flex!important;align-items:center!important;justify-content:space-between!important;color:#3f434e!important;font-size:12.5px!important}
  .rvl-job-head strong,.progress-row span:first-child{color:#0b0c10!important;font-weight:600!important;display:inline-flex;align-items:center;gap:8px}
  .rvl-job-progress.show .rvl-job-head strong:before,.progress-wrap.show .progress-row span:first-child:before{
    content:"";width:12px;height:12px;border-radius:50%;flex:none;
    border:2px solid rgba(11,12,16,.18);border-top-color:#0b0c10;
    animation:lgSpin .75s linear infinite;
  }
  @keyframes lgSpin{to{transform:rotate(360deg)}}
  @keyframes lgShimmer{from{transform:translateX(-140%)}to{transform:translateX(320%)}}

  /* ===== Clarity Studio Panels ===== */
  .panel-head{border-bottom:1px solid rgba(255,255,255,.55)!important;background:rgba(255,255,255,.3)!important}
  .dropzone{border-style:dashed!important;border-color:rgba(15,20,32,.26)!important;background:rgba(255,255,255,.42)!important;border-radius:20px!important}
  .dropzone:hover,.dropzone.drag{background:rgba(255,255,255,.72)!important;border-color:#0b0c10!important}
  .drop-icon{border-radius:16px!important;border:1.5px solid rgba(255,255,255,.85)!important;background:rgba(255,255,255,.78)!important;color:#0b0c10!important;box-shadow:var(--lg-bevel),0 4px 12px rgba(15,20,32,.07)!important}
  .segmented,.mini-segmented{border-radius:14px!important;border:1.5px solid rgba(255,255,255,.72)!important;background:rgba(15,20,32,.07)!important}
  .segmented button,.mini-segmented button{border-radius:10px!important;font-weight:600!important;color:#3f434e!important}
  .segmented button.active,.mini-segmented button.active{background:#0b0c10!important;color:#ffffff!important}
  .mode{border-radius:20px!important}
  .mode.active{border-color:#0b0c10!important;background:rgba(255,255,255,.82)!important}
  .mode-badge{border-radius:999px!important}
  .mode-check,.switch,.switch i{border-radius:999px!important}
  .mode.active .mode-check{border-color:#0b0c10!important}
  .preview{border-radius:22px!important;border:1.5px solid var(--lg-border)!important;background:rgba(15,20,32,.14)!important;box-shadow:var(--lg-shadow)!important}
  .spec{border-radius:16px!important}
  .result{border-radius:20px!important;background:rgba(255,255,255,.78)!important;border-color:#0b0c10!important}

  /* ===== Footer & Toast ===== */
  .footer{border-top:1px solid rgba(255,255,255,.55)!important;color:#4a4f5c!important}
  .rvl-credit span{color:#3f434e!important;font-weight:500}
  .text-link{color:#272a33!important}
  .text-link:hover{color:#0b0c10!important}
  .toast{border-radius:999px!important;border:1.5px solid rgba(255,255,255,.3)!important;background:#0b0c10!important;color:#ffffff!important;box-shadow:0 14px 34px rgba(10,14,24,.24)!important}

  .home-tool-card{content-visibility:auto;contain-intrinsic-size:240px}
  /* ===== Cross-Device Responsive + Zero-Lag Mobile Scroll ===== */
  @media(max-width:960px),(hover:none){
    .studio{grid-template-columns:1fr!important}
    .nav,.home-universal,.download-card,.panel,.media-inspect-card,.guide-demo-dialog,.guide-demo-backdrop{
      backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
    }
    .nav,.home-universal,.download-card,.panel,.media-inspect-card,.home-tool-card,.home-info-strip,.universal-platform,.upload-guide-step{
      background:linear-gradient(155deg,rgba(255,255,255,.84) 0%,rgba(242,244,248,.72) 100%)!important;
      box-shadow:0 6px 16px rgba(15,20,32,.08),inset 0 1.5px 0 rgba(255,255,255,.95)!important;
    }
    .btn{box-shadow:0 4px 12px rgba(15,20,32,.08),inset 0 1px 0 rgba(255,255,255,.9)!important}
    .btn.primary,#open-tiktok-studio{box-shadow:0 6px 16px rgba(10,14,24,.18)!important}
  }
  @media(max-width:700px){
    .shell{width:min(calc(100% - 24px),1160px)!important}
    .nav{height:58px!important;margin-top:12px!important;padding:0 10px 0 14px!important}
    .brand{font-size:17px!important}
    .brand-mark{width:28px!important;height:28px!important}
    .download-card,.media-inspect-card{padding:18px!important;border-radius:22px!important}
    .home-info-item+.home-info-item{border-left:0!important;border-top:1px solid rgba(255,255,255,.55)!important}
  }
  @media(max-width:380px){
    .shell{width:min(calc(100% - 18px),1160px)!important}
    .lang button{padding:5px 8px!important;font-size:11px!important}
  }
  @media(prefers-reduced-motion:reduce){
    .rvl-job-fill:after,.progress-fill:after,.rvl-reveal,.rvl-intro,.rvl-intro-core,.rvl-intro-lens:before,.rvl-intro-track i{animation:none!important;transition:none!important}
    .rvl-reveal{opacity:1!important;transform:none!important}
  }
  `;

  let headObs=null,inStyleSync=false;
  function keepStyleOnTop(){
    if(inStyleSync)return;
    inStyleSync=true;
    try{
      if(headObs)headObs.disconnect();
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

  function playIntro(){
    if(sessionStorage.getItem('rvl-lite-intro')==='1')return;
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    sessionStorage.setItem('rvl-lite-intro','1');
    const el=document.createElement('div');
    el.id='rvl-intro-splash';
    el.className='rvl-intro';
    el.setAttribute('aria-hidden','true');
    el.innerHTML='<div class="rvl-intro-core"><div class="rvl-intro-lens"><span>R</span></div><div class="rvl-intro-label">RVL HD</div><div class="rvl-intro-track"><i></i></div></div>';
    document.body.appendChild(el);
    setTimeout(()=>el.classList.add('done'),680);
    setTimeout(()=>el.remove(),1180);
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
    routeTimer=setTimeout(finishRouteBar,2000);
  }
  function finishRouteBar(){
    const b=ensureRouteBar();
    clearTimeout(routeTimer);
    b.classList.add('finish');
    routeTimer=setTimeout(()=>b.classList.remove('active','finish'),300);
  }

  function applyStagger(){
    const targets=document.querySelectorAll('main .home-hero-copy, main .home-universal, main .home-tool-card, main .downloader-head, main .download-card, main .universal-platform, main .media-inspect-card, main .page-hero, main .panel');
    targets.forEach((el,idx)=>{
      el.classList.remove('rvl-reveal');
      el.style.setProperty('--rvl-d',`${Math.min(idx*28,220)}ms`);
      void el.offsetWidth;
      el.classList.add('rvl-reveal');
    });
  }

  function install(){
    headObs=new MutationObserver(()=>{
      if(document.head.lastElementChild?.id!=='rvl-grey-glass-style') keepStyleOnTop();
    });
    keepStyleOnTop();
    playIntro();
    ensureRouteBar();
    applyStagger();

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

    window.addEventListener('rvl:route',()=>{
      finishRouteBar();
      setTimeout(()=>{
        keepStyleOnTop();
        applyStagger();
      },20);
    });
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
})();
