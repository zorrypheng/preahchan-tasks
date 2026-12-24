/* ---------- Weekly report: built from finished stages (work_logs), any week, history, late tag, hours by day ---------- */
Object.assign(T.en,{repStages:"Stages done",rStage:"Stage",rHoursC:"Hours",byDay:"Hours by day",repWeekTab:"Week",repHistTab:"History",notSent:"Not sent",lateT:"Late",
  prevWk:"Previous week",nextWk:"Next week",histEmpty:"You haven't sent any reports yet.",sendLater:"You can send this week's report from Saturday.",
  nRdue:"Your weekly report for {a} hasn't been sent yet.",backToHist:"Back to history",allPeople:"Everyone",allWeeks:"All weeks",
  notSentWk:"Not sent for {a}: {b}",allSentWk:"Everyone has sent a report for {a}.",stagesH:"{a} stages · {b}",noStagesWk:"No finished stages this week.",doneStages:"Finished stages"});
Object.assign(T.km,{repStages:"ដំណាក់កាលបានបញ្ចប់",rStage:"ដំណាក់កាល",rHoursC:"ម៉ោង",byDay:"ម៉ោងតាមថ្ងៃ",repWeekTab:"សប្តាហ៍",repHistTab:"ប្រវត្តិ",notSent:"មិនទាន់ផ្ញើ",lateT:"យឺត",
  prevWk:"សប្តាហ៍មុន",nextWk:"សប្តាហ៍បន្ទាប់",histEmpty:"អ្នកមិនទាន់បានផ្ញើរបាយការណ៍ណាមួយនៅឡើយទេ។",sendLater:"អ្នកអាចផ្ញើរបាយការណ៍សប្តាហ៍នេះចាប់ពីថ្ងៃសៅរ៍។",
  nRdue:"របាយការណ៍ប្រចាំសប្តាហ៍របស់អ្នកសម្រាប់ {a} មិនទាន់បានផ្ញើនៅឡើយ។",backToHist:"ត្រឡប់ទៅប្រវត្តិ",allPeople:"គ្រប់គ្នា",allWeeks:"គ្រប់សប្តាហ៍",
  notSentWk:"មិនទាន់ផ្ញើសម្រាប់ {a}៖ {b}",allSentWk:"គ្រប់គ្នាបានផ្ញើរបាយការណ៍សម្រាប់ {a} ហើយ។",stagesH:"{a} ដំណាក់កាល · {b}",noStagesWk:"គ្មានដំណាក់កាលបានបញ្ចប់ក្នុងសប្តាហ៍នេះទេ។",doneStages:"ដំណាក់កាលបានបញ្ចប់"});
Object.assign(S,{repTab:"week",rpWho:"",rpWk:""});

const wkEnd=wk=>iso(addDays(new Date(wk+"T00:00:00"),6));
const wkShift=(wk,n)=>iso(addDays(new Date(wk+"T00:00:00"),7*n));
/* the report this person has for a week (the latest one) */
const repFor=(uid,wk)=>reports.filter(x=>x.uid===uid&&x.wk===wk).slice(-1)[0]||null;
const repSent=r=>!!r&&r.status!=="returned";
/* sent after Tuesday of the following week */
const repLate=r=>!!r&&String(r.at||"").slice(0,10)>iso(addDays(new Date(r.wk+"T00:00:00"),8));
function defaultRepWk(){return repSent(repFor(S.me,LWK))?WK0:LWK}
const mustReport=u=>u&&u.active&&u.role!=="admin";

