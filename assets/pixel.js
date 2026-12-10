(()=>{
  if(window.__RVL_LIQUID_GLASS__) return;
  window.__RVL_LIQUID_GLASS__=true;
  window.__RVL_PIXEL__=true;

  const CSS=String.raw`
  :root{
    --lg-font:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","SF Pro Rounded","Helvetica Neue",system-ui,sans-serif;
    --lg-bg:#05070e;
    --lg-glass:rgba(255,255,255,.058);
    --lg-glass-strong:rgba(255,255,255,.092);
    --lg-glass-deep:rgba(12,16,28,.56);
    --lg-border:rgba(255,255,255,.15);
    --lg-border-hi:rgba(255,255,255,.30);
    --lg-specular:inset 0 1px 0 rgba(255,255,255,.26),inset 0 -1px 0 rgba(255,255,255,.05);
    --lg-shadow:0 24px 64px rgba(0,0,0,.44),0 2px 10px rgba(0,0,0,.22);
    --lg-text:#f5f7ff;
    --lg-muted:rgba(230,237,255,.68);
    --lg-soft:rgba(220,230,255,.46);
    --lg-blue:#7dd3fc;
    --lg-indigo:#a5b4fc;
    --lg-mint:#6ee7b7;
    --lg-pink:#f9a8d4;
    --lg-ease:cubic-bezier(.22,1,.36,1);
  }

  html{background:var(--lg-bg)!important;font-family:var(--lg-font)!important}
  body{
    background:var(--lg-bg)!important;
    color:var(--lg-text)!important;
    font-family:var(--lg-font)!important;
    -webkit-font-smoothing:antialiased!important;
    -moz-osx-font-smoothing:grayscale!important;
    text-rendering:optimizeLegibility!important;
    letter-spacing:-.01em!important;
    overflow-x:hidden!important;
  }
  body *,button,input,select,textarea,.btn,h1,h2,h3,h4,.brand,.page-title,.home-title,.downloader-head h1{
    font-family:var(--lg-font)!important;
  }
  body:before,#rvl-ambient-bg{display:none!important}
  body>.shell,body>main,body>.toast,body>.rvl-credit{position:relative;z-index:2!important}

  /* ===== Liquid Aurora Wallpaper Background ===== */
  .rvl-liquid-bg{
    position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;
    background:
      radial-gradient(1200px 760px at 15% -10%,rgba(56,189,248,.16),transparent 60%),
      radial-gradient(1000px 720px at 88% 4%,rgba(129,140,248,.18),transparent 62%),
      radial-gradient(900px 640px at 50% 108%,rgba(192,132,252,.13),transparent 64%),
      linear-gradient(180deg,#05070f 0%,#080c18 52%,#05070e 100%);
  }
  .rvl-orb{
    position:absolute;border-radius:999px;filter:blur(96px);will-change:transform;
    opacity:.72;mix-blend-mode:screen;
  }
  .rvl-orb-1{
    width:min(54vw,760px);height:min(54vw,760px);left:-12vw;top:-16vh;
    background:radial-gradient(circle,rgba(56,189,248,.34),rgba(56,189,248,.06) 52%,transparent 74%);
    animation:lgDrift1 22s ease-in-out infinite;
  }
  .rvl-orb-2{
    width:min(50vw,720px);height:min(50vw,720px);right:-12vw;top:4vh;
    background:radial-gradient(circle,rgba(129,140,248,.32),rgba(168,85,247,.08) 54%,transparent 74%);
    animation:lgDrift2 27s ease-in-out infinite;
  }
  .rvl-orb-3{
    width:min(44vw,640px);height:min(44vw,640px);left:28vw;bottom:-24vh;
    background:radial-gradient(circle,rgba(110,231,183,.18),rgba(244,114,182,.09) 50%,transparent 74%);
    animation:lgDrift3 31s ease-in-out infinite;
  }
  .rvl-bg-vignette{
    position:absolute;inset:0;
    background:radial-gradient(ellipse at 50% 35%,transparent 28%,rgba(3,5,12,.52) 100%);
  }
  @keyframes lgDrift1{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(10vw,8vh,0) scale(1.08)}}
  @keyframes lgDrift2{0%,100%{transform:translate3d(0,0,0) scale(1.04)}50%{transform:translate3d(-11vw,12vh,0) scale(.94)}}
  @keyframes lgDrift3{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(8vw,-10vh,0) scale(1.1)}}

  /* ===== Initial Entrance Splash Curtain ===== */
  .rvl-intro{
    position:fixed;inset:0;z-index:99999;display:grid;place-items:center;
    background:radial-gradient(circle at 50% 42%,rgba(28,38,68,.92),rgba(5,7,14,.98) 72%);
    backdrop-filter:blur(36px) saturate(160%);-webkit-backdrop-filter:blur(36px) saturate(160%);
    transition:opacity .62s var(--lg-ease),transform .62s var(--lg-ease),filter .62s var(--lg-ease);
  }
  .rvl-intro.done{opacity:0;transform:scale(1.045);filter:blur(12px);pointer-events:none}
  .rvl-intro-core{
    display:flex;flex-direction:column;align-items:center;gap:16px;
    animation:lgIntroPop .68s var(--lg-ease) both;
  }
  .rvl-intro-pill{
    position:relative;width:76px;height:76px;border-radius:24px;
    display:grid;place-items:center;
    background:linear-gradient(145deg,rgba(255,255,255,.26),rgba(255,255,255,.06));
    border:1px solid rgba(255,255,255,.32);
    box-shadow:0 24px 60px rgba(0,0,0,.5),inset 0 1.5px 0 rgba(255,255,255,.55),0 0 42px rgba(125,211,252,.22);
    overflow:hidden;
  }
  .rvl-intro-pill:before{
    content:"";position:absolute;inset:-40%;
    background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.55) 50%,transparent 70%);
    transform:translateX(-110%);animation:lgIntroSweep .9s var(--lg-ease) .12s forwards;
  }
  .rvl-intro-pill span{
    position:relative;font-size:32px;font-weight:700;letter-spacing:-.04em;color:#fff;
    text-shadow:0 2px 16px rgba(255,255,255,.35);
  }
  .rvl-intro-ring{
    position:absolute;width:76px;height:76px;border-radius:24px;
    border:1px solid rgba(165,180,252,.45);
    animation:lgIntroRing .95s var(--lg-ease) .1s forwards;
  }
  .rvl-intro-word{
    font-size:15px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;
    color:rgba(240,245,255,.82);padding-left:.26em;
  }
  .rvl-intro-bar{
    width:110px;height:3px;border-radius:999px;background:rgba(255,255,255,.12);overflow:hidden;
  }
  .rvl-intro-bar i{
    display:block;height:100%;width:100%;border-radius:999px;
    background:linear-gradient(90deg,#7dd3fc,#fff,#a5b4fc);
    transform-origin:left;animation:lgIntroFill .78s var(--lg-ease) forwards;
  }
  @keyframes lgIntroPop{from{opacity:0;transform:translateY(14px) scale(.92)}to{opacity:1;transform:none}}
  @keyframes lgIntroSweep{to{transform:translateX(120%)}}
  @keyframes lgIntroRing{from{transform:scale(1);opacity:.75}to{transform:scale(1.65);opacity:0}}
  @keyframes lgIntroFill{from{transform:scaleX(0)}to{transform:scaleX(1)}}

  /* ===== Top Route Loading Bar ===== */
  .rvl-route-bar{
    position:fixed;top:0;left:0;right:0;height:3px;z-index:99990;pointer-events:none;
    opacity:0;transition:opacity .25s ease;
  }
  .rvl-route-bar.active{opacity:1}
  .rvl-route-bar i{
    display:block;height:100%;width:100%;transform-origin:left;transform:scaleX(0);
    background:linear-gradient(90deg,#7dd3fc,#ffffff,#a5b4fc);
    box-shadow:0 0 16px rgba(125,211,252,.8);
    transition:transform .42s var(--lg-ease);
  }
  .rvl-route-bar.active i{transform:scaleX(.78)}
  .rvl-route-bar.finish i{transform:scaleX(1)}

  /* ===== Staggered Entrance Reveal ===== */
  .rvl-reveal{
    opacity:0;transform:translateY(16px) scale(.992);
    animation:lgReveal .62s var(--lg-ease) var(--rvl-d,0ms) forwards;
  }
  @keyframes lgReveal{to{opacity:1;transform:none}}

  /* ===== Floating Liquid Glass Navbar ===== */
  .shell{width:min(calc(100% - 28px),1160px)!important}
  .nav{
    height:66px!important;margin-top:16px!important;padding:0 16px 0 18px!important;
    border-radius:999px!important;
    border:1px solid var(--lg-border)!important;
    background:linear-gradient(180deg,rgba(255,255,255,.095),rgba(255,255,255,.04))!important;
    backdrop-filter:blur(28px) saturate(185%)!important;-webkit-backdrop-filter:blur(28px) saturate(185%)!important;
    box-shadow:0 16px 40px rgba(0,0,0,.32),var(--lg-specular)!important;
  }
  .brand{font-size:19px!important;font-weight:700!important;letter-spacing:-.03em!important;text-shadow:none!important}
  .brand-mark{
    width:32px!important;height:32px!important;border-radius:10px!important;
    border:1px solid rgba(255,255,255,.32)!important;
    background:linear-gradient(145deg,rgba(255,255,255,.26),rgba(125,211,252,.14) 55%,rgba(255,255,255,.06))!important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 6px 18px rgba(0,0,0,.28)!important;
    animation:none!important;
  }
  .brand-mark:after{color:#fff!important;font-size:14px!important;font-weight:700!important}
  .nav-link{
    border-radius:999px!important;border:1px solid transparent!important;background:transparent!important;
    box-shadow:none!important;color:var(--lg-muted)!important;font-weight:500!important;padding:8px 14px!important;
  }
  .nav-link:hover{color:#fff!important;background:rgba(255,255,255,.1)!important;border-color:rgba(255,255,255,.14)!important}
  .lang,.music-toggle{
    border-radius:999px!important;border:1px solid var(--lg-border)!important;
    background:rgba(255,255,255,.06)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.18)!important;
    backdrop-filter:blur(16px)!important;-webkit-backdrop-filter:blur(16px)!important;
  }
  .lang button{border-radius:999px!important;color:var(--lg-soft)!important;font-weight:600!important;padding:6px 11px!important}
  .lang button.active{background:rgba(255,255,255,.22)!important;color:#fff!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.35)!important}
  .music-toggle{color:rgba(240,245,255,.88)!important}
  .music-toggle:not(.off){background:rgba(125,211,252,.16)!important;border-color:rgba(125,211,252,.35)!important;color:#fff!important}

  /* ===== Typography (Full iPhone / Apple Hierarchy) ===== */
  h1,.page-title,.downloader-head h1,.home-title{
    font-weight:700!important;letter-spacing:-.04em!important;text-shadow:none!important;
    background:linear-gradient(180deg,#ffffff 0%,rgba(232,240,255,.86) 100%);
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  }
  .home-title-line:last-child{
    background:linear-gradient(180deg,rgba(220,232,255,.78),rgba(175,195,245,.52));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
    text-shadow:none!important;
  }
  .home-lead,.page-sub,.downloader-head p,.home-section-head p{color:var(--lg-muted)!important;font-weight:400!important}
  .eyebrow{
    border-radius:999px!important;border:1px solid var(--lg-border)!important;
    background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.04))!important;
    color:rgba(240,245,255,.88)!important;box-shadow:var(--lg-specular)!important;
    backdrop-filter:blur(18px)!important;-webkit-backdrop-filter:blur(18px)!important;
    padding:7px 14px!important;font-size:11px!important;font-weight:600!important;letter-spacing:.08em!important;
  }
  .small-label{
    border:0!important;background:transparent!important;box-shadow:none!important;padding:0!important;
    color:var(--lg-blue)!important;font-size:11px!important;font-weight:600!important;letter-spacing:.12em!important;
  }
  .eyebrow-dot{
    border-radius:50%!important;background:#7dd3fc!important;
    box-shadow:0 0 12px rgba(125,211,252,.85)!important;animation:lgPulseDot 2.2s ease-in-out infinite!important;
  }
  @keyframes lgPulseDot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.82)}}

  /* ===== Liquid Glass Buttons ===== */
  .btn{
    border-radius:999px!important;
    border:1px solid var(--lg-border)!important;
    background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.05))!important;
    color:#fff!important;
    box-shadow:0 10px 28px rgba(0,0,0,.26),var(--lg-specular)!important;
    backdrop-filter:blur(20px) saturate(160%)!important;-webkit-backdrop-filter:blur(20px) saturate(160%)!important;
    font-weight:600!important;letter-spacing:-.01em!important;
    transition:transform .24s var(--lg-ease),background .22s ease,border-color .22s ease,box-shadow .24s ease!important;
  }
  .btn:hover{
    transform:translateY(-2px)!important;
    background:linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,.08))!important;
    border-color:var(--lg-border-hi)!important;
    box-shadow:0 16px 36px rgba(0,0,0,.36),var(--lg-specular)!important;
    filter:none!important;
  }
  .btn:active,.btn.rvl-press{transform:scale(.97)!important}
  .btn.primary{
    background:linear-gradient(180deg,#ffffff 0%,#e8efff 100%)!important;
    color:#090b10!important;border-color:rgba(255,255,255,.95)!important;
    box-shadow:0 12px 32px rgba(125,211,252,.22),inset 0 1px 0 #fff!important;
  }
  .btn.primary:hover{
    background:#ffffff!important;
    box-shadow:0 16px 40px rgba(125,211,252,.32),inset 0 1px 0 #fff!important;
  }

  /* ===== Liquid Glass Surfaces (Cards, Panels, Dropzone) ===== */
  .home-universal,.home-tool-card,.home-info-strip,.download-card,.panel,.feature,.spec,.mode,.file-meta,.dropzone,.result,.carousel-card{
    border-radius:26px!important;
    border:1px solid var(--lg-border)!important;
    background:linear-gradient(165deg,rgba(255,255,255,.085) 0%,rgba(255,255,255,.032) 100%)!important;
    backdrop-filter:blur(28px) saturate(185%)!important;-webkit-backdrop-filter:blur(28px) saturate(185%)!important;
    box-shadow:var(--lg-shadow),var(--lg-specular)!important;
  }
  .home-tool-card,.home-universal,.download-card{
    position:relative!important;overflow:hidden!important;
  }
  .home-tool-card:after,.home-universal:after{
    content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;
    background:radial-gradient(280px circle at var(--mx,50%) var(--my,0%),rgba(255,255,255,.12),transparent 65%);
    opacity:0;transition:opacity .35s ease;
  }
  .home-tool-card:hover:after,.home-universal:hover:after{opacity:1}
  .home-tool-card:hover{
    transform:translateY(-4px)!important;
    border-color:var(--lg-border-hi)!important;
    background:linear-gradient(165deg,rgba(255,255,255,.12) 0%,rgba(255,255,255,.048) 100%)!important;
    box-shadow:0 28px 68px rgba(0,0,0,.48),0 0 0 1px rgba(255,255,255,.08),var(--lg-specular)!important;
  }
  .download-card:before{display:none!important}
  .home-tool-symbol{
    width:56px!important;height:56px!important;border-radius:16px!important;
    border:1px solid rgba(255,255,255,.18)!important;
    background:linear-gradient(145deg,rgba(255,255,255,.14),rgba(255,255,255,.04))!important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 8px 20px rgba(0,0,0,.22)!important;
  }
  .home-tool-symbol img{width:34px!important;height:34px!important;filter:drop-shadow(0 4px 10px rgba(0,0,0,.25))}
  .home-tool-status,.status-pill.live{
    border-radius:999px!important;border:1px solid rgba(110,231,183,.32)!important;
    background:rgba(110,231,183,.12)!important;color:#a7f3d0!important;box-shadow:none!important;
  }
  .home-universal-platforms>span{
    border-radius:16px!important;border:1px solid rgba(255,255,255,.12)!important;
    background:rgba(255,255,255,.055)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.14)!important;
    transition:transform .22s var(--lg-ease),background .2s ease!important;
  }
  .home-universal-platforms>span:hover{transform:translateY(-2px);background:rgba(255,255,255,.1)!important}
  .home-universal-types span{
    border-radius:999px!important;border:1px solid rgba(255,255,255,.13)!important;
    background:rgba(255,255,255,.06)!important;color:var(--lg-muted)!important;
  }
  .home-info-item+.home-info-item{border-color:rgba(255,255,255,.09)!important}

  /* ===== Inputs, Selects & Media Cards ===== */
  .download-input,.quality-select,.audio-mode,input,select{
    border-radius:16px!important;
    border:1px solid rgba(255,255,255,.16)!important;
    background:rgba(6,10,20,.48)!important;
    color:#fff!important;
    box-shadow:inset 0 2px 6px rgba(0,0,0,.25),0 1px 0 rgba(255,255,255,.06)!important;
    backdrop-filter:blur(14px)!important;-webkit-backdrop-filter:blur(14px)!important;
    transition:border-color .2s ease,box-shadow .2s ease,background .2s ease!important;
  }
  .download-input:focus,.quality-select:focus,.audio-mode:focus,input:focus,select:focus{
    border-color:rgba(125,211,252,.65)!important;
    background:rgba(8,13,26,.64)!important;
    box-shadow:0 0 0 4px rgba(125,211,252,.15),inset 0 2px 6px rgba(0,0,0,.22)!important;
  }
  select option{background:#0d1322;color:#f5f7ff}
  .media-card.show{
    border-top:1px solid rgba(255,255,255,.12)!important;padding-top:18px!important;
    animation:lgReveal .42s var(--lg-ease) both;
  }
  .media-thumb{
    border-radius:16px!important;border:1px solid rgba(255,255,255,.18)!important;
    box-shadow:0 14px 32px rgba(0,0,0,.38)!important;
  }
  .download-status-text{
    color:var(--lg-muted)!important;font-size:13px!important;font-weight:500!important;
    transition:color .2s ease!important;
  }
  .download-status-text.lg-busy{
    display:inline-flex;align-items:center;gap:9px;color:#e0f2fe!important;
  }
  .download-status-text.lg-busy:before{
    content:"";width:14px;height:14px;border-radius:50%;flex:none;
    border:2px solid rgba(125,211,252,.25);border-top-color:#7dd3fc;
    animation:lgSpin .75s linear infinite;
  }
  .download-status-text.error{
    color:#fecdd3!important;background:rgba(244,63,94,.14)!important;
    border:1px solid rgba(251,113,133,.35)!important;border-radius:14px!important;
    padding:10px 14px!important;box-shadow:none!important;
  }
  @keyframes lgSpin{to{transform:rotate(360deg)}}

  /* ===== Liquid Glass Progress Bar & Spinner ===== */
  .rvl-job-progress,.progress-wrap{
    position:relative!important;border-top:1px solid rgba(255,255,255,.1)!important;
    padding-top:16px!important;margin-top:16px!important;
  }
  .rvl-job-progress.show,.progress-wrap.show{min-height:0!important;animation:lgReveal .35s var(--lg-ease) both}
  .rvl-job-track,.progress-bar{
    height:9px!important;border-radius:999px!important;
    border:1px solid rgba(255,255,255,.14)!important;
    background:rgba(255,255,255,.08)!important;box-shadow:inset 0 1px 3px rgba(0,0,0,.35)!important;
    overflow:hidden!important;
  }
  .rvl-job-fill,.progress-fill{
    border-radius:999px!important;
    background:linear-gradient(90deg,#38bdf8,#818cf8,#e0f2fe)!important;
    background-size:200% 100%!important;
    transition:width .24s var(--lg-ease)!important;
    position:relative!important;overflow:hidden!important;
    animation:lgFlow 2.2s linear infinite!important;
  }
  .rvl-job-fill:after,.progress-fill:after{
    content:"";position:absolute;inset:0;width:45%;
    background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);
    animation:lgShimmer 1.3s ease-in-out infinite!important;
  }
  .rvl-job-head,.progress-row{
    padding-left:0!important;display:flex!important;align-items:center!important;
    justify-content:space-between!important;color:var(--lg-muted)!important;font-size:12.5px!important;
  }
  .rvl-job-head strong,.progress-row span:first-child{color:#fff!important;font-weight:600!important}
  .rvl-glass-spinner{
    display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:8px;vertical-align:-2px;
    border:2px solid rgba(255,255,255,.22);border-top-color:#7dd3fc;
    animation:lgSpin .75s linear infinite;
  }
  @keyframes lgFlow{0%{background-position:0 50%}100%{background-position:200% 50%}}
  @keyframes lgShimmer{from{transform:translateX(-140%)}to{transform:translateX(320%)}}

  /* ===== Clarity Studio & Inspector Polish ===== */
  .panel-head{border-bottom:1px solid rgba(255,255,255,.09)!important;background:rgba(255,255,255,.03)!important}
  .dropzone{border-style:dashed!important;border-color:rgba(255,255,255,.22)!important;background:rgba(255,255,255,.03)!important;border-radius:20px!important}
  .dropzone:hover,.dropzone.drag{background:rgba(125,211,252,.08)!important;border-color:rgba(125,211,252,.55)!important}
  .drop-icon{border-radius:16px!important;border:1px solid rgba(255,255,255,.18)!important;background:rgba(255,255,255,.08)!important;color:#fff!important;box-shadow:var(--lg-specular)!important}
  .segmented,.mini-segmented{border-radius:14px!important;border:1px solid var(--lg-border)!important;background:rgba(0,0,0,.26)!important}
  .segmented button,.mini-segmented button{border-radius:10px!important;font-weight:600!important}
  .segmented button.active,.mini-segmented button.active{background:rgba(255,255,255,.18)!important;color:#fff!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.28)!important}
  .mode{border-radius:20px!important}
  .mode.active{border-color:rgba(125,211,252,.55)!important;background:linear-gradient(165deg,rgba(125,211,252,.14),rgba(129,140,248,.07))!important}
  .mode-badge{border-radius:999px!important}
  .mode-check,.switch,.switch i{border-radius:999px!important}
  .mode.active .mode-check{border-color:#fff!important}
  .preview{border-radius:22px!important;border:1px solid var(--lg-border)!important;background:rgba(0,0,0,.4)!important;box-shadow:var(--lg-shadow)!important}
  .spec{border-radius:16px!important}
  .result{border-radius:20px!important;background:rgba(16,185,129,.12)!important;border-color:rgba(110,231,183,.35)!important}

  /* ===== Footer & Toast ===== */
  .footer{border-top:1px solid rgba(255,255,255,.09)!important;color:var(--lg-soft)!important}
  .rvl-credit span{
    background:linear-gradient(90deg,rgba(220,230,255,.5),#fff,rgba(165,180,252,.9),rgba(220,230,255,.5))!important;
    background-size:200% auto!important;-webkit-background-clip:text!important;background-clip:text!important;
    color:transparent!important;text-shadow:none!important;animation:rvlCredit 8s linear infinite!important;
  }
  .text-link{color:rgba(220,232,255,.72)!important}
  .text-link:hover{color:#fff!important}
  .toast{
    border-radius:999px!important;border:1px solid rgba(255,255,255,.3)!important;
    background:rgba(245,248,255,.94)!important;color:#090b10!important;
    box-shadow:0 18px 44px rgba(0,0,0,.4)!important;backdrop-filter:blur(20px)!important;
  }

  /* ===== Responsive ===== */
  @media(max-width:960px){.studio{grid-template-columns:1fr!important}}
  @media(max-width:700px){
    .shell{width:min(calc(100% - 20px),1160px)!important}
    .nav{height:60px!important;margin-top:12px!important;padding:0 12px 0 14px!important}
    .brand{font-size:18px!important}
    .brand-mark{width:29px!important;height:29px!important}
    .download-card{padding:18px!important;border-radius:22px!important}
    .home-info-item+.home-info-item{border-left:0!important;border-top:1px solid rgba(255,255,255,.09)!important}
  }
  @media(prefers-reduced-motion:reduce){
    .rvl-orb,.eyebrow-dot,.rvl-job-fill,.progress-fill,.rvl-job-fill:after,.progress-fill:after,.rvl-glass-spinner,.rvl-reveal,.rvl-intro,.rvl-intro-core,.rvl-intro-pill:before,.rvl-intro-ring,.rvl-intro-bar i{animation:none!important;transition:none!important}
    .rvl-reveal{opacity:1!important;transform:none!important}
  }
  `;

  function installStyle(){
    if(document.querySelector('#rvl-liquid-style'))return;
    const style=document.createElement('style');
    style.id='rvl-liquid-style';
    style.textContent=CSS;
    document.head.appendChild(style);
  }

  function installBackground(){
    if(document.querySelector('#rvl-liquid-bg'))return;
    const bg=document.createElement('div');
    bg.id='rvl-liquid-bg';
    bg.className='rvl-liquid-bg';
    bg.setAttribute('aria-hidden','true');
    bg.innerHTML='<span class="rvl-orb rvl-orb-1"></span><span class="rvl-orb rvl-orb-2"></span><span class="rvl-orb rvl-orb-3"></span><span class="rvl-bg-vignette"></span>';
    document.body.prepend(bg);
  }

  function playIntro(){
    if(sessionStorage.getItem('rvl-intro-seen')==='1')return;
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    sessionStorage.setItem('rvl-intro-seen','1');
    const el=document.createElement('div');
    el.id='rvl-intro-splash';
    el.className='rvl-intro';
    el.setAttribute('aria-hidden','true');
    el.innerHTML='<div class="rvl-intro-core"><div class="rvl-intro-ring"></div><div class="rvl-intro-pill"><span>R</span></div><div class="rvl-intro-word">RVL HD</div><div class="rvl-intro-bar"><i></i></div></div>';
    document.body.appendChild(el);
    setTimeout(()=>el.classList.add('done'),860);
    setTimeout(()=>el.remove(),1520);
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
      el.style.setProperty('--rvl-d',`${Math.min(idx*45,360)}ms`);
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
      const card=e.target.closest?.('.home-tool-card,.home-universal');
      if(!card)return;
      const r=card.getBoundingClientRect();
      card.style.setProperty('--mx',`${((e.clientX-r.left)/r.width)*100}%`);
      card.style.setProperty('--my',`${((e.clientY-r.top)/r.height)*100}%`);
    },{passive:true});
  }

  function install(){
    installStyle();
    installBackground();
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
