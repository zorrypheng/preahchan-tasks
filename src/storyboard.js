/* ---------- Shot list and storyboard ----------
   One list of shots per task, shown three ways: List (quick to type), Board (frames with pictures) and Shoot mode
   (tick shots on the day). Target length and frame shape per task, templates, copy from another task, PDF,
   "add the shots' equipment to the packing list", and a manager's approval of the storyboard.
   Must-have shots must be marked Shot or Skipped before Shooting can be finished (the server checks it). */
Object.assign(T.en,{shT:"🎞 Shot list",shOpen:"Open shot list",shShoot:"Shoot mode",shNone:"No shots yet. Plan the shots before the shoot.",shMake:"Make a shot list",
  shCount:"{a} shots",shLen:"{a} long",shLenT:"{a} / target {b}",shMustDone:"Must-have: {a} of {b} done",shDone:"{a} of {b} shot",
  shTabList:"List",shTabBoard:"Storyboard",shTabShoot:"Shoot mode",shAdd:"+ Add shot",shTarget:"Target length",shTargetNone:"No target",shRatio:"Frame shape",
  shTpl:"Templates",shPdfBoard:"⬇ Storyboard PDF",shPdfList:"⬇ Shot list PDF",shGear:"🎒 Add the shots' equipment to the packing list",shGearDone:"Added to the packing list",shGearNone:"No equipment is chosen on the shots.",
  shOkChip:"✅ Approved by {a}",shNotOk:"⚠️ Storyboard not approved",shAsk:"Ask a manager to approve",shAsked:"Managers were asked",shApprove:"Approve storyboard",shUndo:"Take approval back",shApproved:"Storyboard approved",
  shOkH:"Changes by the team after approval need approval again.",
  shEditT:"Shot {a}",shNewT:"New shot",shScene:"Scene (e.g. Café intro)",shSize:"Shot size",shMove:"Camera move",shAction:"What happens",shAudio:"Dialogue, voice-over or text on screen",shDur:"Length (seconds)",
  shPeople:"People / talent",shPlace:"Location",shGearQ:"Equipment for this shot",shMust:"Must-have shot",shNote:"Note",shImage:"Frame picture (sketch, photo or reference)",shImgRm:"Remove picture",
  shSaved:"Shot saved",shDup:"Duplicate",shDel:"Delete shot",shDelQ:"Delete this shot?",shDeleted:"Shot deleted",shUp:"Move up",shDown:"Move down",
  sz_wide:"Wide",sz_medium:"Medium",sz_close:"Close-up",sz_detail:"Detail",sz_overhead:"Overhead",sz_pov:"POV",
  mv_static:"Static",mv_pan:"Pan",mv_tilt:"Tilt",mv_handheld:"Handheld",mv_gimbal:"Gimbal",mv_drone:"Drone",mv_slider:"Slider",mv_zoom:"Zoom",
  ss_todo:"To shoot",ss_shot:"Shot ✓",ss_retake:"Retake",ss_skip:"Skipped",shTake:"Good take",shShotNote:"Note from the shoot",shProg:"{a} of {b} done",
  tplT:"Shot list templates",tplUse:"Use",tplUseH:"The template's shots are added at the end of this list.",tplNone:"No templates yet.",tplSave:"Save this list as a template",tplName:"Template name",tplSaved:"Template saved",tplDel:"Delete",
  tplCopy:"Copy the shots of another task",tplCopyPick:"Pick a task…",tplCopyGo:"Copy",shCopied:"{a} shots added",shBack:"Back to the shot list",
  shFinWarn:"🎞 {a} must-have shots are not marked Shot or Skipped.",shFinMgr:"Finish anyway",shFinBlock:"Mark the must-have shots as Shot or Skipped first.",
  shSceneH:"Scene",shAudioH:"Audio / text",tSbAsk:"{a} asks you to approve the storyboard of {b}",tSbOk:"{a} approved the storyboard of {b}",shPdfMaking:"Making the PDF…",shPage:"Page {a}"});
