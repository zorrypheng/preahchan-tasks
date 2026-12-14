/* ---------- Revision rounds ----------
   A review stage (statuses.review) has two buttons: "Client approved" (normal Finish) and "Client wants changes".
   Changes = a numbered round: feedback + files, back to an earlier stage and person, new due date, reason client | ours.
   Rounds over the client's limit (clients.rev_limit, default 3) are charged or free (admin / manager decide).
   Server: POST /api/pc/revise and /api/pc/revise/decide (pb_hooks/lib/rev.js). Rework for our own mistake counts hours, not KPI. */
Object.assign(T.en,{reviewStage:"🔁 Review stage (the client can ask for changes here)",revApproved:"Client approved",revWants:"Client wants changes",
  revT:"Client wants changes",revWhat:"What needs to change",revWhatPh:"Write the client's feedback…",revFiles:"Files (screenshots, voice notes, marked-up PDF)",
  revBack:"Back to stage",revWho:"Person",revDue:"New due date",revReason:"Reason",revClient:"Client changed their mind / new request",revOurs:"Our mistake (rework)",
  revOursH:"Rework for our own mistake counts hours but not KPI.",revRoundOf:"This will be revision {a}.",revClientOf:"Client revision {a} · {b} included for this client.",revClientNoLim:"Client revision {a} (no limit for this client).",
  revOver:"⚠️ Over the {a} revisions included for this client.",revOverStaff:"A manager will decide if this round is charged or free.",revCharge:"Charge",revFree:"Free",revPrice:"Price (USD)",
  revDnote:"Note (why free, or what to bill)",revSend:"Send back",revSent:"Sent back for revision {a}",revNoBack:"There is no earlier stage to send it back to.",
  revH:"🔁 Revisions",revHelp:"Each time the client asked for changes.",revBy:"by {a}",revTo:"→ {a} ({b})",revHrs:"{a} on this round",revOpen:"in progress",
  revDone:"done",revR:"Client",revO:"Our mistake",revOverTag:"Over limit",revDecide:"Charge or free?",revCharged:"Charge {a}",revFreeTag:"Free",revBilled:"Billed",revMarkBilled:"Mark billed",revUnbill:"Not billed",
  revDecideT:"Revision {a}: charge or free?",revWhyFree:"Write why this round is free.",revSaved:"Saved",revTag:"Revision round",revOursTip:"Our mistake: hours count, KPI doesn't",
  revLimitT:"Revisions included per task",revLimitDef:"Default (3)",revLimitNo:"Unlimited",revLimitHelp:"Client revisions over this number are charged or free (a manager decides).",
  revSecT:"Revisions",revAvg:"Avg client rounds per task",revTasksOver:"Tasks over the limit",revHours:"Revision hours",revCost:"Revision cost",revToBill:"Extras to bill",revNoneC:"No revision rounds for this client yet.",
  revTab:"Revisions",revRepH:"Client rounds, rework and extras to bill. Hours are from logs made during a revision round.",revPerClient:"Per client",revPerStaff:"Per person",
  revColTasks:"Tasks revised",revColRounds:"Client rounds",revColAvg:"Avg",revColOver:"Over limit",revColH:"Revision h",revColCost:"Cost",revColBill:"To bill",
  revColWorked:"Tasks worked",revColFirst:"First-time approval",revColOurs:"Own-mistake rounds",revNoData:"No revision rounds in this period.",pThisYear:"This year",
  revBillList:"Extras to bill",revBillNone:"Nothing to bill.",revNoPrice:"price?",tRev:"🔁 Revision {a} for {b}: {c}",tRevOver:"⚠️ {b}: revision {a} is over the limit for {c}. Charge or free?",
  revChip:"Revision {a}"});
