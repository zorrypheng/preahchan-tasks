/* ===== Workflow: statuses, task types, positions, Kanban, hand-off, Settings ===== */
Object.assign(T.en,{hoursSet:"Hours when finishing",hoursAuto:"Automatic",hours_required:"Hours required",hours_optional:"Hours optional",hours_none:"Record only (no hours)",defPos:"Suggested position",workersT:"Who works on this stage",workersHelp:"Tick the positions. Only people with these positions are offered for this stage in the stage plan. None ticked = everyone.",editTeam:"Edit team",teamOfT:"Team",teamSaved:"Team saved",noTeam:"No team yet",teamHelpSup:"Tick the staff this supervisor looks after. The supervisor can see and assign their tasks.",supBy:"Supervisor",pickOne:"Choose…",fillIn:"Please fill in: {a}.",listV:"List",kanbanV:"Kanban",mine:"Mine",teamV:"Team",type:"Type",anyType:"Any type",noType:"No type",
 otherStages:"Other stages",otherHelp:"These cards are in statuses your position doesn't handle. You can open them but not move them.",
 moveTo:"Move to…",nextStep:"Move to next status",movedTo:"Moved to {a}",cantMove:"Your position can't move tasks to {a}.",cantMoveHow:"Use Finish to pass it on, or ask an admin to add this stage to your position (Settings → Positions).",lastStep:"This task is already at its last status.",
 handoffT:"Hand off to someone who handles {a}?",handoffHelp:"{a}'s position doesn't cover {b}. Choose who takes it next. They will be notified.",
 keepWith:"Keep it with {a}",noHandoff:"Nobody has a position that handles {a} yet. Add one in Settings → Positions.",handedTo:"Handed off to {a}",
 n_settings:"Settings",settings:"Settings",statusesT:"Statuses",typesT:"Task types",positionsT:"Positions",
 settingsHelp:"Set up your team's workflow. Changes apply to everyone straight away.",
 addStatus:"Add status",addType:"Add task type",addPosition:"Add position",nameEn:"Name (English)",nameKm:"Name (Khmer)",colour:"Colour",
 finished:"Final status: the task is complete (moves to Completed; repeating tasks make their next copy)",workflowSteps:"Statuses this task type goes through",
 typesWorked:"Task types this position works on",statusesSeen:"Statuses this position can see and move cards into",estDefault:"Default estimate (hours)",
 peopleN:"{a} people",saveT:"Save",deleteT:"Delete",savedT:"Saved",up:"Move up",down:"Move down",editT:"Edit",
 positionsF:"Positions",noPos:"No position yet",editPos:"Edit positions",posSaved:"Positions saved",finishedWeek:"Finished this week",
 dragHint:"Drag cards between columns, or use Move to on each card.",nameReq:"Enter a name.",usedBy:"Used by {a} tasks",
 inUse:"Tasks still use this. Move them to another status or type first.",finishedTag:"Finished",stepsN:"{a} statuses",typesN:"{a} types"});
Object.assign(T.km,{hoursSet:"ម៉ោងពេលបញ្ចប់",hoursAuto:"ស្វ័យប្រវត្តិ",hours_required:"ត្រូវការម៉ោង",hours_optional:"ម៉ោងស្រេចចិត្ត",hours_none:"កត់ត្រាតែប៉ុណ្ណោះ (គ្មានម៉ោង)",defPos:"តួនាទីណែនាំ",workersT:"អ្នកធ្វើដំណាក់កាលនេះ",workersHelp:"ធីកតួនាទី។ មានតែអ្នកមានតួនាទីទាំងនេះប៉ុណ្ណោះ ដែលត្រូវបានផ្តល់ជូនក្នុងផែនការដំណាក់កាល។ មិនធីក = ទាំងអស់គ្នា។",editTeam:"កែក្រុម",teamOfT:"ក្រុម",teamSaved:"បានរក្សាទុកក្រុម",noTeam:"មិនទាន់មានក្រុម",teamHelpSup:"ធីកបុគ្គលិកដែលអ្នកត្រួតពិនិត្យនេះមើលការខុសត្រូវ។ អ្នកត្រួតពិនិត្យអាចមើល និងចាត់តាំងការងាររបស់ពួកគេ។",supBy:"អ្នកត្រួតពិនិត្យ",pickOne:"សូមជ្រើសរើស…",fillIn:"សូមបំពេញ៖ {a}។",listV:"បញ្ជី",kanbanV:"Kanban",mine:"របស់ខ្ញុំ",teamV:"ក្រុម",type:"ប្រភេទ",anyType:"គ្រប់ប្រភេទ",noType:"គ្មានប្រភេទ",
 otherStages:"ដំណាក់កាលផ្សេងទៀត",otherHelp:"កាតទាំងនេះស្ថិតក្នុងស្ថានភាពដែលតួនាទីរបស់អ្នកមិនទទួលខុសត្រូវ។ អ្នកអាចបើកមើលបាន ប៉ុន្តែមិនអាចផ្លាស់ទីបានទេ។",
 moveTo:"ផ្លាស់ទៅ…",nextStep:"ផ្លាស់ទៅស្ថានភាពបន្ទាប់",movedTo:"បានផ្លាស់ទៅ {a}",cantMove:"តួនាទីរបស់អ្នកមិនអាចផ្លាស់ភារកិច្ចទៅ {a} បានទេ។",cantMoveHow:"ប្រើ បញ្ចប់ ដើម្បីបញ្ជូនបន្ត ឬសុំអ្នកគ្រប់គ្រងបន្ថែមដំណាក់កាលនេះទៅតួនាទីរបស់អ្នក (ការកំណត់ → តួនាទី)។",lastStep:"ភារកិច្ចនេះនៅស្ថានភាពចុងក្រោយហើយ។",
 handoffT:"ប្រគល់ទៅអ្នកទទួលខុសត្រូវ {a}?",handoffHelp:"តួនាទីរបស់ {a} មិនគ្របដណ្តប់ {b} ទេ។ សូមជ្រើសរើសអ្នកបន្ត។ ពួកគេនឹងទទួលដំណឹង។",
 keepWith:"ទុកនៅជាមួយ {a}",noHandoff:"មិនទាន់មាននរណាម្នាក់មានតួនាទីសម្រាប់ {a} ទេ។ សូមបន្ថែមក្នុង ការកំណត់ → តួនាទី។",handedTo:"បានប្រគល់ទៅ {a}",
 n_settings:"ការកំណត់",settings:"ការកំណត់",statusesT:"ស្ថានភាព",typesT:"ប្រភេទភារកិច្ច",positionsT:"តួនាទី",
 settingsHelp:"រៀបចំលំហូរការងាររបស់ក្រុម។ ការផ្លាស់ប្តូរមានប្រសិទ្ធភាពចំពោះគ្រប់គ្នាភ្លាមៗ។",
 addStatus:"បន្ថែមស្ថានភាព",addType:"បន្ថែមប្រភេទភារកិច្ច",addPosition:"បន្ថែមតួនាទី",nameEn:"ឈ្មោះ (អង់គ្លេស)",nameKm:"ឈ្មោះ (ខ្មែរ)",colour:"ពណ៌",
 finished:"ស្ថានភាពចុងក្រោយ៖ ភារកិច្ចបានបញ្ចប់ (ទៅផ្នែកបានបញ្ចប់ ភារកិច្ចធ្វើម្តងទៀតបង្កើតច្បាប់ចម្លងបន្ទាប់)",workflowSteps:"ស្ថានភាពដែលប្រភេទភារកិច្ចនេះឆ្លងកាត់",
 typesWorked:"ប្រភេទភារកិច្ចដែលតួនាទីនេះធ្វើ",statusesSeen:"ស្ថានភាពដែលតួនាទីនេះអាចមើល និងផ្លាស់កាតចូល",estDefault:"ម៉ោងប៉ាន់ស្មានលំនាំដើម",
 peopleN:"{a} នាក់",saveT:"រក្សាទុក",deleteT:"លុប",savedT:"បានរក្សាទុក",up:"ផ្លាស់ឡើង",down:"ផ្លាស់ចុះ",editT:"កែ",
 positionsF:"តួនាទី",noPos:"មិនទាន់មានតួនាទី",editPos:"កែតួនាទី",posSaved:"បានរក្សាទុកតួនាទី",finishedWeek:"បានបញ្ចប់សប្តាហ៍នេះ",
 dragHint:"អូសកាតរវាងជួរឈរ ឬប្រើ ផ្លាស់ទៅ នៅលើកាតនីមួយៗ។",nameReq:"សូមបញ្ចូលឈ្មោះ។",usedBy:"ប្រើដោយភារកិច្ច {a}",
 inUse:"នៅមានភារកិច្ចប្រើវានៅឡើយ។ សូមផ្លាស់ពួកវាទៅស្ថានភាព ឬប្រភេទផ្សេងជាមុនសិន។",finishedTag:"បានបញ្ចប់",stepsN:"{a} ស្ថានភាព",typesN:"{a} ប្រភេទ"});

