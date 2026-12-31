/* ---------- Due date extensions ----------
   "Change date" in the task window (and dragging later on the Calendar). A later date needs a reason; when approval
   is on (Settings → Due dates) people who aren't a boss of the task ask, and a boss approves or rejects (also on
   Telegram). Server: POST /api/pc/due (pb_hooks/lib/due.js). History: tasks.due_log. */
Object.assign(T.en,{duChange:"📅 Change date",duT:"Change the due date",duNew:"New due date",duReason:"Reason",duPick:"Pick…",duNote:"Short note",duNotePh:"What happened?",
  duSave:"Save new date",duAsk:"Send for approval",duAsked:"Sent. A boss will approve it.",duSaved:"Due date changed",duNow:"Due now: {a}",
  duWarn:"⚠️ {a} days later than now. This will be extension {b}. The first date was {c}.",duEarlier:"Earlier date: no reason needed.",
  duNeed:"Choose a reason and write a short note.",duNeedDate:"Pick a different date.",duPastD:"The new date can't be in the past.",
  duWait:"⏳ {a} asks to move the date to {b} (+{c} days)",duWaitMe:"⏳ You asked to move the date to {b} (+{c} days). Waiting for a boss.",
  duOk:"✅ Approve",duNo:"❌ Reject",duCancel:"Cancel request",duCancelled:"Request cancelled",duDidOk:"Approved",duDidNo:"Rejected",
  duH:"📅 Date changes ({a})",duBy:"by {a}",duOkBy:"approved by {a}",duNoBy:"rejected by {a}",duExt:"Extended {a}×",duExtDays:"Extended {a}× (+{b} days)",duAskChip:"⏳ New date asked",
  dr_client:"Client delay",dr_files:"Waiting for files",dr_shoot:"Shoot moved",dr_work:"More work than planned",dr_other:"Other",dr_rev:"Client revision round",dr_rework:"Rework (our mistake)",
  duTab:"Date changes",duRepH:"Due dates moved later in the month. Rejected requests are not counted.",duNoData:"No due date was moved later in this month.",
  duPer:"Per person",duPerC:"Per client",duPerR:"Per reason",duTimes:"Times",duDays:"Days added",duList:"Every change",duColDate:"Date",duColTask:"Task",duColMove:"Old → new",
  duSetT:"Due dates",duSetL:"Due date extensions need approval",duSetH:"On: staff ask, and an admin, manager, assistant manager or their supervisor approves. Off: staff change the date themselves and bosses are notified. A reason is always required.",
  tDueReq:"📅 {a} asks to move the due date of {b} to {c}",tDueChg:"📅 {a} moved the due date of {b} to {c}",tDueOk:"✅ {a} approved the new date of {b}: {c}",tDueNo:"❌ {a} did not approve a new date for {b}"});