Object.assign(T.km,{shT:"🎞 បញ្ជីការថត",shOpen:"បើកបញ្ជីការថត",shShoot:"របៀបថត",shNone:"មិនទាន់មានការថត។ រៀបចំការថតមុនថ្ងៃថត។",shMake:"បង្កើតបញ្ជីការថត",
  shCount:"{a} ការថត",shLen:"រយៈពេល {a}",shLenT:"{a} / គោលដៅ {b}",shMustDone:"ចាំបាច់៖ រួច {a} ក្នុង {b}",shDone:"ថតរួច {a} ក្នុង {b}",
  shTabList:"បញ្ជី",shTabBoard:"ស្តូរីបត",shTabShoot:"របៀបថត",shAdd:"+ បន្ថែមការថត",shTarget:"រយៈពេលគោលដៅ",shTargetNone:"គ្មានគោលដៅ",shRatio:"រាងរូបភាព",
  shTpl:"គំរូ",shPdfBoard:"⬇ PDF ស្តូរីបត",shPdfList:"⬇ PDF បញ្ជីការថត",shGear:"🎒 បន្ថែមឧបករណ៍នៃការថតទៅបញ្ជីរៀបចំ",shGearDone:"បានបន្ថែមទៅបញ្ជីរៀបចំ",shGearNone:"មិនទាន់ជ្រើសឧបករណ៍លើការថត។",
  shOkChip:"✅ អនុម័តដោយ {a}",shNotOk:"⚠️ ស្តូរីបតមិនទាន់អនុម័ត",shAsk:"សុំអ្នកគ្រប់គ្រងអនុម័ត",shAsked:"បានសុំអ្នកគ្រប់គ្រងហើយ",shApprove:"អនុម័តស្តូរីបត",shUndo:"ដកការអនុម័តវិញ",shApproved:"បានអនុម័តស្តូរីបត",
  shOkH:"ការកែប្រែដោយក្រុមក្រោយការអនុម័ត ត្រូវការអនុម័តម្តងទៀត។",
  shEditT:"ការថត {a}",shNewT:"ការថតថ្មី",shScene:"ឈុត (ឧ. ចាប់ផ្តើមនៅហាងកាហ្វេ)",shSize:"ទំហំការថត",shMove:"ចលនាកាមេរ៉ា",shAction:"អ្វីកើតឡើង",shAudio:"សន្ទនា សំឡេងនិទាន ឬអក្សរលើអេក្រង់",shDur:"រយៈពេល (វិនាទី)",
  shPeople:"មនុស្ស / តួសម្តែង",shPlace:"ទីតាំង",shGearQ:"ឧបករណ៍សម្រាប់ការថតនេះ",shMust:"ការថតចាំបាច់",shNote:"កំណត់ចំណាំ",shImage:"រូបភាពស៊ុម (គំនូរ រូបថត ឬឯកសារយោង)",shImgRm:"ដករូបភាព",
  shSaved:"បានរក្សាទុកការថត",shDup:"ចម្លង",shDel:"លុបការថត",shDelQ:"លុបការថតនេះ?",shDeleted:"បានលុបការថត",shUp:"ផ្លាស់ឡើង",shDown:"ផ្លាស់ចុះ",
  sz_wide:"ធំទូលាយ",sz_medium:"មធ្យម",sz_close:"ជិត",sz_detail:"លម្អិត",sz_overhead:"ពីលើ",sz_pov:"POV",
  mv_static:"នឹង",mv_pan:"បង្វិលផ្តេក",mv_tilt:"បង្វិលបញ្ឈរ",mv_handheld:"កាន់ដៃ",mv_gimbal:"Gimbal",mv_drone:"ដ្រូន",mv_slider:"Slider",mv_zoom:"Zoom",
  ss_todo:"ត្រូវថត",ss_shot:"ថតរួច ✓",ss_retake:"ថតឡើងវិញ",ss_skip:"រំលង",shTake:"Take ល្អ",shShotNote:"កំណត់ចំណាំពីការថត",shProg:"រួច {a} ក្នុង {b}",
  tplT:"គំរូបញ្ជីការថត",tplUse:"ប្រើ",tplUseH:"ការថតនៃគំរូនឹងបន្ថែមនៅចុងបញ្ជីនេះ។",tplNone:"មិនទាន់មានគំរូ។",tplSave:"រក្សាទុកបញ្ជីនេះជាគំរូ",tplName:"ឈ្មោះគំរូ",tplSaved:"បានរក្សាទុកគំរូ",tplDel:"លុប",
  tplCopy:"ចម្លងការថតពីភារកិច្ចផ្សេង",tplCopyPick:"ជ្រើសភារកិច្ច…",tplCopyGo:"ចម្លង",shCopied:"បានបន្ថែម {a} ការថត",shBack:"ត្រឡប់ទៅបញ្ជីការថត",
  shFinWarn:"🎞 ការថតចាំបាច់ {a} មិនទាន់សម្គាល់ថា ថតរួច ឬ រំលង។",shFinMgr:"បញ្ចប់ដដែល",shFinBlock:"សូមសម្គាល់ការថតចាំបាច់ថា ថតរួច ឬ រំលង ជាមុនសិន។",
  shSceneH:"ឈុត",shAudioH:"សំឡេង / អក្សរ",tSbAsk:"{a} សុំឱ្យអ្នកអនុម័តស្តូរីបតនៃ {b}",tSbOk:"{a} បានអនុម័តស្តូរីបតនៃ {b}",shPdfMaking:"កំពុងបង្កើត PDF…",shPage:"ទំព័រ {a}"});

const SH_SIZES=["wide","medium","close","detail","overhead","pov"],SH_MOVES=["static","pan","tilt","handheld","gimbal","drone","slider","zoom"],SH_RATIOS=["16:9","9:16","1:1","4:5"];
const SH_TARGETS=[6,10,15,20,30,45,60,90,120,180];
const shotsBy={},shotsLoading=new Set();let shotTasks=null;
const mapShot=r=>({id:r.id,task:r.task,sort:r.sort||0,scene:r.scene||"",size:r.size||"",move:r.move||"",action:r.action||"",audio:r.audio||"",dur:r.dur||0,people:r.people||"",place:r.place||"",
  gear:Array.isArray(r.gear)?r.gear:[],must:!!r.must,note:r.note||"",image:r.image||"",status:r.status||"todo",take:r.take||"",shotNote:r.shot_note||"",rec:r});
async function loadShots(tid,force){if(!tid||shotsLoading.has(tid)||(shotsBy[tid]&&!force))return;if(force&&!navigator.onLine&&shotsBy[tid]){shApplyQueue(tid);return}shotsLoading.add(tid);
  try{await ensureFileToken();const r=await pb.collection("shots").getFullList({filter:`task="${tid}"`,sort:"sort,created"});shotsBy[tid]=r.map(mapShot);shKeep(tid)}
  catch(e){shotsBy[tid]=shotsBy[tid]||shCopy(tid)||[]}
  shApplyQueue(tid);
  shotsLoading.delete(tid);if(S.dlg)rerenderKeep();else render()}
const shotsOf=tid=>{if(!shotsBy[tid])loadShots(tid);return shotsBy[tid]||[]};
const shImg=(s,size)=>s.image?pb.files.getURL(s.rec,s.image,{token:fileTok||"",thumb:size||"400x0"}):"";
const secs=n=>{n=Math.round(n||0);return n>=60?Math.floor(n/60)+":"+String(n%60).padStart(2,"0")+" min":n+" s"};
const shRatio=k=>k.sbRatio||"16:9";
const shHasShoot=k=>schedStagesOf(taskFlowOf(k)).length>0;
const shMustOpen=list=>list.filter(s=>s.must&&s.status!=="shot"&&s.status!=="skip");
function shSummary(k,list){const tot=list.reduce((a,s)=>a+(+s.dur||0),0),must=list.filter(s=>s.must),done=list.filter(s=>s.status==="shot").length;
  const len=k.sbTarget?`<span class="${tot>k.sbTarget?"late":""}">${fill(t("shLenT"),secs(tot),secs(k.sbTarget))}${tot>k.sbTarget?" ⚠️":""}</span>`:fill(t("shLen"),secs(tot));
  return [fill(t("shCount"),list.length),len,must.length?fill(t("shMustDone"),must.filter(s=>s.status==="shot"||s.status==="skip").length,must.length):"",done?fill(t("shDone"),done,list.length):""].filter(Boolean).join(" · ")}
function shOkLine(k,list){if(!list.length)return "";
  return k.sbOkAt?`<span class="chip done">${fill(t("shOkChip"),esc((U(k.sbOkBy)||{name:"?"}).name))}</span>`:`<span class="chip overdue">${t("shNotOk")}</span>`}

/* ---------- in the task window ---------- */
function shotSection(k){if(!k||!shHasShoot(k))return "";const list=shotsOf(k.id),loaded=!!shotsBy[k.id];
  return `<div class="shotsec"><div class="gearhead"><span class="lab">${t("shT")}</span>${shOkLine(k,list)}</div>
   ${!loaded?`<p class="muted cap">…</p>`:list.length?`<p class="cap muted">${shSummary(k,list)}</p>`:`<p class="cap muted">${t("shNone")}</p>`}
   <div class="row-acts"><button type="button" class="btn small ${list.length?"":"primary"}" data-act="sh-open" data-v="${list.length?"list":"list"}">${list.length?t("shOpen"):t("shMake")}</button>${list.length?`<button type="button" class="btn small primary" data-act="sh-open" data-v="shoot">${t("shShoot")}</button>`:""}</div></div>`}
{const _sb=schedBlockTask;schedBlockTask=function(k){return _sb(k)+shotSection(k)}}