Object.assign(T.km,{reviewStage:"🔁 ដំណាក់កាលពិនិត្យ (អតិថិជនអាចស្នើកែនៅទីនេះ)",revApproved:"អតិថិជនបានអនុម័ត",revWants:"អតិថិជនចង់កែ",
  revT:"អតិថិជនចង់កែ",revWhat:"អ្វីដែលត្រូវកែ",revWhatPh:"សរសេរមតិរបស់អតិថិជន…",revFiles:"ឯកសារ (រូបថតអេក្រង់ សារជាសំឡេង PDF ដែលបានគូស)",
  revBack:"ត្រឡប់ទៅដំណាក់កាល",revWho:"អ្នកធ្វើ",revDue:"ថ្ងៃកំណត់ថ្មី",revReason:"មូលហេតុ",revClient:"អតិថិជនប្តូរគំនិត / សំណើថ្មី",revOurs:"កំហុសរបស់យើង (ធ្វើឡើងវិញ)",
  revOursH:"ការធ្វើឡើងវិញដោយសារកំហុសរបស់យើង រាប់ម៉ោង ប៉ុន្តែមិនរាប់ KPI។",revRoundOf:"នេះនឹងជាការកែលើកទី {a}។",revClientOf:"ការកែរបស់អតិថិជនលើកទី {a} · រួមបញ្ចូល {b} ដងសម្រាប់អតិថិជននេះ។",revClientNoLim:"ការកែរបស់អតិថិជនលើកទី {a} (គ្មានកំណត់សម្រាប់អតិថិជននេះ)។",
  revOver:"⚠️ លើសពីការកែ {a} ដងដែលរួមបញ្ចូលសម្រាប់អតិថិជននេះ។",revOverStaff:"អ្នកគ្រប់គ្រងនឹងសម្រេចថាលើកនេះគិតថ្លៃ ឬឥតគិតថ្លៃ។",revCharge:"គិតថ្លៃ",revFree:"ឥតគិតថ្លៃ",revPrice:"តម្លៃ (USD)",
  revDnote:"កំណត់ចំណាំ (ហេតុអ្វីឥតគិតថ្លៃ ឬអ្វីត្រូវគិតប្រាក់)",revSend:"បញ្ជូនត្រឡប់",revSent:"បានបញ្ជូនត្រឡប់សម្រាប់ការកែលើកទី {a}",revNoBack:"គ្មានដំណាក់កាលមុនដើម្បីបញ្ជូនត្រឡប់ទេ។",
  revH:"🔁 ការកែ",revHelp:"រាល់ពេលដែលអតិថិជនស្នើឱ្យកែ។",revBy:"ដោយ {a}",revTo:"→ {a} ({b})",revHrs:"{a} លើលើកនេះ",revOpen:"កំពុងធ្វើ",
  revDone:"រួចរាល់",revR:"អតិថិជន",revO:"កំហុសរបស់យើង",revOverTag:"លើសកំណត់",revDecide:"គិតថ្លៃ ឬឥតគិតថ្លៃ?",revCharged:"គិតថ្លៃ {a}",revFreeTag:"ឥតគិតថ្លៃ",revBilled:"បានចេញវិក្កយបត្រ",revMarkBilled:"សម្គាល់ថាបានចេញវិក្កយបត្រ",revUnbill:"មិនទាន់ចេញវិក្កយបត្រ",
  revDecideT:"ការកែលើកទី {a}៖ គិតថ្លៃ ឬឥតគិតថ្លៃ?",revWhyFree:"សូមសរសេរមូលហេតុដែលលើកនេះឥតគិតថ្លៃ។",revSaved:"បានរក្សាទុក",revTag:"លើកនៃការកែ",revOursTip:"កំហុសរបស់យើង៖ រាប់ម៉ោង មិនរាប់ KPI",
  revLimitT:"ចំនួនការកែដែលរួមបញ្ចូលក្នុងមួយភារកិច្ច",revLimitDef:"លំនាំដើម (3)",revLimitNo:"គ្មានកំណត់",revLimitHelp:"ការកែរបស់អតិថិជនលើសចំនួននេះ គិតថ្លៃ ឬឥតគិតថ្លៃ (អ្នកគ្រប់គ្រងសម្រេច)។",
  revSecT:"ការកែ",revAvg:"មធ្យមការកែរបស់អតិថិជនក្នុងមួយភារកិច្ច",revTasksOver:"ភារកិច្ចលើសកំណត់",revHours:"ម៉ោងកែ",revCost:"ថ្លៃកែ",revToBill:"បន្ថែមត្រូវគិតប្រាក់",revNoneC:"មិនទាន់មានការកែសម្រាប់អតិថិជននេះទេ។",
  revTab:"ការកែ",revRepH:"ការកែរបស់អតិថិជន ការធ្វើឡើងវិញ និងបន្ថែមត្រូវគិតប្រាក់។ ម៉ោងគឺពីកំណត់ត្រាក្នុងពេលកែ។",revPerClient:"តាមអតិថិជន",revPerStaff:"តាមបុគ្គល",
  revColTasks:"ភារកិច្ចបានកែ",revColRounds:"ការកែរបស់អតិថិជន",revColAvg:"មធ្យម",revColOver:"លើសកំណត់",revColH:"ម៉ោងកែ",revColCost:"ថ្លៃ",revColBill:"ត្រូវគិតប្រាក់",
  revColWorked:"ភារកិច្ចបានធ្វើ",revColFirst:"អនុម័តលើកដំបូង",revColOurs:"កែដោយកំហុសខ្លួន",revNoData:"គ្មានការកែក្នុងរយៈពេលនេះទេ។",pThisYear:"ឆ្នាំនេះ",
  revBillList:"បន្ថែមត្រូវគិតប្រាក់",revBillNone:"គ្មានអ្វីត្រូវគិតប្រាក់ទេ។",revNoPrice:"តម្លៃ?",tRev:"🔁 ការកែលើកទី {a} សម្រាប់ {b}៖ {c}",tRevOver:"⚠️ {b}៖ ការកែលើកទី {a} លើសកំណត់សម្រាប់ {c}។ គិតថ្លៃ ឬឥតគិតថ្លៃ?",
  revChip:"ការកែលើកទី {a}"});

