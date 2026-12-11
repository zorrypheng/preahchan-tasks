/* ---------- Shooting page: every scheduled shoot in one place ----------
   Mine (default) or everyone's. Today, coming up, shoot day passed but not finished, no date yet, and past shoots.
   Each shoot shows how many shots are done (and the must-have ones), the storyboard approval and the equipment,
   with buttons to the shot list, shoot mode, equipment and the task. */
Object.assign(T.en,{n_shooting:"Shooting",spT:"Shooting",spMine:"My shoots",spAll:"Everyone",spUp:"Upcoming",spPast:"Past",spToday:"Today",spTomorrow:"Tomorrow",
  spLate:"Shoot day passed, not finished yet",spNoDate:"No date yet",spNone:"No shoots here.",spWeek:"Next 7 days: {a} shoots · {b} of {c} shots done",
  spShots:"{a} of {b} shots done",spMust:"★ must-have {a}/{b}",spRetake:"{a} retake",spNoShots:"No shot list yet",spMake:"Make shot list",spList:"Shot list",spShoot:"Shoot mode",spTask:"Open task",
  spGear:"🎒 Equipment",spGearNone:"No packing list",spFinished:"Finished ✓",spStage:"Stage now: {a}"});
Object.assign(T.km,{n_shooting:"ការថត",spT:"ការថត",spMine:"ការថតរបស់ខ្ញុំ",spAll:"ទាំងអស់គ្នា",spUp:"ខាងមុខ",spPast:"កន្លងមក",spToday:"ថ្ងៃនេះ",spTomorrow:"ថ្ងៃស្អែក",
  spLate:"ផុតថ្ងៃថតហើយ តែមិនទាន់បញ្ចប់",spNoDate:"មិនទាន់មានថ្ងៃ",spNone:"គ្មានការថតនៅទីនេះ។",spWeek:"7 ថ្ងៃខាងមុខ៖ ការថត {a} · ថតរួច {b} ក្នុង {c}",
  spShots:"ថតរួច {a} ក្នុង {b}",spMust:"★ ចាំបាច់ {a}/{b}",spRetake:"ថតឡើងវិញ {a}",spNoShots:"មិនទាន់មានបញ្ជីការថត",spMake:"បង្កើតបញ្ជីការថត",spList:"បញ្ជីការថត",spShoot:"របៀបថត",spTask:"បើកភារកិច្ច",
  spGear:"🎒 ឧបករណ៍",spGearNone:"គ្មានបញ្ជីរៀបចំ",spFinished:"បានបញ្ចប់ ✓",spStage:"ដំណាក់កាលឥឡូវ៖ {a}"});

let spStats=null,spLoading=false;
/* shot counts for every task with shots that this person can see */
async function spLoad(){if(spLoading)return;spLoading=true;
  try{const r=await pb.collection("shots").getFullList({fields:"task,status,must",batch:1000});const m={};
    r.forEach(s=>{const x=m[s.task]||(m[s.task]=[]);x.push({status:s.status||"todo",must:!!s.must})});spStats=m}catch(e){spStats={}}
  spLoading=false;if(S.view==="shooting")render()}
function spCount(tid){const l=shotsBy[tid]||(spStats||{})[tid]||[];const must=l.filter(s=>s.must);
  return {n:l.length,done:l.filter(s=>s.status==="shot"||s.status==="skip").length,retake:l.filter(s=>s.status==="retake").length,must:must.length,mustDone:must.filter(s=>s.status==="shot"||s.status==="skip").length}}
/* one entry per task and scheduled stage: dated, or still ahead without a date */
function spShoots(){const out=[];
  tasks.forEach(k=>{const f=taskFlowOf(k),ci=f.findIndex(s=>s.id===k.stage),sc=schedOfTask(k);
    schedStagesOf(f).forEach(s=>{const i=f.findIndex(x=>x.id===s.id),ahead=k.status!=="done"&&(ci<0||i>=ci),x=sc[s.id]||{},at=x.at||"";
      if(!at&&!ahead)return;out.push({k,s,at,day:at.slice(0,10),time:at.slice(11,16),end:x.end||"",place:x.place||"",ahead,people:stagePeopleOf(k,s.id)})})});
  return out}