Object.assign(T.km,{duChange:"📅 ប្តូរថ្ងៃ",duT:"ប្តូរថ្ងៃកំណត់",duNew:"ថ្ងៃកំណត់ថ្មី",duReason:"មូលហេតុ",duPick:"ជ្រើសរើស…",duNote:"កំណត់ចំណាំខ្លី",duNotePh:"មានរឿងអ្វី?",
  duSave:"រក្សាទុកថ្ងៃថ្មី",duAsk:"ផ្ញើសុំអនុម័ត",duAsked:"បានផ្ញើ។ ប្រធាននឹងអនុម័ត។",duSaved:"បានប្តូរថ្ងៃកំណត់",duNow:"ថ្ងៃកំណត់បច្ចុប្បន្ន៖ {a}",
  duWarn:"⚠️ យឺតជាងបច្ចុប្បន្ន {a} ថ្ងៃ។ នេះជាការពន្យារលើកទី {b}។ ថ្ងៃកំណត់ដំបូងគឺ {c}។",duEarlier:"ថ្ងៃមុនជាង៖ មិនចាំបាច់មានមូលហេតុ។",
  duNeed:"សូមជ្រើសមូលហេតុ ហើយសរសេរកំណត់ចំណាំខ្លី។",duNeedDate:"សូមជ្រើសថ្ងៃផ្សេង។",duPastD:"ថ្ងៃថ្មីមិនអាចជាថ្ងៃកន្លងមកទេ។",
  duWait:"⏳ {a} សុំប្តូរថ្ងៃទៅ {b} (+{c} ថ្ងៃ)",duWaitMe:"⏳ អ្នកបានសុំប្តូរថ្ងៃទៅ {b} (+{c} ថ្ងៃ)។ កំពុងរង់ចាំប្រធាន។",
  duOk:"✅ អនុម័ត",duNo:"❌ បដិសេធ",duCancel:"បោះបង់សំណើ",duCancelled:"បានបោះបង់សំណើ",duDidOk:"បានអនុម័ត",duDidNo:"បានបដិសេធ",
  duH:"📅 ការប្តូរថ្ងៃ ({a})",duBy:"ដោយ {a}",duOkBy:"អនុម័តដោយ {a}",duNoBy:"បដិសេធដោយ {a}",duExt:"ពន្យារ {a} ដង",duExtDays:"ពន្យារ {a} ដង (+{b} ថ្ងៃ)",duAskChip:"⏳ សុំថ្ងៃថ្មី",
  dr_client:"អតិថិជនយឺត",dr_files:"រង់ចាំឯកសារ",dr_shoot:"ប្តូរថ្ងៃថត",dr_work:"ការងារច្រើនជាងគ្រោង",dr_other:"ផ្សេងៗ",dr_rev:"អតិថិជនស្នើកែ",dr_rework:"ធ្វើឡើងវិញ (កំហុសរបស់យើង)",
  duTab:"ការប្តូរថ្ងៃ",duRepH:"ថ្ងៃកំណត់ដែលបានពន្យារក្នុងខែ។ សំណើដែលត្រូវបានបដិសេធមិនរាប់ទេ។",duNoData:"គ្មានការពន្យារថ្ងៃកំណត់ក្នុងខែនេះទេ។",
  duPer:"តាមបុគ្គល",duPerC:"តាមអតិថិជន",duPerR:"តាមមូលហេតុ",duTimes:"ចំនួនដង",duDays:"ចំនួនថ្ងៃបន្ថែម",duList:"ការផ្លាស់ប្តូរទាំងអស់",duColDate:"កាលបរិច្ឆេទ",duColTask:"ភារកិច្ច",duColMove:"ចាស់ → ថ្មី",
  duSetT:"ថ្ងៃកំណត់",duSetL:"ការពន្យារថ្ងៃកំណត់ត្រូវមានការអនុម័ត",duSetH:"បើក៖ បុគ្គលិកស្នើ ហើយអ្នកគ្រប់គ្រង ឬអ្នកត្រួតពិនិត្យរបស់គាត់អនុម័ត។ បិទ៖ បុគ្គលិកប្តូរថ្ងៃដោយខ្លួនឯង ហើយប្រធានទទួលការជូនដំណឹង។ ត្រូវមានមូលហេតុជានិច្ច។",
  tDueReq:"📅 {a} សុំប្តូរថ្ងៃកំណត់នៃ {b} ទៅ {c}",tDueChg:"📅 {a} បានប្តូរថ្ងៃកំណត់នៃ {b} ទៅ {c}",tDueOk:"✅ {a} បានអនុម័តថ្ងៃថ្មីនៃ {b}៖ {c}",tDueNo:"❌ {a} មិនបានអនុម័តថ្ងៃថ្មីសម្រាប់ {b} ទេ"});

const DU_REASONS=["client","files","shoot","work","other"];
let duApproval=true;
{const _la=loadAll;loadAll=async function(){const s=pb.send("/api/pc/due/settings",{method:"GET"}).then(x=>{duApproval=!!x.approval}).catch(()=>{});const r=await _la.apply(this,arguments);await s;return r}}
const duBoss=k=>isTaskMgr(me())||supervises(S.me,k.to);
const duMay=k=>!!k&&k.status!=="done"&&(duBoss(k)||isOn(k,S.me)||k.by===S.me);
const duDiff=(a,b)=>Math.round((new Date(b+"T00:00")-new Date(a+"T00:00"))/864e5);
const duName=id=>esc((U(id)||{name:"?"}).name);
/* the times a date was really moved later */
const duExts=k=>(k.dueLog||[]).filter(x=>!x.no&&x.to>x.from);
function duLabel(k){const e=duExts(k);if(!e.length)return "";const days=duDiff(k.dueLog[0].from,k.due);return days>0?fill(t("duExtDays"),e.length,days):fill(t("duExt"),e.length)}