/* the same numbers the server saves when the report is sent: one row per finished stage with hours */
function buildReport(uid,wk){
  const end=wkEnd(wk),u=U(uid),open=tasks.filter(k=>isOn(k,uid)&&k.status!=="done");
  const items=wlogs.filter(l=>l.user===uid&&(l.hours>0||l.cont)&&l.day>=wk&&l.day<=end).sort((a,b)=>(a.day+a.at).localeCompare(b.day+b.at))
    .map(l=>({title:l.title||"",stage:nm(ST(l.stage))||"",client:l.client||"",est:0,spent:l.hours,doneAt:l.day,note:l.note||"",nokpi:l.nokpi||l.part||undefined,part:l.part||undefined}));
  return {v:2,items,kpi:u?kpiOf(u,wk):0,cap:u?capOf(u,wk):44,off:u?offDays(uid,wk):0,open:open.length,overdue:open.filter(k=>k.due&&k.due<TODAY).length};
}
const isV2=sn=>!!sn&&(sn.v===2||(sn.items||[]).some(x=>"stage" in x));
function dayHours(sn,wk){const out=[0,1,2,3,4,5,6].map(i=>({d:iso(addDays(new Date(wk+"T00:00:00"),i)),h:0}));
  (sn.items||[]).forEach(x=>{const o=out.find(y=>y.d===x.doneAt);if(o)o.h+=x.spent||0});return out}

function reportBody(sn,wk){
  if(!isV2(sn))return reportBodyV1(sn);
  const n=sn.items.filter(x=>!x.nokpi).length,h=sn.items.reduce((a,x)=>a+x.spent,0),r2=v=>Math.round(v*100)/100,dn=t("days");
  const by={};sn.items.forEach(x=>{by[x.client||""]=(by[x.client||""]||0)+x.spent});
  const rows=Object.entries(by).sort((a,b)=>b[1]-a[1]),max=Math.max(1,...rows.map(r=>r[1]));
  const tile=(l,big,rest,pct,cls)=>`<section class="kpi"><span class="lab muted">${l}</span><div class="row"><span class="big num">${big}</span><span>${rest}</span></div>${pct!=null?`<div class="bar ${cls||""}"><i style="width:${Math.min(100,pct)}%"></i></div>`:""}</section>`;
  const days=wk?dayHours(sn,wk).filter((x,i)=>i<6||x.h>0):[],dmax=Math.max(1,...days.map(x=>x.h));
  const cn=c=>c?(clients.some(x=>x.id===c)?C(c):c):"";
  return `<div class="tiles">${tile(t("repStages"),n,`${t("of")} ${sn.kpi}`,sn.kpi?n/sn.kpi*100:0)}${tile(t("rHours"),r2(h),`${t("of")} ${fh(sn.cap)}`,h/sn.cap*100,h>sn.cap?"hbar over":"hbar")}</div>${sn.off?`<p class="note-hint">🌴 ${fill(t("lvAdj"),sn.off)}</p>`:""}
   ${days.length?`<section class="card"><h2>${t("byDay")}</h2><div class="rpdays">${days.map(x=>{const i=(new Date(x.d+"T00:00:00").getDay()+6)%7;
     return `<div class="rpday ${x.h?"":"zero"}"><span class="rpbar"><i style="height:${x.h/dmax*100}%"></i></span><b class="num">${r2(x.h)}</b><span class="cap muted">${dn[i]} ${+x.d.slice(8)}</span></div>`}).join("")}</div></section>`:""}
   <section class="card"><h2>${t("byClient")}</h2>${rows.length?rows.map(([c,v])=>`<div class="crow"><span>${esc(cn(c)||t("noClientLbl"))}</span><span class="bar hbar"><i style="width:${v/max*100}%"></i></span><span class="num">${fh(v)}</span></div>`).join(""):`<p class="muted">${t("noStagesWk")}</p>`}</section>
   <section class="card"><h2>${t("doneStages")}</h2>${sn.items.length?`<div class="tblwrap"><table class="rtbl"><thead><tr><th>${t("rDate")}</th><th>${t("rTask")}</th><th>${t("rStage")}</th><th>${t("rClient")}</th><th class="r">${t("rHoursC")}</th></tr></thead>
    <tbody>${sn.items.map(x=>`<tr><td class="num" style="white-space:nowrap">${fmt(x.doneAt)}</td><td>${esc(x.title)}${x.note?`<br><span class="cap muted">${esc(x.note)}</span>`:""}</td><td>${esc(x.stage||"–")}${x.part?` <span class="cap muted">(${t("dlTag")})</span>`:""}</td><td>${x.client?esc(cn(x.client)):"–"}</td><td class="r num">${fh(x.spent)}</td></tr>`).join("")}</tbody>
    <tfoot><tr><td colspan="4">${t("total")}</td><td class="r num">${fh(r2(h))}</td></tr></tfoot></table></div>
    <div class="rlist">${sn.items.map(x=>`<div><b>${esc(x.title)}</b>${x.stage?` · ${esc(x.stage)}`:""}<br><span class="cap muted num">${fmt(x.doneAt)}${x.client?" · "+esc(cn(x.client)):""} · ${fh(x.spent)}</span>${x.note?`<br><span class="cap muted">${esc(x.note)}</span>`:""}</div>`).join("")}
     <div><b>${t("total")}</b>: <span class="num">${fh(r2(h))}</span></div></div>`:`<p class="muted">${t("noStagesWk")}</p>`}</section>
   <p class="muted">${t("stillOpen")}: ${fill(t("openSum"),sn.open,sn.overdue)}</p>`;
}
/* PDF page: the old layout for old reports, a stage table for new ones */
function pdfPage(uid,wk,r,sn){
  if(!isV2(sn))return pdfPageV1(uid,wk,r,sn);
  const conv=Object.assign({},sn,{items:sn.items.map(x=>Object.assign({},x,{title:x.title+(x.stage?" · "+x.stage:"")+(x.part?" ("+t("dlTag")+")":""),client:x.client&&clients.some(c=>c.id===x.client)?x.client:"",est:x.spent}))});
  return pdfPageV1(uid,wk,r,conv);
}