/* ---------- the shot list dialog ---------- */
function shRow(s,i,n){return `<div class="shrow" data-act="sh-edit" data-id="${s.id}" role="button" tabindex="0">
   <span class="shnum num">${i+1}</span>
   <span class="shthumb" style="aspect-ratio:${S.shRatioCss}">${s.image?`<img src="${esc(shImg(s))}" alt="" loading="lazy">`:`<span>${esc(s.size?t("sz_"+s.size):"")}</span>`}</span>
   <span class="shtxt"><b>${s.must?"★ ":""}${esc(s.scene||t("sz_"+(s.size||"wide")))}</b> <span class="cap muted">${[s.size?t("sz_"+s.size):"",s.move?t("mv_"+s.move):"",s.dur?s.dur+" s":""].filter(Boolean).join(" · ")}</span>
    ${s.action?`<br><span class="cap">${esc(s.action)}</span>`:""}${s.audio?`<br><span class="cap muted"><i>“${esc(s.audio)}”</i></span>`:""}</span>
   <span class="shside">${s.status!=="todo"?`<span class="chip ${s.status==="shot"?"done":s.status==="retake"?"overdue":"todo"}">${t("ss_"+s.status)}${s.take&&s.status==="shot"?" · "+esc(s.take):""}</span>`:""}
    <span class="shmove"><button type="button" class="btn small" data-act="sh-mv" data-id="${s.id}" data-d="-1" ${i?"":"disabled"} aria-label="${t("shUp")}">↑</button><button type="button" class="btn small" data-act="sh-mv" data-id="${s.id}" data-d="1" ${i<n-1?"":"disabled"} aria-label="${t("shDown")}">↓</button></span></span></div>`}
function shFrame(s,i){return `<div class="shframe"><div class="shpic" style="aspect-ratio:${S.shRatioCss}">${s.image?`<img src="${esc(shImg(s,"800x0"))}" alt="">`:`<span>${esc(s.size?t("sz_"+s.size):"")}</span>`}<b class="shbadge num">${i+1}</b>${s.must?`<b class="shstar">★</b>`:""}</div>
   <div class="cap"><b>${esc(s.scene)}</b> <span class="muted">${[s.size?t("sz_"+s.size):"",s.move?t("mv_"+s.move):"",s.dur?s.dur+" s":""].filter(Boolean).join(" · ")}</span></div>
   ${s.action?`<div class="cap">${esc(s.action)}</div>`:""}${s.audio?`<div class="cap muted"><i>“${esc(s.audio)}”</i></div>`:""}</div>`}
function shShootRow(s,i){const b=(v,l)=>`<button type="button" class="btn ${s.status===v?"primary":""}" data-act="sh-st" data-id="${s.id}" data-v="${v}">${l}</button>`;
  return `<div class="shshoot ${s.status}"><div class="shshoothead"><span class="shnum num">${i+1}</span>${s.image?`<img src="${esc(shImg(s))}" alt="" class="shmini">`:""}
    <span><b>${s.must?"★ ":""}${esc(s.scene||"")}</b> <span class="cap muted">${[s.size?t("sz_"+s.size):"",s.move?t("mv_"+s.move):"",s.dur?s.dur+" s":""].filter(Boolean).join(" · ")}</span>${s.action?`<br>${esc(s.action)}`:""}${s.audio?`<br><span class="cap muted"><i>“${esc(s.audio)}”</i></span>`:""}</span></div>
    <div class="shbtns">${b("shot","✓ "+t("ss_shot").replace(" ✓",""))}${b("retake","↺ "+t("ss_retake"))}${b("skip","⤼ "+t("ss_skip"))}</div>
    <div class="two"><input type="text" id="stk-${s.id}" data-stake="${s.id}" maxlength="20" value="${esc(s.take)}" placeholder="${t("shTake")}" aria-label="${t("shTake")}"><input type="text" id="stn-${s.id}" data-snote="${s.id}" maxlength="300" value="${esc(s.shotNote)}" placeholder="${t("shShotNote")}" aria-label="${t("shShotNote")}"></div></div>`}
/* the task's description inside the shot list, folded open by default */
function shDescBox(k){const html=k.body?cleanHTML(k.body):(k.desc?esc(k.desc).replace(/\n/g,"<br>"):"");
  return `<details class="shdesc" data-shdesc ${S.dlg.descShut?"":"open"}><summary>📝 ${t("desc")}</summary>${html?`<div class="rt-view">${html}</div>`:`<p class="muted cap">${t("noDesc")}</p>`}</details>`}
