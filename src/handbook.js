/* ---------- Company handbook: chapters, "I have read and agree", who has read ----------
   Everyone reads; admin / manager / assistant edit. The handbook's version is the newest major_at of its chapters;
   saving with "ask everyone to read again" sets a new major_at and notifies everyone (POST /api/pc/handbook/notify). */
Object.assign(T.en,{n_handbook:"Handbook",hbT:"Company handbook",hbSearch:"Search the handbook…",hbAdd:"+ Chapter",hbReads:"Who has read",hbEdit:"Edit",
  hbUnread:"📘 Please read the handbook and confirm at the bottom of the page.",hbUnreadUpd:"📘 The handbook was updated. Please read it again and confirm at the bottom.",
  hbAgree:"I have read and agree",hbAgreed:"✓ You confirmed on {a}",hbAgreeH:"By confirming you agree to follow these rules.",hbNone:"No chapters yet.",
  hbNoMatch:"No chapter matches.",hbTitle:"Chapter title",hbAskAll:"Ask everyone to read again (sends a notification)",hbAskAllH:"Tick this for rule changes. Leave it for small fixes like typos.",
  hbNew:"New chapter",hbEditT:"Edit chapter",hbDelete:"Delete chapter",hbSaved:"Chapter saved",hbDeleted:"Chapter deleted",hbNeedTitle:"Write a chapter title.",
  hbReadN:"{a} of {b} have confirmed this version",hbNotYet:"Not yet",hbUpdated:"Updated {a}",hbContents:"Contents",hbThanks:"Thank you! Confirmed.",
  hbMyday:"Read the company handbook",hbSave:"Save chapter",hbBody:"Content",tHbook:"📘 {a} updated the handbook ({b}). Please read and confirm."});
Object.assign(T.km,{n_handbook:"សៀវភៅណែនាំ",hbT:"សៀវភៅណែនាំក្រុមហ៊ុន",hbSearch:"ស្វែងរកក្នុងសៀវភៅណែនាំ…",hbAdd:"+ ជំពូក",hbReads:"អ្នកបានអាន",hbEdit:"កែ",
  hbUnread:"📘 សូមអានសៀវភៅណែនាំ ហើយបញ្ជាក់នៅខាងក្រោមទំព័រ។",hbUnreadUpd:"📘 សៀវភៅណែនាំត្រូវបានកែ។ សូមអានម្តងទៀត ហើយបញ្ជាក់នៅខាងក្រោម។",
  hbAgree:"ខ្ញុំបានអាន ហើយយល់ព្រម",hbAgreed:"✓ អ្នកបានបញ្ជាក់នៅ {a}",hbAgreeH:"ការបញ្ជាក់មានន័យថាអ្នកយល់ព្រមអនុវត្តតាមច្បាប់ទាំងនេះ។",hbNone:"មិនទាន់មានជំពូកទេ។",
  hbNoMatch:"គ្មានជំពូកត្រូវនឹងការស្វែងរកទេ។",hbTitle:"ចំណងជើងជំពូក",hbAskAll:"ឱ្យគ្រប់គ្នាអានម្តងទៀត (ផ្ញើការជូនដំណឹង)",hbAskAllH:"ធីកនេះពេលប្តូរច្បាប់។ មិនបាច់ធីកសម្រាប់កែអក្ខរាវិរុទ្ធ។",
  hbNew:"ជំពូកថ្មី",hbEditT:"កែជំពូក",hbDelete:"លុបជំពូក",hbSaved:"បានរក្សាទុកជំពូក",hbDeleted:"បានលុបជំពូក",hbNeedTitle:"សូមសរសេរចំណងជើងជំពូក។",
  hbReadN:"{a} ក្នុង {b} នាក់បានបញ្ជាក់កំណែនេះ",hbNotYet:"មិនទាន់",hbUpdated:"កែនៅ {a}",hbContents:"មាតិកា",hbThanks:"អរគុណ! បានបញ្ជាក់។",
  hbMyday:"អានសៀវភៅណែនាំក្រុមហ៊ុន",hbSave:"រក្សាទុកជំពូក",hbBody:"ខ្លឹមសារ",tHbook:"📘 {a} បានកែសៀវភៅណែនាំ ({b})។ សូមអាន ហើយបញ្ជាក់។"});
NI.handbook='<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M9 7h7M9 11h5"/>';
for(const r of Object.keys(NAV)){if(!NAV[r].includes("handbook"))NAV[r].push("handbook")}
if(typeof NAV_GROUPS!=="undefined"){const g=NAV_GROUPS.find(x=>x[0]==="util");if(g&&!g[1].includes("handbook"))g[1].push("handbook")}