const revs=[];
const RV_MGR=()=>{const r=(me()||{}).role;return r==="admin"||r==="manager"};
const revLimit=cid=>{const c=cid&&CL(cid),v=c?(+c.revLimit||0):0;return v>=99?0:v>0?v:3};
const revOf=tid=>revs.filter(r=>r.task===tid).sort((a,b)=>a.n-b.n);
const revHrs=(tid,n)=>wlogs.filter(l=>l.task===tid&&l.rev===n).reduce((a,l)=>a+l.hours,0);
async function revLoad(){
  try{const l=await pb.collection("revisions").getList(1,1000,{sort:"-created"});
    revs.length=0;l.items.forEach(r=>revs.push({id:r.id,task:r.task,client:r.client||"",n:r.n||0,cn:r.cn||0,reason:r.reason,note:r.note||"",files:r.files||[],rec:r,
      from:r.from_stage,to:r.to_stage,toUser:r.to_user,by:r.by,due:r.due||"",lim:r.lim||0,over:!!r.over,decision:r.decision||"",price:r.price||0,dnote:r.decide_note||"",
      decidedBy:r.decided_by||"",billed:!!r.billed,closed:r.closed_at||"",at:r.at||""}))}catch(e){}
}
{const _la=loadAll;loadAll=async function(){const r=await _la.apply(this,arguments);await revLoad();return r}}
// a price for a charged round: its own, else the library's "Extra round of revisions" is filled in by the server
const revMoney=r=>r.decision==="charge"?(r.price>0?usd(r.price):t("revNoPrice")):"";
const revDay=s=>{const d=String(s||"").slice(0,10);return d?fmt(d):""};

