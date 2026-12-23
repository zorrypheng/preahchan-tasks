/* ---------- Leave (days off): ask, approve, and a fair weekly KPI ----------
   The working week is Monday to Saturday. A public holiday or an approved day off makes that week's KPI and hours
   smaller by one day in six. The server (pb_hooks/lib/leave.js) does the same sums: keep the two in step.
   Everyone sees which days a person is off; the kind and the note are only for that person and the approvers. */
Object.assign(T.en,{n_leave:"Leave",lvT:"Leave",lvAsk:"Ask for leave",lvAdd:"Add leave",lvHelp:"Approved days off and public holidays lower that week's KPI and hours. The working week is Monday to Saturday.",
  lvWaiting:"Waiting for your approval",lvMine:"My leave",lvTeam:"Team leave",lvNone:"No leave yet.",lvNoneUp:"No leave here.",lvOffSoon:"Who is off (next 14 days)",lvNobody:"Nobody is off in the next 14 days.",
  lvWho:"Who",lvMe:"Me",lvFrom:"From",lvTo:"To",lvHalf:"Half day only",lvKind:"Type",lv_annual:"Annual leave",lv_sick:"Sick",lv_other:"Other",lvNote:"Note (only you and the approver see it)",lvSend:"Send request",lvSave:"Save",
  lvCount:"{a} working days",lvCount1:"1 working day",lvHalfC:"Half a day",lv_pending:"Waiting",lv_approved:"Approved",lv_rejected:"Not approved",lv_cancelled:"Cancelled",
  lvApprove:"Approve",lvReject:"Don't approve",lvWhy:"Reason (needed if you don't approve)",lvCancel:"Cancel leave",lvSure:"Click again to cancel",lvGoes:"Goes to",
  lvSent:"Request sent",lvSaved:"Leave saved",lvOkT:"Leave approved",lvNoT:"Leave not approved",lvXT:"Leave cancelled",lvYear:"Approved days in {a}",lvAllPeople:"Everyone",lvEarlier:"Earlier",lvUpcoming:"Now and coming",
  lvOn:"On leave today",lvHalfOn:"Half day off today",lvFrom2:"off {a}",lvWeekOff:"On leave this week",lvAdj:"Days off or holidays this week: {a}. Target and hours are adjusted.",k_leave:"Leave",
  tLvReq:"{a} asks for leave: {b}",tLvOk:"{a} approved leave: {b}",tLvNo:"{a} didn't approve leave: {b}",tLvOff:"{a} cancelled leave: {b}",col_leaves:"leave"});
