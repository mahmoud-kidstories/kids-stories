/* بيت الحكّاء — empty start (no chip selected) + history that never leaves the app while a level remains inside. */
(function(){
  var CHIPS='#cats,#topics,#tabs,#kidsRow,#hokosh';
  var BTNS='#cats button,#topics button,#tabs button,#kidsRow button,#hokosh button';
  var picked=false, t=null, readerObs=null;

  function css(){
    if(document.getElementById('pickCss')) return;
    var s=document.createElement('style'); s.id='pickCss';
    s.textContent='#grid.no-pick>*:not(.pick-hint){display:none!important}'+
      '#grid .pick-hint{grid-column:1/-1;text-align:center;padding:28px 16px;color:#c9d2f0;line-height:1.8;font-size:1.05rem;font-weight:700}'+
      '#grid .pick-hint .en{display:block;font-size:.85rem;font-weight:600;color:#8e9ac4;margin-top:8px;direction:ltr}'+
      'html[lang="ar"] #grid .pick-hint .en{display:none!important}'+
      'html[lang="en"] #grid .pick-hint .ar{display:none!important}';
    (document.head||document.documentElement).appendChild(s);
  }
  function strip(){
    if(picked) return;
    var bs=document.querySelectorAll(BTNS);
    for(var i=0;i<bs.length;i++) if(bs[i].classList.contains('on')) bs[i].classList.remove('on');
  }
  function hint(){
    var g=document.getElementById('grid'); if(!g) return;
    if(picked){ g.classList.remove('no-pick'); var h=g.querySelector('.pick-hint'); if(h) h.remove(); return; }
    g.classList.add('no-pick');
    if(!g.querySelector('.pick-hint')){
      var d=document.createElement('div');
      d.className='pick-hint'; d.setAttribute('role','status');
      d.innerHTML='<span class="ar">اختار سلسلة أو موضوع أو وقت ✨</span><span class="en" dir="ltr">Pick a series, a topic or a time ✨</span>';
      g.appendChild(d);
    }
  }
  function run(){ css(); strip(); hint(); }

  function st(){ try{ return history.state||{}; }catch(e){ return {}; } }
  function base(){ var s=st(); return {app:1, tab:(typeof s.tab==='number'?s.tab:0), cat:s.cat||'all'}; }
  function tag(kind){ try{ var s=st(); var o={}; for(var k in s) o[k]=s[k]; o.bh=kind; history.replaceState(o,''); }catch(e){} }
  function pushLevel(kind){ try{ var o=base(); o.bh=kind; history.pushState(o,''); }catch(e){} }
  function setup(){
    var s=st();
    if(!s.app||!s.bh){ var o=base(); o.bh='home'; try{ history.replaceState(o,''); }catch(e){} }
  }

  document.addEventListener('click',function(e){
    var el=e.target;
    var box=el&&el.closest?el.closest(CHIPS):null;
    if(!box) return;
    picked=true;
    var s=st();
    if(s.bh!=='grid'&&s.bh!=='story') pushLevel('grid');
    setTimeout(function(){ if(st().bh!=='story') tag('grid'); run(); },0);
    setTimeout(run,150);
  },true);

  function watchReader(){
    var rd=document.getElementById('reader');
    if(!rd||readerObs) return;
    readerObs=new MutationObserver(function(){
      var open=!!(rd.innerHTML&&rd.innerHTML.trim());
      if(open&&st().bh!=='story') tag('story');
    });
    readerObs.observe(rd,{childList:true,subtree:true});
  }

  window.addEventListener('popstate',function(){
    var k=st().bh;
    if(k==='story'){ return; }
    if(k==='grid'){ picked=true; run(); return; }
    picked=false; run();
  });

  setup(); run();
  document.addEventListener('DOMContentLoaded',function(){ setup(); run(); watchReader(); });
  setTimeout(function(){ run(); watchReader(); },300);
  setTimeout(function(){ run(); watchReader(); },1000);
  try{
    new MutationObserver(function(){ if(picked||t) return; t=setTimeout(function(){ t=null; run(); },100); })
      .observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  }catch(e){}
})();