let hbData=null,hbLoading=false;
const hbMgr=()=>["admin","manager","assistant"].includes(me().role);
const hbVer=()=>hbData?hbData.ch.reduce((a,c)=>c.major_at>a?c.major_at:a,""):"";
const hbMine=()=>hbData?hbData.acks.filter(a=>a.user===S.me).sort((a,b)=>b.ver.localeCompare(a.ver))[0]||null:null;
/* read = an ack for the current version (or a newer one); nothing to read when there are no chapters */
const hbRead=()=>{if(!hbData)return true;const v=hbVer();if(!v)return true;const m=hbMine();return !!m&&m.ver>=v};
async function hbLoad(){if(hbLoading)return;hbLoading=true;
  try{const [ch,acks]=await Promise.all([pb.collection("handbook").getFullList({sort:"sort,created"}),
      pb.collection("handbook_ack").getFullList({sort:"-created",batch:1000})]);
    hbData={ch:ch.map(r=>({id:r.id,title:r.title,body:r.body||"",sort:r.sort||0,major_at:r.major_at||"",updated:r.updated||""})),acks:acks.map(r=>({user:r.user,ver:r.ver,at:r.created}))}}
  catch(e){hbData=hbData||{ch:[],acks:[]}}
  hbLoading=false;render()}
/* load once after login so the menu badge and My day know whether the handbook is read */
{const _r=render;render=function(){_r.apply(this,arguments);if(S.me&&!S.doc&&!hbData&&!hbLoading)hbLoad()}}
{const _nb=navBadge;navBadge=function(v){return v==="handbook"?(hbRead()?0:1):_nb(v)}}
const hbDate=s=>s?fmtAt(locStamp(s)):"";

function vHandbook(){if(!hbData){hbLoad();return `<div class="head"><h1>${t("hbT")}</h1></div><div class="stack">${skel("40%",22)}${skel("100%",14)}${skel("90%",14)}${skel("70%",14)}</div>`}
  const m=hbMgr(),q=(S.hbQ||"").trim().toLowerCase(),read=hbRead(),mine=hbMine();
  const txt=c=>(c.title+" "+c.body.replace(/<[^>]+>/g," ")).toLowerCase();
  const list=q?hbData.ch.filter(c=>txt(c).includes(q)):hbData.ch;
  const sec=(c,i)=>`<section class="hbsec" id="hb-${c.id}"><div class="hbsech"><h2>${esc(c.title)}</h2>${m?`<span class="row-acts"><button class="btn small" data-act="hb-edit" data-id="${c.id}">${t("hbEdit")}</button>${q?"":`<button class="btn small" data-act="hb-mv" data-id="${c.id}" data-d="-1" ${i===0?"disabled":""} aria-label="↑">↑</button><button class="btn small" data-act="hb-mv" data-id="${c.id}" data-d="1" ${i===list.length-1?"disabled":""} aria-label="↓">↓</button>`}</span>`:""}</div>
    <div class="rt-view">${cleanHTML(c.body)}</div>${c.updated?`<p class="cap muted">${fill(t("hbUpdated"),hbDate(c.updated))}</p>`:""}</section>`;
  const banner=read?"":`<div class="hbbanner">${mine?t("hbUnreadUpd"):t("hbUnread")}</div>`;
  const ack=!hbData.ch.length?"":read&&mine?`<div class="hback ok">${fill(t("hbAgreed"),hbDate(mine.at))}</div>`
    :`<div class="hback"><button class="btn primary" data-act="hb-agree">${t("hbAgree")}</button><span class="cap muted">${t("hbAgreeH")}</span></div>`;
  return `<div class="head"><h1>${t("hbT")}</h1>${m?`<button class="btn" data-act="hb-reads">${t("hbReads")}</button><button class="btn primary" data-act="hb-edit" data-id="">${t("hbAdd")}</button>`:""}</div>
   ${banner}
   <div class="hbwrap"><aside class="hbtoc"><input type="text" id="hb-q" value="${esc(S.hbQ||"")}" placeholder="${t("hbSearch")}" autocomplete="off" aria-label="${t("hbSearch")}">
     <span class="lab muted">${t("hbContents")}</span>${list.map(c=>`<a href="#hb-${c.id}" data-act="hb-go" data-id="${c.id}">${esc(c.title)}</a>`).join("")}</aside>
    <div class="hbbody">${list.length?list.map(sec).join(""):`<p class="muted">${hbData.ch.length?t("hbNoMatch"):t("hbNone")}</p>`}${q?"":ack}</div></div>`}