/* ---------- send back ---------- */
function revEarlier(k){const f=taskFlowOf(k).filter(s=>!s.done),ci=f.findIndex(s=>s.id===k.stage);return ci>0?f.slice(0,ci):[]}
function dRevise(){
  const k=tasks.find(x=>x.id===S.dlg.id);if(!k)return `<button class="btn" data-act="close">${t("close")}</button>`;
  const d=S.dlg.d,back=revEarlier(k);
  if(!back.length)return `<h2>${t("revT")}</h2><p>${t("revNoBack")}</p><div class="acts"><button class="btn" data-act="close">${t("close")}</button></div>`;
  const st=ST(d.stage)||back[back.length-1],plan=k.plan||{},pp0=v=>(Array.isArray(v)?v:(v?[v]:[]))[0]||"";
  const all=revOf(k.id),n=all.length+1,cn=all.filter(r=>r.reason==="client").length+(d.reason==="client"?1:0),lim=revLimit(k.client),over=d.reason==="client"&&lim>0&&cn>lim;
  return `<h2>🔁 ${t("revT")}</h2><p><b>${esc(k.title)}</b>${k.client?` <span class="cap muted">· ${esc(C(k.client))}</span>`:""}</p>
   <form data-form="revise" class="stack" novalidate>
   <label class="f">${t("revWhat")}<textarea id="rv-note" rows="4" maxlength="4000" placeholder="${t("revWhatPh")}">${esc(d.note)}</textarea></label>
   <label class="f">${t("revFiles")}<input type="file" id="rv-files" multiple accept="image/*,video/*,audio/*,application/pdf"></label>
   <fieldset class="rvreason"><legend class="lab">${t("revReason")}</legend>
    <label class="c"><input type="radio" name="rv-reason" value="client" ${d.reason==="client"?"checked":""}> ${t("revClient")}</label>
    <label class="c"><input type="radio" name="rv-reason" value="ours" ${d.reason==="ours"?"checked":""}> ${t("revOurs")}</label>
    ${d.reason==="ours"?`<span class="cap muted">${t("revOursH")}</span>`:""}</fieldset>
   <div class="two"><label class="f">${t("revBack")}<select id="rv-stage">${back.map(s=>`<option value="${s.id}" ${s.id===st.id?"selected":""}>${esc(nm(s))}</option>`).join("")}</select></label>
    <label class="f">${t("revWho")}<select id="rv-who">${personOpts(st,d.who||pp0(plan[st.id])||k.to,false)}</select></label></div>
   <label class="f">${t("revDue")}<input type="date" id="rv-due" min="${TODAY}" value="${esc(d.due)}"></label>
   <div class="rvinfo ${over?"over":""}"><span>${fill(t("revRoundOf"),n)} ${d.reason==="client"?(lim?fill(t("revClientOf"),cn,lim):fill(t("revClientNoLim"),cn)):""}</span>
    ${over?`<b>${fill(t("revOver"),lim)}</b>${RV_MGR()?`<div class="tabs" role="group"><button type="button" data-act="rv-dec" data-v="charge" aria-pressed="${d.dec==="charge"}">${t("revCharge")}</button><button type="button" data-act="rv-dec" data-v="free" aria-pressed="${d.dec==="free"}">${t("revFree")}</button><button type="button" data-act="rv-dec" data-v="" aria-pressed="${!d.dec}">${t("revDecide")}…</button></div>
      ${d.dec?`<div class="two">${d.dec==="charge"?`<label class="f">${t("revPrice")}<input type="number" id="rv-price" min="0" step="1" value="${esc(d.price)}" placeholder="${esc(String(revLibPrice()||""))}"></label>`:""}<label class="f">${t("revDnote")}<input type="text" id="rv-dnote" maxlength="500" value="${esc(d.dnote)}"></label></div>`:""}`
      :`<span class="cap">${t("revOverStaff")}</span>`}`:""}</div>
   <p class="err" id="rv-err" role="alert" hidden></p>
   <div class="acts"><button type="button" class="btn" data-act="rv-cancel">${t("cancel")}</button><button class="btn primary">🔁 ${t("revSend")}</button></div></form>`;
}
let revLib=null;
function revLibPrice(){if(revLib===null){revLib=0;if(RV_MGR())pb.collection("prop_lib").getFullList({filter:`kind="extra"&&title~"revision"`}).then(l=>{revLib=l.length?(l[0].price||0):0}).catch(()=>{})}return revLib}
function revSync(){const d=S.dlg&&S.dlg.d;if(!d)return;const g=id=>document.getElementById(id);
  if(g("rv-note"))d.note=g("rv-note").value;if(g("rv-due"))d.due=g("rv-due").value;if(g("rv-stage"))d.stage=g("rv-stage").value;if(g("rv-who"))d.who=g("rv-who").value;
  if(g("rv-price"))d.price=g("rv-price").value;if(g("rv-dnote"))d.dnote=g("rv-dnote").value;const r=document.querySelector('[name="rv-reason"]:checked');if(r)d.reason=r.value}
function revRerender(){const fi=document.getElementById("rv-files"),files=fi?fi.files:null;render();const f2=document.getElementById("rv-files");if(files&&f2&&files.length){try{f2.files=files}catch(e){}}}
async function doRevise(){
  revSync();const k=tasks.find(x=>x.id===S.dlg.id),d=S.dlg.d;
  const er=m=>{const el=document.getElementById("rv-err");el.textContent=m;el.hidden=!m};
  if(!d.note.trim()){er(t("revWhatPh").replace("…",""));document.getElementById("rv-note").focus();return}
  if(d.dec==="free"&&!String(d.dnote||"").trim()){er(t("revWhyFree"));return}
  const fd=new FormData();fd.append("task",k.id);fd.append("note",d.note.trim());fd.append("reason",d.reason);fd.append("to_stage",d.stage);fd.append("to_user",d.who||"");fd.append("due",d.due||"");
  if(d.dec){fd.append("decision",d.dec);if(d.price!=="")fd.append("price",String(d.price));fd.append("dnote",d.dnote||"")}
  const fi=document.getElementById("rv-files");if(fi)[...fi.files].slice(0,6).forEach(f=>fd.append("files",f));
  const btn=document.querySelector('[data-form="revise"] .primary');if(btn)btn.disabled=true;S.dlg.busy=true;
  try{const r=await pb.send("/api/pc/revise",{method:"POST",body:fd});S.dlg=null;await loadAll();render();toast(fill(t("revSent"),r.n))}
  catch(e){S.dlg.busy=false;if(btn)btn.disabled=false;er((e&&e.response&&e.response.message)||(e&&e.message)||t("error"))}
}