/* ---------- the change window ---------- */
function dueOpen(k,day){S.dlg={type:"duedate",id:k.id,back:!!(S.dlg&&S.dlg.type==="task"),d:{due:day||"",reason:"",note:""}};render()}
const duAsks=(k,d)=>d.due>k.due&&!duBoss(k)&&duApproval;
function duHint(k,d){if(!d.due||d.due===k.due)return "";
  if(d.due<k.due)return `<p class="cap muted">${t("duEarlier")}</p>`;
  const first=(k.dueLog||[]).length?k.dueLog[0].from:k.due;
  return `<p class="err" role="status">${fill(t("duWarn"),duDiff(k.due,d.due),duExts(k).length+1,fmt(first))}</p>`}
function dDue(){
  const k=tasks.find(x=>x.id===S.dlg.id);if(!k)return `<button class="btn" data-act="close">${t("close")}</button>`;
  const d=S.dlg.d;
  return `<h2>${t("duT")}</h2><p><b>${esc(k.title)}</b><br><span class="cap muted">${fill(t("duNow"),fmt(k.due))}</span></p>
   <form data-form="duedate" class="stack" novalidate>
   <label class="f">${t("duNew")}<input type="date" id="du-date" min="${TODAY}" value="${esc(d.due)}"></label>
   <div id="du-hint">${duHint(k,d)}</div>
   <label class="f">${t("duReason")}<select id="du-reason"><option value="">${t("duPick")}</option>${DU_REASONS.map(r=>`<option value="${r}" ${d.reason===r?"selected":""}>${t("dr_"+r)}</option>`).join("")}</select></label>
   <label class="f">${t("duNote")}<input type="text" id="du-note" maxlength="500" autocomplete="off" placeholder="${esc(t("duNotePh"))}" value="${esc(d.note)}"></label>
   <p class="err" id="du-err" role="alert" hidden></p>
   <div class="acts"><button type="button" class="btn" data-act="du-back">${t("cancel")}</button><button class="btn primary" id="du-go">${duAsks(k,d)?t("duAsk"):t("duSave")}</button></div></form>`;
}
BLOCKING.push("duedate");
function duSync(){if(!S.dlg||S.dlg.type!=="duedate")return;const k=tasks.find(x=>x.id===S.dlg.id),d=S.dlg.d,v=id=>(document.getElementById(id)||{}).value||"";
  d.due=v("du-date");d.reason=v("du-reason");d.note=v("du-note");if(!k)return;
  const h=document.getElementById("du-hint"),g=document.getElementById("du-go");if(h)h.innerHTML=duHint(k,d);if(g)g.textContent=duAsks(k,d)?t("duAsk"):t("duSave")}
["input","change"].forEach(ev=>document.addEventListener(ev,e=>{if(e.target.id&&/^du-/.test(e.target.id))duSync()}));
const duBack=()=>S.dlg&&S.dlg.back?{type:"task",id:S.dlg.id}:null;
async function duSend(body,ok){await pb.send("/api/pc/due",{method:"POST",body});await refresh(true);toast(ok)}
document.addEventListener("submit",async e=>{if(!e.target.dataset||e.target.dataset.form!=="duedate")return;e.preventDefault();e.stopImmediatePropagation();
  duSync();const k=tasks.find(x=>x.id===S.dlg.id),d=S.dlg.d,er=m=>{const el=document.getElementById("du-err");el.textContent=m;el.hidden=false};
  if(!d.due||d.due===k.due)return er(t("duNeedDate"));
  if(d.due>k.due&&d.due<TODAY)return er(t("duPastD"));
  if(d.due>k.due&&(!d.reason||!d.note.trim()))return er(t("duNeed"));
  const btn=document.getElementById("du-go");btn.disabled=true;const asks=duAsks(k,d),back=duBack();
  try{await pb.send("/api/pc/due",{method:"POST",body:{action:"set",task:k.id,due:d.due,reason:d.reason,note:d.note.trim()}});S.dlg=back;dlgDirty=false;await refresh(true);toast(t(asks?"duAsked":"duSaved"))}
  catch(x){btn.disabled=false;er((x&&x.response&&x.response.message)||t("error"))}},true);
document.addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["du-open","du-back","du-ok","du-no","du-cancel","du-mon","du-set-open"].includes(a))return;e.preventDefault();e.stopImmediatePropagation();
  if(a==="du-back"){S.dlg=duBack();dlgDirty=false;render();return}
  if(a==="du-mon"){S.duMon=b.dataset.v;render();return}
  const k=tasks.find(x=>x.id===b.dataset.id);if(!k)return;
  if(a==="du-open"){dueOpen(k);document.getElementById("du-date")?.focus();return}
  b.disabled=true;
  try{await duSend({action:a==="du-ok"?"approve":a==="du-no"?"reject":"cancel",task:k.id,req:b.dataset.req||""},t(a==="du-ok"?"duDidOk":a==="du-no"?"duDidNo":"duCancelled"))}
  catch(x){b.disabled=false;fail(x);refresh(true)}},true);