document.addEventListener("toggle",e=>{const d=e.target;if(d&&d.matches&&d.matches("[data-shdesc]")&&S.dlg)S.dlg.descShut=!d.open},true);
function dShots(){const k=tasks.find(x=>x.id===S.dlg.id);if(!k)return `<button class="btn" data-act="close">${t("close")}</button>`;
  const list=shotsOf(k.id),tab=S.dlg.tab||"list",m=isTaskMgr(me());S.shRatioCss=shRatio(k).replace(":"," / ");
  const tb=(v,l)=>`<button data-act="sh-tab" data-v="${v}" aria-pressed="${tab===v}">${l}</button>`;
  const done=list.filter(s=>s.status==="shot"||s.status==="skip").length;
  let body="";
  if(!shotsBy[k.id])body=`<div class="shlist">${[1,2,3].map(()=>`<div class="skelrow">${skel("96px",60)}<span style="flex:1;display:grid;gap:8px">${skel("40%",14)}${skel("75%",12)}</span></div>`).join("")}</div>`;
  else if(!list.length)body=`<p class="muted">${t("shNone")}</p>`;
  else if(tab==="list")body=`<div class="shlist">${list.map((s,i)=>shRow(s,i,list.length)).join("")}</div>`;
  else if(tab==="board")body=`<div class="shboard ${shRatio(k)==="9:16"?"tall":""}">${list.map(shFrame).join("")}</div>`;
  else body=`<div class="shprog"><div style="width:${list.length?Math.round(done/list.length*100):0}%"></div></div><p class="cap muted">${fill(t("shProg"),done,list.length)}</p>${list.map(shShootRow).join("")}`;
  const ok=list.length?`<div class="shok">${shOkLine(k,list)}${m?(k.sbOkAt?`<button type="button" class="btn small" data-act="sh-sb" data-v="undo">${t("shUndo")}</button>`:`<button type="button" class="btn small primary" data-act="sh-sb" data-v="ok">${t("shApprove")}</button>`)
    :(k.sbOkAt?"":`<button type="button" class="btn small" data-act="sh-sb" data-v="ask">${t("shAsk")}</button>`)}<span class="cap muted">${t("shOkH")}</span></div>`:"";
  return `<div class="shotsdlg"><h2>${t("shT")}</h2><p><b>${esc(k.title)}</b>${k.client?` <span class="cap muted">· ${esc(C(k.client))}</span>`:""}</p>
   ${shDescBox(k)}
   <div class="shset"><label class="f">${t("shTarget")}<select id="sh-target" data-shset="target"><option value="0">${t("shTargetNone")}</option>${[...new Set(SH_TARGETS.concat(k.sbTarget?[k.sbTarget]:[]))].sort((a,b)=>a-b).map(v=>`<option value="${v}" ${k.sbTarget===v?"selected":""}>${secs(v)}</option>`).join("")}</select></label>
    <label class="f">${t("shRatio")}<select id="sh-ratio" data-shset="ratio">${SH_RATIOS.map(v=>`<option value="${v}" ${shRatio(k)===v?"selected":""}>${v}</option>`).join("")}</select></label></div>
   ${list.length?`<p class="cap muted">${shSummary(k,list)}</p>`:""}${ok}
   <div class="tabs" role="group">${tb("list",t("shTabList"))}${tb("board",t("shTabBoard"))}${tb("shoot",t("shTabShoot"))}</div>
   ${shOfflineBar()}${body}
   <div class="row-acts shtools"><button type="button" class="btn small primary" data-act="sh-edit" data-id="">${t("shAdd")}</button><button type="button" class="btn small" data-act="sh-tpl">${t("shTpl")}</button>
    ${list.length?`<button type="button" class="btn small" data-act="sh-pdf" data-v="board">${t("shPdfBoard")}</button><button type="button" class="btn small" data-act="sh-pdf" data-v="list">${t("shPdfList")}</button>`:""}
    ${list.some(s=>s.gear.length)?`<button type="button" class="btn small" data-act="sh-gear">${t("shGear")}</button>`:""}</div>
   <div class="acts"><button type="button" class="btn" data-act="sh-back">${t("backTask")}</button></div></div>`}

/* ---------- one shot ---------- */
function dShot(){const k=tasks.find(x=>x.id===S.dlg.id);if(!k)return `<button class="btn" data-act="close">${t("close")}</button>`;
  const list=shotsOf(k.id),s=S.dlg.sid?list.find(x=>x.id===S.dlg.sid):null,i=s?list.indexOf(s):list.length;
  const x=s||S.dlg.copy||{scene:"",size:"medium",move:"static",action:"",audio:"",dur:"",people:"",place:"",gear:[],must:false,note:""};
  if(typeof gearReady==="function")gearReady();
  const opt=(arr,cur,px)=>arr.map(v=>`<option value="${v}" ${cur===v?"selected":""}>${t(px+v)}</option>`).join("");
  const eqs=typeof equipment!=="undefined"?equipment:[];
  return `<h2>${s?fill(t("shEditT"),i+1):t("shNewT")}</h2><p class="cap muted">${esc(k.title)}</p>
   <form data-form="shot" class="stack" novalidate>
   <label class="f">${t("shScene")}<input type="text" id="sh-scene" maxlength="40" value="${esc(x.scene)}"></label>
   <div class="two"><label class="f">${t("shSize")}<select id="sh-size">${opt(SH_SIZES,x.size,"sz_")}</select></label><label class="f">${t("shMove")}<select id="sh-move">${opt(SH_MOVES,x.move,"mv_")}</select></label></div>
   <label class="f">${t("shAction")}<textarea id="sh-action" maxlength="600" rows="2">${esc(x.action)}</textarea></label>
   <label class="f">${t("shAudio")}<textarea id="sh-audio" maxlength="600" rows="2">${esc(x.audio)}</textarea></label>
   <div class="two"><label class="f">${t("shDur")}<input type="number" id="sh-dur" min="0" max="600" step="0.5" inputmode="decimal" value="${x.dur||""}"></label><label class="f">${t("shPeople")}<input type="text" id="sh-people" maxlength="120" value="${esc(x.people)}"></label></div>
   <label class="f">${t("shPlace")}<input type="text" id="sh-place" maxlength="120" value="${esc(x.place)}"></label>
   <div class="f"><span class="lab">${t("shImage")}</span>${s&&s.image&&!S.dlg.rmImg?`<img src="${esc(shImg(s))}" alt="" class="shedimg"><button type="button" class="btn small" data-act="sh-imgrm" style="align-self:flex-start">${t("shImgRm")}</button>`:""}
    <input type="file" id="sh-img" accept="image/jpeg,image/png,image/webp,image/gif"></div>
   ${eqs.length?`<div class="f"><span class="lab">${t("shGearQ")}</span><div class="shgear">${eqs.map(e=>`<label class="c"><input type="checkbox" data-shg="${e.id}" ${x.gear.includes(e.id)?"checked":""}>${esc(e.name)}</label>`).join("")}</div></div>`:""}
   <label class="c"><input type="checkbox" id="sh-must" ${x.must?"checked":""}>★ ${t("shMust")}</label>
   <label class="f">${t("shNote")}<input type="text" id="sh-note" maxlength="300" value="${esc(x.note)}"></label>
   <p class="err" id="sh-err" role="alert" hidden></p>
   <div class="acts">${s?`<button type="button" class="btn danger" data-act="sh-del">${t("shDel")}</button><button type="button" class="btn" data-act="sh-dup">${t("shDup")}</button>`:""}<button type="button" class="btn" data-act="sh-toshots">${t("cancel")}</button><button class="btn primary">${t("saveT")}</button></div></form>`}
function readShot(){return {scene:val("sh-scene").trim(),size:val("sh-size"),move:val("sh-move"),action:val("sh-action").trim(),audio:val("sh-audio").trim(),dur:Math.max(0,Math.min(600,parseFloat(val("sh-dur"))||0)),
  people:val("sh-people").trim(),place:val("sh-place").trim(),gear:[...document.querySelectorAll(".dlg [data-shg]:checked")].map(c=>c.dataset.shg),must:!!(document.getElementById("sh-must")||{}).checked,note:val("sh-note").trim()}}
