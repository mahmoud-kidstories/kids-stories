const C=window.CFG||{};let TOK=sessionStorage.tok||"";const $=id=>document.getElementById(id);
const H=(x={})=>({apikey:C.SUPABASE_ANON_KEY,...(TOK?{Authorization:"Bearer "+TOK}:{}),...x});
if(!C.SUPABASE_URL){$("msg").textContent="Supabase not configured yet (config.js)."}
const OWNER_EMAIL="mahmoudabdo01120@gmail.com";
$("go").onclick=async()=>{const code=($("code").value||"").trim();if(!code){$("msg").textContent="اكتب الكود";return}
 const r=await fetch(C.SUPABASE_URL+"/auth/v1/token?grant_type=password",{method:"POST",headers:{apikey:C.SUPABASE_ANON_KEY,"Content-Type":"application/json"},body:JSON.stringify({email:OWNER_EMAIL,password:code})});
 const j=await r.json();if(!j.access_token){$("msg").textContent=j.error_description||j.msg||"فشل الدخول";return}TOK=j.access_token;sessionStorage.tok=TOK;show()};
async function show(){const t=await fetch(C.SUPABASE_URL+"/rest/v1/owners?select=user_id",{headers:H()}).then(r=>r.json());
 if(!Array.isArray(t)||!t.length){$("msg").textContent="مش مالك";return}$("login").hidden=true;$("dash").hidden=false;list()}
async function list(){const [s,c]=await Promise.all([fetch(C.SUPABASE_URL+"/rest/v1/stories?select=id,series,slot,emoji,published,age,audience,story_versions(lang,title,audio_path)&order=created_at.desc",{headers:H()}).then(r=>r.json()),
 fetch(C.SUPABASE_URL+"/rest/v1/story_play_counts?select=*",{headers:H()}).then(r=>r.json())]);
 const m=Object.fromEntries(c.map(x=>[x.story_id,x.plays]));$("tb").innerHTML="<tr><th>الحكاية</th><th>تشغيل</th><th>السن</th><th>نشر</th></tr>";
 s.forEach(x=>{const v=x.story_versions[0]||{},tr=document.createElement("tr");tr.innerHTML=`<td><span class="badge">${x.series||""}</span> ${x.emoji||""} ${x.audience==="girls"?"👧":x.audience==="boys"?"👦":""} ${(v.title||"").replace(/</g,"&lt;")}${v.audio_path?"":" 🔇"}</td><td>${m[x.id]||0}</td><td></td><td></td>`;
  const ag=document.createElement("select");ag.innerHTML='<option value="">—</option><option value="toddler">🍼١-٣</option><option value="young">👶٣-٥</option><option value="mid">🧒٦-٨</option><option value="big">🧑٩-١٢</option><option value="teen">١٣+</option>';ag.value=x.age||"";
  ag.onchange=async()=>{await fetch(C.SUPABASE_URL+"/rest/v1/stories?id=eq."+x.id,{method:"PATCH",headers:H({"Content-Type":"application/json"}),body:JSON.stringify({age:ag.value||null})})};
  tr.children[2].append(ag);
  const b=document.createElement("button");b.textContent=x.published?"✅":"⏸";b.onclick=async()=>{await fetch(C.SUPABASE_URL+"/rest/v1/stories?id=eq."+x.id,{method:"PATCH",headers:H({"Content-Type":"application/json"}),body:JSON.stringify({published:!x.published})});list()};tr.lastChild.append(b);$("tb").append(tr)})}
async function up(bucket,f){const n=Date.now()+"-"+f.name.replace(/[^\w.\-]/g,"_");const r=await fetch(`${C.SUPABASE_URL}/storage/v1/object/${bucket}/${n}`,{method:"POST",headers:H({"Content-Type":f.type,"x-upsert":"true"}),body:f});if(!r.ok)throw new Error(await r.text());return bucket+"/"+n}
let mr=null,recChunks=[],recBlob=null,recTimer=null,recStart=0;
const recExt=t=>t.includes("mp4")?".m4a":t.includes("ogg")?".ogg":".webm";
function recClear(){recBlob=null;$("recbox").hidden=true;$("recplay").removeAttribute("src");$("rec").textContent="🎙️ سجّل بصوتك";$("recmsg").textContent=""}
$("recdel").onclick=recClear;
$("rec").onclick=async()=>{
 if(mr&&mr.state==="recording"){mr.stop();return}
 if(!navigator.mediaDevices||!window.MediaRecorder){$("recmsg").textContent="المتصفح ده مش بيدعم التسجيل";return}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true});
 const mt=["audio/webm;codecs=opus","audio/mp4","audio/ogg;codecs=opus"].find(x=>MediaRecorder.isTypeSupported(x))||"";
 mr=new MediaRecorder(st,mt?{mimeType:mt}:{});
 recChunks=[];mr.ondataavailable=e=>{if(e.data.size)recChunks.push(e.data)};
 mr.onstop=()=>{st.getTracks().forEach(x=>x.stop());clearInterval(recTimer);
  recBlob=new Blob(recChunks,{type:mr.mimeType||"audio/webm"});
  $("recplay").src=URL.createObjectURL(recBlob);$("recbox").hidden=false;
  $("rec").textContent="🎙️ سجّل تاني";$("recmsg").textContent="اسمع التسجيل - لو عاجبك كمّل نشر وهو اللي هيتنشر"};
 mr.start();$("rec").textContent="⏹ وقّف";$("recbox").hidden=true;recStart=Date.now();
 recTimer=setInterval(()=>{$("recmsg").textContent="🔴 بيسجّل "+Math.floor((Date.now()-recStart)/1000)+" ث"},1000)}catch(e){$("recmsg").textContent="مش قادر أوصل للمايك: "+e.message}};
$("add").onclick=async()=>{try{$("amsg").textContent="...";let a=$("na").files[0];if(recBlob)a=new File([recBlob],"recording"+recExt(recBlob.type),{type:recBlob.type});const cv=$("nc").files[0];
 if(!a&&!confirm("مفيش ملف صوت مختار - الحكاية هتنشر للقراءة بس من غير صوت. متأكد؟")){$("amsg").textContent="";return}
 const ap=a?await up("audio",a):null,cp=cv?await up("covers",cv):null;
 const sr=await fetch(C.SUPABASE_URL+"/rest/v1/stories",{method:"POST",headers:H({"Content-Type":"application/json",Prefer:"return=representation"}),body:JSON.stringify({slot:$("ns").value,series:$("ncat").value,topic:$("ntopic").value||null,age:$("nage").value||null,emoji:$("ne").value,voice:$("nv").value,cover_path:cp,published:true,audience:(document.querySelector("input[name=aud]:checked")||{}).value||null})});const s=await sr.json();
 if(!sr.ok||!Array.isArray(s)||!s[0])throw new Error("حفظ الحكاية فشل: "+JSON.stringify(s));
 const vr=await fetch(C.SUPABASE_URL+"/rest/v1/story_versions",{method:"POST",headers:H({"Content-Type":"application/json"}),body:JSON.stringify({story_id:s[0].id,lang:$("nl").value,title:$("nt").value,body:$("nb").value,audio_path:ap})});
 if(!vr.ok)throw new Error("حفظ النص فشل: "+await vr.text());
 recClear();$("amsg").textContent="تمت الإضافة";list()}catch(e){$("amsg").textContent="خطأ: "+e.message}};
if(TOK&&C.SUPABASE_URL)show().catch(()=>{});
