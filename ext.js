const EXT=(()=>{
const X=window.KDX,E=id=>document.getElementById(id);
const L={ar:{nav:["📚 الحكايات","✨ باسم طفلك","🎮 ألعاب","🎬 متحركة","⚙️ إعدادات"],rec:"🎙️ سجّل حكايتك",wplay:"▶️ اقرأ حكاية من العالم",wcont:"⏯️ كمّل من مكانك",wnext:"🔁 حكاية تانية من العالم",wgen:"✨ أو اعمل حكاية باسم طفلك",wpick:"🎧 اختار حكاية من العالم",words:"كلمات تحبها (من ٣ لـ ٥ كلمات)",wordsNone:"الكلمات اللي كتبتها مش هينفع تدخل في الحكاية، فعملتلك حكاية عادية.",ladderTitle:"🏆 المستويات",ladderNow:"خلصت",ladderNext:"فاضل",ladderTo:"وتفتح مستوى",ladderWorlds:"عوالم في حكاية واحدة",ladderTop:"وصلت لأعلى مستوى: ٦ عوالم مع بعض!",ladderMerge:"🌍 اعمل حكاية من عالمين",ladderIntro:"كل ما تخلّص حكايات أكتر، بتفتح مستويات أعلى، وفيها تقدر تجمع أكتر من عالم في حكاية واحدة. أول مستوى عند ١٠ حكايات.",ladderOk:"فهمت",name:"اسم الطفل",friend:"اسم صاحبه (اختياري)",animal:"حيوانه المفضل (أرنب، أسد، قطة...)",boy:"ولد",girl:"بنت",age:"السن",ages:[["toddler","🍼 ١-٣"],["young","👶 ٣-٥"],["mid","🧒 ٦-٨"],["big","🧑 ٩-١٢"],["teen","🧑‍🎓 ١٣+"]],world:"اختار العالم",rand:"🎲 عالم عشوائي",make:"اعمل الحكاية ✨",needName:"اكتب اسم الطفل الأول.",read:"🔊 اقرأها بصوت جهازك",stop:"وقّف",note:"٢٠ عالم، لكل عالم مكانه ومشكلته وحلّه مكتوبين، واسم طفلك بيتحط جواهم. مش ذكاء اصطناعي ومش بتتولد جديدة كل مرة. مفيش حاجة بتتحفظ أو بتتبعت من الصفحة دي.",noVoice:"القراءة بالصوت مش متاحة على الجهاز ده.",readArEgy:"بيقرأ بصوت مصري من جهازك...",readAr:"بيقرأ بصوت عربي من جهازك (مش بالضرورة لهجة مصرية)...",readNo:"جهازك مفيهوش صوت عربي، هيحاول يقرأ بصوته الافتراضي...",back:"↩ رجوع",games:"الألعاب",howPlay:"🎮 تلعب لوحدك ولا مع حد؟",solo:"👤 لوحدي",duo:"👥 أنا وحد تاني",kids:"👨‍👩‍👧 ملفات الأطفال",kidsHint:"احفظ اسم كل طفل وسنه واختاره بضغطة. بتتحفظ على جهازك بس.",saveKid:"➕ احفظ الاسم والسن",kidNeed:"اكتب الاسم الأول.",del:"مسح",studio:"✍️ لوحة المالك (رفع وتعديل الحكايات)",pushT:"🔔 تذكير بحكاية الليلة",pushHint:"إشعار كل يوم بالليل فاكرك بحكاية النوم. على الآيفون: لازم تضيف الصفحة للشاشة الرئيسية الأول (مشاركة ثم «إضافة إلى الشاشة الرئيسية») وبعدين ترجع دوس الزرار.",pushOn:"فعّل التذكير اليومي",pushOff:"أوقِف التذكير",pushDone:"✅ التذكير اتفعل",pushRemoved:"اتوقف التذكير",pushNo:"الإشعارات مش متاحة على الجهاز ده. على الآيفون لازم تضيف الصفحة للشاشة الرئيسية الأول.",pushDenied:"الإشعارات مقفولة من إعدادات المتصفح.",coverFor:"حكاية مخصوصة لـ",snd:"🔊 أصوات الألعاب",sndHint:"صوت خفيف مع كل حركة، وتصفيق وفرحة عند الكسب.",fav:"⭐ المفضلة",night:"🌙 الوضع الليلي",nightHint:"ألوان هادية وخافتة قبل النوم. بيشتغل تلقائي مع مؤقت النوم."},
en:{nav:["📚 Stories","✨ Your child","🎮 Games","🎬 Animated","⚙️ Settings"],rec:"🎙️ Record your story",wplay:"▶️ Read a story from this world",wcont:"⏯️ Continue where you stopped",wnext:"🔁 Another story from this world",wgen:"✨ Or make a story with your child's name",wpick:"🎧 Pick a story from this world",words:"Words you love (3 to 5 words)",wordsNone:"Those words could not go into the story, so here is a normal one.",ladderTitle:"🏆 Levels",ladderNow:"Finished",ladderNext:"Next level in",ladderTo:"opens",ladderWorlds:"worlds in one story",ladderTop:"Top level reached: 6 worlds together!",ladderMerge:"🌍 Make a story from two worlds",ladderIntro:"The more stories you finish, the higher your level, and higher levels let you put more than one world into one story. The first level opens at 10 stories.",ladderOk:"Got it",name:"Child's name",friend:"Friend's name (optional)",animal:"Favorite animal (bunny, lion, cat...)",boy:"Boy",girl:"Girl",age:"Age",ages:[["toddler","🍼 1-3"],["young","👶 3-5"],["mid","🧒 6-8"],["big","🧑 9-12"],["teen","🧑‍🎓 13+"]],world:"Pick a world",rand:"🎲 Random world",make:"Make my story ✨",needName:"Type the child's name first.",read:"🔊 Read aloud with your device",stop:"Stop",note:"20 worlds, each with its own written place, problem and solution, and your child's name is placed inside. Not AI and not newly generated each time. Nothing is saved or sent from this page.",noVoice:"Read aloud is not available on this device.",readArEgy:"Reading with an Egyptian voice from your device...",readAr:"Reading with an Arabic voice from your device (not necessarily Egyptian)...",readNo:"Your device has no Arabic voice, trying its default voice...",back:"↩ Back",games:"Games",howPlay:"🎮 Play alone or with a friend?",solo:"👤 Just me",duo:"👥 Two players",kids:"👨‍👩‍👧 Child profiles",kidsHint:"Save each child's name and age and pick one with a tap. Stored on this device only.",saveKid:"➕ Save name and age",kidNeed:"Type the name first.",del:"Delete",studio:"✍️ Owner dashboard (upload and edit stories)",pushT:"🔔 Nightly story reminder",pushHint:"A notification every evening reminding you of the bedtime story. On iPhone: first add this page to your Home Screen (Share, then Add to Home Screen), then come back and tap the button.",pushOn:"Turn on the daily reminder",pushOff:"Turn off the reminder",pushDone:"✅ Reminder is on",pushRemoved:"Reminder off",pushNo:"Notifications are not available on this device. On iPhone you must add the page to the Home Screen first.",pushDenied:"Notifications are blocked in browser settings.",coverFor:"A story made for",snd:"🔊 Game sounds",sndHint:"A soft sound with each move, and cheers when someone wins.",fav:"⭐ Favorites",night:"🌙 Night mode",nightHint:"Soft dim colors before bed. Turns on automatically with the sleep timer."}};
const ls=(k,d)=>{try{return JSON.parse(localStorage[k])}catch(e){return d}};
function __snap(){return {app:1,tab:tab,cat:(typeof cat!=="undefined"?cat:"all")}}
function __pushLvl(){try{history.pushState(__snap(),"")}catch(e){}}
function __syncLvl(){try{history.replaceState(__snap(),"")}catch(e){}}
function __back(){try{if(history.state&&history.state.app){history.back();return}}catch(e){}__goUp()}
function __goUp(){const rd=E("reader");if(rd&&rd.innerHTML){rd.innerHTML="";try{au.pause()}catch(e){}E("player").classList.remove("on");return true}
 if(openGame>=0){closeGame();drawGames();return true}
 if(animSt){animSt=null;drawAnim();return true}
 if(tab!==0){tab=0;show();return true}
 return false}
window.__pushLvl=__pushLvl;window.__back=__back;window.__syncLvl=__syncLvl;
window.addEventListener("popstate",ev=>{const s=ev.state||{tab:0,cat:"all"};
 const rd=E("reader");if(rd&&rd.innerHTML){rd.innerHTML="";try{au.pause()}catch(e){}E("player").classList.remove("on")}
 if(openGame>=0)closeGame();
 if(animSt){animSt=null;animToken=null;clearTimeout(animTimer);try{animAudio&&animAudio.pause()}catch(e){}}
 tab=(typeof s.tab==="number")?s.tab:0;
 if(s.cat&&typeof cat!=="undefined"){cat=s.cat;localStorage.cat=cat}
 show()});
function __mkBack(){if(document.getElementById("fback"))return;const b=document.createElement("button");b.id="fback";b.className="fback";b.type="button";b.textContent="\u21a9 \u0631\u062c\u0648\u0639";b.onclick=()=>{__back()};document.body.append(b);__updBack()}
function __updBack(){const b=document.getElementById("fback");if(!b)return;const rd=E("reader");const on=!!(tab!==0||(rd&&rd.innerHTML)||openGame>=0||animSt);b.hidden=!on}
window.__updBack=__updBack;
window.addEventListener("DOMContentLoaded",__mkBack);setTimeout(__mkBack,600);

let tab=0,gen={name:"",friend:"",animal:"",words:"",gender:"boy",age:"mid",world:0,story:null},kids=ls("kids",[]),openGame=-1,gameMode="",favG=ls("favGames",[]);
const t=()=>L[lang];
function el(tag,attrs={},...kids){const e=document.createElement(tag);for(const[k,v]of Object.entries(attrs)){if(k==="class")e.className=v;else if(k.startsWith("on"))e[k]=v;else e.setAttribute(k,v)}kids.flat().forEach(c=>e.append(c));return e}
const Snd={ctx:null,on(){return localStorage.snd!=="0"},ac(){try{if(!this.ctx)this.ctx=new(window.AudioContext||window.webkitAudioContext)();if(this.ctx.state==="suspended")this.ctx.resume();return this.ctx}catch(e){return null}},tone(f,d,ty,g,w){if(!this.on())return;const c=this.ac();if(!c)return;try{d=d||.12;ty=ty||"sine";g=g||.12;w=w||0;const o=c.createOscillator(),v=c.createGain();o.type=ty;o.frequency.value=f;const t0=c.currentTime+w;v.gain.setValueAtTime(0,t0);v.gain.linearRampToValueAtTime(g,t0+.01);v.gain.exponentialRampToValueAtTime(.001,t0+d);o.connect(v);v.connect(c.destination);o.start(t0);o.stop(t0+d+.05)}catch(e){}},tick(){this.tone(660,.07,"sine",.06)},pop(){this.tone(540,.09,"triangle",.1);this.tone(810,.1,"triangle",.09,.07)},win(){const fs=[523,659,784,1047];for(let i=0;i<fs.length;i++)this.tone(fs[i],.18,"triangle",.13,i*.1)},oh(){this.tone(240,.18,"sine",.08);this.tone(190,.24,"sine",.07,.1)}};
function nav(){const n=E("nav");n.innerHTML="";t().nav.forEach((x,i)=>n.append(el("button",{class:i===tab?"on":"",onclick:()=>{if(i!==tab){const from=tab;tab=i;if(i!==2&&openGame>=0)closeGame();if(from===0)__pushLvl();else __syncLvl()}show()}},x)));n.append(el("button",{class:"recEntry",onclick:()=>{location.href="rec.html"}},t().rec))}
function show(){if(tab!==3&&(animSt||animToken)){animSt=null;animToken=null;clearTimeout(animTimer);try{speechSynthesis.cancel()}catch(e){}}["pStories","pGen","pGames","pAnim","pSet"].forEach((id,i)=>E(id).hidden=i!==tab);if(tab===0&&window.__render)window.__render();nav();if(tab===1)drawGen();if(tab===2)drawGames();if(tab===3)drawAnim();if(tab===4)drawSet();document.body.classList.toggle("kd-night",localStorage.night==="1");try{__updBack()}catch(e){}}
// ---------- generator
function pickVoice(){const vs=speechSynthesis.getVoices();const egy=vs.find(v=>/ar[-_]EG/i.test(v.lang));if(egy)return[egy,"egy"];const ar=vs.find(v=>/^ar/i.test(v.lang));return[ar||null,ar?"ar":"none"]}
let msg="";
function speak(story){if(!window.speechSynthesis){msg=t().noVoice;drawGen();return}speechSynthesis.cancel();const[v,k]=pickVoice();const u=new SpeechSynthesisUtterance(story.title+". "+story.paragraphs.join(" "));u.lang=lang==="ar"?"ar-EG":"en-US";if(lang==="ar"&&v)u.voice=v;u.onerror=()=>{msg=t().noVoice;drawGen()};u.onend=()=>{msg="";drawGen()};speechSynthesis.speak(u);msg=lang==="ar"?(k==="egy"?t().readArEgy:k==="ar"?t().readAr:t().readNo):"…";drawGen()}
function wtestOn(){try{return localStorage.wtest==="1"}catch(e){return false}}
function wtestStories(){var b=[];try{b=(typeof stories!=="undefined"?stories:[]).filter(function(s){return s.versions&&s.versions.some(function(v){return v.audio})}).slice(0,3)}catch(e){}
 return b.map(function(s,k){var c=JSON.parse(JSON.stringify(s));c.id="wtest-"+k;c.world=0;c.published=true;c.versions=(c.versions||[]).map(function(v){v.title=(v.lang==="ar"?"حكاية تجريبية ":"Test story ")+(k+1);return v});return c})}
function worldList(i){var out=[];try{out=(typeof stories!=="undefined"?stories:[]).filter(function(s){return s.world===i&&s.published!==false})}catch(e){out=[]}
 if(wtestOn()&&i===0&&!out.length)out=wtestStories();return out}
function wPos(){var p={};try{p=JSON.parse(localStorage.pos||"{}")}catch(e){}return p}
function wUnfinished(i){var l=worldList(i),p=wPos();for(var k=0;k<l.length;k++)if(p[l[k].id])return l[k];return null}
function wNext(i){var l=worldList(i);if(!l.length)return null;var r={};try{r=JSON.parse(localStorage.wrot||"{}")}catch(e){}
 var n=(r[i]===undefined)?0:(r[i]+1)%l.length;r[i]=n;try{localStorage.wrot=JSON.stringify(r)}catch(e){}return l[n]}
function wDone(){var d={};try{d=JSON.parse(localStorage.wdone||"{}")}catch(e){}return d}
function wMarkDone(id){var d=wDone();d[id]=1;try{localStorage.wdone=JSON.stringify(d)}catch(e){}}
try{au.addEventListener("ended",function(){try{if(cur&&typeof cur.world!=="undefined")wMarkDone(cur.id)}catch(e){}})}catch(e){}
function wBlock(i){var l=worldList(i);if(!l.length)return null;var T=t(),box=el("div",{class:"wstories"}),d=wDone();
 var allDone=l.every(function(s){return !!d[s.id]}),unf=wUnfinished(i);
 if(unf){box.append(el("div",{class:"wbadge"},T.wcont));
  box.append(el("button",{class:"primary",onclick:function(){open(unf)}},ver(unf).title));
  if(!allDone)box.append(el("button",{class:"chip",onclick:function(){var s=wNext(i);if(s)open(s)}},T.wnext));}
 else if(allDone&&l.length>1){box.append(el("div",{class:"wbadge"},T.wpick));
  l.forEach(function(s){box.append(el("button",{class:"chip wpick"+(d[s.id]?" done":""),onclick:function(){open(s)}},ver(s).title))});}
 else{box.append(el("button",{class:"primary",onclick:function(){var s=wNext(i);if(s)open(s)}},T.wplay));}
 return box}
var BADW=["خرا","زبالة","لعن","شتيمة","شرموط","عرص","fuck","shit","porn","sex","damn"];
function cleanWords(raw){var out=[],seen={};String(raw||"").split(/[\s,،.؛;]+/).forEach(function(w){w=w.replace(/[\u064B-\u0652\u0640]/g,"").replace(/^ال/,"").trim();if(w.length<2||w.length>18)return;var k=w.toLowerCase();if(seen[k])return;if(BADW.some(function(b){return k.indexOf(b)>-1}))return;seen[k]=1;out.push(w)});return out.slice(0,5)}
function weave(story,words,name){if(!story||!story.paragraphs||!words.length)return 0;var ar=lang==="ar",n=name||(ar?"بطلنا":"our hero");
 var lines=ar?[n+" وقف وقال كلمة السر: «"+words[0]+"»",(words[1]?"وكل اللي في المكان ردّدوا: «"+words[1]+"»":""),""]:[n+" stopped and said the secret word: \""+words[0]+"\"",(words[1]?"And everyone there repeated: \""+words[1]+"\"":""),""];
 var add=lines.filter(function(x){return !!x});if(!add.length)return 0;
 var ps=story.paragraphs.slice();var at=ps.length>1?1:ps.length;ps.splice.apply(ps,[at,0].concat(add));story.paragraphs=ps;return add.length}
function buildGen(){try{localStorage.wkidname=gen.name.trim();localStorage.wgender=gen.gender}catch(e){}gen.story=X.makeStory(gen.world,{name:gen.name,friend:gen.friend,animal:gen.animal,gender:gen.gender},lang,gen.age);
 var w=cleanWords(gen.words);if(w.length){var used=weave(gen.story,w,gen.name);if(!used)msg=t().wordsNone}}
const LADDER=[{n:10,w:2},{n:15,w:3},{n:20,w:4},{n:25,w:5},{n:40,w:6}];
function ladderCount(){return Object.keys(wDone()).length}
function ladderNext(){var c=ladderCount();for(var i=0;i<LADDER.length;i++)if(c<LADDER[i].n)return LADDER[i];return null}
function ladderMax(){var c=ladderCount(),m=0;for(var i=0;i<LADDER.length;i++)if(c>=LADDER[i].n)m=LADDER[i].w;return m}
function mergeStory(){
 if(!gen.name.trim()){alert(t().needName);return}
 var a=gen.world,b=a;while(b===a)b=Math.floor(Math.random()*X.worlds.length);
 gen.story=X.makeStory(a,{name:gen.name,friend:gen.friend,animal:gen.animal,gender:gen.gender},lang,gen.age);
 var ar=lang==="ar",n=gen.name,pb=ar?X.worlds[b][1]:X.worlds[b][2],db=ar?X.worlds[b][3]:X.worlds[b][4];
 var g=gen.gender==="girl",vb=g?"راحت":"راح",hb=g?"ساعدت":"ساعد";
 var line=ar?("وبعدها، "+n+" "+vb+" كمان على "+pb+". "+db+" وكانت رحلة أحلى، لأن "+n+" "+hb+" هناك كمان."):("After that, "+n+" went on to "+pb+". "+db+" It was an even better trip, because "+n+" helped there too.");
 var ps=gen.story.paragraphs.slice();ps.push(line);gen.story.paragraphs=ps;msg="";
}
function ladderBlock(){
 var T=t(),c=ladderCount(),nx=ladderNext(),box=el("div",{class:"ladder"});
 box.append(el("div",{class:"lbadge"},T.ladderTitle));
 box.append(el("div",{class:"ltext"},T.ladderNow+" "+c+(nx?" · "+T.ladderNext+" "+(nx.n-c)+" "+T.ladderTo+" "+nx.w+" "+T.ladderWorlds:" · "+T.ladderTop)));
 var strip=el("div",{class:"lstrip"});
 LADDER.forEach(function(L){strip.append(el("span",{class:"lstep"+(c>=L.n?" on":"")},L.n+" → "+L.w))});
 box.append(strip);
 if(ladderMax()>=2)box.append(el("button",{class:"primary",onclick:function(){mergeStory();drawGen();E("genOut").scrollIntoView({behavior:"smooth"})}},T.ladderMerge));
 return box;
}
function ladderIntro(){
 if(localStorage.ladderSeen==="1")return null;var T=t();
 var box=el("div",{class:"ladder intro"});
 box.append(el("div",{class:"ltext"},T.ladderIntro));
 box.append(el("button",{class:"chip",onclick:function(){localStorage.ladderSeen="1";drawGen()}},T.ladderOk));
 return box;
}
function drawGen(){const p=E("pGen"),T=t();p.innerHTML="";p.append(el("button",{class:"gback scr-back",onclick:()=>{__back()}},T.back));const w=X.worlds;
 const row=(...c)=>el("div",{class:"xrow"},...c);
 if(kids.length)p.append(row(...kids.map(k=>el("button",{class:"chip",onclick:()=>{gen.name=k.name;gen.age=k.age;gen.gender=k.gender;drawGen()}},"👤 "+k.name))));
 p.append(el("div",{class:"xl"},T.world),el("div",{class:"wgrid"},w.map((x,i)=>el("button",{class:"wt"+(gen.world===i?" on":""),title:lang==="ar"?x[1]:x[2],onclick:()=>{gen.world=i;drawGen()}},x[0]))));
 p.append(el("div",{class:"badge"},(lang==="ar"?w[gen.world][1]:w[gen.world][2])));
 const wb=wBlock(gen.world);if(wb)p.append(wb);
 const li=ladderIntro();if(li)p.append(li);
 p.append(ladderBlock());
 p.append(el("div",{class:"xl"},T.wgen));
 const inp=(ph,key)=>{const i=el("input",{type:"text",placeholder:ph,value:gen[key]});i.oninput=()=>gen[key]=i.value;return i};
 p.append(inp(T.name,"name"),inp(T.friend,"friend"),inp(T.animal,"animal"),inp(T.words,"words"));
 p.append(row(...[["boy",T.boy],["girl",T.girl]].map(([k,l])=>el("button",{class:"chip"+(gen.gender===k?" on":""),onclick:()=>{gen.gender=k;drawGen()}},l))));
 p.append(el("div",{class:"xl"},T.age),row(...T.ages.map(([k,l])=>el("button",{class:"chip"+(gen.age===k?" on":""),onclick:()=>{gen.age=k;drawGen()}},l))));
 p.append(row(el("button",{class:"chip",onclick:()=>{gen.world=Math.floor(Math.random()*w.length);drawGen()}},T.rand),el("button",{class:"primary",onclick:()=>{if(!gen.name.trim()){alert(T.needName);return}msg="";buildGen();drawGen();E("genOut").scrollIntoView({behavior:"smooth"})}},T.make)));
 const out=el("div",{id:"genOut"});if(gen.story){out.append(el("div",{class:"story"},el("div",{class:"gencover"},el("div",{class:"gce"},X.worlds[gen.world][0]),el("div",{class:"gct"},gen.story.title),el("div",{class:"gcn"},T.coverFor+" "+gen.name+" 🌙")),gen.story.paragraphs.map(x=>el("p",{},x)),row(el("button",{class:"primary",onclick:()=>speak(gen.story)},T.read),el("button",{onclick:()=>{speechSynthesis&&speechSynthesis.cancel();msg="";drawGen()}},T.stop)),el("p",{class:"badge"},msg)))}
 p.append(out,el("p",{class:"badge"},T.note))}
// ---------- games
function closeGame(){if(myCleanup){try{myCleanup()}catch(e){}myCleanup=null}X.unmount(E("gameHost"));openGame=-1;gameMode=""}
function drawGames(){const p=E("pGames"),T=t();p.innerHTML="";if(openGame<0)p.append(el("button",{class:"gback scr-back",onclick:()=>{__back()}},T.back));if(openGame>=0){const g=X.games[openGame];p.append(el("button",{class:"gback",onclick:()=>{__back()}},T.back),el("h3",{},g.emoji+" "+g[lang]));if(!gameMode){if(openGame>=KDN||!(OLD[openGame]&&OLD[openGame].duo)){gameMode="solo"}else{p.append(el("p",{class:"badge"},T.howPlay),el("div",{class:"xrow"},el("button",{class:"primary",onclick:()=>{gameMode="solo";drawGames()}},T.solo),el("button",{class:"primary",onclick:()=>{gameMode="duo";drawGames()}},T.duo)));return}}p.append(el("div",{id:"gameHost"}));if(openGame<KDN){if(OLD[openGame])myCleanup=OLD[openGame].mount(E("gameHost"),lang,gameMode);else X.mountGame(E("gameHost"),openGame,lang,gameMode)}else myCleanup=MY_GAMES[openGame-KDN].mount(E("gameHost"),lang);return}
 const tile=(g,i)=>el("button",{class:"gt",onclick:()=>{openGame=i;__pushLvl();drawGames()}},el("span",{class:"gh",onclick:e=>{e.stopPropagation();favG=favG.includes(i)?favG.filter(x=>x!==i):[...favG,i];localStorage.favGames=JSON.stringify(favG);drawGames()}},favG.includes(i)?"❤️":"🤍"),el("span",{class:"ge"},g.emoji),g[lang]);
 const fg=favG.filter(i=>X.games[i]);if(fg.length)p.append(el("h3",{},T.fav),el("div",{class:"gtiles"},fg.map(i=>tile(X.games[i],i))));
 p.append(el("h3",{},T.games),el("div",{class:"gtiles"},X.games.map((g,i)=>tile(g,i))))}
// ---------- settings
function drawSet(){const p=E("extraSet"),T=t();p.innerHTML="";p.append(el("button",{class:"gback scr-back",onclick:()=>{__back()}},T.back));
 const sec=el("section",{class:"settings"});
 sec.append(el("label",{},el("input",{type:"checkbox",...(localStorage.night==="1"?{checked:""}:{}),onchange:e=>{localStorage.night=e.target.checked?"1":"0";show()}})," "+T.night),el("p",{class:"badge"},T.nightHint));
 sec.append(el("label",{},el("input",{type:"checkbox",...(localStorage.snd!=="0"?{checked:""}:{}),onchange:e=>{localStorage.snd=e.target.checked?"1":"0"}})," "+T.snd),el("p",{class:"badge"},T.sndHint));
 p.append(sec);
 const ks=el("section",{class:"settings"},el("b",{},T.kids),el("p",{class:"badge"},T.kidsHint));
 kids.forEach((k,i)=>ks.append(el("div",{class:"xrow"},"👤 "+k.name+" · "+(T.ages.find(a=>a[0]===k.age)||[0,""])[1]+" ",el("button",{onclick:()=>{kids.splice(i,1);localStorage.kids=JSON.stringify(kids);drawSet()}},T.del))));
 ks.append(el("button",{onclick:()=>{if(!gen.name.trim()){alert(T.kidNeed);return}kids=kids.filter(k=>k.name!==gen.name.trim());kids.push({name:gen.name.trim(),age:gen.age,gender:gen.gender});localStorage.kids=JSON.stringify(kids);drawSet()}},T.saveKid),el("p",{class:"badge"},lang==="ar"?"بيحفظ الاسم والسن اللي مكتوبين في تبويب «باسم طفلك».":"Saves the name and age currently set in the child tab."));
 p.append(ks);
 const st=el("section",{class:"settings"},el("a",{href:"owner.html",class:"lnk"},T.studio));
 const ps=el("section",{class:"settings"},el("b",{},T.pushT),el("p",{class:"badge"},T.pushHint));
 const pmsg=el("p",{class:"badge"});
 const pbtn=el("button",{onclick:async()=>{pmsg.textContent="...";pmsg.textContent=await togglePush(T)}});
 pushState().then(s=>{pbtn.textContent=s?T.pushOff:T.pushOn});
 ps.append(pbtn,pmsg);p.append(ps);
 p.append(st)}
// ---------- daily story push reminder
function b64u(s){const b=atob(s.replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(b,c=>c.charCodeAt(0))}
async function pushState(){try{if(!("PushManager" in window))return false;const r=await navigator.serviceWorker.ready;const s=await r.pushManager.getSubscription();return!!s}catch(e){return false}}
async function togglePush(T){const C=window.CFG||{};try{
 if(!("serviceWorker" in navigator)||!("PushManager" in window)||!window.Notification)return T.pushNo;
 const r=await navigator.serviceWorker.ready;const cur=await r.pushManager.getSubscription();
 if(cur){await fetch(C.SUPABASE_URL+"/rest/v1/push_subscriptions?endpoint=eq."+encodeURIComponent(cur.endpoint),{method:"DELETE",headers:{apikey:C.SUPABASE_ANON_KEY}});await cur.unsubscribe();drawSet();return T.pushRemoved}
 let p=Notification.permission;if(p!=="granted")p=await Notification.requestPermission();
 if(p!=="granted")return T.pushDenied;
 const s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(C.VAPID_PUBLIC)});
 const j=s.toJSON(),res=await fetch(C.SUPABASE_URL+"/rest/v1/push_subscriptions",{method:"POST",headers:{apikey:C.SUPABASE_ANON_KEY,"Content-Type":"application/json"},body:JSON.stringify({endpoint:s.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth})});
 if(!res.ok&&res.status!==409)throw new Error("save");
 drawSet();return T.pushDone}catch(e){return T.pushNo}}
// ---------- extra games (built here; x.js games stay first)
let myCleanup=null;const KDN=X.games.length;
const LVN=["١","٢","٣"];
function winAt(h,txt,next){const w=el("div",{},el("div",{class:"kd-win"},txt));if(next)w.append(el("button",{class:"gnext",onclick:next},"▶ المرحلة اللي بعدها"));h.append(w)}
function lvlTag(h,ln,lv){h.append(el("div",{class:"glvlw"},el("span",{class:"glvl"},(ln==="ar"?"المرحلة ":"Level ")+LVN[lv-1])))}
const MY_GAMES=[
{emoji:"🍓",ar:"صيد الفاكهة",en:"Fruit catch",mount(h,ln){
 const P=[{sp:40,v:2.2,goal:10},{sp:32,v:2.8,goal:12},{sp:26,v:3.4,goal:15}];
 let clean=()=>{};
 const self=this;
 function start(lv){clean();h.innerHTML="";const p=P[lv-1];
  lvlTag(h,ln,lv);h.append(el("p",{class:"badge"},ln==="ar"?"حرّك السلة واجمع "+p.goal+" فاكهة 🍓":"Move the basket and catch "+p.goal+" fruits"));
  const a=el("div",{class:"garea"});const b=el("div",{class:"gbask"},"🧺");a.append(b);h.append(a);
  let x=160,fr=[],got=0,over=false,tk=0,raf;const cnt=el("p",{class:"gscore"},"0 / "+p.goal);h.append(cnt);
  const mv=e=>{const r=a.getBoundingClientRect();const cx=(e.touches?e.touches[0].clientX:e.clientX)-r.left;x=Math.max(26,Math.min(r.width-26,cx));b.style.left=(x-26)+"px"};
  a.addEventListener("pointermove",mv);a.addEventListener("touchmove",mv,{passive:true});
  function loop(){if(over)return;tk++;
   if(tk%p.sp===0){const f=el("div",{class:"gfruit"},["🍓","🍎","🍊","🍇","🍉"][Math.floor(Math.random()*5)]);f.style.left=(8+Math.random()*Math.max(40,a.clientWidth-60))+"px";f._y=-30;a.append(f);fr.push(f)}
   fr.forEach(f=>{f._y+=p.v;f.style.top=f._y+"px";const fx=parseFloat(f.style.left)+15;
    if(f._y>296&&f._y<346&&Math.abs(fx-x)<42){f._dead=1;f.remove();got++;cnt.textContent=got+" / "+p.goal;Snd.pop();
     if(got>=p.goal){over=true;if(lv<3)winAt(h,"🎉 برافو! خلصت المرحلة "+LVN[lv-1],()=>start(lv+1));else winAt(h,"🏆 بطل! خلصت كل المراحل")}}
    else if(f._y>370){f._dead=1;f.remove()}});
   fr=fr.filter(f=>!f._dead);if(!over)raf=requestAnimationFrame(loop)}
  loop();clean=()=>{over=true;cancelAnimationFrame(raf)}}
 start(1);return()=>clean()}},
{emoji:"🐍",ar:"الثعبان الجعان",en:"Hungry snake",mount(h,ln){
 const P=[{tm:220,goal:8},{tm:180,goal:10},{tm:145,goal:12}];
 let clean=()=>{};
 function start(lv){clean();h.innerHTML="";const p=P[lv-1];
  lvlTag(h,ln,lv);h.append(el("p",{class:"badge"},ln==="ar"?"كل "+p.goal+" تفاحات وانت كسبان 🍎":"Eat "+p.goal+" apples to win"));
  const N=15,c=el("canvas",{class:"gsnake",width:"300",height:"300"});h.append(c);const g=c.getContext("2d");
  let sn=[[7,7],[6,7]],d=[1,0],ap=[3,3],ate=0,alive=true,tm;
  const cnt=el("p",{class:"gscore"},"0 / "+p.goal);h.append(cnt);
  const pad=el("div",{class:"gpad"});[["⬆️",0,-1],["⬅️",-1,0],["➡️",1,0],["⬇️",0,1]].forEach(([s,dx,dy])=>pad.append(el("button",{onclick:()=>{if(dx!==-d[0]||dy!==-d[1])d=[dx,dy]}},s)));h.append(pad);
  const kd=e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m&&(m[0]!==-d[0]||m[1]!==-d[1]))d=m};document.addEventListener("keydown",kd);
  function place(){do{ap=[Math.floor(Math.random()*N),Math.floor(Math.random()*N)]}while(sn.some(s=>s[0]===ap[0]&&s[1]===ap[1]))}
  function draw(){g.fillStyle="#10162f";g.fillRect(0,0,300,300);g.font="16px serif";g.fillText("🍎",ap[0]*20+1,ap[1]*20+17);sn.forEach((s,i)=>{g.fillStyle=i?"#43a047":"#66bb6a";g.beginPath();g.roundRect(s[0]*20+2,s[1]*20+2,16,16,5);g.fill()})}
  function step(){if(!alive)return;let hd=[sn[0][0]+d[0],sn[0][1]+d[1]];
   if(hd[0]<0||hd[0]>=N||hd[1]<0||hd[1]>=N||sn.some(s=>s[0]===hd[0]&&s[1]===hd[1])){Snd.oh();sn=[[7,7],[6,7]];d=[1,0];draw();return}
   sn.unshift(hd);
   if(hd[0]===ap[0]&&hd[1]===ap[1]){ate++;cnt.textContent=ate+" / "+p.goal;Snd.pop();place();
    if(ate>=p.goal){alive=false;draw();if(lv<3)winAt(h,"🎉 برافو! الثعبان شبع - خلصت المرحلة "+LVN[lv-1],()=>start(lv+1));else winAt(h,"🏆 بطل! خلصت كل المراحل");return}}else sn.pop();
   draw()}
  tm=setInterval(step,p.tm);draw();clean=()=>{alive=false;clearInterval(tm);document.removeEventListener("keydown",kd)}}
 start(1);return()=>clean()}},
{emoji:"🎈",ar:"فرقعة البالونات",en:"Balloon pop",mount(h,ln){
 const P=[{v:1.6,sp:35,goal:12,ch:4},{v:2.0,sp:30,goal:14,ch:3},{v:2.5,sp:25,goal:16,ch:2}];
 const cols=[["#e53935","الحمرا","red"],["#1e88e5","الزرقا","blue"],["#43a047","الخضرا","green"],["#f9a825","الصفرا","yellow"]];
 let clean=()=>{};
 function start(lv){clean();h.innerHTML="";const p=P[lv-1];
  lvlTag(h,ln,lv);
  let ti=Math.floor(Math.random()*4),got=0,over=false,raf,bl=[];
  const lab=el("p",{class:"gscore"});const setLab=()=>lab.innerHTML=(ln==="ar"?"دوس على البالونات ":"Tap the ")+"<span style=color:"+cols[ti][0]+">⬤</span> "+(ln==="ar"?cols[ti][1]:cols[ti][2]);
  h.append(lab);setLab();
  const a=el("div",{class:"garea"});h.append(a);const cnt=el("p",{class:"gscore"},"0 / "+p.goal);h.append(cnt);
  function spawn(){const i=Math.floor(Math.random()*4);const b=el("button",{class:"gball",style:"background:"+cols[i][0],onclick:()=>{if(over)return;if(i===ti){b._dead=1;b.remove();got++;cnt.textContent=got+" / "+p.goal;Snd.pop();
    if(got>=p.goal){over=true;if(lv<3)winAt(h,"🎉 برافو! خلصت المرحلة "+LVN[lv-1],()=>start(lv+1));else winAt(h,"🏆 بطل! فرقعتها كلها");return}
    if(got%p.ch===0){let n;do{n=Math.floor(Math.random()*4)}while(n===ti);ti=n;setLab()}}else{Snd.oh();b.style.transform="translateX(4px)";setTimeout(()=>b.style.transform="",120)}}},"");
   b.style.left=(8+Math.random()*Math.max(40,a.clientWidth-64))+"px";b._y=380;a.append(b);bl.push(b)}
  let tk=0;
  function loop(){if(over)return;tk++;if(tk%p.sp===0&&bl.length<8)spawn();
   bl.forEach(b=>{b._y-=p.v;b.style.top=b._y+"px";if(b._y<-60){b._dead=1;b.remove()}});bl=bl.filter(b=>!b._dead);
   if(!over)raf=requestAnimationFrame(loop)}
  loop();clean=()=>{over=true;cancelAnimationFrame(raf)}}
 start(1);return()=>clean()}},
{emoji:"🧩",ar:"رتّب الأرقام",en:"Number puzzle",mount(h,ln){
 const P=[{n:3,sh:80},{n:3,sh:160},{n:4,sh:200}];
 let clean=()=>{};
 function start(lv){clean();h.innerHTML="";const {n,sh}=P[lv-1];const last=n*n-1;
  const ARN=["١","٢","٣","٤","٥","٦","٧","٨","٩","١٠","١١","١٢","١٣","١٤","١٥"];
  lvlTag(h,ln,lv);h.append(el("p",{class:"badge"},ln==="ar"?"رتّب الأرقام من ١ لـ"+ARN[last-1]+" 🧩":"Order the numbers 1 to "+last));
  let b=[...Array(last).keys()].map(i=>i+1).concat([0]),done=false;
  const nb=z=>[z-n,z+n,z%n?z-1:-1,z%n!==n-1?z+1:-1].filter(x=>x>=0&&x<n*n);
  for(let i=0;i<sh;i++){const z=b.indexOf(0),ns=nb(z),j=ns[Math.floor(Math.random()*ns.length)];const t=b[z];b[z]=b[j];b[j]=t}
  if(b.every((v,i)=>i<last?v===i+1:v===0)){const z=b.indexOf(0),j=nb(z)[0];const t=b[z];b[z]=b[j];b[j]=t}
  const grid=el("div",{class:"gslide"+(n===4?" n4":"")});h.append(grid);
  const mv=el("p",{class:"gscore"});let moves=0;const setMv=()=>mv.textContent=(ln==="ar"?"حركات: ":"Moves: ")+moves;h.append(mv);setMv();
  const solved=()=>{for(let i=0;i<last;i++)if(b[i]!==i+1)return false;return true};
  function draw(){grid.innerHTML="";b.forEach((v,i)=>{grid.append(el("button",{class:"gcell"+(v?"":" off"),onclick:()=>{if(done||!v)return;const z=b.indexOf(0);if(!nb(z).includes(i))return;b[z]=v;b[i]=0;moves++;setMv();draw();
    if(solved()){done=true;if(lv<3)winAt(h,"🎉 برافو! خلصت المرحلة "+LVN[lv-1]+" في "+moves+" حركة",()=>start(lv+1));else winAt(h,"🏆 بطل! رتّبتها كلها")}}},v?ARN[v-1]:""))})}
  draw();clean=()=>{done=true}}
 start(1);return()=>clean()}},
{emoji:"🐦",ar:"طير يا عصفور",en:"Fly birdie",mount(h,ln){
 const P=[{v:1.8,gap:130,goal:6},{v:2.2,gap:118,goal:8},{v:2.6,gap:108,goal:10}];
 let clean=()=>{};
 function start(lv){clean();h.innerHTML="";const p=P[lv-1];
  lvlTag(h,ln,lv);h.append(el("p",{class:"badge"},ln==="ar"?"دوس عشان تطيّر العصفور وعدّي "+p.goal+" أعمدة 🐦":"Tap to flap and pass "+p.goal+" pipes"));
  const c=el("canvas",{class:"gfly",width:"320",height:"380"});h.append(c);const g=c.getContext("2d");
  let y=190,vy=0,pipes=[],passed=0,over=false,raf,tk=0;
  const cnt=el("p",{class:"gscore"},"0 / "+p.goal);h.append(cnt);
  const flap=e=>{e.preventDefault();vy=-4.6;Snd.tick()};c.addEventListener("pointerdown",flap);
  function reset(){y=190;vy=0}
  function draw(){g.fillStyle="#0d1b3e";g.fillRect(0,0,320,380);g.fillStyle="#2e7d32";pipes.forEach(pp=>{g.fillRect(pp.x,0,46,pp.g);g.fillRect(pp.x,pp.g+p.gap,46,380-pp.g-p.gap)});g.font="22px serif";g.fillText("🐦",78,y)}
  function loop(){if(over)return;tk++;vy+=0.22;y+=vy;
   if(tk%90===0){const gp=60+Math.random()*140;pipes.push({x:320,g:gp})}
   pipes.forEach(pp=>pp.x-=p.v);pipes=pipes.filter(pp=>pp.x>-60);
   let won=false;
   pipes.forEach(pp=>{if(!pp.c&&pp.x+46<80){pp.c=1;passed++;cnt.textContent=passed+" / "+p.goal;Snd.pop();if(passed>=p.goal){won=true}}});
   if(won){over=true;draw();if(lv<3)winAt(h,"🎉 برافو! خلصت المرحلة "+LVN[lv-1],()=>start(lv+1));else winAt(h,"🏆 بطل! العصفور عدّى كل المراحل");return}
   const hit=pipes.some(pp=>80<pp.x+46&&80+26>pp.x&&(y<pp.g||y+22>pp.g+p.gap));
   if(y>358||y<0||hit){Snd.oh();reset()}
   draw();if(!over)raf=requestAnimationFrame(loop)}
  draw();raf=requestAnimationFrame(loop);clean=()=>{over=true;cancelAnimationFrame(raf)}}
 start(1);return()=>clean()}}
];
MY_GAMES.forEach(gm=>X.games.push({emoji:gm.emoji,ar:gm.ar,en:gm.en}));
// ---------- old games renewed (same spirit, polished, with levels)
function endBox(h,txt,btn,fn){const w=el("div",{},el("div",{class:"kd-win"},txt));if(btn)w.append(el("button",{class:"gnext",onclick:fn},btn));h.append(w)}
const OLD_GAMES=[
{key:"ألغاز سريعة",duo:false,mount(h,ln){
 const P=[{mx:5,sub:false,q:5},{mx:9,sub:false,q:5},{mx:9,sub:true,q:5}];
 const D=["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"];
 const ard=n=>String(n).split("").map(c=>D[+c]).join("");
 let clean=()=>{};
 function start(lv){clean();h.innerHTML="";const p=P[lv-1];
  lvlTag(h,ln,lv);h.append(el("p",{class:"badge"},ln==="ar"?"جاوب صح على "+p.q+" أسئلة 🧩":"Answer "+p.q+" questions right"));
  const cnt=el("p",{class:"gscore"},"0 / "+p.q);h.append(cnt);
  const qEl=el("div",{class:"gq"});h.append(qEl);
  const opts=el("div",{class:"gopt"});h.append(opts);
  let got=0,over=false,tm;
  function q(){
   let a,b,ans,txt;
   if(p.sub&&Math.random()<.5){a=2+Math.floor(Math.random()*p.mx);b=1+Math.floor(Math.random()*a);ans=a-b;txt=a+" − "+b}
   else{a=1+Math.floor(Math.random()*p.mx);b=1+Math.floor(Math.random()*(p.mx+1-a));ans=a+b;txt=a+" + "+b}
   qEl.textContent=(ln==="ar"?txt.split(" ").map(x=>/^\d+$/.test(x)?ard(+x):x).join(" "):txt)+" = ؟";
   const set=new Set([ans]);let guard=0;while(set.size<3&&guard++<50){const v=ans+Math.floor(Math.random()*5)-2;if(v>=0)set.add(v)}
   const arr=[...set].sort(()=>Math.random()-.5);opts.innerHTML="";
   arr.forEach(v=>{const b2=el("button",{onclick:()=>{if(over)return;
    if(v===ans){Snd.pop();got++;cnt.textContent=got+" / "+p.q;
     if(got>=p.q){over=true;qEl.textContent="";opts.innerHTML="";
      if(lv<3)winAt(h,"🎉 برافو! خلصت المرحلة "+LVN[lv-1],()=>start(lv+1));else winAt(h,"🏆 بطل! عقلك سريع")}
     else q()}
    else{Snd.oh();b2.classList.add("shake");tm=setTimeout(()=>b2.classList.remove("shake"),320)}}},ln==="ar"?ard(v):""+v);opts.append(b2)})}
  q();clean=()=>{over=true;clearTimeout(tm)}}
 start(1);return()=>clean()}},
{key:"اضرب الفار",duo:false,mount(h,ln){
 const P=[{vis:950,goal:10},{vis:720,goal:14},{vis:560,goal:18}];
 let clean=()=>{};
 function start(lv){clean();h.innerHTML="";const p=P[lv-1];
  lvlTag(h,ln,lv);h.append(el("p",{class:"badge"},ln==="ar"?"اضرب الفار "+p.goal+" مرة 🐹":"Whack the mole "+p.goal+" times"));
  const cnt=el("p",{class:"gscore"},"0 / "+p.goal);h.append(cnt);
  const grid=el("div",{class:"gholes"});h.append(grid);
  let got=0,over=false,t1,t2,cur=-1;const holes=[];
  for(let i=0;i<9;i++){const b=el("button",{class:"ghole",onclick:()=>{if(over||i!==cur)return;cur=-1;b.textContent="";got++;cnt.textContent=got+" / "+p.goal;Snd.pop();
   if(got>=p.goal){over=true;clearTimeout(t1);clearTimeout(t2);
    if(lv<3)winAt(h,"🎉 برافو! خلصت المرحلة "+LVN[lv-1],()=>start(lv+1));else winAt(h,"🏆 بطل! مسكته كل مرة")}}},"");
   holes.push(b);grid.append(b)}
  function tick(){if(over)return;
   let n;do{n=Math.floor(Math.random()*9)}while(n===cur);cur=n;holes[cur].textContent="🐹";
   t1=setTimeout(()=>{if(!over&&cur>=0){holes[cur].textContent="";cur=-1}},p.vis);
   t2=setTimeout(tick,p.vis+220)}
  tick();clean=()=>{over=true;clearTimeout(t1);clearTimeout(t2)}}
 start(1);return()=>clean()}},
{key:"ذاكرة الحيوانات",duo:true,mount(h,ln,mode){
 const P=[{c:6,cols:4},{c:8,cols:4},{c:10,cols:5}];
 const EM=["🐰","🦁","🐱","🐶","🐸","🐵","🦊","🐼","🐷","🐔"];
 let clean=()=>{};
 function start(lv){clean();h.innerHTML="";const p=P[lv-1];const duo=mode==="duo";
  if(!duo)lvlTag(h,ln,lv);
  h.append(el("p",{class:"badge"},duo?(ln==="ar"?"اتناوبوا، اللي يلاقي كروت متشابهة أكتر يكسب 🎴":"Take turns, most pairs wins"):(ln==="ar"?"افتكر مكان الحيوانات وطابقهم 🎴":"Match the animal pairs")));
  const sc=el("p",{class:"gscore"});h.append(sc);
  const pool=EM.slice(0,p.c);const cards=[...pool,...pool].sort(()=>Math.random()-.5);
  const grid=el("div",{class:"gmem",style:"grid-template-columns:repeat("+p.cols+",1fr)"});h.append(grid);
  let open=[],lock=false,done=0,moves=0,pairs=[0,0],turn=0,tm;
  const setSc=()=>sc.textContent=duo?("👤 "+pairs[0]+" : "+pairs[1]+" 👥"):(ln==="ar"?"المحاولات: "+moves:"Moves: "+moves);
  setSc();
  cards.forEach(a=>{const b=el("button",{class:"gcard",onclick:()=>{
   if(lock||b._ok||b._open)return;
   Snd.tick();b._open=1;b.textContent=a;b.classList.add("open");open.push({b,a});
   if(open.length===2){moves++;lock=true;const o1=open[0],o2=open[1];
    if(o1.a===o2.a){tm=setTimeout(()=>{o1.b._ok=o2.b._ok=1;o1.b.classList.add("ok");o2.b.classList.add("ok");Snd.pop();done++;pairs[duo?turn:0]++;open=[];lock=false;setSc();
     if(done===p.c){
      if(duo){const w=pairs[0]===pairs[1]?"تعادل 🤝":(pairs[0]>pairs[1]?"اللاعب الأول كسب 🎉":"اللاعب التاني كسب 🎉");endBox(h,"🎉 "+w+" ("+pairs[0]+" : "+pairs[1]+")","🔁 العبوا تاني",()=>start(1))}
      else if(lv<3)winAt(h,"🎉 برافو! خلصت المرحلة "+LVN[lv-1]+" في "+moves+" محاولة",()=>start(lv+1));
      else winAt(h,"🏆 بطل! ذاكرة حديد")}},420)}
    else{tm=setTimeout(()=>{[o1,o2].forEach(o=>{o.b._open=0;o.b.textContent="";o.b.classList.remove("open")});open=[];lock=false;if(duo)turn=1-turn;setSc()},820)}
    setSc()}}},"");
   grid.append(b)});
  clean=()=>clearTimeout(tm)}
 start(1);return()=>clean()}},
{key:"سيمون",duo:false,mount(h,ln){
 const P=[{st:2,tg:5,tm:640},{st:3,tg:6,tm:540},{st:4,tg:7,tm:460}];
 const C=[["#e53935",261],["#1e88e5",329],["#43a047",392],["#f9a825",523]];
 let clean=()=>{};
 function start(lv){clean();h.innerHTML="";const p=P[lv-1];
  lvlTag(h,ln,lv);
  const msg=el("p",{class:"badge"},ln==="ar"?"اسمع وشوف الترتيب وكرره ورايا 🎵":"Watch the pattern and repeat it");
  h.append(msg);
  const cnt=el("p",{class:"gscore"});h.append(cnt);
  const grid=el("div",{class:"gsim"});h.append(grid);
  let seq=[],pos=0,play=false,over=false,tms=[];
  const later=(f,ms)=>{const t=setTimeout(f,ms);tms.push(t)};
  const pads=C.map((cc,i)=>{const b=el("button",{class:"gsp",style:"background:"+cc[0],onclick:()=>press(i)},"");grid.append(b);return b});
  const setCnt=()=>cnt.textContent=(ln==="ar"?"الطول: ":"Length: ")+seq.length+" / "+p.tg;
  function lit(i,ms){pads[i].classList.add("lit");Snd.tone(C[i][1],Math.max(.12,ms/1000*.9),"sine",.18);later(()=>pads[i].classList.remove("lit"),ms)}
  function playSeq(){play=true;pos=0;seq.forEach((s,k)=>later(()=>lit(s,p.tm*.55),400+k*p.tm));later(()=>{play=false},400+seq.length*p.tm)}
  function press(i){if(over||play)return;lit(i,220);
   if(i===seq[pos]){pos++;
    if(pos===seq.length){
     if(seq.length>=p.tg){over=true;Snd.pop();
      if(lv<3)winAt(h,"🎉 برافو! خلصت المرحلة "+LVN[lv-1],()=>start(lv+1));else winAt(h,"🏆 بطل! ودنك موسيقية");return}
     Snd.pop();later(()=>{seq.push(Math.floor(Math.random()*4));setCnt();playSeq()},750)}}
   else{Snd.oh();msg.textContent=ln==="ar"?"قريب! اسمعها تاني 👂":"Close! Listen again 👂";
    later(()=>{msg.textContent=ln==="ar"?"اسمع وشوف الترتيب وكرره ورايا 🎵":"Watch the pattern and repeat it";playSeq()},850)}}
  for(let k=0;k<p.st;k++)seq.push(Math.floor(Math.random()*4));setCnt();later(playSeq,600);
  clean=()=>{over=true;tms.forEach(clearTimeout)}}
 start(1);return()=>clean()}},
{key:"إكس أو",duo:true,mount(h,ln,mode){
 const duo=mode==="duo";
 let clean=()=>{};
 function start(lv){clean();h.innerHTML="";
  if(!duo)lvlTag(h,ln,lv);
  h.append(el("p",{class:"badge"},duo?(ln==="ar"?"العبوا ❌ و ⭕ بالدور":"Take turns, ❌ starts"):(ln==="ar"?["سهل 🌱","أصعب 🌿","تحدي 🌳"][lv-1]+" · إنت ❌":["Easy 🌱","Medium 🌿","Hard 🌳"][lv-1]+" · you are ❌")));
  const st=el("p",{class:"gscore"});h.append(st);
  const grid=el("div",{class:"gxo"});h.append(grid);
  let b=Array(9).fill(""),over=false,tm,xTurn=true;
  const W=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const winOf=s=>{for(const w of W)if(w.every(i=>b[i]===s))return w;return null};
  const full=()=>b.every(x=>x);
  const cells=[];
  const setSt=()=>st.textContent=duo?(xTurn?"دور ❌":"دور ⭕"):(ln==="ar"?"دورك يا بطل":"Your turn");
  function mark(i,s){b[i]=s;cells[i].textContent=s==="X"?"❌":"⭕";cells[i].classList.add("mark")}
  function finish(kind){
   over=true;
   if(duo){
    if(kind==="X"||kind==="O")endBox(h,"🎉 كسبان "+(kind==="X"?"❌":"⭕")+"!","🔁 العبوا تاني",()=>start(1));
    else endBox(h,"🤝 تعادل!","🔁 العبوا تاني",()=>start(1));return}
   if(kind==="X"){Snd.pop();
    if(lv<3)winAt(h,"🎉 برافو! خلصت المرحلة "+LVN[lv-1],()=>start(lv+1));
    else winAt(h,"🏆 بطل! كسبت التحدي")}
   else if(kind==="draw"&&lv===3)winAt(h,"🏆 بطل! تعادلت مع أصعب مرحلة");
   else if(kind==="draw")endBox(h,"🤝 تعادل! قريب","🔁 جرب تاني",()=>start(lv));
   else endBox(h,"😅 الكمبيوتر كسب، جرب تاني 💪","🔁 جرب تاني",()=>start(lv))}
  function mm(oT){if(winOf("O"))return 1;if(winOf("X"))return -1;if(full())return 0;let r=oT?-2:2;
   for(let i=0;i<9;i++)if(!b[i]){b[i]=oT?"O":"X";const s=mm(!oT);b[i]="";r=oT?Math.max(r,s):Math.min(r,s)}return r}
  function ai(){
   const empty=b.map((v,i)=>v?-1:i).filter(i=>i>=0);if(!empty.length)return -1;
   if(lv===1)return empty[Math.floor(Math.random()*empty.length)];
   for(const s of["O","X"])for(const w of W){const vs=w.map(i=>b[i]);if(vs.filter(v=>v===s).length===2&&vs.includes(""))return w[vs.indexOf("")]}
   if(lv===3){let bv=-2,bi=empty[0];for(const i of empty){b[i]="O";const s=mm(false);b[i]="";if(s>bv){bv=s;bi=i}}return bi}
   if(b[4]==="")return 4;return empty[Math.floor(Math.random()*empty.length)]}
  function afterMove(){
   if(winOf("X"))return finish("X");
   if(winOf("O"))return finish("O");
   if(full())return finish("draw");
   if(!duo){const i=ai();if(i>=0){mark(i,"O");Snd.tick();
    if(winOf("O"))return finish("O");
    if(full())return finish("draw")}}
   else xTurn=!xTurn;
   setSt()}
  for(let i=0;i<9;i++){const c=el("button",{class:"gxc",onclick:()=>{if(over||b[i])return;
   mark(i,duo?(xTurn?"X":"O"):"X");Snd.tick();
   if(duo)afterMove();else{st.textContent="...";tm=setTimeout(afterMove,360)}}},"");
   cells.push(c);grid.append(c)}
  setSt();
  clean=()=>{over=true;clearTimeout(tm)}}
 start(1);return()=>clean()}}];
