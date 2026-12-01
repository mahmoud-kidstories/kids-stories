const C=window.CFG||{};let TOK=sessionStorage.tok||"";const $=id=>document.getElementById(id);
const H=(x={})=>({apikey:C.SUPABASE_ANON_KEY,...(TOK?{Authorization:"Bearer "+TOK}:{}),...x});
if(!C.SUPABASE_URL){$("msg").textContent="Supabase not configured yet (config.js)."}
$("go").onclick=async()=>{const r=await fetch(C.SUPABASE_URL+"/auth/v1/token?grant_type=password",{method:"POST",headers:{apikey:C.SUPABASE_ANON_KEY,"Content-Type":"application/json"},body:JSON.stringify({email:$("em").value,password:$("pw").value})});
 const j=await r.json();if(!j.access_token){$("msg").textContent=j.error_description||j.msg||"فشل الدخول";return}TOK=j.access_token;sessionStorage.tok=TOK;show()};
async function show(){const t=await fetch(C.SUPABASE_URL+"/rest/v1/owners?select=user_id",{headers:H()}).then(r=>r.json());
 if(!Array.isArray(t)||!t.length){$("msg").textContent="مش مالك";return}$("login").hidden=true;$("dash").hidden=false;list()}
async function list(){const [s,c]=await Promise.all([fetch(C.SUPABASE_URL+"/rest/v1/stories?select=id,series,slot,emoji,published,story_versions(lang,title,audio_path)&order=created_at.desc",{headers:H()}).then(r=>r.json()),
 fetch(C.SUPABASE_URL+"/rest/v1/story_play_counts?select=*",{headers:H()}).then(r=>r.json())]);
 const m=Object.fromEntries(c.map(x=>[x.story_id,x.plays]));$("tb").innerHTML="<tr><th>الحدوتة</th><th>تشغيل</th><th>نشر</th></tr>";
 s.forEach(x=>{const v=x.story_versions[0]||{},tr=document.createElement("tr");tr.innerHTML=`<td><span class="badge">${x.series||""}</span> ${x.emoji||""} ${(v.title||"").replace(/</g,"&lt;")}${v.audio_path?"":" 🔇"}</td><td>${m[x.id]||0}</td><td></td>`;
  const b=document.createElement("button");b.textContent=x.published?"✅":"⏸";b.onclick=async()=>{await fetch(C.SUPABASE_URL+"/rest/v1/stories?id=eq."+x.id,{method:"PATCH",headers:H({"Content-Type":"application/json"}),body:JSON.stringify({published:!x.published})});list()};tr.lastChild.append(b);$("tb").append(tr)})}
async function up(bucket,f){const n=Date.now()+"-"+f.name.replace(/[^\w.\-]/g,"_");const r=await fetch(`${C.SUPABASE_URL}/storage/v1/object/${bucket}/${n}`,{method:"POST",headers:H({"Content-Type":f.type,"x-upsert":"true"}),body:f});if(!r.ok)throw new Error(await r.text());return bucket+"/"+n}
$("add").onclick=async()=>{try{$("amsg").textContent="...";const a=$("na").files[0],cv=$("nc").files[0];
 if(!a&&!confirm("مفيش ملف صوت مختار - الحكاية هتنشر للقراءة بس من غير صوت. متأكد؟")){$("amsg").textContent="";return}
 const ap=a?await up("audio",a):null,cp=cv?await up("covers",cv):null;
 const sr=await fetch(C.SUPABASE_URL+"/rest/v1/stories",{method:"POST",headers:H({"Content-Type":"application/json",Prefer:"return=representation"}),body:JSON.stringify({slot:$("ns").value,series:$("ncat").value,topic:$("ntopic").value||null,emoji:$("ne").value,voice:$("nv").value,cover_path:cp,published:true})});const s=await sr.json();
 if(!sr.ok||!Array.isArray(s)||!s[0])throw new Error("حفظ الحكاية فشل: "+JSON.stringify(s));
 const vr=await fetch(C.SUPABASE_URL+"/rest/v1/story_versions",{method:"POST",headers:H({"Content-Type":"application/json"}),body:JSON.stringify({story_id:s[0].id,lang:$("nl").value,title:$("nt").value,body:$("nb").value,audio_path:ap})});
 if(!vr.ok)throw new Error("حفظ النص فشل: "+await vr.text());
 $("amsg").textContent="تمت الإضافة";list()}catch(e){$("amsg").textContent="خطأ: "+e.message}};
if(TOK&&C.SUPABASE_URL)show().catch(()=>{});