/* ---------- charge / free (admin, manager) ---------- */
function dRevDecide(){
  const r=revs.find(x=>x.id===S.dlg.id);if(!r)return `<button class="btn" data-act="close">${t("close")}</button>`;
  const k=tasks.find(x=>x.id===r.task),d=S.dlg.d;
  return `<h2>${fill(t("revDecideT"),r.cn||r.n)}</h2><p><b>${esc(k?k.title:"")}</b>${r.client?` · ${esc(C(r.client))}`:""}<br><span class="cap muted">${esc(r.note).slice(0,200)}</span></p>
   <form data-form="revdecide" class="stack" novalidate>
   <div class="tabs" role="group"><button type="button" data-act="rvd-dec" data-v="charge" aria-pressed="${d.dec==="charge"}">${t("revCharge")}</button><button type="button" data-act="rvd-dec" data-v="free" aria-pressed="${d.dec==="free"}">${t("revFree")}</button></div>
   ${d.dec==="charge"?`<label class="f">${t("revPrice")}<input type="number" id="rvd-price" min="0" step="1" value="${esc(d.price)}" placeholder="${esc(String(revLibPrice()||""))}"></label>`:""}
   <label class="f">${t("revDnote")}<input type="text" id="rvd-note" maxlength="500" value="${esc(d.dnote)}"></label>
   <p class="err" id="rvd-err" role="alert" hidden></p>
   <div class="acts"><button type="button" class="btn" data-act="close">${t("cancel")}</button><button class="btn primary">${t("saveT")}</button></div></form>`;
}
async function revDecideSave(body,okMsg){await pb.send("/api/pc/revise/decide",{method:"POST",body});await revLoad();render();if(okMsg)toast(okMsg)}

/* ---------- round history in the task window ---------- */
function revBox(k){
  const l=revOf(k.id);if(!l.length)return "";const lim=revLimit(k.client),cn=l.filter(r=>r.reason==="client").length,mgr=RV_MGR();
  return `<section class="revbox"><div class="gearhead"><span class="lab">${t("revH")}</span><span class="cap muted">${t("revR")} ${cn}${lim?" / "+lim:""}</span></div>
   <ol class="revlist">${l.slice().reverse().map(r=>{const h=revHrs(k.id,r.n),files=r.files.map(f=>{const u=pb.files.getURL(r.rec,f,{token:fileTok||""}),img=/\.(jpe?g|png|webp|gif)$/i.test(f);
      return `<a href="${esc(u)}" target="_blank" rel="noopener" class="${img?"rvthumb":"rvfile"}">${img?`<img src="${esc(pb.files.getURL(r.rec,f,{thumb:"300x0",token:fileTok||""}))}" alt="${esc(f)}" loading="lazy">`:"📎 "+esc(f.replace(/_[a-z0-9]{10}(\.\w+)$/i,"$1"))}</a>`}).join("");
    return `<li class="${r.over?"over":""}"><div class="rvhead"><span class="rtag ${r.reason==="ours"?"ours":""}">R${r.n}</span><b>${r.reason==="ours"?t("revO"):t("revR")}${r.reason==="client"&&r.cn?" "+r.cn:""}</b>
      <span class="cap muted">${esc(revDay(r.at))} · ${fill(t("revBy"),esc((U(r.by)||{name:"?"}).name))} · ${fill(t("revTo"),esc(nm(ST(r.to))||""),esc((U(r.toUser)||{name:"?"}).name))}${h?" · "+fill(t("revHrs"),fh(h)):""} · ${r.closed?t("revDone"):`<span class="nowtag">${t("revOpen")}</span>`}</span></div>
      <p class="rvnote">${esc(r.note)}</p>${files?`<div class="rvfiles">${files}</div>`:""}
      ${r.over?`<div class="rvdec"><span class="pill late">${t("revOverTag")}</span>${r.decision==="charge"?`<span class="pill">${fill(t("revCharged"),revMoney(r))}</span>${r.billed?`<span class="pill okp">✓ ${t("revBilled")}</span>`:""}`:r.decision==="free"?`<span class="pill">${t("revFreeTag")}</span>`:""}
        ${r.dnote?`<span class="cap muted">${esc(r.dnote)}</span>`:""}${mgr?`<button type="button" class="linkbtn" data-act="rv-decide" data-id="${r.id}">${r.decision?t("editT"):t("revDecide")}</button>${r.decision==="charge"?`<button type="button" class="linkbtn" data-act="rv-bill" data-id="${r.id}">${r.billed?t("revUnbill"):t("revMarkBilled")}</button>`:""}`:""}</div>`:""}</li>`}).join("")}</ol></section>`;
}
{const _db=descBlock;descBlock=function(k){const h=_db(k);return S.dlg&&S.dlg.type==="task"&&!S.dlg.editing?revBox(k)+h:h}}