const OLD={};OLD_GAMES.forEach(g=>{const i=X.games.findIndex(x=>x.ar===g.key);if(i>=0)OLD[i]=g});
function init(){const lb=E("langBtn"),old=lb.onclick;lb.onclick=()=>{old();if(openGame>=0)closeGame();show()};
 if(localStorage.night==="1")document.body.classList.add("kd-night");const m=location.hash.match(/tab=(\d)/);if(m)tab=+m[1];show()}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#gameHost button"))Snd.tick()},true);
 let lw="",le="",lo="";new MutationObserver(()=>{const h=E("gameHost");if(!h)return;const w=h.querySelector(".kd-win"),wt=w?w.textContent.trim():"";if(wt&&wt!==lw){lw=wt;Snd.win()}h.querySelectorAll("p").forEach(p=>{const x=p.textContent.trim();if(x.indexOf("غلط")>=0&&x!==le){le=x;Snd.oh()}else if(x.indexOf("صح")===0&&x!==lo){lo=x;Snd.pop()}})}).observe(E("pGames"),{subtree:true,childList:true,characterData:true});
 const _st=window.setTimer;
// ---------- animated stories (new tab, self-contained)
const ANIM_STORIES=[
{emoji:"🐰",imgs:["anim/9-anim3d-b1.webp","anim/10-anim3d-b2.webp","anim/11-anim3d-b3.webp","anim/12-anim3d-b4.webp"],snd:["anim/1-na3-b1.mp3","anim/2-na3-b2.mp3","anim/3-na3-b3.mp3","anim/4-na3-b4.mp3"],ar:"أرنب والنجمة الضايعة",en:"Bunny and the lost star",bg:"linear-gradient(180deg,#0b1035 0%,#1c2456 70%,#2c3266 100%)",scenes:[
 {chars:[["🐰",46,72,"a-hop",54],["⭐",20,18,"a-tw",26],["⭐",70,12,"a-tw",20],["⭐",85,28,"a-tw",22],["🌙",80,72,"a-float",40]],ar:"في ليلة هادية، كان أرنب قاعد في الجنينة بيبص للسما الجميلة.",en:"On a quiet night, Bunny sat in the garden looking at the beautiful sky."},
 {chars:[["🐰",46,72,"a-hop",54],["🌠",60,30,"a-fall",44],["⭐",20,18,"a-tw",26],["🌙",80,72,"a-float",40]],ar:"فجأة شاف نجمة صغيرة بتنزل من السما بسرعة! قال: يا طرّي!",en:"Suddenly he saw a little star falling from the sky!"},
 {chars:[["🐰",42,70,"a-sway",56],["⭐",58,62,"a-float",30],["⭐",20,18,"a-tw",24],["🌙",80,20,"a-float",38]],ar:"أرنب جري بسرعة ومسك النجمة الصغيرة وحطها في إيده الدافية.",en:"Bunny ran fast, caught the little star, and held it in his warm paw."},
 {chars:[["🐰",30,74,"a-hop",50],["⭐",55,30,"a-rise",30],["🌙",78,18,"a-float",40],["❤️",50,55,"a-tw",26]],ar:"النجمة طارت تشكره ورجعت للسما تلمع من تاني، وأرنب نام مبسوط. 🌙 النهاية",en:"The star flew back up to shine again, and Bunny slept happy. The end."}]},
{emoji:"🦆",girl:true,imgs:["anim/13-anim3d-d1.webp","anim/14-anim3d-d2.webp","anim/15-anim3d-d3.webp","anim/16-anim3d-d4.webp"],snd:["anim/5-na3-d1.mp3","anim/6-na3-d2.mp3","anim/7-na3-d3.mp3","anim/8-na3-d4.mp3"],ar:"بطة ويوم في البحر",en:"Ducky's day at the sea",bg:"linear-gradient(180deg,#7ec8ff 0%,#a5e0ff 55%,#2f9e8f 55.5%,#257d71 100%)",scenes:[
 {chars:[["🦆",40,68,"a-swim",54],["☀️",78,14,"a-rise",44],["☁️",22,16,"a-fly",34]],ar:"الصبح بدري، بطة صحيت مبسوطة ونزلت البحر تلعب.",en:"Early in the morning, Ducky woke up happy and went to the sea."},
 {chars:[["🦆",36,68,"a-swim",54],["🐟",64,78,"a-hop",34],["☀️",78,14,"a-float",40],["☁️",22,16,"a-fly",34]],ar:"سمكة صغيرة طلعت من المية وقالت: صباح الخير يا بطة!",en:"A little fish jumped up and said: good morning, Ducky!"},
 {chars:[["🦆",34,66,"a-swim",52],["🐟",62,76,"a-swim",32],["🫧",50,60,"a-rise",22],["🫧",72,64,"a-rise",18],["☀️",78,14,"a-float",40]],ar:"لعبوا مع بعض وعملوا دوائر وفقعات في المية الدافية.",en:"They played together, making circles and bubbles in the warm water."},
 {chars:[["🦆",30,66,"a-swim",50],["🌅",76,16,"a-float",46],["🏠",72,72,"a-sway",40],["❤️",52,54,"a-tw",26]],ar:"وبعد يوم حلو، بطة رجعت بيتها وهي بتغني. النهاية 🎵",en:"After a lovely day, Ducky went home singing. The end."}]}
,
{emoji:"🐢",imgs:["anim/25-anim3d-t1.webp", "anim/26-anim3d-t2.webp", "anim/27-anim3d-t3.webp", "anim/28-anim3d-t4.webp"],snd:["anim/9-na3-t1.mp3", "anim/10-na3-t2.mp3", "anim/11-na3-t3.mp3", "anim/12-na3-t4.mp3"],ar:"سلمونة والأرنب المغرور",en:"Tortoise and the proud Hare",bg:"linear-gradient(180deg,#1a2a4a 0%,#2c4a6e 100%)",scenes:[
 {chars:[],ar:"كان أرنب بيتفاخر قدام كل حيوانات الغابة: أنا أسرع حد هنا! سمعته سلحفاة صغيرة وقالت بثقة: وأنا أقدر أسبقك!",en:"Hare boasted he was the fastest in the forest. A little tortoise said calmly: I can beat you!"},
 {chars:[],ar:"بدأ السباق! أرنب جري بسرعة البرق وسبق بمسافة كبيرة جدا، وسلمونة ماشية بخطواتها الصغيرة الثابتة.",en:"The race began! Hare dashed far ahead, while Tortoise walked with small steady steps."},
 {chars:[],ar:"أرنب قال: أنا متأكد إني هكسب، ليه مش هاخد قيلولة؟ ونام تحت الشجرة. وسلمونة عدّت جنبه خطوة ورا خطوة من غير ما توقف.",en:"Hare was so sure he would win that he napped under a tree, while Tortoise passed him, step by step, never stopping."},
 {chars:[],ar:"أرنب صحي على صوت التشجيع، لقى سلمونة عدّت خط النهاية وكسبت! اتعلم إن الثبات والمثابرة أحسن من الغرور. النهاية.",en:"Hare woke to cheering: Tortoise had crossed the finish line and won! He learned steady effort beats pride. The end."}]},
{emoji:"🐱",girl:true,imgs:["anim/29-anim3d-k1.webp", "anim/30-anim3d-k2.webp", "anim/31-anim3d-k3.webp", "anim/32-anim3d-k4.webp"],snd:["anim/13-na3-k1.mp3", "anim/14-na3-k2.mp3", "anim/15-na3-k3.mp3", "anim/16-na3-k4.mp3"],ar:"ريتال والقطة الجعانة",en:"Rital and the hungry kitten",bg:"linear-gradient(180deg,#1a2a4a 0%,#2c4a6e 100%)",scenes:[
 {chars:[],ar:"في صباح جميل، ريتال لقت قطة صغيرة جعانة قدام باب البيت، شكلها ضعيف ومحتاج حد يساعدها.",en:"One lovely morning, Rital found a tiny hungry kitten at her doorstep who needed help."},
 {chars:[],ar:"ريتال جريت جابت للقطة طبق لبن دافي وشوية أكل، وحطتلها بطانية صغيرة تدفيها.",en:"Rital quickly brought warm milk and food, and tucked the kitten into a little blanket."},
 {chars:[],ar:"كل يوم القطة كانت بتستنى ريتال قدام البيت، وبقوا أحسن صحاب، بيلعبوا وبيضحكوا مع بعض.",en:"Every day the kitten waited for Laila, and they became best friends, playing and laughing together."},
 {chars:[],ar:"ريتال اتعلمت إن الرحمة بالحيوان حاجة جميلة، والقلب الطيب بيلاقي حب بجد. النهاية.",en:"Rital learned that kindness to animals is beautiful, and a kind heart finds real love. The end."}]}
];
let animSt=null,animTimer=null,animToken=null,animAudio=null;
function narrVoice(girl){let vs=[];try{vs=speechSynthesis.getVoices()}catch(e){return[null,"none"]}
 const pref=vs.filter(v=>lang==="ar"?/^ar/i.test(v.lang):/^en/i.test(v.lang));
 if(!pref.length)return[null,"none"];
 const fem=pref.find(v=>/female|salma|layla|laila|amira|huda|hoda|mariam|zariyah|aria/i.test(v.name));
 const male=pref.find(v=>/maged|tarek|tarik|hamed|youssef|amr|male/i.test(v.name)&&!/female/i.test(v.name));
 const egy=pref.find(v=>/ar[-_]EG/i.test(v.lang));
 const v=girl?(fem||egy||pref[0]):(male||egy||pref[pref.length-1]||pref[0]);
 return[v,"ok"]}
