/* بيت الحكّاء — trial window: 2 days per device, first open, checked on the server so clearing the browser does not restart it.
   ?bypass=1 keeps this device open with no expiry, ?bypass=0 removes that, ?reset=1 clears only the local mirror. */
(function(){
  var DAY=86400000, KEY='bh_trial_start', OFF='bh_trial_off';
  var q; try{ q=new URLSearchParams(location.search); }catch(e){ q=null; }
  try{
    if(q && q.has('bypass')){ localStorage.setItem(OFF, q.get('bypass')==='0'?'0':'1'); }
    if(q && q.has('reset')){ localStorage.removeItem(KEY); }
  }catch(e){}
  var off=false,start=0;
  try{ off=localStorage.getItem(OFF)==='1'; start=parseInt(localStorage.getItem(KEY),10)||0; }catch(e){}
  if(off) return;
  var st=document.createElement('style'); st.id='trialCss'; st.textContent="\n  #trialBadge{position:fixed;inset-inline-start:10px;bottom:8px;z-index:60;font-size:.68rem;color:#c9d2f0;background:rgba(12,17,38,.75);border:1px solid rgba(255,255,255,.12);padding:5px 10px;border-radius:999px;pointer-events:none}\n  #trialOver{position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(8,12,28,.96)}\n  #trialOver .trial-card{max-width:420px;text-align:center;background:linear-gradient(180deg,#1b2447,#141a33);border:1px solid rgba(255,255,255,.14);border-radius:22px;padding:28px 22px;box-shadow:0 20px 60px rgba(0,0,0,.5)}\n  #trialOver .trial-emoji{font-size:46px;line-height:1;margin-bottom:10px}\n  #trialOver h2{font-family:'Baloo Bhaijaan 2','Cairo',sans-serif;font-size:1.35rem;margin:0 0 10px;color:#fff}\n  #trialOver p{margin:0 0 8px;color:#c9d2f0;line-height:1.6;font-size:.95rem}\n  #trialOver .trial-en{font-size:.8rem;color:#8e9ac4}\n  body.trial-locked{overflow:hidden}\n"; (document.head||document.documentElement).appendChild(st);
  var st2=document.createElement('style'); st2.id='trialCss2'; st2.textContent='.trial-over .trial-lang{position:absolute;top:12px;inset-inline-end:16px;z-index:2;font-weight:700;min-height:40px;padding:8px 14px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);color:#eef2ff;border-radius:12px}'; (document.head||document.documentElement).appendChild(st2);
  var now=Date.now();
  if(!start){ start=now; try{ localStorage.setItem(KEY,String(now)); }catch(e){} }
  var end=start+2*DAY;
  function locked(){ return Date.now()>=end; }
  function showOverlay(){
    if(document.getElementById('trialOver')) return;
    var o=document.createElement('div');
    o.id='trialOver'; o.className='trial-over';
    o.setAttribute('role','alertdialog'); o.setAttribute('aria-modal','true');
    o.setAttribute('aria-labelledby','trialTitle'); o.setAttribute('aria-describedby','trialDesc');
    o.setAttribute('tabindex','-1');
    o.innerHTML='<button class="trial-lang" id="trialLang" type="button"></button>'+
      '<div class="trial-card">'+
      '<div class="trial-emoji" aria-hidden="true">🏡</div>'+
      '<h2 id="trialTitle"></h2>'+
      '<p id="trialDesc"></p>'+
      '<p class="trial-en" id="trialOther" dir="ltr"></p>'+
      '</div>';
    document.body.appendChild(o);
    document.body.classList.add('trial-locked');
    paintLang();
    var tl=document.getElementById('trialLang');
    if(tl) tl.addEventListener('click',function(ev){
      ev.stopPropagation();
      var lb=document.getElementById('langBtn');
      if(lb&&typeof lb.onclick==='function'){ lb.click(); }
      else { var nl=(tlang()==='en'?'ar':'en'); try{ localStorage.lang=nl; }catch(e){} document.documentElement.lang=nl; }
      paintLang();
    });
    try{ o.focus(); }catch(e){}
  }
  function tlang(){ try{ if(document.documentElement.getAttribute('lang')==='en') return 'en'; if(localStorage.lang==='en') return 'en'; }catch(e){} return 'ar'; }
  function paintLang(){
    var t=document.getElementById('trialTitle'), d=document.getElementById('trialDesc'), o=document.getElementById('trialOther'), b=document.getElementById('trialLang');
    if(!t||!d) return;
    var en=tlang()==='en';
    t.textContent=en?'The trial period has ended':'انتهت مدة النسخة التجريبية';
    d.textContent=en?'Thanks for trying the Storyteller\u2019s House. The final version is on its way to the same link.':'شكرًا إنك جرّبت بيت الحكّاء. النسخة النهائية في الطريق وهتنزل على نفس اللينك.';
    if(o){ o.textContent=en?'انتهت مدة النسخة التجريبية. النسخة النهائية قريبًا.':'The trial period has ended. The final version is coming soon.'; o.setAttribute('dir',en?'rtl':'ltr'); }
    if(b){ b.textContent=en?'عربي':'EN'; b.setAttribute('aria-label',en?'التبديل إلى العربية':'Switch to English'); }
  }
  function hideOverlay(){
    var o=document.getElementById('trialOver');
    if(o){ o.remove(); document.body.classList.remove('trial-locked'); }
  }
  function badge(){
    var b=document.getElementById('trialBadge');
    if(!b){
      b=document.createElement('div');
      b.id='trialBadge'; b.className='trial-badge'; b.setAttribute('role','note');
      document.body.appendChild(b);
    }
    var left=end-Date.now(), d=Math.max(1,Math.ceil(left/DAY));
    b.textContent=(d>1? 'نسخة تجريبية · متبقي '+d+' أيام' : 'نسخة تجريبية · آخر يوم');
  }
  function paint(){ if(locked()) showOverlay(); else { hideOverlay(); badge(); } }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',paint); else paint();

  /* device fingerprint: device + browser traits, survives clearing browser data */
  function fp(cb){
    var n=navigator, s=screen;
    var p=[n.userAgent, n.platform||'', n.language||'', (n.languages||[]).join(','), s.width+'x'+s.height+'x'+(s.colorDepth||''), String(window.devicePixelRatio||1), String(n.hardwareConcurrency||''), String(n.deviceMemory||''), String(n.maxTouchPoints||'')];
    try{ p.push(Intl.DateTimeFormat().resolvedOptions().timeZone||''); }catch(e){}
    try{
      var c=document.createElement('canvas'); c.width=260; c.height=60;
      var x=c.getContext('2d');
      x.textBaseline='top'; x.font='16px Arial';
      x.fillStyle='#f60'; x.fillRect(0,0,110,22);
      x.fillStyle='#069'; x.fillText('BaytAlHakaa بيت الحكّاء 123',2,26);
      x.strokeStyle='rgba(102,204,0,0.7)'; x.beginPath(); x.arc(40,42,12,0,6.28); x.stroke();
      p.push(c.toDataURL().slice(-200));
    }catch(e){}
    try{
      var cv=document.createElement('canvas'), g=cv.getContext('webgl')||cv.getContext('experimental-webgl');
      if(g){
        var d=g.getExtension('WEBGL_debug_renderer_info');
        p.push(d? (g.getParameter(d.UNMASKED_VENDOR_WEBGL)+'|'+g.getParameter(d.UNMASKED_RENDERER_WEBGL)) : (g.getParameter(g.VENDOR)+'|'+g.getParameter(g.RENDERER)));
      }
    }catch(e){}
    var str=p.join('§'), h1=0x811c9dc5, h2=0x811c9dc5^0x9e3779b9;
    for(var i=0;i<str.length;i++){ var cc=str.charCodeAt(i); h1=Math.imul(h1^cc,0x01000193)>>>0; h2=Math.imul(h2^cc,0x85ebca6b)>>>0; }
    cb('d'+(h1>>>0).toString(36)+(h2>>>0).toString(36)+str.length.toString(36));
  }
  function check(){
    try{
      if(!window.CFG||!CFG.SUPABASE_URL||!CFG.SUPABASE_ANON_KEY) return;
      fp(function(id){
        window.__bhTrial={id:id,end:end};
        fetch(CFG.SUPABASE_URL+'/rest/v1/rpc/trial_check',{method:'POST',headers:{apikey:CFG.SUPABASE_ANON_KEY,Authorization:'Bearer '+CFG.SUPABASE_ANON_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_fp:id,p_ua:navigator.userAgent})})
          .then(function(r){ return r.ok? r.json(): null; })
          .then(function(j){
            if(!j||!j.ok||!j.first_seen) return;
            var fs=Date.parse(j.first_seen); if(!fs) return;
            end=fs+2*DAY;
            window.__bhTrial={id:id,end:end};
            try{ localStorage.setItem(KEY,String(fs)); }catch(e){}
            paint();
          })['catch'](function(){});
      });
    }catch(e){}
  }
  check();
  setInterval(function(){ if(locked()) showOverlay(); },60000);
  setInterval(check,5*60000);
  document.addEventListener('visibilitychange',function(){ if(!document.hidden){ check(); if(locked()) showOverlay(); } });
})();