function dHbEdit(){const d=S.dlg,c=d.id?hbData.ch.find(x=>x.id===d.id):null;if(d.body==null)d.body=c?c.body:"";
  return `<h2>${t(c?"hbEditT":"hbNew")}</h2><p class="err" id="hb-err" role="alert" hidden></p>
   <label class="f">${t("hbTitle")}<input type="text" id="hb-title" value="${esc(d.title!=null?d.title:c?c.title:"")}" maxlength="120" autocomplete="off"></label>
   <div class="stack" style="gap:6px"><span class="lab">${t("hbBody")}</span>${rtEditor("hb-body",d.body)}</div>
   <label class="c"><input type="checkbox" id="hb-all" ${d.all||!c?"checked":""}> ${t("hbAskAll")}</label><p class="cap muted">${t("hbAskAllH")}</p>
   <div class="acts">${c?`<button type="button" class="btn ${S.arm==="hb"?"danger":""}" data-act="hb-del">${S.arm==="hb"?t("confirmDel"):t("hbDelete")}</button><span style="flex:1"></span>`:""}
    <button type="button" class="btn" data-act="close">${t("cancel")}</button><button type="button" class="btn primary" data-act="hb-save">${t("hbSave")}</button></div>`}
function dHbReads(){const v=hbVer(),ppl=users.filter(u=>u.active);
  const at=u=>{const a=hbData.acks.filter(x=>x.user===u.id&&x.ver>=v).sort((a,b)=>b.at.localeCompare(a.at))[0];return a?a.at:""};
  const rows=ppl.map(u=>({u,a:at(u)})).sort((x,y)=>(!!x.a-!!y.a)||x.u.name.localeCompare(y.u.name));
  return `<h2>${t("hbReads")}</h2><p class="muted">${fill(t("hbReadN"),rows.filter(r=>r.a).length,rows.length)}</p>
   <div class="rows">${rows.map(r=>`<div class="hbrow"><span class="av">${avIn(r.u)}</span><b>${esc(r.u.name)}</b><span class="sp"></span>${r.a?`<span class="chip done">✓ ${esc(hbDate(r.a))}</span>`:`<span class="chip overdue">${t("hbNotYet")}</span>`}</div>`).join("")}</div>
   <div class="acts"><button class="btn" data-act="close">${t("close")}</button></div>`}

document.addEventListener("input",e=>{if(e.target.id!=="hb-q")return;S.hbQ=e.target.value;const pos=e.target.selectionStart;render();const i=document.getElementById("hb-q");if(i){i.focus();try{i.setSelectionRange(pos,pos)}catch(x){}}});
document.addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;if(!a.startsWith("hb-"))return;
  e.preventDefault();e.stopImmediatePropagation();
  if(a==="hb-go"){document.getElementById("hb-"+b.dataset.id)?.scrollIntoView({behavior:"smooth",block:"start"});return}
  if(a==="hb-edit"){S.arm=null;S.dlg={type:"hbedit",id:b.dataset.id||""};render();return}
  if(a==="hb-reads"){S.dlg={type:"hbreads"};render();return}
  if(a==="hb-agree"){b.disabled=true;try{await pb.collection("handbook_ack").create({user:S.me,ver:hbVer()});toast(t("hbThanks"));await hbLoad()}catch(x){b.disabled=false;toast(t("error"))}return}
  if(a==="hb-mv"){const l=hbData.ch,i=l.findIndex(c=>c.id===b.dataset.id),j=i+(+b.dataset.d);if(i<0||j<0||j>=l.length)return;
    [l[i],l[j]]=[l[j],l[i]];render();try{await Promise.all(l.map((c,k)=>c.sort===(k+1)*10?null:pb.collection("handbook").update(c.id,{sort:(k+1)*10})));l.forEach((c,k)=>c.sort=(k+1)*10)}catch(x){toast(t("error"));hbLoad()}return}
  if(a==="hb-del"){if(S.arm!=="hb"){S.arm="hb";render();return}S.arm=null;try{await pb.collection("handbook").delete(S.dlg.id);S.dlg=null;toast(t("hbDeleted"));await hbLoad()}catch(x){toast(t("error"))}return}
  if(a==="hb-save"){const title=val("hb-title"),area=document.getElementById("hb-body"),html=cleanHTML(area?area.innerHTML:S.dlg.body||""),all=document.getElementById("hb-all").checked,er=document.getElementById("hb-err");
    if(!title){er.textContent=t("hbNeedTitle");er.hidden=false;return}
    b.disabled=true;const d={title,body:html,by:S.me};if(all)d.major_at=new Date().toISOString();
    try{if(S.dlg.id)await pb.collection("handbook").update(S.dlg.id,d);else{d.sort=((hbData.ch[hbData.ch.length-1]||{}).sort||0)+10;await pb.collection("handbook").create(d)}
      if(all)pb.send("/api/pc/handbook/notify",{method:"POST",body:{title}}).catch(()=>{});
      S.dlg=null;toast(t("hbSaved"));await hbLoad()}catch(x){b.disabled=false;er.textContent=(x&&x.message)||t("error");er.hidden=false}return}},true);

/* My day: a reminder card until the handbook is confirmed */
{const _md=vMyDay;vMyDay=function(){const h=_md();if(hbRead())return h;
  return h.replace('<div class="tiles mdtiles">',`<button class="hbbanner hbmd" data-act="nav" data-v="handbook">📘 ${t("hbMyday")} →</button><div class="tiles mdtiles">`)}}