/* ---------- R chip on cards ---------- */
function revChip(k){const v=k.rev;if(!v||!v.n)return "";const lim=revLimit(k.client),over=v.c>lim&&lim>0;
  return `<span class="rchip ${over?"over":""} ${v.open?"":"closed"}" title="${esc(fill(t("revChip"),v.n))}">🔁 R${v.n}</span>`}
{const _tc=taskCard;taskCard=function(k,w){const h=_tc(k,w),c=revChip(k);return c?h.replace('<span class="meta">','<span class="meta">'+c):h}}
{const _kc=kCard;kCard=function(k,a,b){const h=_kc(k,a,b),c=revChip(k);return c?h.replace(/(<button class="open"[^>]*><b>[\s\S]*?<\/b>)/,"$1 "+c):h}}

/* ---------- client overview ---------- */
function revClientStats(cid,a,b){
  const rs=revs.filter(r=>r.client===cid&&(!a||String(r.at).slice(0,10)>=a)&&(!b||String(r.at).slice(0,10)<=b)),cr=rs.filter(r=>r.reason==="client");
  const ts=new Set(rs.map(r=>r.task)),overT=new Set(rs.filter(r=>r.over).map(r=>r.task));
  const logs=wlogs.filter(l=>l.client===cid&&l.rev>0&&(!a||l.day>=a)&&(!b||l.day<=b)),hrs=logs.reduce((s,l)=>s+l.hours,0);
  const cost=typeof rateAt==="function"?logs.reduce((s,l)=>s+l.hours*rateAt(l.user,l.day),0):0;
  const bill=revs.filter(r=>r.client===cid&&r.decision==="charge"&&!r.billed),billSum=bill.reduce((s,r)=>s+(r.price||0),0);
  return {rs,cr,tasks:ts.size,avg:ts.size?cr.length/ts.size:0,over:overT.size,hrs,cost,bill,billSum};
}
function revClientSec(c){
  const s=revClientStats(c.id),tile=(l,big)=>`<section class="kpi"><span class="lab muted">${l}</span><div class="row"><span class="big num">${big}</span></div></section>`;
  const lim=revLimit(c.id);
  return `<section class="card revsec"><h2>${t("revSecT")} <span class="cap muted">· ${t("revLimitT")}: ${lim||t("revLimitNo")}</span></h2>
   ${s.rs.length?`<div class="tiles">${tile(t("revAvg"),Math.round(s.avg*10)/10)}${tile(t("revTasksOver"),s.over)}${tile(t("revHours"),Math.round(s.hrs*10)/10)}${typeof usd==="function"?tile(t("revCost"),usd(s.cost)):""}${tile(t("revToBill"),usd(s.billSum))}</div>
    <h3 class="lab">${t("revBillList")}</h3>${s.bill.length?`<div class="rows">${s.bill.map(r=>{const k=tasks.find(x=>x.id===r.task);return `<div class="salrow"><span><b>${esc(k?k.title:"—")}</b> · R${r.n}<br><span class="cap muted">${esc(revDay(r.at))} · ${esc(r.note.slice(0,120))}</span></span>
      <span class="num">${revMoney(r)}</span><button class="btn small" data-act="rv-bill" data-id="${r.id}">✓ ${t("revMarkBilled")}</button></div>`}).join("")}</div>`:`<p class="cap muted">${t("revBillNone")}</p>`}`
   :`<p class="cap muted">${t("revNoneC")}</p>`}</section>`;
}
{const _co=cOverview;cOverview=function(c,mgr){const h=_co(c,mgr);if(!mgr||!RV_MGR())return h;const i=h.lastIndexOf("</div>");return i<0?h+revClientSec(c):h.slice(0,i)+revClientSec(c)+h.slice(i)}}

/* ---------- Timesheet → Revisions tab ---------- */
function revRange(){const d=new Date(TODAY+"T00:00:00");
  if(S.rvPer==="last")return [iso(new Date(d.getFullYear(),d.getMonth()-1,1)),iso(new Date(d.getFullYear(),d.getMonth(),0))];
  if(S.rvPer==="year")return [d.getFullYear()+"-01-01",d.getFullYear()+"-12-31"];
  return [iso(new Date(d.getFullYear(),d.getMonth(),1)),iso(new Date(d.getFullYear(),d.getMonth()+1,0))]}