const statuses=[],ttypes=[],positions=[];
Object.assign(S,{mode:"list",scope:"mine",fType:"any",setTab:"statuses"});
try{const m=localStorage.getItem("pc-mode");if(m==="kanban"||m==="list")S.mode=m}catch(e){}
NAV.admin.push("settings");NAV.admin.splice(NAV.admin.indexOf("dash")+1,0,"tasks","team");
NI.settings='<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>';
BLOCKING.push("stEdit","ttEdit","poEdit","upos","handoff","uteam");
/* Roles: admin and manager see everyone; a supervisor sees the staff the admin put in their team */
const isMgr=u=>!!u&&(u.role==="admin"||u.role==="manager");
const teamOf=uid=>users.filter(x=>x.active&&(x.supervisors||[]).includes(uid));
/* people this user may give a task to (besides themselves) */
function assignables(){const m=me();if(isTaskMgr(m))return users.filter(u=>u.active&&u.id!==m.id);if(m.role==="supervisor")return teamOf(m.id);return []}
const STCOLORS=["gray","blue","purple","orange","yellow","pink","teal","navy","green","red"];

const ST=id=>statuses.find(s=>s.id===id),TT=id=>ttypes.find(x=>x.id===id),PO=id=>positions.find(p=>p.id===id);
const nm=o=>o?(S.lang==="km"&&o.name_km?o.name_km:o.name):"";
const sortedSt=()=>statuses.slice().sort((a,b)=>a.sort-b.sort);
function flowOf(typeId){const tp=TT(typeId);return sortedSt().filter(s=>!tp||!tp.statuses.length||tp.statuses.includes(s.id))}
function posOf(uid){const u=U(uid);return u?(u.positions||[]).map(PO).filter(Boolean):[]}
/* does this person's position cover the stage (no position = every stage); admin and manager may move tasks to any stage */
function coversStage(stageId,uid){const u=U(uid);if(!u)return false;if(u.role==="admin")return true;const ps=posOf(uid);if(!ps.length)return true;return ps.some(p=>p.statuses.includes(stageId))}
function seesStage(stageId,uid){uid=uid||S.me;return isMgr(U(uid))||coversStage(stageId,uid)}
function myStages(){return sortedSt().filter(s=>seesStage(s.id))}
function myTypes(){const u=me(),ps=posOf(S.me);if(u.role==="admin"||!ps.length)return ttypes.slice();const ids=new Set(ps.flatMap(p=>p.types));return ttypes.filter(x=>ids.has(x.id))}
const doneStageOf=typeId=>flowOf(typeId).find(s=>s.done)||sortedSt().find(s=>s.done)||null;
function nextStageOf(k){const f=taskFlowOf(k),i=f.findIndex(s=>s.id===k.stage);return i>=0?(f[i+1]||null):(f[0]||null)}
function stageChip(k){const s=ST(k.stage);if(!s){const x=stat(k);return `<span class="chip ${x}">${t(x)}</span>`}return `<span class="chip sc-${s.color||"gray"}">${esc(nm(s))}</span>`}

/* ---------- task list ---------- */
function taskCard(k,showWho){
  const s=stat(k),mine=k.by===k.to,nx=nextStageOf(k);
  return `<article class="task ${s==="done"?"isdone":""}">
   ${s==="done"?`<button class="check" data-act="toggle" data-id="${k.id}" aria-pressed="true" aria-label="${t("reopen")}: ${esc(k.title)}"></button>`
     :`<button class="check" data-act="next" data-id="${k.id}" aria-pressed="false" title="${esc(nx?t("nextStep")+": "+nm(nx):t("lastStep"))}" aria-label="${esc((nx?t("nextStep")+": "+nm(nx):t("lastStep"))+" · "+k.title)}"></button>`}
   <button class="open" data-act="open" data-id="${k.id}"><h3>${esc(k.title)}</h3>
    <span class="meta"><span class="${s==="overdue"?"late":""}">${dueText(k)}</span>
     <span>${showWho?esc(U(k.to).name):(mine?t("own"):t("from")+" "+esc(U(k.by).name))}</span>
     ${typeLabel(k)?`<span>${esc(typeLabel(k))}</span>`:""}<span class="pr ${k.prio}">${t(k.prio)}</span>${timeMeta(k)}${attCount(k)}${delChip(k)}${postChip(k)}${k.client?`<span>${esc(C(k.client))}</span>`:""}${k.repeat?`<span>🔁 ${esc(repeatLabel(k))}</span>`:""}${k.comments.length?`<span>${k.comments.length} ${t("comments").toLowerCase()}</span>`:""}</span></button>
   ${s==="done"?`<button class="btn small" data-act="reopen" data-id="${k.id}">${t("reopen")}</button>`:stageChip(k)}</article>`;
}
const fOn2=()=>S.fDue!=="any"||S.fPrio!=="any"||S.fClient!=="any"||S.fType!=="any";
function applyF(l){return l.filter(k=>(S.fPrio==="any"||k.prio===S.fPrio)&&(S.fClient==="any"||(k.client||"none")===S.fClient)&&(S.fType==="any"||(k.type||"none")===S.fType)&&
  (S.fDue==="any"||(S.fDue==="overdue"?k.status!=="done"&&k.due<TODAY:S.fDue==="today"?k.due===TODAY:S.fDue==="week"?k.due>=WK0&&k.due<=WK6:k.due>WK6)))}