Object.assign(T.km,{n_leave:"ច្បាប់ឈប់",lvT:"ច្បាប់ឈប់សម្រាក",lvAsk:"សុំច្បាប់",lvAdd:"បន្ថែមច្បាប់",lvHelp:"ថ្ងៃច្បាប់ដែលបានអនុម័ត និងថ្ងៃបុណ្យ បន្ថយ KPI និងម៉ោងសម្រាប់សប្តាហ៍នោះ។ សប្តាហ៍ធ្វើការគឺថ្ងៃចន្ទ ដល់ថ្ងៃសៅរ៍។",
  lvWaiting:"រង់ចាំការអនុម័តពីអ្នក",lvMine:"ច្បាប់របស់ខ្ញុំ",lvTeam:"ច្បាប់របស់ក្រុម",lvNone:"មិនទាន់មានច្បាប់ទេ។",lvNoneUp:"គ្មានច្បាប់នៅទីនេះទេ។",lvOffSoon:"អ្នកឈប់សម្រាក (១៤ ថ្ងៃខាងមុខ)",lvNobody:"គ្មាននរណាឈប់ក្នុង ១៤ ថ្ងៃខាងមុខទេ។",
  lvWho:"អ្នកណា",lvMe:"ខ្ញុំ",lvFrom:"ពីថ្ងៃ",lvTo:"ដល់ថ្ងៃ",lvHalf:"តែកន្លះថ្ងៃ",lvKind:"ប្រភេទ",lv_annual:"ច្បាប់ប្រចាំឆ្នាំ",lv_sick:"ឈឺ",lv_other:"ផ្សេងៗ",lvNote:"កំណត់ចំណាំ (មានតែអ្នក និងអ្នកអនុម័តឃើញ)",lvSend:"ផ្ញើសំណើ",lvSave:"រក្សាទុក",
  lvCount:"{a} ថ្ងៃធ្វើការ",lvCount1:"១ ថ្ងៃធ្វើការ",lvHalfC:"កន្លះថ្ងៃ",lv_pending:"កំពុងរង់ចាំ",lv_approved:"បានអនុម័ត",lv_rejected:"មិនអនុម័ត",lv_cancelled:"បានលុបចោល",
  lvApprove:"អនុម័ត",lvReject:"មិនអនុម័ត",lvWhy:"មូលហេតុ (ត្រូវការ បើមិនអនុម័ត)",lvCancel:"លុបចោលច្បាប់",lvSure:"ចុចម្តងទៀតដើម្បីលុបចោល",lvGoes:"បញ្ជូនទៅ",
  lvSent:"បានផ្ញើសំណើ",lvSaved:"បានរក្សាទុកច្បាប់",lvOkT:"បានអនុម័តច្បាប់",lvNoT:"មិនបានអនុម័តច្បាប់",lvXT:"បានលុបចោលច្បាប់",lvYear:"ថ្ងៃដែលបានអនុម័តក្នុងឆ្នាំ {a}",lvAllPeople:"គ្រប់គ្នា",lvEarlier:"ពីមុន",lvUpcoming:"ឥឡូវ និងខាងមុខ",
  lvOn:"ឈប់ថ្ងៃនេះ",lvHalfOn:"ឈប់កន្លះថ្ងៃថ្ងៃនេះ",lvFrom2:"ឈប់ {a}",lvWeekOff:"ឈប់សម្រាកសប្តាហ៍នេះ",lvAdj:"ថ្ងៃច្បាប់ ឬថ្ងៃបុណ្យសប្តាហ៍នេះ៖ {a}។ គោលដៅ និងម៉ោងត្រូវបានកែតម្រូវ។",k_leave:"ច្បាប់ឈប់",
  tLvReq:"{a} សុំច្បាប់៖ {b}",tLvOk:"{a} បានអនុម័តច្បាប់៖ {b}",tLvNo:"{a} មិនបានអនុម័តច្បាប់៖ {b}",tLvOff:"{a} បានលុបចោលច្បាប់៖ {b}",col_leaves:"ច្បាប់ឈប់"});

const leaves=[];let offMap={};
Object.assign(S,{lvWho:""});
async function loadLeave(){
  const [l,d]=await Promise.all([
    pb.collection("leaves").getFullList({sort:"-start",filter:`end >= "${iso(addDays(new Date(),-400))}"`}).catch(()=>null),
    pb.send("/api/pc/leave/days",{query:{from:iso(addDays(new Date(),-400)),to:iso(addDays(new Date(),400))}}).catch(()=>null)]);
  if(l){leaves.length=0;l.forEach(r=>leaves.push({id:r.id,user:r.user,start:r.start,end:r.end,half:!!r.half,kind:r.kind,note:r.note||"",status:r.status,by:r.by||"",decidedBy:r.decided_by||"",comment:r.comment||""}))}
  if(d)offMap=d;
}

/* ---------- the sums ---------- */
const lvDay=(d,n)=>iso(addDays(new Date(d+"T00:00:00"),n));
const isHol=d=>typeof holidays!=="undefined"&&holidays.some(h=>h.date===d);
/* 0, 0.5 or 1: approved leave on that day (holidays not counted here) */
const leaveOn=(uid,d)=>(offMap[uid]||[]).reduce((v,l)=>l.a<=d&&l.b>=d?Math.max(v,l.half?0.5:1):v,0);
const offOn=(uid,d)=>isHol(d)?1:leaveOn(uid,d);
const offDays=(uid,wk)=>{let n=0;for(let i=0;i<6;i++)n+=offOn(uid,lvDay(wk||WK0,i));return n};
function kpiOf(u,wk){const off=offDays(u.id,wk),k=u.kpi||0;return !off?k:(k&&off<6?Math.max(1,Math.round(k*(6-off)/6)):0)}
function capOf(u,wk){const off=offDays(u.id,wk),c=u.cap||44;return !off?c:Math.round(c*Math.max(0,6-off)/6*2)/2}
/* short tag for a person: off today, or the next day off within a week */
function offText(uid){const n=leaveOn(uid,TODAY);if(n)return t(n<1?"lvHalfOn":"lvOn");
  for(let i=1;i<=7;i++){const d=lvDay(TODAY,i);if(leaveOn(uid,d))return fill(t("lvFrom2"),fmt(d))}return ""}
const offChip=uid=>{const s=offText(uid);return s?` · <span class="offtag">🌴 ${esc(s)}</span>`:""};
const offAdjLine=(uid,wk)=>{const n=offDays(uid,wk);return n?`<p class="note-hint">🌴 ${fill(t("lvAdj"),n)}</p>`:""};