function animNext(){if(!animSt)return;const st=ANIM_STORIES[animSt.i];if(animSt.sc>=st.scenes.length-1){animSt.playing=false;drawAnim();return}animSt.sc++;drawAnim()}
function drawAnim(){const p=E("pAnim");p.innerHTML="";animToken=null;clearTimeout(animTimer);try{speechSynthesis.cancel()}catch(e){}try{if(animAudio)animAudio.pause()}catch(e){}
 if(animSt===null){p.append(el("button",{class:"gback scr-back",onclick:()=>{__back()}},t().back));
  p.append(el("p",{class:"badge"},lang==="ar"?"حكايات بتتحرك وبتتقال بصوت لوحدها 🎬🔊":"Stories that move and read themselves aloud"));
  const g=el("div",{class:"gtiles"});
  ANIM_STORIES.forEach((s,i)=>{const b=el("button",{class:"gt",onclick:()=>{animSt={i,sc:0,playing:true};__pushLvl();try{if(!animAudio)animAudio=new Audio();if(s.snd&&s.snd[0]){animAudio.src=s.snd[0];const pr=animAudio.play();if(pr&&pr.catch)pr.catch(()=>{})}}catch(e){}drawAnim()}});
   if(s.imgs)b.append(el("img",{class:"gt-img",src:s.imgs[0],loading:"lazy"}));else b.append(el("span",{class:"ge"},s.emoji));
   b.append(el("span",{class:"gn"},s.emoji+" "+(lang==="ar"?s.ar:s.en)));g.append(b)});
  p.append(g);return}
 const st=ANIM_STORIES[animSt.i],sc=st.scenes[animSt.sc],last=animSt.sc===st.scenes.length-1;
 p.append(el("button",{class:"gback",onclick:()=>{__back()}},t().back),el("h3",{},st.emoji+" "+(lang==="ar"?st.ar:st.en)),el("span",{class:"badge"},(animSt.sc+1)+" / "+st.scenes.length));
 const stage=el("div",{class:"astage aimgwrap"});
 if(st.imgs){stage.append(el("img",{class:"aimg"+(animSt.sc%2?" rev":""),src:st.imgs[animSt.sc],alt:""}));
  const nxt=st.imgs[animSt.sc+1];if(nxt){const pi=new Image();pi.src=nxt}}
 else{stage.style.background=st.bg;sc.chars.forEach(c=>{const[e,x,y,a,fs]=c;stage.append(el("span",{class:"achar "+a,style:"left:"+x+"%;top:"+y+"%;font-size:"+fs+"px"},e))})}
 p.append(stage);
 p.append(el("div",{class:"adots"},...st.scenes.map((_,i)=>el("i",{class:i===animSt.sc?"on":""}))));
 p.append(el("p",{class:"atext"},lang==="ar"?sc.ar:sc.en));
 const row=el("div",{class:"xrow",style:"justify-content:center;margin-top:10px"});
 row.append(el("button",{class:"chip",onclick:()=>{animSt.playing=!animSt.playing;Snd.tick();drawAnim()}},animSt.playing?"⏸":"▶"));
 if(animSt.sc>0)row.append(el("button",{class:"chip",onclick:()=>{animSt.sc--;drawAnim();Snd.tick()}},lang==="ar"?"⏪ اللي فات":"⏪ Back"));
 row.append(el("button",{class:"primary",onclick:()=>{Snd.pop();if(last){animSt=null}else{animSt.sc++}drawAnim()}},last?(lang==="ar"?"🔁 من الأول":"🔁 Again"):(lang==="ar"?"⏩ اللي بعدها":"⏩ Next")));
 p.append(row);
 if(animSt.playing){
  const txt=lang==="ar"?sc.ar:sc.en,token={};animToken=token;
  const go=()=>{if(animToken!==token)return;animNext()};
  let spoken=false;
  if(lang==="ar"&&st.snd&&st.snd[animSt.sc]){
   try{if(!animAudio)animAudio=new Audio();const au=animAudio;const _want=st.snd[animSt.sc];if(!au.src||au.src.split("/").pop()!==_want.split("/").pop()){au.src=_want}au.currentTime=0;spoken=true;
    au.onended=()=>{animTimer=setTimeout(go,1500)};
    const fb=()=>{if(animToken===token&&!animTimer)animTimer=setTimeout(go,6000)};
    au.onerror=fb;const pr=au.play();if(pr&&pr.catch)pr.catch(fb)}catch(e){spoken=false}}
  if(!spoken){try{const[v,kind]=narrVoice(!!st.girl);
   if(kind==="ok"){const u=new SpeechSynthesisUtterance(txt);
    if(v)u.voice=v;u.lang=v?v.lang:(lang==="ar"?"ar-EG":"en-US");
    u.rate=0.9;u.pitch=st.girl?1.2:0.95;
    u.onend=()=>{animTimer=setTimeout(go,1200)};u.onerror=go;
    speechSynthesis.speak(u);spoken=true;
    animTimer=setTimeout(go,Math.min(20000,Math.max(6000,txt.length*130))+2000)}
  }catch(e){}}
  if(!spoken&&!animTimer)animTimer=setTimeout(go,6000)}
}

document.addEventListener("click",()=>{try{if(animSt&&animSt.playing&&animAudio&&animAudio.paused&&animAudio.src){const pr=animAudio.play();if(pr&&pr.catch)pr.catch(()=>{})}}catch(e){}},true);
window.__closeDeep=function(){if(openGame>=0){closeGame();drawGames();return true}if(animSt){animSt=null;drawAnim();return true}return false};
return{init,show}})();