function shForm(o,file){const f=new FormData();for(const k in o){const v=o[k];f.append(k,typeof v==="object"&&v!==null?JSON.stringify(v):typeof v==="boolean"?(v?"true":"false"):String(v))}if(file)f.append("image",file);return f}
const nextSort=tid=>{const l=shotsBy[tid]||[];return l.length?Math.max(...l.map(s=>s.sort))+10:10};
/* someone who is not a manager changed the shots after approval: the server cleared it; show that at once */
const shTouched=k=>{if(k&&k.sbOkAt&&!isTaskMgr(me())){k.sbOkAt="";k.sbOkBy=""}};

/* ---------- templates and copying ---------- */
let shotTpls=null;
async function loadTpls(){try{shotTpls=(await pb.collection("shot_templates").getFullList({sort:"name"})).map(r=>({id:r.id,name:r.name,ratio:r.ratio||"",target:r.target||0,shots:Array.isArray(r.shots)?r.shots:[],by:r.by}))}catch(e){shotTpls=[]}
  try{if(!shotTasks)shotTasks=[...new Set((await pb.collection("shots").getFullList({fields:"task"})).map(r=>r.task))]}catch(e){shotTasks=[]}if(S.dlg)rerenderKeep()}
function dShotTpl(){const k=tasks.find(x=>x.id===S.dlg.id);if(!k)return `<button class="btn" data-act="close">${t("close")}</button>`;
  if(!shotTpls){loadTpls();return `<p class="muted">…</p>`}
  const m=isTaskMgr(me()),list=shotsOf(k.id),src=tasks.filter(x=>x.id!==k.id&&(shotTasks||[]).includes(x.id));
  return `<h2>${t("tplT")}</h2><p class="cap muted">${esc(k.title)} · ${t("tplUseH")}</p><div class="stack">
   <div class="rows">${shotTpls.length?shotTpls.map(x=>`<div class="rrow"><span><b>${esc(x.name)}</b><br><span class="cap muted">${fill(t("shCount"),x.shots.length)}${x.ratio?" · "+esc(x.ratio):""}${x.target?" · "+secs(x.target):""}</span></span>
     <span class="row-acts"><button type="button" class="btn small primary" data-act="tpl-use" data-id="${x.id}">${t("tplUse")}</button>${x.by===S.me||m?`<button type="button" class="btn small" data-act="tpl-del" data-id="${x.id}">${t("tplDel")}</button>`:""}</span></div>`).join(""):`<p class="muted">${t("tplNone")}</p>`}</div>
   ${src.length?`<div class="f"><span class="lab">${t("tplCopy")}</span><div class="two"><select id="tpl-src"><option value="">${t("tplCopyPick")}</option>${src.map(x=>`<option value="${x.id}">${esc(x.title)}${x.client?" · "+esc(C(x.client)):""}</option>`).join("")}</select><button type="button" class="btn" data-act="tpl-copy">${t("tplCopyGo")}</button></div></div>`:""}
   ${list.length?`<div class="f"><span class="lab">${t("tplSave")}</span><div class="two"><input type="text" id="tpl-name" maxlength="80" placeholder="${t("tplName")}"><button type="button" class="btn" data-act="tpl-save">${t("saveT")}</button></div></div>`:""}
   <p class="err" id="sh-err" role="alert" hidden></p>
   <div class="acts"><button type="button" class="btn" data-act="sh-toshots">${t("shBack")}</button></div></div>`}
const SH_FIELDS=["scene","size","move","action","audio","dur","people","place","gear","must","note"];
async function addShots(k,src,withImg){let sort=nextSort(k.id),n=0;
  for(const s of src){const o={task:k.id,sort,status:"todo"};SH_FIELDS.forEach(f=>{if(s[f]!=null)o[f]=s[f]});o.gear=(o.gear||[]).filter(id=>typeof EQ!=="function"||EQ(id));
    let file=null;if(withImg&&s.image&&s.rec){try{const r=await fetch(pb.files.getURL(s.rec,s.image,{token:fileTok||""}));if(r.ok)file=new File([await r.blob()],s.image,{type:r.headers.get("content-type")||"image/jpeg"})}catch(e){}}
    await pb.collection("shots").create(shForm(o,file));sort+=10;n++}
  shTouched(k);await loadShots(k.id,true);return n}

