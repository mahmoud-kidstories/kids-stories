/* بيت الحكّاء — empty start: no chip selected, grid hidden until the child picks a series, a topic or a time. */
(function(){
  var CHIPS='#cats,#topics,#tabs,#kidsRow,#hokosh';
  var BTNS='#cats button,#topics button,#tabs button,#kidsRow button,#hokosh button';
  var picked=false, t=null;
  function css(){
    if(document.getElementById('pickCss')) return;
    var s=document.createElement('style'); s.id='pickCss';
    s.textContent='#grid.no-pick>*:not(.pick-hint){display:none!important}'+
      '#grid .pick-hint{grid-column:1/-1;text-align:center;padding:28px 16px;color:#c9d2f0;line-height:1.8;font-size:1.05rem;font-weight:700}'+
      '#grid .pick-hint .en{display:block;font-size:.85rem;font-weight:600;color:#8e9ac4;margin-top:8px;direction:ltr}';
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
      d.innerHTML='اختار سلسلة أو موضوع أو وقت ✨<span class="en" dir="ltr">Pick a series, a topic or a time ✨</span>';
      g.appendChild(d);
    }
  }
  function run(){ css(); strip(); hint(); }
  document.addEventListener('click',function(e){
    var el=e.target;
    var box=el&&el.closest?el.closest(CHIPS):null;
    if(box){ picked=true; setTimeout(run,0); setTimeout(run,150); }
  },true);
  run();
  document.addEventListener('DOMContentLoaded',run);
  setTimeout(run,300); setTimeout(run,1000); setTimeout(run,2200);
  try{
    new MutationObserver(function(){ if(picked||t) return; t=setTimeout(function(){ t=null; run(); },100); })
      .observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  }catch(e){}
})();