function filterBar(){
  const sel=(k,lab,opts)=>`<label class="f">${lab}<select id="f-${k}" data-ch="f" data-k="${k}">${opts.map(([v,l])=>`<option value="${v}" ${S[k]===v?"selected":""}>${esc(l)}</option>`).join("")}</select></label>`;
  return `<div class="filters">${sel("fDue",t("due"),[["any",t("any")],["overdue",t("overdue")],["today",t("fToday")],["week",t("fWeek")],["later",t("fLater")]])}
   ${sel("fType",t("type"),[["any",t("anyType")],...ttypes.map(x=>[x.id,nm(x)]),["none",t("noType")]])}
   ${sel("fPrio",t("prio"),[["any",t("any")],["high",t("high")],["normal",t("normal")],["low",t("low")]])}
   ${sel("fClient",t("client"),[["any",t("any")],...clients.map(c=>[c.id,c.name]),["none",t("noClient")]])}
   ${fOn2()?`<button class="btn" data-act="clearf">${t("clearF")}</button>`:""}</div>`;
}
function vTasks(){
  const u=me(),kan=S.mode==="kanban",team=kan&&S.scope==="team"&&u.role!=="staff";
  const seg=`<div class="tabs" role="group"><button data-act="mode" data-v="list" aria-pressed="${!kan}">${t("listV")}</button><button data-act="mode" data-v="kanban" aria-pressed="${kan}">${t("kanbanV")}</button>
    ${kan&&u.role!=="staff"?`<span class="tsep" aria-hidden="true"></span><button data-act="scope" data-v="mine" aria-pressed="${!team}">${t("mine")}</button><button data-act="scope" data-v="team" aria-pressed="${team}">${t("teamV")}</button>`:""}</div>`;
  const head=`<div class="head"><div class="rhead"><p class="eyebrow">${greetLine()}</p><h1>${t("tasks")}</h1></div>${u.role!=="admin"?`<button class="btn" data-act="go-report">${t("rep_btn")}</button>`:""}<button class="btn primary" data-act="new">${t("addTask")}</button></div>`;
  if(kan){
    const pool=team?tasks.filter(k=>U(k.to)&&U(k.to).active):tasks.filter(k=>isOn(k,u.id));
    const list=applyF(pool.filter(k=>k.status!=="done"||(k.doneAt&&k.doneAt>=WK0)));
    return `${head}${kpiTile(u)}${seg}${filterBar()}<p class="note-hint">${t("dragHint")}</p>${vKanban(list,team)}`;
  }
  let list=tasks.filter(k=>isOn(k,u.id));
  const nDone=list.filter(k=>k.status==="done").length;
  if(S.filter==="done")list=list.filter(k=>k.status==="done").sort((a,b)=>b.doneAt.localeCompare(a.doneAt));
  else{list=sortT(list.filter(k=>k.status!=="done"));if(S.filter==="mgr")list=list.filter(k=>k.by!==u.id); if(S.filter==="own")list=list.filter(k=>k.by===u.id)}
  list=applyF(list);
  const tab=(f,l)=>`<button data-act="filter" data-f="${f}" aria-pressed="${S.filter===f}">${l}</button>`;
  return `${head}${kpiTile(u)}${seg}
   <div class="tabs">${tab("all",t("openTab"))}${!isTaskMgr(u)?tab("mgr",t("fromMgr")):""}${!isTaskMgr(u)?tab("own",t("own")):""}${tab("done",t("doneTab")+" ("+nDone+")")}</div>
   ${filterBar()}
   <div class="list">${list.length?list.map(k=>taskCard(k)).join(""):`<p class="empty">${t(fOn2()?"noMatch":S.filter==="done"?"noneDone":"none")}</p>`}</div>`;
}

/* ---------- Kanban ---------- */
function kCard(k,team,inOther){
  const s=stat(k),cols=new Set(myStages().map(x=>x.id)),movable=!inOther&&cols.has(k.stage)&&canMoveAny(k);
  const opts=taskFlowOf(k).filter(x=>x.id!==k.stage);
  const cover=coverOf(k);
  return `<article class="kcard ${s==="overdue"?"isover":""}" draggable="${movable}" data-id="${k.id}">
    ${cover?`<img class="kcover" src="${esc(cover)}" alt="" loading="lazy" referrerpolicy="no-referrer" draggable="false" onerror="this.remove()">`:""}
    <button class="open" data-act="open" data-id="${k.id}"><b>${esc(k.title)}</b>
     <span class="meta"><span class="${s==="overdue"?"late":""}">${dueText(k)}</span>${typeLabel(k)?`<span>${esc(typeLabel(k))}</span>`:""}<span class="pr ${k.prio}">${t(k.prio)}</span>${k.est?`<span class="num">${fh(k.status==="done"&&k.spent!=null?k.spent:k.est)}</span>`:""}${attCount(k)}${delChip(k)}${postChip(k)}${k.client?`<span>${esc(C(k.client))}</span>`:""}</span>
     ${team||inOther?`<span class="kwho"><span class="av">${avIn(U(k.to))}</span>${esc(U(k.to).name)}${(k.helpers||[]).length?` <span class="cap muted">+${k.helpers.length}</span>`:""}${inOther?" · "+stageChip(k):""}</span>`:""}</button>
    ${movable&&opts.length&&k.status!=="done"?`<select class="kmove" data-x="move" data-id="${k.id}" aria-label="${t("moveTo")} ${esc(k.title)}"><option value="">${t("moveTo")}</option>${opts.map(x=>`<option value="${x.id}">${esc(nm(x))}</option>`).join("")}</select>`:""}
    ${canFinish(k)&&(k.to===S.me||!team)&&ST(k.stage)?`<button class="btn small finishmini" data-act="finish-open" data-id="${k.id}">${fill(t("finishBtn"),esc(nm(ST(k.stage))))} →</button>`:""}
  </article>`;
}
function vKanban(list,team){
  const cols=myStages(),colIds=new Set(cols.map(s=>s.id));
  const other=list.filter(k=>!colIds.has(k.stage));
  const col=s=>{const items=list.filter(k=>k.stage===s.id);
    return `<section class="kcol" data-stage="${s.id}" aria-label="${esc(nm(s))}"><header><span class="kdot sc-${s.color||"gray"}"></span><b>${esc(nm(s))}</b>${s.done?`<span class="cap muted">${t("finishedWeek")}</span>`:""}<span class="kcount num">${items.length}</span></header>
      <div class="kitems">${items.map(k=>kCard(k,team,false)).join("")||`<p class="kempty" aria-hidden="true"></p>`}</div></section>`};
  return `<div class="kboard">${cols.map(col).join("")}
    ${other.length?`<section class="kcol kother"><header><b>${t("otherStages")}</b><span class="kcount num">${other.length}</span></header><p class="cap muted">${t("otherHelp")}</p><div class="kitems">${other.map(k=>kCard(k,team,true)).join("")}</div></section>`:""}</div>`;
}