function vRevReport(){
  const [a,b]=revRange(),per=(v,l)=>`<button data-act="rv-per" data-v="${v}" aria-pressed="${(S.rvPer||"month")===v}">${t(l)}</button>`;
  const inR=r=>{const d=String(r.at).slice(0,10);return d>=a&&d<=b},rs=revs.filter(inR);
  const cids=[...new Set(rs.map(r=>r.client).filter(Boolean))];
  const cRows=cids.map(cid=>({cid,s:revClientStats(cid,a,b)})).sort((x,y)=>y.s.cr.length-x.s.cr.length).map(({cid,s})=>`<tr><th scope="row">${esc(C(cid))}</th><td class="num">${s.tasks}</td><td class="num">${s.cr.length}</td><td class="num">${Math.round(s.avg*10)/10}</td>
    <td class="num ${s.over?"late":""}">${s.over}</td><td class="num">${Math.round(s.hrs*10)/10}</td><td class="num">${usd(s.cost)}</td><td class="num">${s.billSum?usd(s.billSum):"–"}</td></tr>`).join("");
  // per person: tasks they worked on (normal stage logs) and how many of those came back from the client
  const logs=wlogs.filter(l=>l.day>=a&&l.day<=b);
  const pRows=users.filter(u=>u.active).map(u=>{const mine=logs.filter(l=>l.user===u.id),tids=[...new Set(mine.map(l=>l.task))];
    if(!mine.length)return null;const back=tids.filter(id=>revs.some(r=>r.task===id&&r.reason==="client")).length;
    const ours=rs.filter(r=>r.reason==="ours"&&r.toUser===u.id).length,rh=mine.filter(l=>l.rev>0).reduce((s,l)=>s+l.hours,0);
    return {u,n:tids.length,first:tids.length?Math.round((tids.length-back)/tids.length*100):null,ours,rh}}).filter(Boolean).filter(x=>x.n||x.rh||x.ours)
    .sort((x,y)=>(y.first==null?-1:y.first)-(x.first==null?-1:x.first)).map(x=>`<tr><th scope="row">${esc(x.u.name)}</th><td class="num">${x.n}</td><td class="num">${x.first==null?"–":x.first+"%"}</td><td class="num ${x.ours?"late":""}">${x.ours}</td><td class="num">${Math.round(x.rh*10)/10}</td></tr>`).join("");
  return `<p class="muted">${t("revRepH")}</p><div class="tabs" role="group">${per("month","pThisMonth")}${per("last","pLastMonth")}${per("year","pThisYear")}</div>
   ${rs.length||pRows?`<h2 class="lab">${t("revPerClient")}</h2>${cRows?`<div class="ctable-wrap"><table class="ctable"><thead><tr><th scope="col">${t("client")}</th><th scope="col" class="num">${t("revColTasks")}</th><th scope="col" class="num">${t("revColRounds")}</th><th scope="col" class="num">${t("revColAvg")}</th><th scope="col" class="num">${t("revColOver")}</th><th scope="col" class="num">${t("revColH")}</th><th scope="col" class="num">${t("revColCost")}</th><th scope="col" class="num">${t("revColBill")}</th></tr></thead><tbody>${cRows}</tbody></table></div>`:`<p class="cap muted">${t("revNoData")}</p>`}
    <h2 class="lab">${t("revPerStaff")}</h2>${pRows?`<div class="ctable-wrap"><table class="ctable"><thead><tr><th scope="col">${t("name")}</th><th scope="col" class="num">${t("revColWorked")}</th><th scope="col" class="num">${t("revColFirst")}</th><th scope="col" class="num">${t("revColOurs")}</th><th scope="col" class="num">${t("revColH")}</th></tr></thead><tbody>${pRows}</tbody></table></div>`:`<p class="cap muted">${t("revNoData")}</p>`}`
   :`<p class="empty">${t("revNoData")}</p>`}`;
}
{const _vt=vTime;vTime=function(){const h=_vt.apply(this,arguments);if(!isMgr(me()))return h;
  const btn=`<button data-act="ts-tab" data-v="rev" aria-pressed="${S.tsTab==="rev"}">${t("revTab")}</button>`;
  const m=h.match(/<div class="tabs" role="group">[\s\S]*?<\/div>/);if(!m)return h;const tabs=m[0].replace(/<\/div>$/,btn+"</div>"),at=h.indexOf(m[0]);
  return h.slice(0,at)+tabs+(S.tsTab==="rev"?vRevReport():h.slice(at+m[0].length))}}