const spDay=d=>d===TODAY?t("spToday"):d===iso(addDays(new Date(TODAY+"T00:00:00"),1))?t("spTomorrow"):new Date(d+"T00:00").toLocaleDateString(S.lang==="km"?"km-KH":"en-GB",{weekday:"short",day:"numeric",month:"short"});
function spCard(x){const k=x.k,c=spCount(k.id),g=gearOfTask(k,x.s.id),st=g&&g.state||"";
  const pct=c.n?Math.round(c.done/c.n*100):0;
  const gearChip=st==="out"?`<span class="chip overdue">${fill(t("gearOutChip"),esc((U(g.out_by)||{name:"?"}).name))}</span>`:st==="back"?`<span class="chip done">${t("gearBackChip")}</span>`:st==="plan"?`<span class="chip todo">${t("gearPlan")}</span>`:"";
  const sb=c.n&&x.ahead?(k.sbOkAt?`<span class="chip done">✅ ${t("shTabBoard")}</span>`:`<span class="chip overdue">${t("shNotOk")}</span>`):"";
  const gearBtn=x.ahead||st==="out"?(st==="out"?((g.out_by===S.me||isTaskMgr(me()))?`<button class="btn small" data-act="gear-in" data-id="${k.id}" data-sid="${x.s.id}" data-from="page">${t("gearInB")}</button>`:"")
    :st==="plan"&&(g.items||[]).length+(g.extras||[]).length?`<button class="btn small" data-act="gear-out" data-id="${k.id}" data-sid="${x.s.id}" data-from="page">${t("gearOutB")}</button>`
    :`<button class="btn small" data-act="gear-list" data-id="${k.id}" data-sid="${x.s.id}" data-from="page">${t("spGear")}</button>`):"";
  const loading=!spStats&&!shotsBy[k.id];
  const main=c.n?`<button class="btn small primary" data-act="sp-shots" data-id="${k.id}" data-v="${x.ahead?"shoot":"list"}">${t(x.ahead?"spShoot":"spList")}</button>`
    :x.ahead&&!loading?`<button class="btn small primary" data-act="sp-shots" data-id="${k.id}" data-v="list">${t("spMake")}</button>`:"";
  const gearOut=st==="out"&&gearBtn?gearBtn:"";
  const more=[c.n&&x.ahead?`<button class="btn small" data-act="sp-shots" data-id="${k.id}" data-v="list">${t("spList")}</button>`:"",gearOut?"":gearBtn,`<button class="btn small" data-act="sp-task" data-id="${k.id}">${t("spTask")}</button>`].filter(Boolean);
  return `<div class="spcard ${x.ahead?"":"past"}" data-spcard="${k.id}">
   <div class="sptime num">${x.time?esc(x.time)+(x.end?`<br><span class="cap muted">${esc(x.end)}</span>`:""):"—"}</div>
   <div class="spmain"><div><b>${esc(k.title)}</b>${k.client?` <span class="cap muted">· ${esc(C(k.client))}</span>`:""} <span class="chip stg"><i class="sdot sc-${x.s.color||"gray"}"></i>🎬 ${esc(nm(x.s))}</span>${x.ahead?"":` <span class="chip done">${t("spFinished")}</span>`}</div>
    <div class="cap muted">${[x.place?"📍 "+esc(x.place):"",x.people.map(id=>esc((U(id)||{name:"?"}).name)).join(", ")].filter(Boolean).join(" · ")}${x.ahead&&k.stage!==x.s.id&&ST(k.stage)?` · ${fill(t("spStage"),esc(nm(ST(k.stage))))}`:""}</div>
    ${loading?`<div class="spprog">${skel("100%",10)}${skel("40%",12)}</div>`:c.n?`<div class="spprog"><div class="shprog"><div style="width:${pct}%"></div></div><span class="cap"><b>${fill(t("spShots"),c.done,c.n)}</b>${c.must?` · ${fill(t("spMust"),c.mustDone,c.must)}`:""}${c.retake?` · <span class="late">${fill(t("spRetake"),c.retake)}</span>`:""}</span></div>`:`<div class="cap muted">${t("spNoShots")}</div>`}
    ${sb||gearChip?`<div class="spchips">${sb}${gearChip}</div>`:""}
    <div class="row-acts spacts">${main}${gearOut}<details class="more"><summary class="btn small" aria-label="${t("nMore")}">⋯</summary><div class="moremenu">${more.join("")}</div></details></div></div></div>`}
