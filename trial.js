/* بيت الحكّاء — trial window (2 days per device). ?bypass=1 exempts a device, ?bypass=0 removes it, ?reset=1 restarts the clock. */
(function(){
  var DAY=86400000, KEY='bh_trial_start', OFF='bh_trial_off';
  var q; try{ q=new URLSearchParams(location.search); }catch(e){ q=null; }
  try{
    if(q && q.has('bypass')){ localStorage.setItem(OFF, q.get('bypass')==='0'?'0':'1'); }
    if(q && q.has('reset')){ localStorage.removeItem(KEY); localStorage.removeItem(OFF); }
  }catch(e){}
  var st=document.createElement('style'); st.id='trialCss'; st.textContent="\n  #trialBadge{position:fixed;inset-inline-start:10px;bottom:8px;z-index:60;font-size:.68rem;color:#c9d2f0;background:rgba(12,17,38,.75);border:1px solid rgba(255,255,255,.12);padding:5px 10px;border-radius:999px;pointer-events:none}\n  #trialOver{position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(8,12,28,.96)}\n  #trialOver .trial-card{max-width:420px;text-align:center;background:linear-gradient(180deg,#1b2447,#141a33);border:1px solid rgba(255,255,255,.14);border-radius:22px;padding:28px 22px;box-shadow:0 20px 60px rgba(0,0,0,.5)}\n  #trialOver .trial-emoji{font-size:46px;line-height:1;margin-bottom:10px}\n  #trialOver h2{font-family:'Baloo Bhaijaan 2','Cairo',sans-serif;font-size:1.35rem;margin:0 0 10px;color:#fff}\n  #trialOver p{margin:0 0 8px;color:#c9d2f0;line-height:1.6;font-size:.95rem}\n  #trialOver .trial-en{font-size:.8rem;color:#8e9ac4}\n  body.trial-locked{overflow:hidden}\n"; (document.head||document.documentElement).appendChild(st);
  var off=false,start=0;
  try{ off=localStorage.getItem(OFF)==='1'; start=parseInt(localStorage.getItem(KEY),10)||0; }catch(e){}
  if(off) return;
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
    o.innerHTML='<div class="trial-card">'+
      '<div class="trial-emoji" aria-hidden="true">🏡</div>'+
      '<h2 id="trialTitle">انتهت مدة النسخة التجريبية</h2>'+
      '<p id="trialDesc">شكرًا إنك جرّبت بيت الحكّاء. النسخة النهائية في الطريق وهتنزل على نفس اللينك.</p>'+
      '<p class="trial-en" dir="ltr">The trial period has ended. The final version is coming soon.</p>'+
      '</div>';
    document.body.appendChild(o);
    document.body.classList.add('trial-locked');
    try{ o.focus(); }catch(e){}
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
  if(locked()){ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',showOverlay); else showOverlay(); }
  else { if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',badge); else badge(); }
  setInterval(function(){ if(locked()) showOverlay(); },60000);
  document.addEventListener('visibilitychange',function(){ if(!document.hidden && locked()) showOverlay(); });
})();
