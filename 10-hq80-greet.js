/* بيت الحكّاء — عمو حكّش intro.
   Assets (all optional except IMG):
     IMG     transparent PNG of عمو حكّش, front facing, ~800x800
     IMG_TALK second frame, mouth open, same framing
     AUDIO   the approved greeting, one swappable file
*/
(function(){
  var CFG={
    IMG:'1-hokosh-full.png',
    IMG_TALK:'2-hokosh-full-talk.png',
    AUDIO_AR:'1-hokosh-welcome-approved-line.mp3',
    AUDIO_EN:'hokosh-welcome-en.mp3',
    LINE_AR:'أهلا بيكم في بيت الحكّاء. استمتعوا، واختاروا حكايتكم.',
    LINE_EN:"Welcome to the Storyteller's House. Have fun, and pick your story.",
    NAME_AR:'عمو حكّش',
    NAME_EN:'Uncle Hokosh'
  };
  function L(){ try{ if(document.documentElement.getAttribute('lang')==='en') return 'en'; if(localStorage.lang==='en') return 'en'; }catch(e){} return 'ar'; }
  function nm(){ return L()==='en'?CFG.NAME_EN:CFG.NAME_AR; }
  function ln(){ return L()==='en'?CFG.LINE_EN:CFG.LINE_AR; }
  function src(){ return L()==='en'?CFG.AUDIO_EN:CFG.AUDIO_AR; }
  var KEY='bh_intro_done';
  var au=null, overlay=null, started=false, closing=false;

  function css(){
    if(document.getElementById('greetCss')) return;
    var s=document.createElement('style'); s.id='greetCss';
    s.textContent=
    '#greetBtn{display:inline-flex;align-items:center;gap:8px;margin:2px auto 10px;padding:8px 14px 8px 10px;border-radius:999px;'+
      'border:1px solid rgba(255,209,102,.5);background:rgba(255,209,102,.12);color:#ffe0a3;font-family:inherit;font-weight:700;'+
      'font-size:.86rem;cursor:pointer;min-height:44px}#greetBtn:hover{background:rgba(255,209,102,.2)}'+
      '#greetBtn.on{background:rgba(255,209,102,.3);border-color:#ffd166}#greetWrap{text-align:center}'+
    '#intro{position:fixed;inset:0;z-index:9997;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:0;'+
      'padding:0 16px;box-sizing:border-box;text-align:center;background:radial-gradient(circle at 50% 28%,#1d2754,#0a0f22 72%);opacity:1;transition:opacity .5s}'+
    '#intro .mid{flex:1 1 auto;min-height:0;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;overflow-y:auto;padding:10px 0;-webkit-overflow-scrolling:touch}'+
    '#intro .langsw{position:absolute;top:12px;inset-inline-end:16px;z-index:6;font-weight:700;min-height:40px;padding:8px 14px}'+
    '#intro.out{opacity:0}'+
    '#intro .stage{position:relative;width:min(78vw,320px);max-height:50vh;aspect-ratio:1/1;display:flex;align-items:flex-end;justify-content:center}'+
    '#intro .glow{position:absolute;inset:auto 0 6% 0;height:52%;border-radius:50%;background:radial-gradient(ellipse at 50% 60%,rgba(255,196,90,.32),rgba(255,196,90,0) 70%);filter:blur(6px)}'+
    '#intro .char{position:absolute;inset:0;background-repeat:no-repeat;background-position:center bottom;background-size:contain;'+
      '-webkit-mask-image:linear-gradient(to right,#0000 0%,#000 12%,#000 88%,#0000 100%),linear-gradient(to bottom,#0000 0%,#000 7%,#000 88%,#0000 100%);'+
      '-webkit-mask-composite:source-in;'+
      'mask-image:linear-gradient(to right,#0000 0%,#000 12%,#000 88%,#0000 100%),linear-gradient(to bottom,#0000 0%,#000 7%,#000 88%,#0000 100%);'+
      'mask-composite:intersect;'+
      'animation:bhidle 4.2s ease-in-out infinite}'+
    '#intro .char.talk{opacity:0;transition:opacity .06s linear}'+
    'body:has(#trialOver) #greetWrap{display:none!important}'+

    '#intro.talk .char{animation:bhtalk .34s steps(1) infinite,bhidle 4.2s ease-in-out infinite}'+
    '@keyframes bhidle{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-1.6%) scale(1.012)}}'+
    '@keyframes bhtalk{0%{filter:none}50%{filter:brightness(1.04)}}'+
    '#intro .who{font-family:"Baloo Bhaijaan 2","Cairo",sans-serif;font-size:1.45rem;color:#ffd166;font-weight:800;margin:2px 0 0}'+
    '#intro .line{margin:2px 0 0;color:#dfe6ff;font-size:.98rem;line-height:1.8;max-width:330px}'+
    '#intro .go{margin-top:8px;border:0;border-radius:999px;padding:14px 28px;min-height:52px;font-family:inherit;font-weight:800;'+
      'font-size:1rem;background:linear-gradient(180deg,#ffd980,#ffc23d);color:#20180a;cursor:pointer;box-shadow:0 10px 24px rgba(255,194,61,.3)}'+
    '#intro .skip{margin:10px 0 4px;position:relative;z-index:3;background:rgba(255,255,255,.08);border:1.5px solid rgba(196,208,245,.55);color:#eef2ff;font-family:inherit;font-size:.95rem;font-weight:700;text-decoration:none;cursor:pointer;padding:12px 26px;min-height:48px;border-radius:14px;letter-spacing:.01em}'+
    '#intro .skip:active{background:rgba(255,255,255,.16)}'+
    '#intro .skip:focus-visible{outline:2px solid #ffd166;outline-offset:3px}'+
    '#intro .cred{flex:0 0 auto;width:100%;padding:4px 0 12px;text-align:center;font-size:.72rem;color:#7d89b4;font-family:inherit;line-height:1.5}'+

    '@media (max-height:620px){#intro .stage{max-height:42vh}#intro .mid{gap:8px}}'+
    '@media (prefers-reduced-motion:reduce){#intro .char,#intro.talk .char{animation:none}}';
    (document.head||document.documentElement).appendChild(s);
  }

  function paint(){
    var a=document.querySelector('#intro .char.base'), b=document.querySelector('#intro .char.talk');
    if(a) a.style.backgroundImage='url("'+CFG.IMG+'")';
    if(b) b.style.backgroundImage='url("'+CFG.IMG_TALK+'")';
    new Image().src=CFG.IMG; new Image().src=CFG.IMG_TALK;
  }
  var tick=null, env=null, envAsked=false;
  function loadEnv(){
    if(env||envAsked) return; envAsked=true;
    try{
      fetch(src()).then(function(r){ return r.arrayBuffer(); }).then(function(b){
        var OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
        return new OC(1,1,44100).decodeAudioData(b);
      }).then(function(buf){
        var d=buf.getChannelData(0), sr=buf.sampleRate, win=Math.max(1,Math.round(sr*0.02));
        var n=Math.ceil(d.length/win), out=new Float32Array(n), i, j, s, c, mx=0;
        for(i=0;i<n;i++){ s=0; c=0; for(j=i*win;j<Math.min((i+1)*win,d.length);j++){ s+=d[j]*d[j]; c++; } out[i]=Math.sqrt(s/(c||1)); if(out[i]>mx) mx=out[i]; }
        if(mx>0) for(i=0;i<n;i++) out[i]=out[i]/mx;
        env={levels:out, win:0.02};
      }).catch(function(){ env=null; });
    }catch(e){ env=null; }
  }
  function startTalk(){
    var b=document.querySelector('#intro .char.talk'); if(!b) return;
    clearInterval(tick); loadEnv();
    var open=false, hold=0, flop=false;
    tick=setInterval(function(){
      var lvl=null;
      if(env&&au){ var i=Math.floor(au.currentTime/env.win); if(i>=0&&i<env.levels.length) lvl=env.levels[i]; }
      if(lvl===null){ flop=!flop; open=flop; }                 // envelope not ready yet: keep it alive
      else if(lvl>0.18){ open=true; hold=Date.now()+45; }      // loud syllable: mouth open, hold through short gaps
      else if(Date.now()>hold){ open=false; }                  // real pause: mouth closed
      b.style.opacity=open?'1':'0';
      window.__bhDbg={t:au?au.currentTime:0,lvl:lvl,open:open};
    },30);
  }
  function stopTalk(){
    clearInterval(tick); tick=null;
    var b=document.querySelector('#intro .char.talk'); if(b) b.style.opacity='0';
  }

  function audio(){
    if(!au){
      au=new Audio(src()); au.preload='auto'; au.setAttribute('playsinline','');
      au.addEventListener('play',function(){ setOn(true); startTalk(); });
      au.addEventListener('ended',function(){ setOn(false); stopTalk(); finish(); });
      au.addEventListener('pause',function(){ setOn(false); stopTalk(); });
      au.addEventListener('error',function(){ finish(); });
    }
    return au;
  }
  function setOn(v){ var b=document.getElementById('greetBtn'); if(b){ if(v) b.classList.add('on'); else b.classList.remove('on'); } }
  function mark(){ try{ sessionStorage.setItem(KEY,'1'); }catch(e){} }
  function play(){
    var a=audio(); try{ a.currentTime=0; }catch(e){}
    var p=a.play();
    if(p&&p.then){ p.then(mark).catch(function(){}); return p; }
    mark(); return null;
  }
  function finish(){
    if(!overlay||closing) return;
    closing=true; mark(); stopTalk();
    if(au&&!au.paused){ try{ au.pause(); }catch(e){} }
    var o=overlay; overlay=null;
    o.classList.add('out');
    setTimeout(function(){ if(o&&o.parentNode) o.parentNode.removeChild(o); },520);
  }

  function fitStage(){
    if(!overlay) return;
    var st=overlay.querySelector('.stage'); if(!st) return;
    var im=new Image();
    im.onload=function(){
      var w=im.naturalWidth, h=im.naturalHeight; if(!w||!h) return;
      var maxW=Math.min(window.innerWidth*0.78,320), maxH=window.innerHeight*0.50, ar=w/h, bw, bh;
      if(ar>=1){ bw=Math.min(maxW,maxH*ar); bh=bw/ar; } else { bh=Math.min(maxH,maxW/ar); bw=bh*ar; }
      st.style.width=bw+'px'; st.style.height=bh+'px'; st.style.aspectRatio=w+'/'+h;
    };
    im.src=CFG.IMG;
  }

  function build(){
    if(overlay||document.getElementById('intro')) return;
    if(document.getElementById('trialOver')) return;      // expired trial screen wins
    overlay=document.createElement('div');
    overlay.id='intro';
    overlay.setAttribute('role','dialog'); overlay.setAttribute('aria-modal','true');
    overlay.setAttribute('aria-label',(L()==='en'?'Welcome from ':'ترحيب ')+nm());
    overlay.innerHTML='<button class="langsw" id="introLang" type="button" aria-label="'+(L()==='en'?'التبديل إلى العربية':'Switch to English')+'">'+(L()==='en'?'عربي':'EN')+'</button>'+
      '<div class="mid"><div class="stage"><div class="glow"></div><div class="char base" role="img" aria-label="'+nm()+'"></div><div class="char talk" aria-hidden="true"></div></div>'+
      '<h2 class="who">'+nm()+'</h2><p class="line">'+ln()+'</p>'+
      '<button class="go" id="introGo" type="button">'+(L()==='en'?'▶ Listen to me':'▶ اسمعني')+'</button>'+
      '<button class="skip" id="introSkip" type="button">'+(L()==='en'?'Skip':'تخطي')+'</button></div>'+
      '<div class="cred">'+(L()==='en'?'Designed and developed by Mahmoud Abdelrhman':'تصميم وتطوير: محمود عبد الرحمن')+'</div>';
    document.body.appendChild(overlay);
    paint();
    fitStage();
    var go=document.getElementById('introGo');
    go.addEventListener('click',function(e){
      e.stopPropagation(); started=true;
      var p=play(); go.textContent=L()==='en'?'🔊 Speaking...':'🔊 بيتكلم...';
      if(p&&p.catch) p.catch(function(){ go.textContent=L()==='en'?'▶ Listen to me':'▶ اسمعني'; });
    });
    document.getElementById('introSkip').addEventListener('click',function(e){ e.stopPropagation(); finish(); });
    document.getElementById('introLang').addEventListener('click',function(e){
      e.stopPropagation();
      var lb=document.getElementById('langBtn');
      if(lb&&typeof lb.onclick==='function'){ lb.click(); }
      else { var nl=(L()==='en'?'ar':'en'); try{ localStorage.lang=nl; }catch(err){} document.documentElement.lang=nl; }
      applyLang();
    });
    overlay.addEventListener('pointerdown',function(ev){
      if(ev.target&&ev.target.closest&&ev.target.closest('#introSkip,#introLang')) return;
      if(!started){ started=true; var p=play(); if(p&&p.catch) p.catch(function(){}); }
    },{once:true});
  }

  function pill(){
    var b=document.getElementById('greetBtn'); if(b) return b;
    var wrap=document.createElement('div'); wrap.id='greetWrap';
    b=document.createElement('button'); b.id='greetBtn'; b.type='button';
    b.setAttribute('aria-label',(L()==='en'?'Hear the welcome':'اسمع ترحيب '+nm()));
    b.innerHTML='<span aria-hidden="true">🔊</span><span>'+(L()==='en'?'Hear the welcome':'اسمع ترحيب '+nm())+'</span>';
    b.addEventListener('click',function(e){ e.stopPropagation(); play(); });
    wrap.appendChild(b);
    var anchor=document.getElementById('credit')||document.querySelector('header');
    if(anchor&&anchor.parentNode) anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
    else document.body.insertBefore(wrap, document.body.firstChild);
    return b;
  }

  function applyLang(){
    var w=document.querySelector('#intro .who'); if(w) w.textContent=nm();
    var p=document.querySelector('#intro .line'); if(p) p.textContent=ln();
    var o=document.getElementById('intro');
    if(o){ o.setAttribute('aria-label',(L()==='en'?'Welcome from ':'ترحيب ')+nm());
      var c=o.querySelector('.char.base'); if(c) c.setAttribute('aria-label',nm()); }
    var go=document.getElementById('introGo');
    if(go){ var gt=go.textContent.replace(/\s+/g,' ').trim();
      if(gt.indexOf('🔊')!==0) go.textContent=L()==='en'?'▶ Listen to me':'▶ اسمعني'; }
    var sk=document.getElementById('introSkip'); if(sk) sk.textContent=L()==='en'?'Skip':'تخطي';
    var il=document.getElementById('introLang'); if(il){ il.textContent=L()==='en'?'عربي':'EN'; il.setAttribute('aria-label',L()==='en'?'التبديل إلى العربية':'Switch to English'); }
    var cr=document.querySelector('#intro .cred'); if(cr) cr.textContent=L()==='en'?'Designed and developed by Mahmoud Abdelrhman':'تصميم وتطوير: محمود عبد الرحمن';
    var b=document.getElementById('greetBtn');
    if(b){ b.setAttribute('aria-label',(L()==='en'?'Hear the welcome':'اسمع ترحيب '+nm()));
      b.innerHTML='<span aria-hidden="true">🔊</span><span>'+(L()==='en'?'Hear the welcome':'اسمع ترحيب '+nm())+'</span>'; }
    if(au){ try{ au.pause(); }catch(e){} au=null; }
  }
  try{ new MutationObserver(applyLang).observe(document.documentElement,{attributes:true,attributeFilter:['lang']}); }catch(e){}

  function start(){
    css(); pill();
    var seen=false; try{ seen=sessionStorage.getItem(KEY)==='1'; }catch(e){}
    if(!seen) build();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
  setTimeout(start,900);
})();
