/* بيت الحكّاء — عم حوكش intro: character on the first screen, greeting on first tap, then straight into the app.
   One swappable voice file: GREET_FILE. */
(function(){
  var GREET_FILE='1-welcome.mp3';
  var GREET_TEXT='أهلا بيكم في بيت الحكّاء. اتفضلوا، استمتعوا.';
  var KEY='bh_intro_done';
  var AVATAR='<svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true" focusable="false">'+
    '<defs><radialGradient id="bhg" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#2a3568"/><stop offset="1" stop-color="#141a33"/></radialGradient></defs>'+
    '<circle cx="60" cy="60" r="58" fill="url(#bhg)" stroke="#ffd166" stroke-width="2" stroke-opacity=".55"/>'+
    '<path d="M26 118c5-17 17-25 34-25s29 8 34 25z" fill="#f3f0e6"/>'+
    '<ellipse cx="60" cy="58" rx="30" ry="31" fill="#f7c9a3"/>'+
    '<ellipse cx="30" cy="60" rx="5" ry="7" fill="#f7c9a3"/><ellipse cx="90" cy="60" rx="5" ry="7" fill="#f7c9a3"/>'+
    '<path d="M31 62c0 20 13 32 29 32s29-12 29-32c0 0-6 10-29 10S31 62 31 62z" fill="#4a4a5e"/>'+
    '<path d="M44 74c5-5 11-5 16-2 5-3 11-3 16 2-5 4-11 5-16 4-5 1-11 0-16-4z" fill="#4a4a5e"/>'+
    '<path d="M50 85c4 5 16 5 20 0" stroke="#2b2b38" stroke-width="3" fill="none" stroke-linecap="round"/>'+
    '<ellipse cx="49" cy="52" rx="6" ry="6.5" fill="#fff"/><ellipse cx="71" cy="52" rx="6" ry="6.5" fill="#fff"/>'+
    '<circle cx="50" cy="53" r="3.2" fill="#22263a"/><circle cx="72" cy="53" r="3.2" fill="#22263a"/>'+
    '<path d="M42 42c4-4 10-4 14-1" stroke="#3a3a4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>'+
    '<path d="M64 41c4-3 10-3 14 1" stroke="#3a3a4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>'+
    '<path d="M32 40c2-14 14-22 28-22s26 8 28 22c-8-6-18-9-28-9s-20 3-28 9z" fill="#ffd166"/>'+
    '<ellipse cx="41" cy="66" rx="5" ry="3.5" fill="#f2a48a" opacity=".7"/><ellipse cx="79" cy="66" rx="5" ry="3.5" fill="#f2a48a" opacity=".7"/>'+
    '</svg>';
  var au=null, overlay=null, started=false;

  function css(){
    if(document.getElementById('greetCss')) return;
    var s=document.createElement('style'); s.id='greetCss';
    s.textContent=
      '#greetBtn{display:inline-flex;align-items:center;gap:8px;margin:2px auto 10px;padding:8px 14px 8px 10px;border-radius:999px;'+
      'border:1px solid rgba(255,209,102,.5);background:rgba(255,209,102,.12);color:#ffe0a3;font-family:inherit;font-weight:700;'+
      'font-size:.86rem;cursor:pointer;min-height:44px}'+
      '#greetBtn:hover{background:rgba(255,209,102,.2)}#greetBtn.on{background:rgba(255,209,102,.3);border-color:#ffd166}'+
      '#greetBtn svg{width:30px;height:30px;flex:0 0 30px}'+
      '#greetWrap{text-align:center}'+
      '#intro{position:fixed;inset:0;z-index:9997;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;'+
      'padding:28px 22px;text-align:center;background:radial-gradient(circle at 50% 30%,#1c2550,#0b1024 70%);'+
      'opacity:1;transition:opacity .45s}'+
      '#intro.out{opacity:0}'+
      '#intro .who{font-family:"Baloo Bhaijaan 2","Cairo",sans-serif;font-size:1.5rem;color:#ffd166;font-weight:800;margin:0}'+
      '#intro .line{margin:0;color:#dfe6ff;font-size:1.02rem;line-height:1.8;max-width:320px}'+
      '#intro .go{margin-top:6px;border:0;border-radius:999px;padding:14px 26px;min-height:52px;font-family:inherit;font-weight:800;'+
      'font-size:1rem;background:linear-gradient(180deg,#ffd980,#ffc23d);color:#20180a;cursor:pointer;box-shadow:0 10px 24px rgba(255,194,61,.3)}'+
      '#intro .skip{background:none;border:0;color:#8e9ac4;font-family:inherit;font-size:.82rem;text-decoration:underline;cursor:pointer;padding:10px;min-height:44px}'+
      '#intro .face{animation:bhin 2.6s ease-in-out infinite}'+
      '@keyframes bhin{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}'+
      '@media (prefers-reduced-motion:reduce){#intro .face{animation:none}}';
    (document.head||document.documentElement).appendChild(s);
  }

  function audio(){
    if(!au){
      au=new Audio(GREET_FILE);
      au.preload='auto';
      au.setAttribute('playsinline','');
      au.addEventListener('play',function(){ setOn(true); });
      au.addEventListener('pause',function(){ setOn(false); });
      au.addEventListener('ended',function(){ setOn(false); finishIntro(); });
      au.addEventListener('error',function(){ finishIntro(); });
    }
    return au;
  }
  function setOn(v){ var b=document.getElementById('greetBtn'); if(b){ if(v) b.classList.add('on'); else b.classList.remove('on'); } }
  function played(){ try{ sessionStorage.setItem(KEY,'1'); }catch(e){} }

  function play(){
    var a=audio();
    try{ a.currentTime=0; }catch(e){}
    var p=a.play();
    if(p&&p.then) p.then(played).catch(function(){ /* blocked: the tap button stays */ });
    else played();
  }

  function finishIntro(){
    if(!overlay) return;
    played();
    overlay.classList.add('out');
    var o=overlay; overlay=null;
    setTimeout(function(){ if(o&&o.parentNode) o.parentNode.removeChild(o); },480);
  }

  function buildIntro(){
    if(overlay||document.getElementById('intro')) return;
    if(document.getElementById('trialOver')) return;
    overlay=document.createElement('div');
    overlay.id='intro';
    overlay.setAttribute('role','dialog');
    overlay.setAttribute('aria-modal','true');
    overlay.setAttribute('aria-label','ترحيب عم حوكش');
    overlay.innerHTML='<div class="face">'+AVATAR+'</div>'+
      '<h2 class="who">عم حوكش</h2>'+
      '<p class="line">'+GREET_TEXT+'</p>'+
      '<button class="go" id="introGo" type="button">▶ اسمعني</button>'+
      '<button class="skip" id="introSkip" type="button">تخطي</button>';
    document.body.appendChild(overlay);
    document.getElementById('introGo').addEventListener('click',function(e){ e.stopPropagation(); play(); this.textContent='🔊 بيتكلم...'; });
    document.getElementById('introSkip').addEventListener('click',function(e){ e.stopPropagation(); finishIntro(); });
    overlay.addEventListener('pointerdown',function(){ if(!started){ started=true; play(); } },{once:true});
    // if autoplay is allowed, it starts by itself and the intro closes on its own
    play();
  }

  function pill(){
    var b=document.getElementById('greetBtn');
    if(b) return b;
    var wrap=document.createElement('div'); wrap.id='greetWrap';
    b=document.createElement('button'); b.id='greetBtn'; b.type='button';
    b.setAttribute('aria-label','اسمع ترحيب عم حوكش');
    b.innerHTML=AVATAR+'<span>اسمع ترحيب عم حوكش</span>';
    b.addEventListener('click',function(e){ e.stopPropagation(); play(); });
    wrap.appendChild(b);
    var anchor=document.getElementById('credit')||document.querySelector('header');
    if(anchor&&anchor.parentNode) anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
    else document.body.insertBefore(wrap, document.body.firstChild);
    return b;
  }

  function start(){
    css(); pill();
    var seen=false; try{ seen=sessionStorage.getItem(KEY)==='1'; }catch(e){}
    if(!seen) buildIntro();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
  setTimeout(start,1000);
})();
