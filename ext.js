const EXT=(()=>{
const X=window.KDX,E=id=>document.getElementById(id);
const L={ar:{nav:["📚 الحواديت","✨ باسم طفلك","🎮 ألعاب","⚙️ إعدادات"],name:"اسم الطفل",friend:"اسم صاحبه (اختياري)",animal:"حيوانه المفضل (أرنب، أسد، قطة...)",boy:"ولد",girl:"بنت",age:"السن",ages:[["toddler","🍼 ١-٣"],["young","👶 ٣-٥"],["mid","🧒 ٦-٨"],["big","🧑 ٩-١٢"],["teen","🧑‍🎓 ١٣+"]],world:"اختار العالم",rand:"🎲 عالم عشوائي",make:"اعمل الحدوتة ✨",needName:"اكتب اسم الطفل الأول.",read:"🔊 اقرأها بصوت جهازك",stop:"وقّف",note:"٢٠ عالم، لكل عالم مكانه ومشكلته وحلّه مكتوبين، واسم طفلك بيتحط جواهم. مش ذكاء اصطناعي ومش بتتولد جديدة كل مرة. مفيش حاجة بتتحفظ أو بتتبعت من الصفحة دي.",noVoice:"القراءة بالصوت مش متاحة على الجهاز ده.",readArEgy:"بيقرأ بصوت مصري من جهازك...",readAr:"بيقرأ بصوت عربي من جهازك (مش بالضرورة لهجة مصرية)...",readNo:"جهازك مفيهوش صوت عربي، هيحاول يقرأ بصوته الافتراضي...",back:"↩ رجوع",games:"الألعاب",howPlay:"🎮 تلعب لوحدك ولا مع حد؟",solo:"👤 لوحدي",duo:"👥 أنا وحد تاني",kids:"👨‍👩‍👧 ملفات الأطفال",kidsHint:"احفظ اسم كل طفل وسنه واختاره بضغطة. بتتحفظ على جهازك بس.",saveKid:"➕ احفظ الاسم والسن",kidNeed:"اكتب الاسم الأول.",del:"مسح",pinT:"🔒 قفل الاستوديو",pinSet:"اقفل الاستوديو",pinEnter:"اكتب الرقم السري",pinOpen:"افتح",pinBad:"الرقم غلط",pinLock:"🔒 اقفل الاستوديو",pinHint:"قفل بسيط عشان الأطفال ما يدخلوش بالغلط. مش حماية حقيقية، وبيتحفظ على الجهاز ده بس.",studio:"✍️ لوحة المالك (رفع وتعديل الحواديت)",pushT:"🔔 تذكير بحدوتة الليلة",pushHint:"إشعار كل يوم بالليل فاكرك بحدوتة النوم. على الآيفون: لازم تضيف الصفحة للشاشة الرئيسية الأول (مشاركة ثم «إضافة إلى الشاشة الرئيسية») وبعدين ترجع دوس الزرار.",pushOn:"فعّل التذكير اليومي",pushOff:"أوقِف التذكير",pushDone:"✅ التذكير اتفعل",pushRemoved:"اتوقف التذكير",pushNo:"الإشعارات مش متاحة على الجهاز ده. على الآيفون لازم تضيف الصفحة للشاشة الرئيسية الأول.",pushDenied:"الإشعارات مقفولة من إعدادات المتصفح.",coverFor:"حكاية مخصوصة لـ",night:"🌙 الوضع الليلي",nightHint:"ألوان هادية وخافتة قبل النوم. بيشتغل تلقائي مع مؤقت النوم."},
en:{nav:["📚 Stories","✨ Your child","🎮 Games","⚙️ Settings"],name:"Child's name",friend:"Friend's name (optional)",animal:"Favorite animal (bunny, lion, cat...)",boy:"Boy",girl:"Girl",age:"Age",ages:[["toddler","🍼 1-3"],["young","👶 3-5"],["mid","🧒 6-8"],["big","🧑 9-12"],["teen","🧑‍🎓 13+"]],world:"Pick a world",rand:"🎲 Random world",make:"Make my story ✨",needName:"Type the child's name first.",read:"🔊 Read aloud with your device",stop:"Stop",note:"20 worlds, each with its own written place, problem and solution, and your child's name is placed inside. Not AI and not newly generated each time. Nothing is saved or sent from this page.",noVoice:"Read aloud is not available on this device.",readArEgy:"Reading with an Egyptian voice from your device...",readAr:"Reading with an Arabic voice from your device (not necessarily Egyptian)...",readNo:"Your device has no Arabic voice, trying its default voice...",back:"↩ Back",games:"Games",howPlay:"🎮 Play alone or with a friend?",solo:"👤 Just me",duo:"👥 Two players",kids:"👨‍👩‍👧 Child profiles",kidsHint:"Save each child's name and age and pick one with a tap. Stored on this device only.",saveKid:"➕ Save name and age",kidNeed:"Type the name first.",del:"Delete",pinT:"🔒 Studio lock",pinSet:"Lock the studio",pinEnter:"Enter the PIN",pinOpen:"Open",pinBad:"Wrong PIN",pinLock:"🔒 Lock the studio",pinHint:"A simple lock so kids do not get in by accident. Not real security, stored on this device only.",studio:"✍️ Owner dashboard (upload and edit stories)",pushT:"🔔 Nightly story reminder",pushHint:"A notification every evening reminding you of the bedtime story. On iPhone: first add this page to your Home Screen (Share, then Add to Home Screen), then come back and tap the button.",pushOn:"Turn on the daily reminder",pushOff:"Turn off the reminder",pushDone:"✅ Reminder is on",pushRemoved:"Reminder off",pushNo:"Notifications are not available on this device. On iPhone you must add the page to the Home Screen first.",pushDenied:"Notifications are blocked in browser settings.",coverFor:"A story made for",night:"🌙 Night mode",nightHint:"Soft dim colors before bed. Turns on automatically with the sleep timer."}};
const ls=(k,d)=>{try{return JSON.parse(localStorage[k])}catch(e){return d}};
let tab=0,gen={name:"",friend:"",animal:"",gender:"boy",age:"mid",world:0,story:null},kids=ls("kids",[]),unlocked=false,openGame=-1,gameMode="";
const t=()=>L[lang];
function el(tag,attrs={},...kids){const e=document.createElement(tag);for(const[k,v]of Object.entries(attrs)){if(k==="class")e.className=v;else if(k.startsWith("on"))e[k]=v;else e.setAttribute(k,v)}kids.flat().forEach(c=>e.append(c));return e}
function nav(){const n=E("nav");n.innerHTML="";t().nav.forEach((x,i)=>n.append(el("button",{class:i===tab?"on":"",onclick:()=>{tab=i;if(i!==2&&openGame>=0)closeGame();show()}},x)))}
function show(){["pStories","pGen","pGames","pSet"].forEach((id,i)=>E(id).hidden=i!==tab);nav();if(tab===1)drawGen();if(tab===2)drawGames();if(tab===3)drawSet();document.body.classList.toggle("kd-night",localStorage.night==="1")}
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
function closeGame(){X.unmount(E("gameHost"));openGame=-1;gameMode=""}
function drawGames(){const p=E("pGames"),T=t();p.innerHTML="";if(openGame>=0){const g=X.games[openGame];p.append(el("button",{onclick:()=>{closeGame();drawGames()}},T.back),el("h3",{},g.emoji+" "+g[lang]));if(!gameMode){p.append(el("p",{class:"badge"},T.howPlay),el("div",{class:"xrow"},el("button",{class:"primary",onclick:()=>{gameMode="solo";drawGames()}},T.solo),el("button",{class:"primary",onclick:()=>{gameMode="duo";drawGames()}},T.duo)));return}p.append(el("div",{id:"gameHost"}));X.mountGame(E("gameHost"),openGame,lang,gameMode);return}
 p.append(el("h3",{},T.games),el("div",{class:"gtiles"},X.games.map((g,i)=>el("button",{class:"gt",onclick:()=>{openGame=i;drawGames()}},el("span",{class:"ge"},g.emoji),g[lang]))))}
// ---------- settings
function drawSet(){const p=E("extraSet"),T=t();p.innerHTML="";
 const pin=localStorage.pin;
 const sec=el("section",{class:"settings"});
 sec.append(el("label",{},el("input",{type:"checkbox",...(localStorage.night==="1"?{checked:""}:{}),onchange:e=>{localStorage.night=e.target.checked?"1":"0";show()}})," "+T.night),el("p",{class:"badge"},T.nightHint));
 p.append(sec);
 const ks=el("section",{class:"settings"},el("b",{},T.kids),el("p",{class:"badge"},T.kidsHint));
 kids.forEach((k,i)=>ks.append(el("div",{class:"xrow"},"👤 "+k.name+" · "+(T.ages.find(a=>a[0]===k.age)||[0,""])[1]+" ",el("button",{onclick:()=>{kids.splice(i,1);localStorage.kids=JSON.stringify(kids);drawSet()}},T.del))));
 ks.append(el("button",{onclick:()=>{if(!gen.name.trim()){alert(T.kidNeed);return}kids=kids.filter(k=>k.name!==gen.name.trim());kids.push({name:gen.name.trim(),age:gen.age,gender:gen.gender});localStorage.kids=JSON.stringify(kids);drawSet()}},T.saveKid),el("p",{class:"badge"},lang==="ar"?"بيحفظ الاسم والسن اللي مكتوبين في تبويب «باسم طفلك».":"Saves the name and age currently set in the child tab."));
 p.append(ks);
 const st=el("section",{class:"settings"},el("b",{},T.pinT),el("p",{class:"badge"},T.pinHint));
 if(!pin){const i=el("input",{type:"password",inputmode:"numeric",maxlength:"4",placeholder:"••••"});st.append(i,el("button",{onclick:()=>{if(/^\d{4}$/.test(i.value)){localStorage.pin=i.value;unlocked=false;drawSet()}}},T.pinSet))}
 else if(!unlocked){const i=el("input",{type:"password",inputmode:"numeric",maxlength:"4",placeholder:T.pinEnter});const m=el("span",{class:"badge"});st.append(i,el("button",{onclick:()=>{if(i.value===localStorage.pin){unlocked=true;drawSet()}else m.textContent=T.pinBad}},T.pinOpen),m)}
 else{st.append(el("a",{href:"owner.html",class:"lnk"},T.studio),el("p",{},el("button",{onclick:()=>{unlocked=false;drawSet()}},T.pinLock),el("button",{onclick:()=>{delete localStorage.pin;unlocked=false;drawSet()}},T.del+" PIN")))}
 if(!pin)st.append(el("a",{href:"owner.html",class:"lnk"},T.studio));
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
function init(){const lb=E("langBtn"),old=lb.onclick;lb.onclick=()=>{old();if(openGame>=0)closeGame();show()};
 if(localStorage.night==="1")document.body.classList.add("kd-night");const m=location.hash.match(/tab=(\d)/);if(m)tab=+m[1];show()}
const _st=window.setTimer;
return{init,show}})();