/* ---------- notifications ---------- */
{const _nt=nText;nText=function(n){const p=n.p||{},tk=p.task&&tasks.find(k=>k.id===p.task),tt="<b>"+esc(tk?tk.title:"")+"</b>";
  if(n.kind==="rev")return fill(t("tRev"),String(p.n||""),tt,esc(p.note||""));
  if(n.kind==="revover")return fill(t("tRevOver"),String(p.n||""),tt,esc(p.client||""));
  return _nt(n)}}

/* ---------- events ---------- */
BLOCKING.push("revise","revdecide");
document.addEventListener("input",()=>{if(S.dlg&&S.dlg.type==="revise")revSync()});
document.addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["rev-open","rv-cancel","rv-dec","rv-decide","rvd-dec","rv-bill","rv-per"].includes(a))return;e.preventDefault();e.stopImmediatePropagation();
  if(a==="rev-open"){const k=tasks.find(x=>x.id===b.dataset.id);if(!canFinish(k))return;const back=revEarlier(k),plan=k.plan||{},st=back[back.length-1];
    const due=k.due&&k.due>=TODAY?k.due:iso(addDays(new Date(TODAY+"T00:00:00"),2));
    S.dlg={type:"revise",id:k.id,back:!!(S.dlg&&S.dlg.type==="task"),d:{note:"",reason:"client",stage:st?st.id:"",who:st?((Array.isArray(plan[st.id])?plan[st.id][0]:plan[st.id])||""):"",due,dec:"",price:"",dnote:""}};render();document.getElementById("rv-note")?.focus();return}
  if(a==="rv-cancel"){S.dlg=S.dlg.back?{type:"task",id:S.dlg.id}:null;render();return}
  if(a==="rv-dec"){revSync();S.dlg.d.dec=b.dataset.v;revRerender();return}
  if(a==="rv-decide"){const r=revs.find(x=>x.id===b.dataset.id);if(!r)return;S.dlg={type:"revdecide",id:r.id,task:r.task,d:{dec:r.decision||"charge",price:r.price||"",dnote:r.dnote}};render();return}
  if(a==="rvd-dec"){const p=document.getElementById("rvd-price"),n=document.getElementById("rvd-note");if(p)S.dlg.d.price=p.value;if(n)S.dlg.d.dnote=n.value;S.dlg.d.dec=b.dataset.v;render();return}
  if(a==="rv-bill"){const r=revs.find(x=>x.id===b.dataset.id);if(!r)return;b.disabled=true;try{await revDecideSave({id:r.id,billed:!r.billed},t("revSaved"))}catch(x){fail(x);b.disabled=false}return}
  if(a==="rv-per"){S.rvPer=b.dataset.v;render();return}
},true);
document.addEventListener("change",e=>{const el=e.target;if(!S.dlg||S.dlg.type!=="revise")return;
  if(el.name==="rv-reason"){revSync();revRerender();return}
  if(el.id==="rv-stage"){revSync();const k=tasks.find(x=>x.id===S.dlg.id),st=ST(el.value),plan=k.plan||{},v=plan[el.value];S.dlg.d.who=(Array.isArray(v)?v[0]:v)||"";
    const w=document.getElementById("rv-who");if(w&&st)w.innerHTML=personOpts(st,S.dlg.d.who||k.to,false);S.dlg.d.who=w?w.value:"";return}},true);
document.addEventListener("submit",async e=>{const f=e.target;if(!f.dataset)return;
  if(f.dataset.form==="revise"){e.preventDefault();e.stopImmediatePropagation();doRevise();return}
  if(f.dataset.form==="revdecide"){e.preventDefault();e.stopImmediatePropagation();const d=S.dlg.d,p=document.getElementById("rvd-price"),n=document.getElementById("rvd-note");
    if(p)d.price=p.value;if(n)d.dnote=n.value;const er=document.getElementById("rvd-err");
    if(d.dec==="free"&&!String(d.dnote||"").trim()){er.textContent=t("revWhyFree");er.hidden=false;return}
    const id=S.dlg.id,tid=S.dlg.task;try{await revDecideSave({id,decision:d.dec,price:d.dec==="charge"&&d.price!==""?+d.price:null,dnote:d.dnote||""});S.dlg=tid?{type:"task",id:tid}:null;render();toast(t("revSaved"))}
    catch(x){er.textContent=(x&&x.response&&x.response.message)||t("error");er.hidden=false}}},true);
