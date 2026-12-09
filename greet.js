/* بيت الحكّاء — spoken welcome from عم حوكش.
   One swappable file: GREET_FILE below. Replace that mp3 with a recording of the same name and nothing else changes. */
(function(){
  var GREET_FILE='1-welcome.mp3';
  var KEY='bh_greeted';
  var au=null, armed=false, greeted=false;

  function css(){
    if(document.getElementById('greetCss')) return;
    var s=document.createElement('style'); s.id='greetCss';
    s.textContent='#greetBtn{display:inline-flex;align-items:center;gap:8px;margin:2px auto 10px;padding:9px 16px;border-radius:999px;'+
      'border:1px solid rgba(255,209,102,.5);background:rgba(255,209,102,.12);color:#ffe0a3;font-family:inherit;font-weight:700;'+
      'font-size:.86rem;cursor:pointer;min-height:44px}'+
      '#greetBtn:hover{background:rgba(255,209,102,.2)}'+
      '#greetBtn.on{background:rgba(255,209,102,.28);border-color:#ffd166}'+
      '#greetWrap{text-align:center}';
    (document.head||document.documentElement).appendChild(s);
  }
  function btn(){
    var b=document.getElementById('greetBtn');
    if(b) return b;
    var wrap=document.createElement('div'); wrap.id='greetWrap';
    b=document.createElement('button'); b.id='greetBtn'; b.type='button';
    b.setAttribute('aria-label','اسمع ترحيب عم حوكش');
    b.innerHTML='<span aria-hidden="true">🔊</span><span>اسمع ترحيب عم حوكش</span>';
    b.addEventListener('click',function(e){ e.stopPropagation(); play(); });
    wrap.appendChild(b);
    var anchor=document.getElementById('credit')||document.querySelector('header');
    if(anchor&&anchor.parentNode) anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
    else document.body.insertBefore(wrap, document.body.firstChild);
    return b;
  }
  function audio(){
    if(!au){
      au=new Audio(GREET_FILE);
      au.preload='auto';
      au.setAttribute('playsinline','');
      au.addEventListener('play',function(){ var b=document.getElementById('greetBtn'); if(b) b.classList.add('on'); });
      au.addEventListener('ended',function(){ var b=document.getElementById('greetBtn'); if(b) b.classList.remove('on'); });
      au.addEventListener('pause',function(){ var b=document.getElementById('greetBtn'); if(b) b.classList.remove('on'); });
    }
    return au;
  }
  function mark(){ greeted=true; try{ sessionStorage.setItem(KEY,'1'); }catch(e){} }
  function play(){
    var a=audio();
    try{ a.currentTime=0; }catch(e){}
    var p=a.play();
    if(p&&p.then) p.then(mark).catch(function(){ arm(); });
    else mark();
  }
  function arm(){
    if(armed) return; armed=true;
    function once(e){
      var t=e.target;
      if(t&&t.closest&&t.closest('#grid .card,#reader,#player,#greetBtn')){ cleanup(); return; }
      cleanup(); play();
    }
    function cleanup(){ ['pointerdown','touchstart','keydown','scroll'].forEach(function(ev){ document.removeEventListener(ev,once,true); }); }
    ['pointerdown','touchstart','keydown','scroll'].forEach(function(ev){ document.addEventListener(ev,once,{capture:true,passive:true}); });
  }
  function start(){
    css(); btn();
    var seen=false; try{ seen=sessionStorage.getItem(KEY)==='1'; }catch(e){}
    if(seen){ greeted=true; return; }
    var a=audio();
    var p=a.play();
    if(p&&p.then) p.then(mark).catch(function(){ arm(); });
    else arm();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
  setTimeout(start,1200);
})();