/* ---------- task dialogs ---------- */
function dTask(){
  const k=tasks.find(x=>x.id===S.dlg.id),s=stat(k),m=me(),flow=taskFlowOf(k);
  const types=ttypes.filter(x=>myTypes().includes(x)||x.id===k.type);
  return `${taskTitle(k,s==="done"?`<span class="chip done">${t("done")}</span>`:stageChip(k))}${delBanner(k)}
   <p class="meta"><span class="${s==="overdue"?"late":""}">${dueText(k)}</span><span>${k.by===k.to?t("own"):t("from")+" "+esc(U(k.by).name)}</span><span>${esc(U(k.to).name)}</span><span class="pr ${k.prio}">${t("prio")}: ${t(k.prio)}</span>${timeMeta(k)}${k.repeat?`<span>🔁 ${esc(repeatLabel(k))}</span>`:""}</p>
   ${stageBlock(k)}${editStagesBlock(k)}${schedBlockTask(k)}
   <div class="two">${canMoveAny(k)?`<label class="f">${t("moveStage")}<select id="tk-stage" data-x="stage">${flow.filter(x=>x.id===k.stage||canMoveTo(k,x.id)).map(x=>`<option value="${x.id}" ${x.id===k.stage?"selected":""}>${esc(nm(x))}</option>`).join("")}${!ST(k.stage)?`<option value="" selected>${t(stat(k))}</option>`:""}</select></label>`:""}
    <label class="f">${t("type")}<select id="tk-type" data-x="ttype"><option value="">${t("noType")}</option>${types.map(x=>`<option value="${x.id}" ${x.id===k.type?"selected":""}>${esc(nm(x))}</option>`).join("")}</select></label></div>
   ${m.role!=="staff"?`<label class="f">${t("reassign")}<select id="re-to" data-ch="reassign">${(isTaskMgr(m)?people():[m,...teamOf(m.id),U(k.to)].filter((u,i,a)=>u&&a.indexOf(u)===i)).map(u=>`<option value="${u.id}" ${u.id===k.to?"selected":""}>${esc(u.name)}</option>`).join("")}</select></label>`:""}
   ${canPlan(k)?repeatField("tk",k.repeat,k.repeatRule):""}
   <label class="f">${t("client")}<select id="tk-client" data-ch="setclient">${clientOpts(k.client)}</select></label>
   <div class="two">${projectField(k.client,k.project,"tk-project")}${milestoneField(k.project,k.milestone,"tk-ms")}</div>${projectLink(k)}${guideBtn(k)}
   ${postFields("tk",k)}
   ${k.client?`<button class="btn small" data-act="gofiles" data-c="${k.client}" style="align-self:flex-start">${t("clientFiles")}: ${esc(C(k.client))} (${docs.filter(d=>d.area==="client"&&d.client===k.client).length})</button>`:""}
   ${descBlock(k)}
   ${attBlock(k.id)}
   <div class="stack"><span class="lab">${t("comments")}</span>
    ${k.comments.length?k.comments.map(c=>`<p class="cmt"><b>${esc(U(c.by).name)}</b><br>${esc(c.text)}</p>`).join(""):`<p class="muted cap">${t("noComments")}</p>`}
    <form class="cmtadd" data-form="comment"><input type="text" id="cm-text" maxlength="300" placeholder="${t("writeComment")}" aria-label="${t("writeComment")}" autocomplete="off"><button class="btn small">${t("addComment")}</button></form></div>
   ${reqForm()}
   <div class="acts">${delActs(k)}<button class="btn" data-act="dup">${t("dup")}</button><span class="spacer"></span>${k.status==="done"?`<button class="btn" data-act="reopen" data-id="${k.id}">${t("reopen")}</button>`:""}<button class="btn" data-act="close">${t("close")}</button></div>`;
}
function dNew(){
  const m=me(),canAssign=m.role!=="staff",types=myTypes();
  if(S.dlg.body===undefined){S.dlg.body="";S.dlg.autoTpl=""}
  if(!S.dlg.plan){S.dlg.plan={};S.dlg.estPlan={}}
  const dp=S.dlg.dup||{},ph=v=>`<option value="" ${v?"":"selected"} disabled>${t("pickOne")}</option>`;
  const who=false&&canAssign?`<label class="f">${t("assignTo")}<select id="nt-to"><option value="${m.id}" ${S.dlg.assign?"":"selected"}>${t("me")}</option>${assignables().map((u,i)=>`<option value="${u.id}" ${S.dlg.assign&&(S.expand?u.id===S.expand:i===0)?"selected":""}>${esc(u.name)}</option>`).join("")}</select></label>`:"";
  return `<h2>${S.dlg.assign?t("assignTask"):t("addTask")}</h2><p class="err" id="nt-err" role="alert" hidden></p>
   <form data-form="task" novalidate><label class="f">${t("title")}<input type="text" id="nt-title" maxlength="120" autocomplete="off" value="${esc(dp.title||"")}"></label>
   <div class="two"><label class="f">${t("type")}<select id="nt-type" data-x="ntype" required>${ph(dp.type)}${types.map(x=>`<option value="${x.id}" ${dp.type===x.id?"selected":""}>${esc(nm(x))}</option>`).join("")}<option value="__none" ${dp.type==="__none"?"selected":""}>${t("noType")}</option><option value="__custom" ${dp.type==="__custom"?"selected":""}>${t("customType")}</option></select></label>
   <label class="f">${t("client")}<select id="nt-client" data-ch="clientsel" required>${ph(dp.client)}${clientOpts(dp.client&&dp.client!=="__none"?dp.client:"").replace('<option value="">',`<option value="__none" ${dp.client==="__none"?"selected":""}>`)}${isMgr(me())?`<option value="__new">${t("newClient")}</option>`:""}</select></label></div>
   <div class="two">${projectField(S.dlg.pclient!==undefined?S.dlg.pclient:(dp.client||""),S.dlg.dupProject||"","nt-project")}${milestoneField(S.dlg.dupProject||"","","nt-ms")}</div>
   ${customBlock()}${planBlock()}${schedBlockNew()}
   <label class="f" id="nt-newwrap" hidden>${t("newClientName")}<input type="text" id="nt-newclient" maxlength="60" autocomplete="off"></label>
   <div class="stack" style="gap:6px"><span class="lab">${t("desc")}</span>${rtEditor("nt-body",S.dlg.body||"")}</div>
   ${attBlock(null)}
   <div class="two"><label class="f">${t("due")}<input type="date" id="nt-due" required value="${esc(dp.due||"")}"></label>
   <label class="f">${t("est")}<input type="number" id="nt-est" min="0.25" max="99" step="0.25" inputmode="decimal" style="width:100%" required value="${dp.est||""}"></label>
   <label class="f">${t("prio")}<select id="nt-prio" required>${ph(dp.prio)}${["normal","high","low"].map(v=>`<option value="${v}" ${dp.prio===v?"selected":""}>${t(v)}</option>`).join("")}</select></label></div>
   ${postFields("nt",null,dp)}
   ${repeatField("nt",!!dp.repeat,dp.repeatRule||"")}
   <div class="acts"><button type="button" class="btn" data-act="close">${t("cancel")}</button><button class="btn primary">${t("save")}</button></div></form>`;
}
function dHandoff(){
  const k=tasks.find(x=>x.id===S.dlg.id),s=ST(S.dlg.stage);if(!k||!s)return `<button class="btn" data-act="close">${t("close")}</button>`;
  const cands=users.filter(u=>u.active&&u.id!==k.to&&posOf(u.id).some(p=>p.statuses.includes(s.id)));
  return `<h2>${fill(t("handoffT"),esc(nm(s)))}</h2><p class="muted">${fill(t("handoffHelp"),esc(U(k.to).name),esc(nm(s)))}</p>
   ${cands.length?`<div class="stack" style="gap:8px">${cands.map(u=>`<button class="btn hopick" data-act="handoff" data-u="${u.id}"><span class="av">${avIn(u)}</span><span><b>${esc(u.name)}</b><br><span class="cap muted">${esc(posOf(u.id).map(nm).join(", "))}</span></span></button>`).join("")}</div>`
     :`<p class="empty">${fill(t("noHandoff"),esc(nm(s)))}</p>`}
   <div class="acts"><button class="btn" data-act="close">${fill(t("keepWith"),esc(U(k.to).name))}</button></div>`;
}