function vShooting(){if(!spStats)spLoad();if(typeof gearReady==="function")gearReady();
  const tab=S.spTab||"up";let list=spShoots();
  const others=list.some(x=>!x.people.includes(S.me)),mine=others&&S.spWho!=="all";if(mine)list=list.filter(x=>x.people.includes(S.me));
  const week=iso(addDays(new Date(TODAY+"T00:00:00"),7));
  const wk=list.filter(x=>x.ahead&&x.day&&x.day>=TODAY&&x.day<=week),wc=wk.reduce((a,x)=>{const c=spCount(x.k.id);a.d+=c.done;a.n+=c.n;return a},{d:0,n:0});
  const grp=(h,items)=>items.length?`<h3 class="eqcat">${h}</h3><div class="spgrid">${items.map(spCard).join("")}</div>`:"";
  let body="";
  if(tab==="up"){const up=list.filter(x=>x.ahead||x.day===TODAY);
    const late=up.filter(x=>x.day&&x.day<TODAY).sort((a,b)=>a.at.localeCompare(b.at)),dated=up.filter(x=>x.day&&x.day>=TODAY).sort((a,b)=>a.at.localeCompare(b.at)),nodate=up.filter(x=>!x.day);
    const days=[...new Set(dated.map(x=>x.day))];
    body=grp("⚠️ "+t("spLate"),late)+days.map(d=>grp(esc(spDay(d)),dated.filter(x=>x.day===d))).join("")+grp(t("spNoDate"),nodate);
  }else{const from=iso(addDays(new Date(TODAY+"T00:00:00"),-90)),past=list.filter(x=>!x.ahead&&x.day&&x.day>=from&&x.day!==TODAY).sort((a,b)=>b.at.localeCompare(a.at));
    const days=[...new Set(past.map(x=>x.day))];body=days.map(d=>grp(esc(spDay(d)),past.filter(x=>x.day===d))).join("")}
  const tb=(k,v,l)=>`<button data-act="sp-f" data-k="${k}" data-v="${v}" aria-pressed="${(k==="spWho"?(S.spWho||"me"):(S.spTab||"up"))===v}">${l}</button>`;
  return `<div class="head"><h1>${t("spT")}</h1></div>
   <p class="muted">${fill(t("spWeek"),wk.length,wc.d,wc.n)}</p>
   <div class="calfil">${others?`<div class="tabs" role="group">${tb("spWho","me",t("spMine"))}${tb("spWho","all",t("spAll"))}</div>`:""}<div class="tabs" role="group">${tb("spTab","up",t("spUp"))}${tb("spTab","past",t("spPast"))}</div></div>
   ${body||`<p class="muted">${t("spNone")}</p>`}`}
/* tapping the card (not a button) opens the task; a click elsewhere closes open ⋯ menus */
document.addEventListener("click",e=>{document.querySelectorAll("details.more[open]").forEach(d=>{if(!d.contains(e.target))d.open=false});
  const c=e.target.closest("[data-spcard]");if(!c||e.target.closest("button,a,summary,details,input,select"))return;
  e.preventDefault();e.stopImmediatePropagation();S.dlg={type:"task",id:c.dataset.spcard};render()},true);
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(a==="nav"&&b.dataset.v==="shooting"){spStats=null;return}
  if(!["sp-f","sp-shots","sp-task"].includes(a))return;e.preventDefault();e.stopImmediatePropagation();
  if(a==="sp-f"){S[b.dataset.k]=b.dataset.v;render();return}
  if(a==="sp-task"){S.dlg={type:"task",id:b.dataset.id};render();return}
  if(a==="sp-shots"){const id=b.dataset.id;S.dlg={type:"shots",id,tab:b.dataset.v,from:"page"};loadShots(id,true).then(()=>{if(b.dataset.v==="shoot"&&typeof shPrefetch==="function")shPrefetch(id)});render()}},true);

/* menu: right after Calendar, for everyone */
NI.shooting='<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>';
for(const r of Object.keys(NAV)){const n=NAV[r];if(n.includes("shooting"))continue;const i=n.indexOf("calendar");n.splice(i>=0?i+1:Math.min(1,n.length),0,"shooting")}