/* ---------- who may do what ---------- */
const lvCanDecide=uid=>{const m=me(),u=U(uid);return !!u&&uid!==S.me&&(m.role==="admin"||(m.role==="manager"&&["staff","supervisor","assistant"].includes(u.role)))};
const lvApprovers=uid=>{const u=U(uid),role=["staff","supervisor","assistant"].includes(u.role)?"manager":"admin";
  const l=users.filter(x=>x.active&&x.id!==uid&&x.role===role);return l.length?l:users.filter(x=>x.active&&x.id!==uid&&x.role==="admin")};
const lvPending=()=>leaves.filter(l=>l.status==="pending"&&lvCanDecide(l.user));
function lvWorkDays(a,b){let n=0;for(let d=a,i=0;d<=b&&i<62;d=lvDay(d,1),i++)if(new Date(d+"T00:00:00").getDay()!==0&&!isHol(d))n++;return n}
const lvRange=(a,b)=>a===b||!b?fmt(a):fmt(a)+" – "+fmt(b);
const lvLen=(a,b,half)=>{if(half)return t("lvHalfC");const n=lvWorkDays(a,b);return n===1?t("lvCount1"):fill(t("lvCount"),n)};

/* ---------- menu, calendar ---------- */
for(const r of Object.keys(NAV))if(!NAV[r].includes("leave"))NAV[r].push("leave");
NI.leave='<path d="M12 22V9"/><path d="M12 9c0-4 3-6 6-6 1.5 0 3 .5 4 1.5-3 0-5 1-6 3"/><path d="M12 9c0-4-3-6-6-6-1.500 0-3 .5-4 1.5 3 0 5 1 6 3"/><path d="M12 9c3-1 6 1 7 5-2-1.500-4-2-6-1"/><path d="M5 22h14"/>';
NAV_GROUPS.find(g=>g[0]==="me")[1].push("leave");
{const _nb=navBadge;navBadge=v=>v==="leave"?lvPending().length:_nb(v)}
function leaveEvents(a,b,who){
  const out=[];
  users.forEach(u=>{if(!u.active||(who&&who!==u.id))return;(offMap[u.id]||[]).forEach(l=>{
    for(let d=l.a<a?a:l.a,i=0;d<=l.b&&d<=b&&i<62;d=lvDay(d,1),i++){if(new Date(d+"T00:00:00").getDay()===0||isHol(d))continue;
      out.push({day:d,kind:"leave",cls:"off",title:"🌴 "+u.name+(l.half?" (½)":""),sub:"",act:"lv-go",id:u.id})}})});
  return out;
}