const statusChip=r=>r?`<span class="chip ${chipOf(r.status)}">${stText(r.status)}</span>${repLate(r)?` <span class="chip overdue">${t("lateT")}</span>`:""}`:`<span class="chip">${t("notSent")}</span>`;
const repSum=r=>fill(t("stagesH"),r.snap.items.filter(x=>!x.nokpi).length,fh(Math.round(r.snap.items.reduce((a,x)=>a+(x.spent||0),0)*100)/100));

function vReport(){
  let r=null,uid,wk;
  if(S.repId){r=reports.find(x=>x.id===S.repId);if(!r){S.repId=null;return vReport()}uid=r.uid;wk=r.wk}
  else{uid=S.me;wk=S.repWk||defaultRepWk();r=repFor(uid,wk)}
  const own=uid===S.me,live=!r||(own&&r.status==="returned"),sn=live?buildReport(uid,wk):r.snap;
  if(own&&!S.repId&&S.repTab==="hist")return vRepHistory();
  const status=r?`<section class="card"><div class="bar2"><h2>${t("status")}</h2><span>${statusChip(r)}</span></div>
    <p>${r.status==="approved"?fill(t("approvedBy"),esc(U(r.by)?.name||""),fmtAt(r.at2)):r.status==="returned"?fill(t("returnedBy"),esc(U(r.by)?.name||""),"<b>"+esc(r.comment)+"</b>"):fill(t("pendingSince"),fmtAt(r.at))}</p>
    ${r.note?`<p class="cap muted">${t("noteMgr")}: ${esc(r.note)}</p>`:""}</section>`:"";
  const tabs=own?`<div class="tabs" role="group"><button data-act="rp-tab" data-v="week" aria-pressed="${S.repTab!=="hist"||!!S.repId}">${t("repWeekTab")}</button><button data-act="rp-tab" data-v="hist" aria-pressed="false">${t("repHistTab")}</button></div>`:"";
  const pick=own&&!S.repId?`<div class="calbar"><div class="tabs" role="group"><button data-act="repwk" data-v="${LWK}" aria-pressed="${wk===LWK}">${t("lastWk")}</button><button data-act="repwk" data-v="${WK0}" aria-pressed="${wk===WK0}">${t("thisWk")}</button></div>
    <div class="calnav"><button class="btn small" data-act="rp-move" data-d="-1" aria-label="${t("prevWk")}">‹</button><button class="btn small" data-act="rp-move" data-d="1" aria-label="${t("nextWk")}" ${wk>=WK0?"disabled":""}>›</button><b class="caltitle">${esc(wkLabel(wk))}</b> ${statusChip(r)}</div></div>`:"";
  const canSend=wk<WK0||new Date(TODAY+"T00:00:00").getDay()%7===6||new Date(TODAY+"T00:00:00").getDay()===0;
  const submit=own&&live?(canSend?`<section class="card"><label class="f">${t("noteMgr")}<textarea id="rp-note" maxlength="500" placeholder="${t("notePh")}">${esc(S.repNote||"")}</textarea></label>
    <p class="note-hint">${t("approver")}: ${approversOf(uid).map(x=>esc(U(x).name)).join(", ")}</p>
    <button class="btn primary" data-act="rep-submit" data-wk="${wk}" style="align-self:flex-start">${r?t("resubmit"):t("submitRep")}</button></section>`:`<p class="note-hint">${t("sendLater")}</p>`):"";
  const decide=r&&r.status==="pending"&&canDecide(r)?`<section class="card"><label class="f">${t("backReason")}<textarea id="rp-back" maxlength="500"></textarea></label><p class="err" id="rp-err" role="alert" hidden></p>
    <div class="upl"><button class="btn primary" data-act="rep-ok" data-id="${r.id}">${t("approve")}</button><button class="btn danger" data-act="rep-back" data-id="${r.id}">${t("sendBack")}</button></div></section>`:"";
  const back=!own?["go-reports","backToReports"]:S.repId?["rp-hist","backToHist"]:["go-tasks","backToTasks"];
  return `<div class="head"><div class="rhead"><h1>${t("repTitle")}</h1><p class="muted">${esc(U(uid).name)} · ${wkLabel(wk)}</p></div><button class="btn" data-act="${back[0]}">${t(back[1])}</button></div>
   ${tabs}${pick}${DL?`<div class="upl"><button class="btn" data-act="rep-pdf" data-uid="${uid}" data-wk="${wk}" data-rep="${r&&!live?r.id:""}">${t("dlPdf")}</button></div>`:""}${status}${r&&!live?`<p class="note-hint">${t("frozen")}</p>`:""}${reportBody(sn,wk)}${submit}${decide}`;
}
function vRepHistory(){
  const mine=reports.filter(x=>x.uid===S.me).sort((a,b)=>b.wk.localeCompare(a.wk)||b.at.localeCompare(a.at));
  const seen=new Set(),list=mine.filter(x=>{if(seen.has(x.wk))return false;seen.add(x.wk);return true});
  return `<div class="head"><div class="rhead"><h1>${t("repTitle")}</h1><p class="muted">${esc(me().name)}</p></div><button class="btn" data-act="go-tasks">${t("backToTasks")}</button></div>
   <div class="tabs" role="group"><button data-act="rp-tab" data-v="week" aria-pressed="false">${t("repWeekTab")}</button><button data-act="rp-tab" data-v="hist" aria-pressed="true">${t("repHistTab")}</button></div>
   <div class="rows">${list.length?list.map(r=>`<button class="rrow" data-act="rep-open" data-id="${r.id}"><span style="min-width:0"><b class="num">${esc(wkLabel(r.wk))}</b><br><span class="cap muted num">${repSum(r)}</span>${r.status==="returned"&&r.comment?`<br><span class="cap late">${esc(r.comment)}</span>`:""}</span><span>${statusChip(r)}</span></button>`).join(""):`<p class="empty" style="border:0">${t("histEmpty")}</p>`}</div>`;
}
/* managers and admin: filter by person and week, who has not sent for that week, late tag */
function vReports(){
  const m=me(),mine=reports.filter(r=>r.uid!==S.me&&U(r.uid)&&(m.role==="admin"||["staff","supervisor","assistant"].includes(U(r.uid).role)));
  const f=mine.filter(r=>(!S.rpWho||r.uid===S.rpWho)&&(!S.rpWk||r.wk===S.rpWk));
  const tab=(v,l)=>`<button data-act="rtab" data-v="${v}" aria-pressed="${S.rTab===v}">${l} (${f.filter(r=>r.status===v).length})</button>`;
  const list=f.filter(r=>r.status===S.rTab).sort((a,b)=>b.at.localeCompare(a.at));
  const nwk=S.rpWk||LWK;
  const who=users.filter(u=>mustReport(u)&&u.id!==S.me&&(m.role==="admin"||["staff","supervisor","assistant"].includes(u.role)));
  const need=who.filter(u=>(!S.rpWho||u.id===S.rpWho)&&!repSent(repFor(u.id,nwk)));
  const wks=[...new Set(mine.map(r=>r.wk).concat([LWK]))].sort().reverse();
  return `<div class="head"><h1>${t("reports")}</h1></div>
   <div class="calfil"><select data-rp="rpWho" aria-label="${t("colPerson")}"><option value="">${t("allPeople")}</option>${who.map(u=>`<option value="${u.id}" ${S.rpWho===u.id?"selected":""}>${esc(u.name)}</option>`).join("")}</select>
    <select data-rp="rpWk" aria-label="${t("repWeekTab")}"><option value="">${t("allWeeks")}</option>${wks.map(w=>`<option value="${w}" ${S.rpWk===w?"selected":""}>${esc(wkLabel(w))}</option>`).join("")}</select></div>
   <div class="tabs">${tab("pending",t("stPending"))}${tab("approved",t("stApproved"))}${tab("returned",t("stReturned"))}</div>
   <p class="muted">${need.length?fill(t("notSentWk"),esc(wkLabel(nwk)),need.map(u=>esc(u.name)).join(", ")):fill(t("allSentWk"),esc(wkLabel(nwk)))}</p>
   <div class="rows">${list.length?list.map(r=>`<button class="rrow" data-act="rep-open" data-id="${r.id}"><span class="nm" style="display:flex;gap:10px;align-items:center;min-width:0"><span class="av">${avIn(U(r.uid))}</span><span style="min-width:0"><b>${esc(U(r.uid).name)}</b><br><span class="cap muted num">${wkLabel(r.wk)} · ${repSum(r)}</span></span></span><span>${statusChip(r)}</span></button>`).join(""):`<p class="empty" style="border:0">${t("noReports")}</p>`}</div>`;
}