/* ---------- PDF: storyboard frames or the shot list table, one A4 page at a time ---------- */
let shPdfBusy=false;
async function shotsPdf(k,kind,btn){if(shPdfBusy)return;shPdfBusy=true;btn.disabled=true;toast(t("shPdfMaking"));
  const list=shotsOf(k.id),ratio=shRatio(k),grid={"16:9":[2,3],"9:16":[4,2],"1:1":[3,3],"4:5":[3,2]}[ratio],per=kind==="board"?grid[0]*grid[1]:9;
  await ensureFileToken();
  const head=p=>`<div style="display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #14213d;padding-bottom:10px;margin-bottom:14px"><div><img src="${LOGO}" style="height:26px;width:auto;display:block"><div style="font-size:20px;font-weight:700;margin-top:8px">${esc(k.title)}</div>
    <div style="font-size:12px;color:#55607a">${[k.client?esc(C(k.client)):"",ratio,shSummary(k,list).replace(/<[^>]+>/g,"")].filter(Boolean).join(" · ")}</div></div><div style="font-size:11px;color:#55607a;text-align:right">${esc(fmt(TODAY))}<br>${fill(t("shPage"),p)}</div></div>`;
  const meta=s=>[s.size?t("sz_"+s.size):"",s.move?t("mv_"+s.move):"",s.dur?s.dur+" s":""].filter(Boolean).join(" · ");
  const pic=(s,h)=>s.image?`<img src="${esc(shImg(s,"800x0"))}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:cover;display:block">`:`<div style="height:100%;display:flex;align-items:center;justify-content:center;color:#9aa1b2;font-size:12px">${esc(s.size?t("sz_"+s.size):"")}</div>`;
  const dtext=kind==="list"?(k.desc||plainText(k.body||"")).trim():"",first=dtext?Math.max(per-3,1):per;
  const pages=[];for(let i=0;i<list.length;){const n=pages.length?per:first;pages.push(list.slice(i,i+n).map((s,j)=>({s,n:i+j+1})));i+=n}if(!pages.length)pages.push([]);
  const descH=`<div style="border:1px solid #cfc8b8;border-radius:6px;padding:10px 12px;margin-bottom:14px;font-size:12px;line-height:17px"><div style="font-weight:700;margin-bottom:4px">${esc(t("desc"))}</div><div style="max-height:220px;overflow:hidden;white-space:pre-wrap">${esc(dtext)}</div></div>`;
  const html=pages.map((pg,pi)=>`<div class="shpage" style="width:794px;height:1123px;padding:40px;box-sizing:border-box;background:#fff;color:#14213d;font-family:'Kantumruy Pro','Noto Sans Khmer',sans-serif;overflow:hidden">${head(pi+1)}${pi===0&&dtext?descH:""}
   ${kind==="board"?`<div style="display:grid;grid-template-columns:repeat(${grid[0]},1fr);gap:14px">${pg.map(({s,n})=>`<div style="min-width:0"><div style="position:relative;aspect-ratio:${ratio.replace(":"," / ")};background:#f1ede4;border:1px solid #cfc8b8;border-radius:6px;overflow:hidden">${pic(s)}
      <span style="position:absolute;left:6px;top:6px;background:#14213d;color:#fff;font-size:11px;font-weight:700;border-radius:10px;padding:1px 7px">${n}${s.must?" ★":""}</span></div>
      <div style="font-size:12px;line-height:16px;margin-top:6px;max-height:96px;overflow:hidden"><b>${esc(s.scene)}</b> <span style="color:#55607a">${esc(meta(s))}</span>${s.action?`<br>${esc(s.action)}`:""}${s.audio?`<br><i style="color:#55607a">“${esc(s.audio)}”</i>`:""}</div></div>`).join("")}</div>`
   :`<table style="width:100%;border-collapse:collapse;font-size:11.5px;line-height:15px">${pi===0||true?`<tr style="text-align:left;color:#55607a"><th style="padding:4px">#</th><th></th><th style="padding:4px">${t("shSceneH")}</th><th style="padding:4px">${t("shAction")}</th><th style="padding:4px">${t("shAudioH")}</th><th style="padding:4px">✓</th></tr>`:""}
     ${pg.map(({s,n})=>`<tr style="border-top:1px solid #cfc8b8;vertical-align:top"><td style="padding:6px 4px;font-weight:700">${n}${s.must?" ★":""}</td><td style="padding:6px 4px;width:110px"><div style="width:110px;height:72px;background:#f1ede4;border-radius:4px;overflow:hidden">${pic(s)}</div></td>
      <td style="padding:6px 4px;width:150px"><b>${esc(s.scene)}</b><br><span style="color:#55607a">${esc(meta(s))}</span>${s.place?`<br>📍 ${esc(s.place)}`:""}${s.people?`<br>👤 ${esc(s.people)}`:""}</td>
      <td style="padding:6px 4px"><div style="max-height:90px;overflow:hidden">${esc(s.action)}${s.note?`<br><span style="color:#55607a">${esc(s.note)}</span>`:""}</div></td><td style="padding:6px 4px"><div style="max-height:90px;overflow:hidden"><i>${esc(s.audio)}</i></div></td>
      <td style="padding:6px 4px;width:24px"><div style="width:14px;height:14px;border:1.5px solid #14213d;border-radius:3px"></div></td></tr>`).join("")}</table>`}</div>`).join("");
  const holder=document.createElement("div");holder.style.cssText="position:fixed;left:-10000px;top:0;z-index:-1";holder.innerHTML=html;document.body.appendChild(holder);
  try{await Promise.all([loadScript("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"),loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js")]);
    try{await document.fonts.ready}catch(e){}
    await Promise.all([...holder.querySelectorAll("img")].map(im=>im.complete?null:new Promise(r=>{im.onload=im.onerror=r})));
    const pdf=new window.jspdf.jsPDF({unit:"pt",format:"a4"}),pw=pdf.internal.pageSize.getWidth(),ph=pdf.internal.pageSize.getHeight();
    const els=[...holder.querySelectorAll(".shpage")];
    for(let i=0;i<els.length;i++){const c=await window.html2canvas(els[i],{scale:2,backgroundColor:"#ffffff",logging:false,useCORS:true});if(i)pdf.addPage();pdf.addImage(c.toDataURL("image/jpeg",0.9),"JPEG",0,0,pw,ph)}
    const name=((k.title||"shots").replace(/[\\/:*?"<>|]+/g," ").trim().slice(0,70)||"shots")+(kind==="board"?" - storyboard":" - shot list")+".pdf";
    const url=URL.createObjectURL(pdf.output("blob")),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000)}
  catch(e){toast(t("error"))}
  finally{holder.remove();shPdfBusy=false;btn.disabled=false}}

/* ---------- the shots' equipment goes onto the packing list of the shoot ---------- */
async function shGearToList(k){const list=shotsOf(k.id),ids=[...new Set(list.flatMap(s=>s.gear))].filter(id=>EQ(id));if(!ids.length){toast(t("shGearNone"));return}
  const f=taskFlowOf(k),ci=f.findIndex(s=>s.id===k.stage),st=schedStagesOf(f.filter((s,i)=>!s.done&&(ci<0||i>=ci)))[0]||schedStagesOf(f)[0];if(!st)return;
  const g=gearOfTask(k,st.id)||{},keep=g.state==="plan"?g:{items:[],extras:[]};if(g.state==="out")throw {message:t("gearIsOut")};
  const items=(keep.items||[]).map(x=>({eq:x.eq,qty:x.qty}));ids.forEach(id=>{if(!items.some(x=>x.eq===id))items.push({eq:id,qty:1})});
  await gearPost({action:"save",task:k.id,stage:st.id,items,extras:keep.extras||[]});toast(t("shGearDone"))}
Object.assign(T.en,{gearIsOut:"The equipment is out. Check it in first."});Object.assign(T.km,{gearIsOut:"ឧបករណ៍កំពុងនៅខាងក្រៅ។ សូមប្រគល់ជាមុនសិន។"});

/* ---------- Finish: must-have shots first (managers can finish anyway) ---------- */
const shFinOpen=k=>{const s=k&&ST(k.stage);if(!s||!s.scheduled)return 0;return shMustOpen(shotsOf(k.id)).length};
{const _fd=finDayField;finDayField=function(k){const n=shFinOpen(k);if(!n)return _fd(k);
  return `<div class="gearwarn"><p>${fill(t("shFinWarn"),n)}</p><div class="row-acts"><button type="button" class="btn small primary" data-act="sh-open" data-v="shoot" data-from="finish">${t("shShoot")}</button></div>
    ${isTaskMgr(me())?`<label class="c"><input type="checkbox" id="fin-sforce">${t("shFinMgr")}</label>`:""}</div>`+_fd(k)}}
window.addEventListener("submit",e=>{if(!e.target.dataset||e.target.dataset.form!=="finish"||!S.dlg)return;const k=tasks.find(x=>x.id===S.dlg.id);if(!shFinOpen(k))return;
  const f=document.getElementById("fin-sforce");if(f&&f.checked)return;e.preventDefault();e.stopImmediatePropagation();
  const er=document.getElementById("fin-err");if(er){er.textContent=t("shFinBlock");er.hidden=false}},true);

/* ---------- clicks ---------- */
const shErr=e=>{const el=document.getElementById("sh-err");const m=(e&&e.response&&e.response.message)||(e&&e.message)||t("error");if(el){el.textContent=m;el.hidden=false}else toast(m)};
document.addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["sh-sync","sh-open","sh-tab","sh-back","sh-edit","sh-mv","sh-st","sh-sb","sh-tpl","sh-pdf","sh-gear","sh-toshots","sh-del","sh-dup","sh-imgrm","tpl-use","tpl-del","tpl-copy","tpl-save"].includes(a))return;
  if(a==="sh-edit"&&e.target.closest("[data-act=sh-mv]"))return;
  e.preventDefault();e.stopImmediatePropagation();
  const k=S.dlg&&tasks.find(x=>x.id===S.dlg.id);if(!k)return;
  try{
    if(a==="sh-open"){S.dlg={type:"shots",id:k.id,tab:b.dataset.v||"list",from:b.dataset.from||"task"};loadShots(k.id,true).then(()=>{if(S.dlg&&S.dlg.tab==="shoot")shPrefetch(k.id)});render();return}
    if(a==="sh-tab"){S.dlg.tab=b.dataset.v;if(b.dataset.v==="shoot")shPrefetch(k.id);render();return}
    if(a==="sh-sync"){b.disabled=true;await shFlush(true);render();return}
    if(a==="sh-back"){const fr=S.dlg.from;S.dlg=fr==="finish"?{type:"finish",id:k.id}:fr==="page"?null:{type:"task",id:k.id};if(fr==="page"&&typeof spStats!=="undefined")spStats=null;render();return}
    if(a==="sh-toshots"){S.dlg={type:"shots",id:k.id,tab:S.dlg.tab||"list",from:S.dlg.from};render();return}
    if(a==="sh-edit"){S.dlg={type:"shot",id:k.id,sid:b.dataset.id||"",tab:S.dlg.tab,from:S.dlg.from};render();return}
    if(a==="sh-imgrm"){S.dlg.rmImg=true;rerenderKeep();return}
    if(a==="sh-dup"){const s=shotsOf(k.id).find(x=>x.id===S.dlg.sid);S.dlg={type:"shot",id:k.id,sid:"",copy:Object.assign({},s,readShot()),tab:S.dlg.tab,from:S.dlg.from};render();return}
    if(a==="sh-del"){if(!confirm(t("shDelQ")))return;await pb.collection("shots").delete(S.dlg.sid);shTouched(k);await loadShots(k.id,true);S.dlg={type:"shots",id:k.id,tab:S.dlg.tab||"list",from:S.dlg.from};render();toast(t("shDeleted"));return}
    if(a==="sh-mv"){const l=shotsOf(k.id),i=l.findIndex(x=>x.id===b.dataset.id),j=i+(+b.dataset.d);if(i<0||j<0||j>=l.length)return;
      const arr=l.slice();[arr[i],arr[j]]=[arr[j],arr[i]];b.disabled=true;
      await Promise.all(arr.map((s,n)=>s.sort===(n+1)*10?null:pb.collection("shots").update(s.id,{sort:(n+1)*10})));await loadShots(k.id,true);return}
    if(a==="sh-st"){const s=shotsOf(k.id).find(x=>x.id===b.dataset.id);if(!s)return;const v=s.status===b.dataset.v?"todo":b.dataset.v;
      const d={status:v,take:val("stk-"+s.id)||s.take,shot_note:val("stn-"+s.id)||s.shotNote};s.status=v;s.take=d.take;s.shotNote=d.shot_note;await shotSave(s,d);rerenderKeep();return}
    if(a==="sh-sb"){b.disabled=true;const r=await pb.send("/api/pc/sb",{method:"POST",body:{task:k.id,action:b.dataset.v}});
      if(b.dataset.v==="ask"){toast(t("shAsked"));b.disabled=false;return}k.sbOkBy=r.by||"";k.sbOkAt=r.at||"";render();if(b.dataset.v==="ok")toast(t("shApproved"));return}
    if(a==="sh-tpl"){S.dlg={type:"shottpl",id:k.id,tab:S.dlg.tab,from:S.dlg.from};shotTpls=null;shotTasks=null;render();return}
    if(a==="sh-pdf"){await shotsPdf(k,b.dataset.v,b);return}
    if(a==="sh-gear"){b.disabled=true;await shGearToList(k);b.disabled=false;return}
    if(a==="tpl-use"){const x=shotTpls.find(z=>z.id===b.dataset.id);if(!x)return;b.disabled=true;
      const set={};if(!k.sbRatio&&x.ratio)set.sb_ratio=x.ratio;if(!k.sbTarget&&x.target)set.sb_target=x.target;
      if(Object.keys(set).length){await pb.collection("tasks").update(k.id,set);if(set.sb_ratio)k.sbRatio=set.sb_ratio;if(set.sb_target)k.sbTarget=set.sb_target}
      const n=await addShots(k,x.shots,false);S.dlg={type:"shots",id:k.id,tab:"list",from:S.dlg.from};render();toast(fill(t("shCopied"),n));return}
    if(a==="tpl-del"){await pb.collection("shot_templates").delete(b.dataset.id);shotTpls=null;render();return}
    if(a==="tpl-copy"){const src=val("tpl-src");if(!src)return;b.disabled=true;
      const r=(await pb.collection("shots").getFullList({filter:`task="${src}"`,sort:"sort,created"})).map(mapShot);
      const n=await addShots(k,r,true);S.dlg={type:"shots",id:k.id,tab:"list",from:S.dlg.from};render();toast(fill(t("shCopied"),n));return}
    if(a==="tpl-save"){const name=val("tpl-name").trim();if(!name){shErr({message:t("tplName")});return}b.disabled=true;
      await pb.collection("shot_templates").create({name,ratio:k.sbRatio||"",target:k.sbTarget||0,by:S.me,shots:shotsOf(k.id).map(s=>Object.fromEntries(SH_FIELDS.map(f=>[f,s[f]])))});
      shotTpls=null;render();toast(t("tplSaved"));return}
  }catch(x){b.disabled=false;shErr(x)}
},true);
document.addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==" ")return;const r=e.target.closest&&e.target.closest(".shrow");if(!r||e.target!==r)return;e.preventDefault();r.click()},true);
document.addEventListener("change",async e=>{const el=e.target;if(!el.dataset||!S.dlg)return;const k=tasks.find(x=>x.id===S.dlg.id);if(!k)return;
  if(el.dataset.shset){e.stopImmediatePropagation();const f=el.dataset.shset==="target"?{sb_target:parseInt(el.value)||0}:{sb_ratio:el.value};
    try{await pb.collection("tasks").update(k.id,f);if(f.sb_ratio)k.sbRatio=f.sb_ratio;else k.sbTarget=f.sb_target;render()}catch(x){shErr(x)}return}
  if(el.dataset.stake||el.dataset.snote){e.stopImmediatePropagation();const id=el.dataset.stake||el.dataset.snote,s=shotsOf(k.id).find(x=>x.id===id);if(!s)return;
    if(el.dataset.stake){s.take=el.value.trim();await shotSave(s,{take:s.take})}else{s.shotNote=el.value.trim();await shotSave(s,{shot_note:s.shotNote})}}
},true);
document.addEventListener("submit",async e=>{if(!e.target.dataset||e.target.dataset.form!=="shot")return;e.preventDefault();e.stopImmediatePropagation();
  const k=tasks.find(x=>x.id===S.dlg.id);if(!k)return;const o=readShot(),fileEl=document.getElementById("sh-img"),file=fileEl&&fileEl.files&&fileEl.files[0];
  if(file&&file.size>10485760){shErr({message:"Max 10 MB"});return}
  const btn=e.target.querySelector(".primary");if(btn)btn.disabled=true;
  try{if(S.dlg.sid){const f=shForm(o,file);if(S.dlg.rmImg&&!file)f.append("image","");await pb.collection("shots").update(S.dlg.sid,f)}
    else{let file2=file;const c=S.dlg.copy;if(!file2&&c&&c.image&&c.rec){try{const r=await fetch(pb.files.getURL(c.rec,c.image,{token:fileTok||""}));if(r.ok)file2=new File([await r.blob()],c.image,{type:r.headers.get("content-type")||"image/jpeg"})}catch(x){}}
      await pb.collection("shots").create(shForm(Object.assign({task:k.id,sort:nextSort(k.id),status:"todo"},o),file2))}
    shTouched(k);await loadShots(k.id,true);S.dlg={type:"shots",id:k.id,tab:S.dlg.tab||"list",from:S.dlg.from};render();toast(t("shSaved"))}
  catch(x){if(btn)btn.disabled=false;shErr(x)}},true);