/* ---------- the page ---------- */
const lvChip=s=>`<span class="chip ${s==="approved"?"done":s==="pending"?"doing":s==="rejected"?"overdue":"todo"}">${t("lv_"+s)}</span>`;
function lvRow(l,showName,asking){
  const u=U(l.user)||{name:"?"},mine=l.user===S.me,boss=lvCanDecide(l.user);
  const canX=!asking&&(l.status==="pending"||l.status==="approved")&&(boss||(mine&&(l.status==="pending"||l.start>TODAY||me().role==="admin")));
  return `<div class="lvrow"><div class="lvmain">${showName?`<b>${esc(u.name)}</b> · `:""}<b class="num">${esc(lvRange(l.start,l.end))}</b> <span class="cap muted">· ${esc(lvLen(l.start,l.end,l.half))} · ${t("lv_"+l.kind)}</span>
    ${l.note?`<p class="cap muted">${esc(l.note)}</p>`:""}${l.comment?`<p class="cap ${l.status==="rejected"?"late":"muted"}">${esc((U(l.decidedBy)||{name:""}).name)}: ${esc(l.comment)}</p>`:""}</div>
    <div class="lvside">${lvChip(l.status)}${canX?`<button class="btn small ${S.arm==="lv"+l.id?"danger":""}" data-act="lv-cancel" data-id="${l.id}">${t(S.arm==="lv"+l.id?"lvSure":"lvCancel")}</button>`:""}</div></div>`;
}
function vLeave(){
  const m=me(),boss=m.role==="admin"||m.role==="manager",pend=lvPending();
  const mine=leaves.filter(l=>l.user===S.me);
  const team=leaves.filter(l=>l.user!==S.me&&lvCanDecide(l.user)&&l.status!=="pending"&&(!S.lvWho||l.user===S.lvWho));
  const up=team.filter(l=>l.end>=TODAY&&l.status==="approved").sort((a,b)=>a.start.localeCompare(b.start)),past=team.filter(l=>!up.includes(l)).slice(0,40);
  const yr=TODAY.slice(0,4),people=users.filter(u=>u.active&&lvCanDecide(u.id));
  const used=(uid,k)=>leaves.filter(l=>l.user===uid&&l.status==="approved"&&l.kind===k&&l.start.startsWith(yr)).reduce((a,l)=>a+(l.half?0.5:lvWorkDays(l.start,l.end)),0);
  const soon=[];users.forEach(u=>{if(!u.active)return;(offMap[u.id]||[]).forEach(l=>{if(l.b>=TODAY&&l.a<=lvDay(TODAY,13))soon.push({u,l})})});soon.sort((a,b)=>a.l.a.localeCompare(b.l.a));
  const card=(h,body)=>`<section class="card"><h2>${h}</h2>${body}</section>`;
  return `<div class="head"><div class="rhead"><h1>${t("lvT")}</h1><p class="muted">${t("lvHelp")}</p></div><button class="btn primary" data-act="lv-new">${t(boss?"lvAdd":"lvAsk")}</button></div>
   ${pend.length?card(`${t("lvWaiting")} <span class="muted num">${pend.length}</span>`,pend.sort((a,b)=>a.start.localeCompare(b.start)).map(l=>`${lvRow(l,true,true)}
     <div class="lvdecide"><label class="f">${t("lvWhy")}<input type="text" id="lv-c-${l.id}" maxlength="500"></label><button class="btn primary" data-act="lv-ok" data-id="${l.id}">${t("lvApprove")}</button><button class="btn danger" data-act="lv-no" data-id="${l.id}">${t("lvReject")}</button></div>`).join("")):""}
   ${card(t("lvOffSoon"),soon.length?soon.map(x=>`<div class="lvrow"><span><b>${esc(x.u.name)}</b></span><span class="num">${esc(lvRange(x.l.a,x.l.b))}${x.l.half?" (½)":""}</span></div>`).join(""):`<p class="muted">${t("lvNobody")}</p>`)}
   ${card(t("lvMine"),mine.length?mine.slice(0,40).map(l=>lvRow(l)).join(""):`<p class="muted">${t("lvNone")}</p>`)}
   ${boss&&people.length?card(t("lvTeam"),`<select data-lv="lvWho" aria-label="${t("lvWho")}"><option value="">${t("lvAllPeople")}</option>${people.map(u=>`<option value="${u.id}" ${S.lvWho===u.id?"selected":""}>${esc(u.name)}</option>`).join("")}</select>
     <h3>${t("lvUpcoming")}</h3>${up.length?up.map(l=>lvRow(l,true)).join(""):`<p class="muted">${t("lvNoneUp")}</p>`}
     ${past.length?`<h3>${t("lvEarlier")}</h3>${past.map(l=>lvRow(l,true)).join("")}`:""}
     <h3>${fill(t("lvYear"),yr)}</h3><div class="ctable-wrap"><table class="ctable"><thead><tr><th scope="col">${t("name")}</th>${["annual","sick","other"].map(k=>`<th scope="col" class="num">${t("lv_"+k)}</th>`).join("")}</tr></thead>
      <tbody>${people.filter(u=>!S.lvWho||u.id===S.lvWho).map(u=>`<tr><th scope="row">${esc(u.name)}</th>${["annual","sick","other"].map(k=>`<td class="num">${used(u.id,k)||"–"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`):""}`;
}

/* ---------- the form ---------- */
function dLeave(){
  const m=me(),d=S.dlg,others=users.filter(u=>u.active&&lvCanDecide(u.id)),who=d.who||S.me,direct=who!==S.me||m.role==="admin";
  return `<h2>${t(others.length?"lvAdd":"lvAsk")}</h2><p class="err" id="lv-err" role="alert" hidden></p>
   <form data-form="leave">${others.length?`<label class="f">${t("lvWho")}<select id="lv-who" data-lvf="who"><option value="${S.me}">${t("lvMe")}</option>${others.map(u=>`<option value="${u.id}" ${who===u.id?"selected":""}>${esc(u.name)}</option>`).join("")}</select></label>`:""}
   <div class="two"><label class="f">${t("lvFrom")}<input type="date" id="lv-from" data-lvf="from" value="${d.from}"></label><label class="f">${t("lvTo")}<input type="date" id="lv-to" data-lvf="to" value="${d.to}" min="${d.from}" ${d.half?"disabled":""}></label></div>
   <label class="c"><input type="checkbox" id="lv-half" data-lvf="half" ${d.half?"checked":""}> ${t("lvHalf")}</label>
   <p class="note-hint" id="lv-len">${esc(lvLen(d.from,d.half?d.from:d.to,d.half))}</p>
   <label class="f">${t("lvKind")}<select id="lv-kind" data-lvf="kind">${["annual","sick","other"].map(k=>`<option value="${k}" ${d.kind===k?"selected":""}>${t("lv_"+k)}</option>`).join("")}</select></label>
   <label class="f">${t("lvNote")}<textarea id="lv-note" data-lvf="note" maxlength="500">${esc(d.note)}</textarea></label>
   ${direct?"":`<p class="note-hint">${t("lvGoes")}: ${lvApprovers(who).map(u=>esc(u.name)).join(", ")}</p>`}
   <div class="acts"><button type="button" class="btn" data-act="close">${t("close")}</button><button class="btn primary">${t(direct?"lvSave":"lvSend")}</button></div></form>`;
}
const lvSend=(body,ok)=>run(()=>pb.send("/api/pc/leave",{method:"POST",body}),ok);

document.addEventListener("input",e=>{const el=e.target,f=el.dataset&&el.dataset.lvf;if(!f||!S.dlg||S.dlg.type!=="leave")return;
  const d=S.dlg;d[f]=f==="half"?el.checked:el.value;
  if(f==="from"&&(!d.to||d.to<d.from))d.to=d.from;
  if(f==="half"&&d.half)d.to=d.from;
  if(f==="who"||f==="half"||f==="from"){const n=document.getElementById("lv-note");if(n)d.note=n.value;render();document.getElementById(el.id)?.focus();return}
  const len=document.getElementById("lv-len");if(len)len.textContent=lvLen(d.from,d.half?d.from:d.to,d.half)});
document.addEventListener("change",e=>{const el=e.target;if(!el.dataset||!el.dataset.lv)return;e.stopImmediatePropagation();S[el.dataset.lv]=el.value;render()},true);
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["lv-new","lv-ok","lv-no","lv-cancel","lv-go"].includes(a))return;e.preventDefault();e.stopImmediatePropagation();const id=b.dataset.id;
  if(a==="lv-new"){S.dlg={type:"leave",who:S.me,from:TODAY,to:TODAY,half:false,kind:"annual",note:""};render();return}
  if(a==="lv-go"){S.view="leave";S.dlg=null;S.lvWho=id===S.me?"":id;render();scrollTo(0,0);return}
  const comment=(document.getElementById("lv-c-"+id)?.value||"").trim();
  if(a==="lv-ok"){lvSend({action:"approve",id,comment},t("lvOkT"));return}
  if(a==="lv-no"){if(!comment){toast(t("lvWhy"));document.getElementById("lv-c-"+id)?.focus();return}lvSend({action:"reject",id,comment},t("lvNoT"));return}
  if(a==="lv-cancel"){if(S.arm!=="lv"+id){S.arm="lv"+id;render();return}S.arm=null;lvSend({action:"cancel",id},t("lvXT"))}},true);