/* ---------- task window: the button, a waiting request, the history ---------- */
function duBox(k){
  const r=k.status!=="done"?k.dueReq:null,log=k.dueLog||[],may=duMay(k);
  if(!may&&!log.length&&!r)return "";
  const mine=r&&r.by===S.me,label=duLabel(k);
  const wait=r?`<p><b>${mine?fill(t("duWaitMe"),"",fmt(r.to),duDiff(k.due,r.to)):fill(t("duWait"),duName(r.by),fmt(r.to),duDiff(k.due,r.to))}</b><br><span class="cap muted">${t("dr_"+r.reason)} · ${esc(r.note)}</span></p>
    <div class="row-acts">${duBoss(k)?`<button type="button" class="btn small primary" data-act="du-ok" data-id="${k.id}" data-req="${esc(r.id)}">${t("duOk")}</button><button type="button" class="btn small" data-act="du-no" data-id="${k.id}" data-req="${esc(r.id)}">${t("duNo")}</button>`:""}${mine?`<button type="button" class="btn small" data-act="du-cancel" data-id="${k.id}">${t("duCancel")}</button>`:""}</div>`:"";
  const hist=log.length?`<details><summary class="cap">${fill(t("duH"),log.length)}${label?" · "+label:""}</summary><ul class="cap">${log.slice().reverse().map(x=>`<li><b>${x.no?`<s>${fmt(x.from)} → ${fmt(x.to)}</s>`:`${fmt(x.from)} → ${fmt(x.to)}`}</b> · ${fill(t("duBy"),duName(x.by))}${x.ok&&x.ok!==x.by?" · "+fill(t(x.no?"duNoBy":"duOkBy"),duName(x.ok)):""} · ${esc(fmt(String(x.at).slice(0,10)))}${x.reason?`<br>${t("dr_"+x.reason)}${x.note?" · "+esc(x.note):""}`:x.note?`<br>${esc(x.note)}`:""}</li>`).join("")}</ul></details>`:"";
  const btn=may&&(!r||mine||duBoss(k))?`<button type="button" class="btn small" data-act="du-open" data-id="${k.id}" style="align-self:flex-start">${t("duChange")}</button>`:"";
  return `<div class="apbox">${wait}${btn}${hist}</div>`;
}
{const _sb=stageBlock;stageBlock=function(k){return duBox(k)+_sb.apply(this,arguments)}}
function duTags(k){const l=duLabel(k);return (l?`<span class="chip todo">${l}</span>`:"")+(k.dueReq&&k.status!=="done"?`<span class="chip doing">${t("duAskChip")}</span>`:"")}
{const _tc=taskCard;taskCard=function(k,w){const h=_tc(k,w),c=duTags(k);return c?h.replace('<span class="meta">','<span class="meta">'+c):h}}
{const _kc=kCard;kCard=function(k,a,b){const h=_kc(k,a,b),c=duTags(k);return c?h.replace("</h3>","</h3>"+c).replace(/(<button class="open"[^>]*><b>[\s\S]*?<\/b>)/,"$1 "+c):h}}

/* ---------- Timesheet → Date changes (admin, manager) ---------- */
function duRows(month){const out=[];tasks.forEach(k=>duExts(k).forEach(x=>{if(String(x.at).slice(0,7)===month)out.push({k,x,n:duDiff(x.from,x.to)})}));return out.sort((a,b)=>String(b.x.at).localeCompare(String(a.x.at)))}
function duSum(rows,key,name,head){const m=new Map();rows.forEach(r=>{const id=key(r),v=m.get(id)||{c:0,d:0};v.c++;v.d+=r.n;m.set(id,v)});
  return `<h2 class="lab">${t(head)}</h2><div class="ctable-wrap"><table class="ctable"><thead><tr><th scope="col">${t(head)}</th><th scope="col" class="num">${t("duTimes")}</th><th scope="col" class="num">${t("duDays")}</th></tr></thead><tbody>${[...m].sort((a,b)=>b[1].c-a[1].c).map(([id,v])=>`<tr><th scope="row">${name(id)}</th><td class="num">${v.c}</td><td class="num">${v.d}</td></tr>`).join("")}</tbody></table></div>`}
