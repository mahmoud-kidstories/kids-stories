const EXT=(()=>{
const X=window.KDX,E=id=>document.getElementById(id);
const L={ar:{nav:["📚 الحواديت","✨ باسم طفلك","🎮 ألعاب","⚙️ إعدادات"],name:"اسم الطفل",friend:"اسم صاحبه (اختياري)",animal:"حيوانه المفضل (أرنب، أسد، قطة...)",boy:"ولد",girl:"بنت",age:"السن",ages:[["toddler","🍼 ١-٣"],["young","👶 ٣-٥"],["mid","🧒 ٦-٨"],["big","🧑 ٩-١٢"],["teen","🧑‍🎓 ١٣+"]],world:"اختار العالم",rand:"🎲 عالم عشوائي",make:"اعمل الحدوتة ✨",needName:"اكتب اسم الطفل الأول.",read:"🔊 اقرأها بصوت جهازك",stop:"وقّف",note:"٢٠ عالم، لكل عالم مكانه ومشكلته وحلّه مكتوبين، واسم طفلك بيتحط جواهم. مش ذكاء اصطناعي ومش بتتولد جديدة كل مرة. مفيش حاجة بتتحفظ أو بتتبعت من الصفحة دي.",noVoice:"القراءة بالصوت مش متاحة على الجهاز ده.",readArEgy:"بيقرأ بصوت مصري من جهازك...",readAr:"بيقرأ بصوت عربي من جهازك (مش بالضرورة لهجة مصرية)...",readNo:"جهازك مفيهوش صوت عربي، هيحاول يقرأ بصوته الافتراضي...",back:"↩ رجوع",games:"الألعاب",howPlay:"🎮 تلعب لوحدك ولا مع حد؟",solo:"👤 لوحدي",duo:"👥 أنا وحد تاني",kids:"👨‍👩‍👧 ملفات الأطفال",kidsHint:"احفظ اسم كل طفل وسنه واختاره بضغطة. بتتحفظ على جهازك بس.",saveKid:"➕ احفظ الاسم والسن",kidNeed:"اكتب الاسم الأول.",del:"مسح",studio:"✍️ لوحة المالك (رفع وتعديل الحواديت)",pushT:"🔔 تذكير بحدوتة الليلة",pushHint:"إشعار كل يوم بالليل فاكرك بحدوتة النوم. على الآيفون: لازم تضيف الصفحة للشاشة الرئيسية الأول (مشاركة ثم «إضافة إلى الشاشة الرئيسية») وبعدين ترجع دوس الزرار.",pushOn:"فعّل التذكير اليومي",pushOff:"أوقِف التذكير",pushDone:"✅ التذكير اتفعل",pushRemoved:"اتوقف التذكير",pushNo:"الإشعارات مش متاحة على الجهاز ده. على الآيفون لازم تضيف الصفحة للشاشة الرئيسية الأول.",pushDenied:"الإشعارات مقفولة من إعدادات المتصفح.",coverFor:"حكاية مخصوصة لـ",snd:"🔊 أصوات الألعاب",sndHint:"صوت خفيف مع كل حركة، وتصفيق وفرحة عند الكسب.",fav:"⭐ المفضلة",night:"🌙 الوضع الليلي",nightHint:"ألوان هادية وخافتة قبل النوم. بيشتغل تلقائي مع مؤقت النوم."},
en:{nav:["📚 Stories","✨ Your child","🎮 Games","⚙️ Settings"],name:"Child's name",friend:"Friend's name (optional)",animal:"Favorite animal (bunny, lion, cat...)",boy:"Boy",girl:"Girl",age:"Age",ages:[["toddler","🍼 1-3"],["young","👶 3-5"],["mid","🧒 6-8"],["big","🧑 9-12"],["teen","🧑‍🎓 13+"]],world:"Pick a world",rand:"🎲 Random world",make:"Make my story ✨",needName:"Type the child's name first.",read:"🔊 Read aloud with your device",stop:"Stop",note:"20 worlds, each with its own written place, problem and solution, and your child's name is placed inside. Not AI and not newly generated each time. Nothing is saved or sent from this page.",noVoice:"Read aloud is not available on this device.",readArEgy:"Reading with an Egyptian voice from your device...",readAr:"Reading with an Arabic voice from your device (not necessarily Egyptian)...",readNo:"Your device has no Arabic voice, trying its default voice...",back:"↩ Back",games:"Games",howPlay:"🎮 Play alone or with a friend?",solo:"👤 Just me",duo:"👥 Two players",kids:"👨‍👩‍👧 Child profiles",kidsHint:"Save each child's name and age and pick one with a tap. Stored on this device only.",saveKid:"➕ Save name and age",kidNeed:"Type the name first.",del:"Delete",studio:"✍️ Owner dashboard (upload and edit stories)",pushT:"🔔 Nightly story reminder",pushHint:"A notification every evening reminding you of the bedtime story. On iPhone: first add this page to your Home Screen (Share, then Add to Home Screen), then come back and tap the button.",pushOn:"Turn on the daily reminder",pushOff:"Turn off the reminder",pushDone:"✅ Reminder is on",pushRemoved:"Reminder off",pushNo:"Notifications are not available on this device. On iPhone you must add the page to the Home Screen first.",pushDenied:"Notifications are blocked in browser settings.",coverFor:"A story made for",snd:"🔊 Game sounds",sndHint:"A soft sound with each move, and cheers when someone wins.",fav:"⭐ Favorites",night:"🌙 Night mode",nightHint:"Soft dim colors before bed. Turns on automatically with the sleep timer."}};
const ls=(k,d)=>{try{return JSON.parse(localStorage[k])}catch(e){return d}};
let tab=0,gen={name:"",friend:"",animal:"",gender:"boy",age:"mid",world:0,story:null},kids=ls("kids",[]),openGame=-1,gameMode="",favG=ls("favGames",[]);const pinVal=()=>localStorage.pin||"1234";
const t=()=>L[lang];
function el(tag,attrs={},...kids){const e=document.createElement(tag);for(const[k,v]of Object.entries(attrs)){if(k==="class")e.className=v;else if(k.startsWith("on"))e[k]=v;else e.setAttribute(k,v)}kids.flat().forEach(c=>e.append(c));return e}
const Snd={ctx:null,on(){return localStorage.snd!=="0"},ac(){try{if(!this.ctx)this.ctx=new(window.AudioContext||window.webkitAudioContext)();if(this.ctx.state==="suspended")this.ctx.resume();return this.ctx}catch(e){return null}},tone(f,d,ty,g,w){if(!this.on())return;const c=this.ac();if(!c)return;try{d=d||.12;ty=ty||"sine";g=g||.12;w=w||0;const o=c.createOscillator(),v=c.createGain();o.type=ty;o.frequency.value=f;const t0=c.currentTime+w;v.gain.setValueAtTime(0,t0);v.gain.linearRampToValueAtTime(g,t0+.01);v.gain.exponentialRampToValueAtTime(.001,t0+d);o.connect(v);v.connect(c.destination);o.start(t0);o.stop(t0+d+.05)}catch(e){}},tick(){this.tone(660,.07,"sine",.06)},pop(){this.tone(540,.09,"triangle",.1);this.tone(810,.1,"triangle",.09,.07)},win(){const fs=[523,659,784,1047];for(let i=0;i<fs.length;i++)this.tone(fs[i],.18,"triangle",.13,i*.1)},oh(){this.tone(240,.18,"sine",.08);this.tone(190,.24,"sine",.07,.1)}};
function nav(){const n=E("nav");n.innerHTML="";t().nav.forEach((x,i)=>n.append(el("button",{class:i===tab?"on":"",onclick:()=>{tab=i;if(i!==2&&openGame>=0)closeGame();show()}},x)))}
function show(){["pStories","pGen","pGames","pSet"].forEach((id,i)=>E(id).hidden=i!==tab);if(tab===0&&window.__render)window.__render();nav();if(tab===1)drawGen();if(tab===2)drawGames();if(tab===3)drawSet();document.body.classList.toggle("kd-night",localStorage.night==="1")}
// ---------- generator
function pickVoice(){const vs=speechSynthesis.getVoices();const egy=vs.find(v=>/ar[-_]EG/i.test(v.lang));if(egy)return[egy,"egy"];const ar=vs.find(v=>/^ar/i.test(v.lang));return[ar||null,ar?"ar":"none"]}
let msg="";
function speak(story){if(!window.speechSynthesis){msg=t().noVoice;drawGen();return}speechSynthesis.cancel();const[v,k]=pickVoice();const u=new SpeechSynthesisUtterance(story.title+". "+story.paragraphs.join(" "));u.lang=lang==="ar"?"ar-EG":"en-US";if(lang==="ar"&&v)u.voice=v;u.onerror=()=>{msg=t().noVoice;drawGen()};u.onend=()=>{msg="";drawGen()};speechSynthesis.speak(u);msg=lang==="ar"?(k==="egy"?t().readArEgy:k==="ar"?t().readAr:t().readNo):"…";drawGen()}
function drawGen(){const p=E("pGen"),T=t();p.innerHTML="";const w=X.worlds;
 const row=(...c)=>el("div",{class:"xrow"},...c);
 if(kids.length)p.append(row(...kids.map(k=>el("button",{class:"chip",onclick:()=>{gen.name=k.name;gen.age=k.age;gen.gender=k.gender;drawGen()}},"👤 "+k.name))));
 const inp=(ph,key)=>{const i=el("input",{type:"text",placeholder:ph,value:gen[key]});i.oninput=()=>gen[key]=i.value;return i};
 p.append(inp(T.name,"name"),inp(T.friend,"friend"),inp(T.animal,"animal"));
 p.append(row(...[["boy",T.boy],["girl",T.girl]].map(([k,l])=>el("button",{class:"chip"+(gen.gender===k?" on":""),onclick:()=>{gen.gender=k;drawGen()}},l))));
 p.append(el("div",{class:"xl"},T.age),row(...T.ages.map(([k,l])=>el("button",{class:"chip"+(gen.age===k?" on":""),onclick:()=>{gen.age=k;drawGen()}},l))));
 p.append(el("div",{class:"xl"},T.world),el("div",{class:"wgrid"},w.map((x,i)=>el("button",{class:"wt"+(gen.world===i?" on":""),title:lang==="ar"?x[1]:x[2],onclick:()=>{gen.world=i;drawGen()}},x[0]))));
 p.append(el("div",{class:"badge"},(lang==="ar"?w[gen.world][1]:w[gen.world][2])));
 p.append(row(el("button",{class:"chip",onclick:()=>{gen.world=Math.floor(Math.random()*w.length);drawGen()}},T.rand),el("button",{class:"primary",onclick:()=>{if(!gen.name.trim()){alert(T.needName);return}gen.story=X.makeStory(gen.world,{name:gen.name,friend:gen.friend,animal:gen.animal,gender:gen.gender},lang,gen.age);drawGen();E("genOut").scrollIntoView({behavior:"smooth"})}},T.make)));
 const out=el("div",{id:"genOut"});if(gen.story){out.append(el("div",{class:"story"},el("div",{class:"gencover"},el("div",{class:"gce"},X.worlds[gen.world][0]),el("div",{class:"gct"},gen.story.title),el("div",{class:"gcn"},T.coverFor+" "+gen.name+" 🌙")),gen.story.paragraphs.map(x=>el("p",{},x)),row(el("button",{class:"primary",onclick:()=>speak(gen.story)},T.read),el("button",{onclick:()=>{speechSynthesis&&speechSynthesis.cancel();msg="";drawGen()}},T.stop)),el("p",{class:"badge"},msg)))}
 p.append(out,el("p",{class:"badge"},T.note))}
// ---------- games
function closeGame(){if(myCleanup){try{myCleanup()}catch(e){}myCleanup=null}X.unmount(E("gameHost"));openGame=-1;gameMode=""}
function drawGames(){const p=E("pGames"),T=t();p.innerHTML="";if(openGame>=0){const g=X.games[openGame];p.append(el("button",{class:"gback",onclick:()=>{closeGame();drawGames()}},T.back),el("h3",{},g.emoji+" "+g[lang]));if(!gameMode){if(openGame>=KDN){gameMode="solo"}else{p.append(el("p",{class:"badge"},T.howPlay),el("div",{class:"xrow"},el("button",{class:"primary",onclick:()=>{gameMode="solo";drawGames()}},T.solo),el("button",{class:"primary",onclick:()=>{gameMode="duo";drawGames()}},T.duo)));return}}p.append(el("div",{id:"gameHost"}));if(openGame<KDN)X.mountGame(E("gameHost"),openGame,lang,gameMode);else myCleanup=MY_GAMES[openGame-KDN].mount(E("gameHost"),lang);return}
 const tile=(g,i)=>el("button",{class:"gt",onclick:()=>{openGame=i;drawGames()}},el("span",{class:"gh",onclick:e=>{e.stopPropagation();favG=favG.includes(i)?favG.filter(x=>x!==i):[...favG,i];localStorage.favGames=JSON.stringify(favG);drawGames()}},favG.includes(i)?"❤️":"🤍"),el("span",{class:"ge"},g.emoji),g[lang]);
 const fg=favG.filter(i=>X.games[i]);if(fg.length)p.append(el("h3",{},T.fav),el("div",{class:"gtiles"},fg.map(i=>tile(X.games[i],i))));
 p.append(el("h3",{},T.games),el("div",{class:"gtiles"},X.games.map((g,i)=>tile(g,i))))}
// ---------- settings
function drawSet(){const p=E("extraSet"),T=t();p.innerHTML="";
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
function winAt(h,txt){h.append(el("div",{class:"kd-win"},txt))}
const MY_GAMES=[
{emoji:"🍓",ar:"صيد الفاكهة",en:"Fruit catch",hint:{ar:"حرّك السلة واجمع ١٠ فاكهات 🍓",en:"Move the basket and catch 10 fruits"},mount(h,ln){
 h.append(el("p",{class:"badge"},this.hint[ln]));const a=el("div",{class:"garea"});const b=el("div",{class:"gbask"},"🧺");a.append(b);h.append(a);
 let x=160,fr=[],got=0,over=false,tk=0,raf;const cnt=el("p",{class:"gscore"},"0 / 10");h.append(cnt);
 const mv=e=>{const r=a.getBoundingClientRect();const cx=(e.touches?e.touches[0].clientX:e.clientX)-r.left;x=Math.max(26,Math.min(r.width-26,cx));b.style.left=(x-26)+"px"};
 a.addEventListener("pointermove",mv);a.addEventListener("touchmove",mv,{passive:true});
 function loop(){if(over)return;tk++;
  if(tk%40===0){const f=el("div",{class:"gfruit"},["🍓","🍎","🍊","🍇","🍉"][Math.floor(Math.random()*5)]);f.style.left=(8+Math.random()*Math.max(40,a.clientWidth-60))+"px";f._y=-30;a.append(f);fr.push(f)}
  fr.forEach(f=>{f._y+=2.2;f.style.top=f._y+"px";const fx=parseFloat(f.style.left)+15;
   if(f._y>296&&f._y<346&&Math.abs(fx-x)<42){f._dead=1;f.remove();got++;cnt.textContent=got+" / 10";Snd.pop();if(got>=10){over=true;winAt(h,"🎉 برافو! جمعت العشر فاكهات")}}
   else if(f._y>370){f._dead=1;f.remove()}});
  fr=fr.filter(f=>!f._dead);if(!over)raf=requestAnimationFrame(loop)}
 loop();return()=>{over=true;cancelAnimationFrame(raf)}}},
{emoji:"🐍",ar:"الثعبان الجعان",en:"Hungry snake",hint:{ar:"كل ٨ تفاحات وانت كسبان 🍎",en:"Eat 8 apples to win"},mount(h,ln){
 h.append(el("p",{class:"badge"},this.hint[ln]));
 const N=15,c=el("canvas",{class:"gsnake",width:"300",height:"300"});h.append(c);const g=c.getContext("2d");
 let sn=[[7,7],[6,7]],d=[1,0],ap=[3,3],ate=0,alive=true,tm;
 const cnt=el("p",{class:"gscore"},"0 / 8");h.append(cnt);
 const pad=el("div",{class:"gpad"});[["⬆️",0,-1],["⬅️",-1,0],["➡️",1,0],["⬇️",0,1]].forEach(([s,dx,dy])=>pad.append(el("button",{onclick:()=>{if(dx!==-d[0]||dy!==-d[1])d=[dx,dy]}},s)));h.append(pad);
 const kd=e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m&&(m[0]!==-d[0]||m[1]!==-d[1]))d=m};document.addEventListener("keydown",kd);
 function place(){do{ap=[Math.floor(Math.random()*N),Math.floor(Math.random()*N)]}while(sn.some(s=>s[0]===ap[0]&&s[1]===ap[1]))}
 function draw(){g.fillStyle="#10162f";g.fillRect(0,0,300,300);g.font="16px serif";g.fillText("🍎",ap[0]*20+1,ap[1]*20+17);g.fillStyle="#43a047";sn.forEach((s,i)=>{g.fillStyle=i?"#43a047":"#66bb6a";g.beginPath();g.roundRect(s[0]*20+2,s[1]*20+2,16,16,5);g.fill()})}
 function step(){if(!alive)return;let hd=[sn[0][0]+d[0],sn[0][1]+d[1]];
  if(hd[0]<0||hd[0]>=N||hd[1]<0||hd[1]>=N||sn.some(s=>s[0]===hd[0]&&s[1]===hd[1])){Snd.oh();sn=[[7,7],[6,7]];d=[1,0];draw();return}
  sn.unshift(hd);
  if(hd[0]===ap[0]&&hd[1]===ap[1]){ate++;cnt.textContent=ate+" / 8";Snd.pop();place();if(ate>=8){alive=false;draw();winAt(h,"🎉 برافو! الثعبان شبع");return}}else sn.pop();
  draw()}
 tm=setInterval(step,220);draw();return()=>{alive=false;clearInterval(tm);document.removeEventListener("keydown",kd)}}},
{emoji:"🎈",ar:"فرقعة البالونات",en:"Balloon pop",mount(h,ln){
 const cols=[["#e53935","الحمرا","red"],["#1e88e5","الزرقا","blue"],["#43a047","الخضرا","green"],["#f9a825","الصفرا","yellow"]];
 let ti=Math.floor(Math.random()*4),got=0,over=false,raf,bl=[];
 const lab=el("p",{class:"gscore"});const setLab=()=>lab.innerHTML=(ln==="ar"?"دوس على البالونات ":"Tap the ")+"<span style=color:"+cols[ti][0]+">⬤</span> "+(ln==="ar"?cols[ti][1]:cols[ti][2]);
 h.append(lab);setLab();
 const a=el("div",{class:"garea"});h.append(a);const cnt=el("p",{class:"gscore"},"0 / 12");h.append(cnt);
 function spawn(){const i=Math.floor(Math.random()*4);const b=el("button",{class:"gball",style:"background:"+cols[i][0],onclick:()=>{if(over)return;if(i===ti){b._dead=1;b.remove();got++;cnt.textContent=got+" / 12";Snd.pop();if(got>=12){over=true;winAt(h,"🎉 برافو! فرقعتها كلها");return}if(got%4===0){let n;do{n=Math.floor(Math.random()*4)}while(n===ti);ti=n;setLab()}}else{Snd.oh();b.style.transform="translateX(4px)";setTimeout(()=>b.style.transform="",120)}}},"");
  b.style.left=(8+Math.random()*Math.max(40,a.clientWidth-64))+"px";b._y=380;a.append(b);bl.push(b)}
 let tk=0;
 function loop(){if(over)return;tk++;if(tk%35===0&&bl.length<8)spawn();
  bl.forEach(b=>{b._y-=1.6;b.style.top=b._y+"px";if(b._y<-60){b._dead=1;b.remove()}});bl=bl.filter(b=>!b._dead);
  if(!over)raf=requestAnimationFrame(loop)}
 loop();return()=>{over=true;cancelAnimationFrame(raf)}}},
{emoji:"🧩",ar:"رتّب الأرقام",en:"Number puzzle",hint:{ar:"رتّب الأرقام من ١ ل٨ زي الصورة 🧩",en:"Order the numbers from 1 to 8"},mount(h,ln){
 h.append(el("p",{class:"badge"},this.hint[ln]));
 const AR="٠١٢٣٤٥٦٧٨";let b=[1,2,3,4,5,6,7,8,0],done=false;
 const nb=z=>[z-3,z+3,z%3?z-1:-1,z%3!==2?z+1:-1].filter(n=>n>=0&&n<9);
 for(let i=0;i<80;i++){const z=b.indexOf(0),ns=nb(z),j=ns[Math.floor(Math.random()*ns.length)];const t=b[z];b[z]=b[j];b[j]=t}
 const grid=el("div",{class:"gslide"});h.append(grid);
 const mv=el("p",{class:"gscore"});let moves=0;const setMv=()=>mv.textContent=(ln==="ar"?"حركات: ":"Moves: ")+moves;h.append(mv);setMv();
 function solved(){for(let i=0;i<8;i++)if(b[i]!==i+1)return false;return true}
 function draw(){grid.innerHTML="";b.forEach((v,i)=>{grid.append(el("button",{class:"gcell"+(v?"":" off"),onclick:()=>{if(done||!v)return;const z=b.indexOf(0);if(!nb(z).includes(i))return;b[z]=v;b[i]=0;moves++;setMv();draw();if(solved()){done=true;winAt(h,"🎉 برافو! رتّبتها كلها في "+moves+" حركة")}}},v?AR[v]:""))})}
 if(solved()){const t=b[8];b[8]=b[7];b[7]=t}
 draw();return()=>{done=true}}},
{emoji:"🐦",ar:"طير يا عصفور",en:"Fly birdie",hint:{ar:"دوس عشان تطيّر العصفور وعدّي ٦ أعمدة 🐦",en:"Tap to flap and pass 6 pipes"},mount(h,ln){
 h.append(el("p",{class:"badge"},this.hint[ln]));
 const c=el("canvas",{class:"gfly",width:"320",height:"380"});h.append(c);const g=c.getContext("2d");
 let y=190,vy=0,pipes=[],passed=0,over=false,raf,tk=0;
 const cnt=el("p",{class:"gscore"},"0 / 6");h.append(cnt);
 const flap=e=>{e.preventDefault();vy=-4.6;Snd.tick()};c.addEventListener("pointerdown",flap);
 function reset(){y=190;vy=0}
 function loop(){if(over)return;tk++;vy+=0.22;y+=vy;
  if(tk%90===0){const gp=60+Math.random()*140;pipes.push({x:320,g:gp})}
  pipes.forEach(p=>p.x-=1.8);pipes=pipes.filter(p=>p.x>-60);
  pipes.forEach(p=>{if(!p.c&&p.x+46<80){p.c=1;passed++;cnt.textContent=passed+" / 6";Snd.pop();if(passed>=6){over=true;draw();winAt(h,"🎉 برافو! العصفور طار لحد الآخر");return}}});
  const hit=pipes.some(p=>80<p.x+46&&80+26>p.x&&(y< p.g||y+22>p.g+130));
  if(y>358||y<0||hit){Snd.oh();reset()}
  draw();if(!over)raf=requestAnimationFrame(loop)}
 function draw(){g.fillStyle="#0d1b3e";g.fillRect(0,0,320,380);g.fillStyle="#2e7d32";pipes.forEach(p=>{g.fillRect(p.x,0,46,p.g);g.fillRect(p.x,p.g+130,46,380-p.g-130)});g.font="22px serif";g.fillText("🐦",78,y)}
 draw();raf=requestAnimationFrame(loop);return()=>{over=true;cancelAnimationFrame(raf)}}}
];
MY_GAMES.forEach(gm=>X.games.push({emoji:gm.emoji,ar:gm.ar,en:gm.en}));
function init(){const lb=E("langBtn"),old=lb.onclick;lb.onclick=()=>{old();if(openGame>=0)closeGame();show()};
 if(localStorage.night==="1")document.body.classList.add("kd-night");const m=location.hash.match(/tab=(\d)/);if(m)tab=+m[1];show()}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#gameHost button"))Snd.tick()},true);
 let lw="",le="",lo="";new MutationObserver(()=>{const h=E("gameHost");if(!h)return;const w=h.querySelector(".kd-win"),wt=w?w.textContent.trim():"";if(wt&&wt!==lw){lw=wt;Snd.win()}h.querySelectorAll("p").forEach(p=>{const x=p.textContent.trim();if(x.indexOf("غلط")>=0&&x!==le){le=x;Snd.oh()}else if(x.indexOf("صح")===0&&x!==lo){lo=x;Snd.pop()}})}).observe(E("pGames"),{subtree:true,childList:true,characterData:true});
 const _st=window.setTimer;
return{init,show}})();