/* ---------- Shoot mode without signal ----------
   Ticks, takes and notes are saved on the phone first when there is no connection, and sent when it comes back.
   Each shot list is kept on the phone too, and its pictures are kept by the service worker once shoot mode is opened. */
Object.assign(T.en,{shOffline:"📴 No connection. {a} changes are saved on this phone and will be sent when you are back online.",shOfflineNo:"📴 No connection. Changes are saved on this phone.",shQueued:"{a} changes waiting to be sent",shSync:"Send now",shSynced:"All changes sent"});
Object.assign(T.km,{shOffline:"📴 គ្មានការតភ្ជាប់។ ការផ្លាស់ប្តូរ {a} ត្រូវបានរក្សាទុកលើទូរស័ព្ទនេះ ហើយនឹងផ្ញើពេលមានអ៊ីនធឺណិតវិញ។",shOfflineNo:"📴 គ្មានការតភ្ជាប់។ ការផ្លាស់ប្តូរត្រូវបានរក្សាទុកលើទូរស័ព្ទនេះ។",shQueued:"ការផ្លាស់ប្តូរ {a} កំពុងរង់ចាំផ្ញើ",shSync:"ផ្ញើឥឡូវ",shSynced:"បានផ្ញើការផ្លាស់ប្តូរទាំងអស់"});
const SHQ="pc_shotq";
const shLS={get:k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},set:(k,v)=>{try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const shQueue=()=>shLS.get(SHQ)||{};
function shKeep(tid){shLS.set("pc_sh_"+tid,(shotsBy[tid]||[]).map(s=>Object.assign({},s,{rec:{id:s.rec.id,collectionId:s.rec.collectionId,collectionName:s.rec.collectionName,image:s.rec.image}})))}
const shCopy=tid=>{const l=shLS.get("pc_sh_"+tid);return Array.isArray(l)?l:null};
function shApplyQueue(tid){const q=shQueue();(shotsBy[tid]||[]).forEach(s=>{const d=q[s.id];if(!d)return;if(d.status)s.status=d.status;if(d.take!=null)s.take=d.take;if(d.shot_note!=null)s.shotNote=d.shot_note})}
/* no answer from the server (status 0): no signal, not a refusal */
const netErr=e=>!navigator.onLine||!e||!e.status;
async function shotSave(s,d){const q=shQueue();
  if(navigator.onLine&&!q[s.id]){try{await pb.collection("shots").update(s.id,d);shKeep(s.task);return}catch(e){if(!netErr(e)){shErr(e);return}}}
  q[s.id]=Object.assign(q[s.id]||{},d,{task:s.task});shLS.set(SHQ,q);shKeep(s.task);if(navigator.onLine)setTimeout(()=>shFlush(false),3000)}
let shFlushing=false;
async function shFlush(loud){const q=shQueue(),ids=Object.keys(q);if(!ids.length||shFlushing||!navigator.onLine)return;shFlushing=true;let sent=0;
  for(const id of ids){const d=Object.assign({},q[id]);delete d.task;
    try{await pb.collection("shots").update(id,d);sent++;const cur=shQueue();delete cur[id];shLS.set(SHQ,cur)}
    catch(e){if(netErr(e))break;const cur=shQueue();delete cur[id];shLS.set(SHQ,cur)}}
  shFlushing=false;if(sent&&(loud||S.dlg&&S.dlg.type==="shots")){toast(t("shSynced"));if(S.dlg)rerenderKeep()}}
function shOfflineBar(){const n=Object.keys(shQueue()).length;if(navigator.onLine&&!n)return "";
  return `<div class="gearwarn shoff"><p>${!navigator.onLine?(n?fill(t("shOffline"),n):t("shOfflineNo")):fill(t("shQueued"),n)}</p>${navigator.onLine&&n?`<div class="row-acts"><button type="button" class="btn small primary" data-act="sh-sync">${t("shSync")}</button></div>`:""}</div>`}
/* open the pictures once so the service worker keeps them for the day */
async function shPrefetch(tid){await ensureFileToken();(shotsBy[tid]||[]).forEach(s=>{if(s.image&&s.rec&&s.rec.collectionId)[shImg(s),shImg(s,"800x0")].forEach(u=>fetch(u).catch(()=>{}))})}
window.addEventListener("online",()=>{shFlush(true);if(S.dlg&&S.dlg.type==="shots")rerenderKeep()});
window.addEventListener("offline",()=>{if(S.dlg&&S.dlg.type==="shots")rerenderKeep()});
setInterval(()=>{if(S.me)shFlush(false)},30000);