document.addEventListener("submit",async e=>{if(!e.target.dataset||e.target.dataset.form!=="leave")return;e.preventDefault();e.stopImmediatePropagation();
  const d=S.dlg,btn=e.target.querySelector(".primary"),er=document.getElementById("lv-err");btn.disabled=true;
  try{const r=await pb.send("/api/pc/leave",{method:"POST",body:{action:"request",user:d.who||S.me,start:d.from,end:d.half?d.from:d.to,half:!!d.half,kind:d.kind,note:val("lv-note")}});
    S.dlg=null;await refresh(true);toast(t(r.status==="approved"?"lvSaved":"lvSent"))}
  catch(x){er.textContent=(x&&x.response&&x.response.message)||t("offline");er.hidden=false;btn.disabled=false}},true);

/* ---------- notifications ---------- */
{const _nt=nText;nText=function(n){const k={leavereq:"tLvReq",leaveok:"tLvOk",leaveno:"tLvNo",leaveoff:"tLvOff"}[n.kind];if(!k)return _nt(n);
  const p=n.p||{},by=p.by&&U(p.by)?esc(U(p.by).name):"",who=p.who&&p.who!==p.by&&p.who!==S.me&&U(p.who)?esc(U(p.who).name)+", ":"";
  return fill(t(k),by,who+esc(lvRange(p.start,p.end))+(p.half?" (½)":""))+(n.kind==="leaveno"&&p.comment?": "+esc(p.comment):"")}}