function vDueReport(){
  const d=new Date(TODAY+"T00:00:00"),mon=n=>iso(new Date(d.getFullYear(),d.getMonth()-n,1)).slice(0,7),cur=S.duMon||mon(0);
  const tabs=[0,1,2].map(n=>`<button data-act="du-mon" data-v="${mon(n)}" aria-pressed="${cur===mon(n)}">${new Date(mon(n)+"-01T00:00").toLocaleDateString(S.lang==="km"?"km-KH":"en-GB",{month:"long",year:"numeric"})}</button>`).join("");
  const rows=duRows(cur);
  return `<p class="muted">${t("duRepH")}</p><div class="tabs" role="group">${tabs}</div>${rows.length?`
   ${duSum(rows,r=>r.x.who||r.k.to,duName,"duPer")}${duSum(rows,r=>r.k.client||"",id=>esc(id?C(id):"—"),"duPerC")}${duSum(rows,r=>r.x.reason,id=>t("dr_"+id),"duPerR")}
   <h2 class="lab">${t("duList")}</h2><div class="ctable-wrap"><table class="ctable"><thead><tr><th scope="col">${t("duColDate")}</th><th scope="col">${t("duColTask")}</th><th scope="col">${t("duColMove")}</th><th scope="col">${t("duReason")}</th></tr></thead><tbody>${rows.map(({k,x,n})=>`<tr><td>${esc(fmt(String(x.at).slice(0,10)))}</td><th scope="row"><button class="linkbtn" data-act="open" data-id="${k.id}">${esc(k.title)}</button><br><span class="cap muted">${duName(x.who||k.to)}${k.client?" · "+esc(C(k.client)):""}</span></th><td>${fmt(x.from)} → ${fmt(x.to)} <span class="cap muted">+${n}</span></td><td>${t("dr_"+x.reason)}${x.note?`<br><span class="cap muted">${esc(x.note)}</span>`:""}</td></tr>`).join("")}</tbody></table></div>`:`<p class="empty">${t("duNoData")}</p>`}`;
}
{const _vt=vTime;vTime=function(){const h=_vt.apply(this,arguments);if(!isMgr(me()))return h;
  const m=h.match(/<div class="tabs" role="group">[\s\S]*?<\/div>/);if(!m)return h;
  const tabs=m[0].replace(/<\/div>$/,`<button data-act="ts-tab" data-v="due" aria-pressed="${S.tsTab==="due"}">${t("duTab")}</button></div>`),at=h.indexOf(m[0]);
  return h.slice(0,at)+tabs+(S.tsTab==="due"?vDueReport():h.slice(at+m[0].length))}}

/* ---------- Settings → Due dates (admin) ---------- */
{const _vs=vSettings;vSettings=function(){const h=_vs.apply(this,arguments);
  const m=h.match(/<div class="tabs">[\s\S]*?<\/div>/);if(!m)return h;
  const tabs=m[0].replace(/<\/div>$/,`<button data-act="set-tab" data-v="due" aria-pressed="${S.setTab==="due"}">${t("duSetT")}</button></div>`),at=h.indexOf(m[0]);
  if(S.setTab!=="due")return h.slice(0,at)+tabs+h.slice(at+m[0].length);
  return h.slice(0,at)+tabs+`<section class="card stack"><label class="c"><input type="checkbox" id="du-appr" ${duApproval?"checked":""}>${t("duSetL")}</label><p class="cap muted">${t("duSetH")}</p></section>`}}
document.addEventListener("change",async e=>{if(e.target.id!=="du-appr")return;e.stopImmediatePropagation();const on=e.target.checked;
  try{await pb.send("/api/pc/due/settings",{method:"POST",body:{approval:on}});duApproval=on;dlgDirty=false;render();toast(t("revSaved"))}catch(x){fail(x);render()}},true);

/* ---------- notifications ---------- */
{const _nt=nText;nText=function(n){const k={duereq:"tDueReq",duechanged:"tDueChg",dueset:"tDueChg",dueok:"tDueOk",dueno:"tDueNo"}[n.kind];if(!k)return _nt(n);
  const p=n.p||{},tk=p.task&&tasks.find(x=>x.id===p.task);
  return fill(t(k),p.by?duName(p.by):"","<b>"+esc(tk?tk.title:"")+"</b>",p.to?fmt(p.to):"")}}
NF_GROUPS.ok.push("duereq","dueok","dueno");