document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["rp-tab","rp-move","rp-hist"].includes(a))return;e.preventDefault();e.stopImmediatePropagation();
  if(a==="rp-tab"){S.repTab=b.dataset.v;S.repId=null;if(S.repTab==="week"&&!S.repWk)S.repWk=defaultRepWk()}
  if(a==="rp-move"){const w=wkShift(S.repWk||defaultRepWk(),+b.dataset.d);S.repWk=w>WK0?WK0:w;S.repId=null}
  if(a==="rp-hist"){S.repTab="hist";S.repId=null;S.view="report"}
  render();scrollTo(0,0)},true);
document.addEventListener("change",e=>{const el=e.target;if(!el.dataset||!el.dataset.rp)return;e.stopImmediatePropagation();S[el.dataset.rp]=el.value;render()},true);

/* "My report" in the menu for everyone who sends a weekly report (staff, supervisor, assistant manager, manager) */
Object.assign(T.en,{n_report:"My report"});Object.assign(T.km,{n_report:"របាយការណ៍ខ្ញុំ"});
NI.report='<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>';
for(const r of ["staff","supervisor","assistant","manager"]){const n=NAV[r];if(!n||n.includes("report"))continue;const i=n.indexOf("calendar");n.splice(i>=0?i+1:1,0,"report")}
document.addEventListener("click",e=>{const b=e.target.closest('[data-act="nav"][data-v="report"]');if(!b)return;S.repId=null;S.repTab="week";S.repWk=defaultRepWk();S.repNote=""},true);