/* ---------- users: positions ---------- */
function posChecks(name,sel){return `<div class="ppl">${positions.map(p=>`<label class="c"><input type="checkbox" name="${name}" value="${p.id}" ${sel.includes(p.id)?"checked":""}>${esc(nm(p))}</label>`).join("")}</div>`}
function dUser(){
  return `<h2>${t("createUser")}</h2>${S.err?`<p class="err" role="alert">${S.err}</p>`:""}
   <form data-form="user"><label class="f">${t("name")}<input type="text" id="nu-name" maxlength="60" autocomplete="off"></label>
   <div class="two"><label class="f">${t("username")}<input type="text" id="nu-user" maxlength="30" autocomplete="off" autocapitalize="none"></label>
   <label class="f">${t("password")}<input type="password" id="nu-pw" maxlength="60" autocomplete="new-password"></label></div>
   <div class="two"><label class="f">${t("role")}<select id="nu-role"><option value="staff">${t("staff")}</option><option value="supervisor">${t("supervisor")}</option><option value="assistant">${t("assistant")}</option><option value="manager">${t("manager")}</option></select></label>
   <label class="f">${t("weeklyKpi")}<input type="number" id="nu-kpi" min="0" max="99" value="10" style="width:100%"></label>
   <label class="f">${t("weeklyHours")}<input type="number" id="nu-cap" min="1" max="80" value="44" style="width:100%"></label></div>
   <div class="stack" style="gap:4px"><span class="lab">${t("positionsF")}</span>${posChecks("nu-pos",[])}</div>
   <div class="acts"><button type="button" class="btn" data-act="close">${t("cancel")}</button><button class="btn primary">${t("createUser")}</button></div></form>`;
}
function vUsers(){
  const opt=(v,cur)=>`<option value="${v}" ${v===cur?"selected":""}>${t(v)}</option>`;
  return `<div class="head"><h1>${t("users")}</h1><button class="btn primary" data-act="newuser">${t("createUser")}</button></div><p class="muted">${t("usersHelp")}</p>
   <div class="rows">${users.map(u=>`<div class="urow"><div class="prow" style="padding:0;border:0;grid-template-columns:minmax(0,1fr)"><span class="nm"><span class="av">${avIn(u)}</span><span><b>${esc(u.name)}</b>${u.lbHide?` <span title="${esc(t("lbHide"))}" aria-label="${esc(t("lbHide"))}">🙈</span>`:""}<br><span class="cap muted">@${esc(u.username)}</span><br>${u.role==="supervisor"?`<span class="cap muted">${t("teamOfT")}: ${teamOf(u.id).map(x=>esc(x.name)).join(", ")||t("noTeam")}</span><br>`:""}${(u.supervisors||[]).filter(id=>U(id)).length?`<span class="cap muted">${t("supBy")}: ${(u.supervisors||[]).map(U).filter(Boolean).map(x=>esc(x.name)).join(", ")}</span><br>`:""}<span class="pchips">${posOf(u.id).map(p=>`<span class="tag">${esc(nm(p))}</span>`).join("")||`<span class="cap muted">${t("noPos")}</span>`}</span></span></span></div>
    <div class="ctl"><label class="f">${t("role")}<select id="role-${u.id}" data-ch="role" data-id="${u.id}" ${u.id===S.me?"disabled":""}>${opt("staff",u.role)}${opt("supervisor",u.role)}${opt("assistant",u.role)}${opt("manager",u.role)}${opt("admin",u.role)}</select></label>
     ${true?`<label class="f">${t("weeklyKpi")}<input type="number" id="kpi-${u.id}" min="0" max="99" value="${u.kpi}" data-ch="kpi" data-id="${u.id}"></label><label class="f">${t("weeklyHours")}<input type="number" id="cap-${u.id}" min="1" max="80" value="${u.cap}" data-ch="cap" data-id="${u.id}"></label>`:""}
     <label class="c" title="${esc(t("lbHideH"))}"><input type="checkbox" id="lbh-${u.id}" data-ch="lb_hide" data-id="${u.id}" ${u.lbHide?"checked":""}>${t("lbHide")}</label>
     <label class="c"><input type="checkbox" id="act-${u.id}" data-ch="active" data-id="${u.id}" ${u.active?"checked":""} ${u.id===S.me?"disabled":""}>${t("active")}</label>
     <button class="btn small" data-act="uedit" data-id="${u.id}">${t("editUser")}</button>
     <button class="btn small" data-act="upos-open" data-id="${u.id}">${t("editPos")}</button>
     ${u.role==="supervisor"?`<button class="btn small" data-act="uteam-open" data-id="${u.id}">${t("editTeam")}</button>`:""}
     <button class="btn small" data-act="resetpw" data-id="${u.id}">${t("resetPw")}</button></div></div>`).join("")}</div>`;
}
function dUpos(){const u=U(S.dlg.id);return `<h2>${t("editPos")}: ${esc(u.name)}</h2>${posChecks("up-pos",u.positions||[])}
  <div class="acts"><button class="btn" data-act="close">${t("cancel")}</button><button class="btn primary" data-act="upos-save">${t("saveT")}</button></div>`}

/* ---------- Settings (admin) ---------- */
function vSettings(){
  const tab=(v,l)=>`<button data-act="set-tab" data-v="${v}" aria-pressed="${S.setTab===v}">${t(l)}</button>`;
  const count=(f)=>tasks.filter(f).length;
  let body="";
  if(S.setTab==="statuses"){
    const list=sortedSt();
    body=`<div class="rows">${list.map((s,i)=>`<div class="srow"><span class="kdot sc-${s.color||"gray"}"></span><span class="sname"><b>${esc(s.name)}</b>${s.name_km?` <span class="muted">· ${esc(s.name_km)}</span>`:""}<br><span class="cap muted">${s.done?`<span class="conf">${t("finishedTag")}</span> · `:`${s.scheduled?"📅 · ":""}${s.review?"🔁 · ":""}${s.needsLink?"🔗 · ":""}${s.team?"👥 "+t("teamStage")+" · ":""}${t("hours_"+hoursMode(s,""))} · ${(s.workers||[]).length?(s.workers||[]).map(PO).filter(Boolean).map(p=>esc(nm(p))).join(", ")+" · ":""}`}${fill(t("usedBy"),count(k=>k.stage===s.id))}</span></span>
      <span class="sacts"><button class="iconbtn sm" data-act="st-move" data-id="${s.id}" data-d="-1" ${i===0?"disabled":""} aria-label="${t("up")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg></button><button class="iconbtn sm" data-act="st-move" data-id="${s.id}" data-d="1" ${i===list.length-1?"disabled":""} aria-label="${t("down")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><button class="btn small" data-act="st-edit" data-id="${s.id}">${t("editT")}</button></span></div>`).join("")}</div>
      <button class="btn primary" data-act="st-edit" data-id="" style="align-self:flex-start">${t("addStatus")}</button>`;
  }else if(S.setTab==="types"){
    body=`<div class="rows">${ttypes.map(x=>`<div class="srow"><span class="sname"><b>${esc(x.name)}</b>${x.name_km?` <span class="muted">· ${esc(x.name_km)}</span>`:""}<br><span class="flowline">${flowOf(x.id).map(s=>`<span class="chip sc-${s.color||"gray"}">${esc(nm(s))}</span>`).join('<span class="arr" aria-hidden="true">›</span>')}</span><br><span class="cap muted">${fill(t("usedBy"),count(k=>k.type===x.id))}${x.est?` · ${t("estShort")} ${fh(x.est)}`:""}</span></span>
      <span class="sacts"><button class="btn small" data-act="tt-edit" data-id="${x.id}">${t("editT")}</button></span></div>`).join("")}</div>
      <button class="btn primary" data-act="tt-edit" data-id="" style="align-self:flex-start">${t("addType")}</button>`;
  }else{
    body=`<div class="rows">${positions.map(p=>{const n=users.filter(u=>(u.positions||[]).includes(p.id)).length;
      return `<div class="srow"><span class="sname"><b>${esc(p.name)}</b>${p.name_km?` <span class="muted">· ${esc(p.name_km)}</span>`:""} <span class="cap muted">· ${fill(t("peopleN"),n)}</span><br>
       <span class="pchips">${p.types.map(TT).filter(Boolean).map(x=>`<span class="tag">${esc(nm(x))}</span>`).join("")}</span><br>
       <span class="flowline">${sortedSt().filter(s=>p.statuses.includes(s.id)).map(s=>`<span class="chip sc-${s.color||"gray"}">${esc(nm(s))}</span>`).join("")}</span></span>
       <span class="sacts"><button class="btn small" data-act="po-edit" data-id="${p.id}">${t("editT")}</button></span></div>`}).join("")}</div>
      <button class="btn primary" data-act="po-edit" data-id="" style="align-self:flex-start">${t("addPosition")}</button>`;
  }
  return `<div class="head"><h1>${t("settings")}</h1></div><p class="muted">${t("settingsHelp")}</p>
   <div class="tabs">${tab("statuses","statusesT")}${tab("types","typesT")}${tab("positions","positionsT")}${tab("holidays","holidaysT")}${tab("tggroup","tgGroupT")}</div>${S.setTab==="holidays"?holidaysTab():S.setTab==="tggroup"?tgGroupTab():body}`;
}
function nameFields(d){return `<div class="two"><label class="f">${t("nameEn")}<input type="text" id="sd-name" data-sd="name" value="${esc(d.name)}" maxlength="60" autocomplete="off"></label>
  <label class="f">${t("nameKm")}<input type="text" id="sd-km" data-sd="name_km" value="${esc(d.name_km||"")}" maxlength="80" autocomplete="off"></label></div>`}
function checks(list,key,sel){return `<div class="ppl">${list.map(o=>`<label class="c"><input type="checkbox" data-sl="${key}" value="${o.id}" ${sel.includes(o.id)?"checked":""}>${esc(nm(o))}</label>`).join("")}</div>`}
function sdActs(){return `<p class="err" id="sd-err" role="alert" hidden></p><div class="acts">${S.dlg.draft.id?`<button class="btn ${S.arm==="sd"?"danger":""}" data-act="sd-del">${S.arm==="sd"?t("confirmDel"):t("deleteT")}</button><span style="flex:1"></span>`:""}<button class="btn" data-act="close">${t("cancel")}</button><button class="btn primary" data-act="sd-save">${t("saveT")}</button></div>`}
function dStEdit(){const d=S.dlg.draft;return `<h2>${d.id?t("editT"):t("addStatus")}</h2>${nameFields(d)}
  <div class="stack" style="gap:8px"><span class="lab">${t("colour")}</span><div class="sw">${STCOLORS.map(c=>`<button type="button" class="sc-${c}" data-act="sd-color" data-c="${c}" aria-pressed="${d.color===c}" aria-label="${c}"></button>`).join("")}</div></div>
  <label class="c"><input type="checkbox" data-sd-b="done" ${d.done?"checked":""}>${t("finished")}</label>
  <label class="c"><input type="checkbox" data-sd-b="team" ${d.team?"checked":""}>👥 ${t("teamStage")}</label>
  <label class="c"><input type="checkbox" data-sd-b="scheduled" ${d.scheduled?"checked":""}>${t("schedStage")}</label>
  <label class="c"><input type="checkbox" data-sd-b="review" ${d.review?"checked":""}>${t("reviewStage")}</label>
  <label class="c"><input type="checkbox" data-sd-b="needsLink" ${d.needsLink?"checked":""}>${t("linkStage")}</label>
  <div class="two"><label class="f">${t("hoursSet")}<select data-sd="hours"><option value="">${t("hoursAuto")}</option>${["required","optional","none"].map(v=>`<option value="${v}" ${d.hours===v?"selected":""}>${t("hours_"+v)}</option>`).join("")}</select></label>
</div>
  <div class="stack" style="gap:4px"><span class="lab">${t("workersT")}</span><span class="cap muted">${t("workersHelp")}</span>${checks(positions,"workers",d.workers)}</div>${sdActs()}`}
function dTtEdit(){const d=S.dlg.draft;return `<h2>${d.id?t("editT"):t("addType")}</h2>${nameFields(d)}
  <label class="f">${t("estDefault")}<input type="number" min="0" max="99" step="0.25" data-sd="est" value="${d.est||""}" style="max-width:160px"></label>
  <label class="c"><input type="checkbox" data-sd-b="posts" ${d.posts?"checked":""}>${t("ttPosts")}</label>
  <span class="cap muted">${fill(t("ttPostsH"),esc(sortedSt().filter(s=>s.needsLink).map(nm).join(", ")||"–"))}</span>
  <div class="stack" style="gap:4px"><span class="lab">${t("workflowSteps")}</span>${checks(sortedSt(),"statuses",d.statuses)}</div>${sdActs()}`}
function dPoEdit(){const d=S.dlg.draft;return `<h2>${d.id?t("editT"):t("addPosition")}</h2>${nameFields(d)}
  <div class="stack" style="gap:4px"><span class="lab">${t("typesWorked")}</span>${checks(ttypes,"types",d.types)}</div>
  <div class="stack" style="gap:4px"><span class="lab">${t("statusesSeen")}</span>${checks(sortedSt(),"statuses",d.statuses)}</div>${sdActs()}`}

/* ---------- actions ---------- */
function canMoveAny(k){return !!k&&(isTaskMgr(me())||supervises(S.me,k.to))}
/* the next stage goes through Finish (no position limit); any other stage needs a position that covers it (same check as the server) */
function canMoveTo(k,sid){if(!k||!sid||sid===k.stage)return false;const nx=nextStageOf(k);if(nx&&nx.id===sid&&canFinish(k))return true;return canMoveAny(k)&&seesStage(sid)}
async function moveTo(k,stageId){
  const s=ST(stageId);if(!k||!s||stageId===k.stage)return;
  const nx=nextStageOf(k);
  if(nx&&nx.id===stageId&&canFinish(k)){S.dlg={type:"finish",id:k.id,back:!!(S.dlg&&S.dlg.type==="task")};render();return}
  if(!canMoveAny(k)){toast(t("useFinish"));render();return}
  if(!seesStage(stageId)){toast(fill(t("cantMove"),nm(s))+" "+t("cantMoveHow"));render();return}
  if(linkMissing(k,stageId)){S.dlg={type:"linkmove",id:k.id,stage:stageId,back:!!(S.dlg&&S.dlg.type==="task")};render();document.getElementById("lm-link")?.focus();return}
  return doMove(k,stageId);
}
async function doMove(k,stageId,extra){
  const s=ST(stageId);
  try{await pb.collection("tasks").update(k.id,Object.assign({stage:stageId},extra));await loadAll();
    if(!coversStage(stageId,k.to)){S.dlg={type:"handoff",id:k.id,stage:stageId}}
    render();toast(fill(t("movedTo"),nm(s)))}catch(e){fail(e);refresh(true)}
}
function draftFor(kind,id){
  if(kind==="stEdit"){const s=ST(id)||{name:"",name_km:"",color:"gray",done:false};return {id:s.id||null,name:s.name,name_km:s.name_km||"",color:s.color||"gray",done:!!s.done,hours:s.hours||"",pos:s.pos||"",team:!!s.team,scheduled:!!s.scheduled,review:!!s.review,needsLink:!!s.needsLink,workers:[...(s.workers||(s.pos?[s.pos]:[]))]}}
  if(kind==="ttEdit"){const x=TT(id)||{name:"",name_km:"",statuses:[],est:0};return {posts:!!x.posts,id:x.id||null,name:x.name,name_km:x.name_km||"",statuses:[...(x.statuses||[])],est:x.est||""}}
  const p=PO(id)||{name:"",name_km:"",types:[],statuses:[]};return {id:p.id||null,name:p.name,name_km:p.name_km||"",types:[...p.types],statuses:[...p.statuses]};
}
async function saveDraft(){
  const d=S.dlg.draft,kind=S.dlg.type,er=document.getElementById("sd-err");
  if(!d.name.trim()){er.textContent=t("nameReq");er.hidden=false;return}
  const col=kind==="stEdit"?"statuses":kind==="ttEdit"?"task_types":"positions";
  const data={name:d.name.trim(),name_km:(d.name_km||"").trim()};
  if(kind==="stEdit"){data.color=d.color;data.done=!!d.done;data.hours=d.hours||"";data.team=!!d.team;data.scheduled=!!d.scheduled;data.review=!!d.review;data.needs_link=!d.done&&!!d.needsLink;data.workers=positions.filter(p=>d.workers.includes(p.id)).map(p=>p.id);if(!d.id)data.sort=(sortedSt().slice(-1)[0]?.sort||0)+10}
  if(kind==="ttEdit"){data.statuses=sortedSt().filter(s=>d.statuses.includes(s.id)).map(s=>s.id);data.est=parseFloat(d.est)||0;data.posts=!!d.posts}
  if(kind==="poEdit"){data.types=d.types;data.statuses=d.statuses}
  try{d.id?await pb.collection(col).update(d.id,data):await pb.collection(col).create(data);S.dlg=null;S.arm=null;await refresh(true);toast(t("savedT"))}
  catch(e){er.textContent=(e&&e.response&&e.response.data&&e.response.data.name)?e.response.data.name.message:((e&&e.message)||"Error");er.hidden=false}
}
async function delDraft(){
  const d=S.dlg.draft,kind=S.dlg.type,col=kind==="stEdit"?"statuses":kind==="ttEdit"?"task_types":"positions";
  const used=kind==="stEdit"?tasks.some(k=>k.stage===d.id):kind==="ttEdit"?tasks.some(k=>k.type===d.id):false;
  const er=document.getElementById("sd-err");if(used){er.textContent=t("inUse");er.hidden=false;S.arm=null;return}
  try{await pb.collection(col).delete(d.id);S.dlg=null;S.arm=null;await refresh(true);toast(t("deleted"))}catch(e){er.textContent=(e&&e.message)||"Error";er.hidden=false}
}

document.addEventListener("click",async e=>{
  const b=e.target.closest("[data-act]");if(!b||!S.me)return;
  const a=b.dataset.act,id=b.dataset.id,stop=()=>{e.stopImmediatePropagation();e.preventDefault()};
  switch(a){
    case "mode":stop();S.mode=b.dataset.v;try{localStorage.setItem("pc-mode",S.mode)}catch(x){}render();return;
    case "scope":stop();S.scope=b.dataset.v;render();return;
    case "clearf":S.fType="any";return;
    case "next":{stop();const k=tasks.find(x=>x.id===id);const nx=k&&nextStageOf(k);if(!nx){toast(t("lastStep"));return}if(!canFinish(k)){toast(t("useFinish"));return}S.dlg={type:"finish",id:k.id};render();return}
    case "handoff":{stop();const k=tasks.find(x=>x.id===S.dlg.id),u=U(b.dataset.u);S.dlg=null;
      run(()=>pb.collection("tasks").update(k.id,{assignee:u.id}),fill(t("handedTo"),u.name));return}
    case "upos-open":stop();S.dlg={type:"upos",id};render();return;
    case "uteam-open":stop();S.dlg={type:"uteam",id};render();return;
    case "uteam-save":{stop();const sid=S.dlg.id,on=new Set([...document.querySelectorAll('input[name="ut-staff"]:checked')].map(x=>x.value));S.dlg=null;
      const changes=users.filter(u=>u.id!==sid&&on.has(u.id)!==(u.supervisors||[]).includes(sid))
        .map(u=>pb.collection("users").update(u.id,{supervisors:on.has(u.id)?[...(u.supervisors||[]),sid]:(u.supervisors||[]).filter(x=>x!==sid)}));
      run(()=>Promise.all(changes),t("teamSaved"));return}
    case "upos-save":{stop();const uid=S.dlg.id,ids=[...document.querySelectorAll('input[name="up-pos"]:checked')].map(x=>x.value);S.dlg=null;
      run(()=>pb.collection("users").update(uid,{positions:ids}),t("posSaved"));return}
    case "set-tab":stop();S.setTab=b.dataset.v;render();return;
    case "st-edit":case "tt-edit":case "po-edit":{stop();const kind=a==="st-edit"?"stEdit":a==="tt-edit"?"ttEdit":"poEdit";S.arm=null;S.dlg={type:kind,draft:draftFor(kind,id)};render();return}
    case "sd-color":stop();S.dlg.draft.color=b.dataset.c;render();return;
    case "sd-save":stop();saveDraft();return;
    case "sd-del":stop();if(S.arm!=="sd"){S.arm="sd";render();return}delDraft();return;
    case "st-move":{stop();const list=sortedSt(),i=list.findIndex(s=>s.id===id),j=i+(+b.dataset.d);if(j<0||j>=list.length)return;
      const A=list[i],B=list[j];run(async()=>{await pb.collection("statuses").update(A.id,{sort:B.sort});await pb.collection("statuses").update(B.id,{sort:A.sort===B.sort?A.sort+1:A.sort})});return}
  }
},true);
document.addEventListener("change",e=>{
  const el=e.target;if(!S.me)return;
  if(el.dataset.x==="move"&&el.value){e.stopImmediatePropagation();moveTo(tasks.find(x=>x.id===el.dataset.id),el.value);return}
  if(el.dataset.x==="stage"&&el.value){e.stopImmediatePropagation();const k=tasks.find(x=>x.id===S.dlg.id);moveTo(k,el.value);return}
  if(el.dataset.x==="ttype"){e.stopImmediatePropagation();const k=tasks.find(x=>x.id===S.dlg.id),f=flowOf(el.value);
    const data={type:el.value,flow:null};if(el.value&&!f.some(s=>s.id===k.stage))data.stage=(f[0]||{}).id||"";run(()=>pb.collection("tasks").update(k.id,data));return}
  if(el.dataset.x==="ntype"){
    const area=document.getElementById("nt-body"),tpl=tplFor(el.value),cur=area?cleanHTML(area.innerHTML):"";
    if(area&&(!plainText(cur).trim()&&!/<table/i.test(cur)||cur===S.dlg.autoTpl)){const html=tpl?cleanHTML(tpl.body):"";area.innerHTML=html;S.dlg.body=html;S.dlg.autoTpl=cleanHTML(area.innerHTML)}return}
  if(el.dataset.sl&&S.dlg&&S.dlg.draft){const arr=S.dlg.draft[el.dataset.sl];if(el.checked){if(!arr.includes(el.value))arr.push(el.value)}else arr.splice(arr.indexOf(el.value),1);return}
  if(el.dataset.sdB&&S.dlg&&S.dlg.draft){S.dlg.draft[el.dataset.sdB]=el.checked;return}
},true);
document.addEventListener("input",e=>{const el=e.target;
  if(el.dataset.sd&&S.dlg&&S.dlg.draft){S.dlg.draft[el.dataset.sd]=el.value;return}
  if(el.id==="nt-est")el.dataset.touched="1";
},true);
/* Kanban drag and drop (desktop) */
let dragId=null;
document.addEventListener("dragstart",e=>{const c=e.target.closest&&e.target.closest(".kcard[draggable=true]");if(!c)return;dragId=c.dataset.id;c.classList.add("dragging");try{e.dataTransfer.setData("text/plain",dragId);e.dataTransfer.effectAllowed="move"}catch(x){}});
document.addEventListener("dragend",()=>{dragId=null;document.querySelectorAll(".dragging,.dropok").forEach(x=>x.classList.remove("dragging","dropok"))});
document.addEventListener("dragover",e=>{const col=e.target.closest&&e.target.closest(".kcol[data-stage]");if(!col||!dragId)return;
  const k=tasks.find(x=>x.id===dragId),sid=col.dataset.stage;if(!k||sid===k.stage||!taskFlowOf(k).some(s=>s.id===sid)||!canMoveTo(k,sid))return;
  e.preventDefault();document.querySelectorAll(".dropok").forEach(x=>x!==col&&x.classList.remove("dropok"));col.classList.add("dropok")});
document.addEventListener("dragleave",e=>{const col=e.target.closest&&e.target.closest(".kcol");if(col&&!col.contains(e.relatedTarget))col.classList.remove("dropok")});
document.addEventListener("drop",e=>{const col=e.target.closest&&e.target.closest(".kcol[data-stage]");if(!col||!dragId)return;e.preventDefault();
  const k=tasks.find(x=>x.id===dragId);dragId=null;col.classList.remove("dropok");moveTo(k,col.dataset.stage)});

/* Add task: clear the "missing" mark once a field is filled */
["change","input"].forEach(ev=>document.addEventListener(ev,e=>{const el=e.target;if(el&&el.getAttribute&&el.getAttribute("aria-invalid")==="true"&&el.value)el.setAttribute("aria-invalid","false")}));

/* ---------- Supervisor team (admin) ---------- */
function dUteam(){const sup=U(S.dlg.id),cands=users.filter(u=>u.active&&u.id!==sup.id&&(u.role==="staff"||u.role==="supervisor"));
  return `<h2>${t("editTeam")}: ${esc(sup.name)}</h2><p class="muted">${t("teamHelpSup")}</p>
  <div class="ppl">${cands.map(u=>`<label class="c"><input type="checkbox" name="ut-staff" value="${u.id}" ${(u.supervisors||[]).includes(sup.id)?"checked":""}>${esc(u.name)}</label>`).join("")}</div>
  <div class="acts"><button class="btn" data-act="close">${t("cancel")}</button><button class="btn primary" data-act="uteam-save">${t("saveT")}</button></div>`}
/* Team page: managers see all staff and supervisors; a supervisor sees their own team */
function vTeam(){
  const m=me(),staff=isTaskMgr(m)?users.filter(u=>u.active&&u.id!==m.id&&(m.role==="admin"||["staff","supervisor","assistant"].includes(u.role))):teamOf(m.id);
  return `<div class="head"><h1>${t("team")}</h1>${staff.length?`<button class="btn primary" data-act="new" data-assign="1">${t("assignTask")}</button>`:""}</div>
   <p class="muted">${t("teamHelp")}</p>${filterBar()}
   <div class="rows">${staff.length?staff.map(u=>`<div>${personRow(u,null,true)}${S.expand===u.id?`<div class="sub"><div class="list">${(l=>l.length?l.map(k=>taskCard(k)).join(""):`<p class="empty">${t(fOn()?"noMatch":"noneTeam")}</p>`)(applyF(sortT(openOf(u.id))))}</div></div>`:""}</div>`).join(""):`<p class="empty">${t("noTeam")}</p>`}</div>`;
}
