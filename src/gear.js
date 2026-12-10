/* ---------- Equipment for shoots: the equipment list, kits, packing list, check-out and check-in ----------
   Managers (admin, manager, assistant) keep the equipment list and kits. On each scheduled stage of a task the
   team makes a packing list, checks it out before leaving and checks it back in (returned / missing / damaged).
   Every change to a task's equipment goes through POST /api/pc/gear; who has what comes from /api/pc/gear/status. */
Object.assign(T.en,{n_equipment:"Equipment",eqT:"Equipment",eqAdd:"+ Add item",eqAll:"All",eqOutNow:"Out now",eqRepair:"In repair",eqLost:"Lost",eqKits:"Kits",
  eqName:"Name",eqCat:"Category",eqQty:"How many we have",eqCode:"Code or serial (optional)",eqNote:"Note (optional)",eqEditT:"Equipment item",eqNewT:"New equipment item",eqSaved:"Equipment saved",eqDel:"Delete item",eqDelQ:"Delete {a}? Its history goes too.",eqDeleted:"Item deleted",
  cat_camera:"Camera",cat_lens:"Lens",cat_light:"Light",cat_audio:"Audio",cat_stand:"Stand / tripod",cat_power:"Battery / power",cat_props:"Props",cat_other:"Other",
  eqFree:"{a} of {b} free",eqOutBy:"Out: {a} – {b}",eqInRepair:"{a} in repair",eqIsLost:"{a} lost",eqNone:"No equipment yet.",eqNoneMgr:"No equipment yet. Add the cameras, lights and other items the team takes to shoots.",
  eqHist:"History",eqHistNone:"No history yet.",eqFixed:"Fixed (1 back)",eqFound:"Found (1 back)",eqToRepair:"Send 1 to repair",eqToLost:"Mark 1 lost",eqBooked:"Booked",
  ga_out:"Checked out",ga_in:"Returned",ga_missing:"Missing",ga_damaged:"Damaged",ga_fixed:"Fixed",ga_found:"Found",ga_repair:"To repair",ga_lost:"Marked lost",
  gearT:"🎒 Equipment",gearEmpty:"No packing list yet.",gearPlan:"Packing list",gearOutChip:"Out · {a}",gearBackChip:"Back ✓",gearBackBad:"Back · {a} missing, {b} damaged",
  gearEdit:"Edit list",gearMake:"Make a packing list",gearNew:"New list",gearOutB:"Check out",gearInB:"Check in",gearListT:"Packing list: {a}",gearKit:"Use a kit",gearKitPick:"Pick a kit…",
  gearExtras:"Other things (props, outfits…)",gearExtraAdd:"+ Add",gearExtraPh:"e.g. red dress, fake flowers",gearSaved:"Packing list saved",gearSaveB:"Save list",
  gearOutT:"Check out: {a}",gearOutH:"Tick what you are taking. Unticked items are left out.",gearOutGo:"Check out {a} items",gearOutDone:"Checked out. Check it back in after the shoot.",
  gearInT:"Check in: {a}",gearInH:"Count what came back. Missing items are marked lost and damaged ones go to repair; managers are told.",gearInGo:"Confirm check-in",gearInDone:"Checked in",
  gearTook:"Took {a}",gearRet:"Returned",gearDmg:"Damaged",gearMiss:"Missing",gearOk:"Returned OK",gearNoteQ:"Note",gearBackN:"Came back",gearBadN:"Of those, damaged",
  gearLow:"⚠️ {a}: only {b} free",gearClash:"⚠️ {a} is also booked for {b} at {c}",gearByOut:"Out with {a} since {b}",gearWhoIn:"Only {a} or a manager can check this in.",
  gearFinWarn:"🎒 The equipment for this shoot is still out. Check it in first.",gearFinMgr:"Finish anyway (the equipment stays out)",gearFinBlock:"Check in the equipment first.",
  kitNew:"+ New kit",kitT:"Kit",kitName:"Kit name",kitSaved:"Kit saved",kitDel:"Delete kit",kitNone:"No kits yet. A kit is a saved set, e.g. \"Interview kit\".",kitItems:"{a} items",
  outNone:"Nothing is out now.",gearRm:"Remove",eqEditB:"Edit",gearNone:"Tick at least one item.",outSince:"since {a}",tGearMiss:"{a} checked in the equipment of {b}: {c}",tGearBack:"Please check in the equipment for {b}",tGearLate:"Equipment for {b} is still out ({a})"});
Object.assign(T.km,{n_equipment:"ឧបករណ៍",eqT:"ឧបករណ៍",eqAdd:"+ បន្ថែម",eqAll:"ទាំងអស់",eqOutNow:"កំពុងខ្ចី",eqRepair:"កំពុងជួសជុល",eqLost:"បាត់",eqKits:"ឈុត",
  eqName:"ឈ្មោះ",eqCat:"ប្រភេទ",eqQty:"ចំនួនដែលមាន",eqCode:"លេខកូដ ឬលេខសៀរៀល (ស្រេចចិត្ត)",eqNote:"កំណត់ចំណាំ (ស្រេចចិត្ត)",eqEditT:"ឧបករណ៍",eqNewT:"ឧបករណ៍ថ្មី",eqSaved:"បានរក្សាទុកឧបករណ៍",eqDel:"លុបឧបករណ៍",eqDelQ:"លុប {a}? ប្រវត្តិរបស់វាក៏ត្រូវលុបដែរ។",eqDeleted:"បានលុបឧបករណ៍",
  cat_camera:"កាមេរ៉ា",cat_lens:"កែវថត",cat_light:"ភ្លើង",cat_audio:"សំឡេង",cat_stand:"ជើងទ្រ",cat_power:"ថ្ម / ភ្លើង",cat_props:"សម្ភារៈឈុតឆាក",cat_other:"ផ្សេងៗ",
  eqFree:"ទំនេរ {a} ក្នុង {b}",eqOutBy:"ខ្ចី៖ {a} – {b}",eqInRepair:"{a} កំពុងជួសជុល",eqIsLost:"{a} បាត់",eqNone:"មិនទាន់មានឧបករណ៍។",eqNoneMgr:"មិនទាន់មានឧបករណ៍។ បន្ថែមកាមេរ៉ា ភ្លើង និងរបស់ផ្សេងៗដែលក្រុមយកទៅថត។",
  eqHist:"ប្រវត្តិ",eqHistNone:"មិនទាន់មានប្រវត្តិ។",eqFixed:"ជួសជុលរួច (ត្រឡប់ 1)",eqFound:"រកឃើញ (ត្រឡប់ 1)",eqToRepair:"ផ្ញើ 1 ទៅជួសជុល",eqToLost:"កត់ថាបាត់ 1",eqBooked:"បានកក់",
  ga_out:"បានយកចេញ",ga_in:"បានប្រគល់",ga_missing:"បាត់",ga_damaged:"ខូច",ga_fixed:"ជួសជុលរួច",ga_found:"រកឃើញ",ga_repair:"ទៅជួសជុល",ga_lost:"កត់ថាបាត់",
  gearT:"🎒 ឧបករណ៍",gearEmpty:"មិនទាន់មានបញ្ជីរៀបចំ។",gearPlan:"បញ្ជីរៀបចំ",gearOutChip:"កំពុងខ្ចី · {a}",gearBackChip:"បានប្រគល់ ✓",gearBackBad:"បានប្រគល់ · បាត់ {a} ខូច {b}",
  gearEdit:"កែបញ្ជី",gearMake:"បង្កើតបញ្ជីរៀបចំ",gearNew:"បញ្ជីថ្មី",gearOutB:"យកចេញ",gearInB:"ប្រគល់",gearListT:"បញ្ជីរៀបចំ៖ {a}",gearKit:"ប្រើឈុត",gearKitPick:"ជ្រើសឈុត…",
  gearExtras:"របស់ផ្សេងៗ (សម្ភារៈ សម្លៀកបំពាក់…)",gearExtraAdd:"+ បន្ថែម",gearExtraPh:"ឧ. រ៉ូបក្រហម ផ្កាក្លែងក្លាយ",gearSaved:"បានរក្សាទុកបញ្ជីរៀបចំ",gearSaveB:"រក្សាទុកបញ្ជី",
  gearOutT:"យកចេញ៖ {a}",gearOutH:"ធីករបស់ដែលអ្នកយក។ របស់មិនបានធីកនឹងមិនរាប់បញ្ចូល។",gearOutGo:"យកចេញ {a} មុខ",gearOutDone:"បានយកចេញ។ សូមប្រគល់វិញក្រោយការថត។",
  gearInT:"ប្រគល់៖ {a}",gearInH:"រាប់របស់ដែលបានមកវិញ។ របស់បាត់នឹងកត់ថាបាត់ ហើយរបស់ខូចទៅជួសជុល; អ្នកគ្រប់គ្រងនឹងទទួលដំណឹង។",gearInGo:"បញ្ជាក់ការប្រគល់",gearInDone:"បានប្រគល់",
  gearTook:"បានយក {a}",gearRet:"បានប្រគល់",gearDmg:"ខូច",gearMiss:"បាត់",gearOk:"ប្រគល់ល្អ",gearNoteQ:"កំណត់ចំណាំ",gearBackN:"បានមកវិញ",gearBadN:"ក្នុងនោះ ខូច",
  gearLow:"⚠️ {a}៖ ទំនេរតែ {b}",gearClash:"⚠️ {a} ក៏បានកក់សម្រាប់ {b} នៅ {c}",gearByOut:"នៅជាមួយ {a} តាំងពី {b}",gearWhoIn:"មានតែ {a} ឬអ្នកគ្រប់គ្រងអាចប្រគល់។",
  gearFinWarn:"🎒 ឧបករណ៍សម្រាប់ការថតនេះមិនទាន់ប្រគល់។ សូមប្រគល់ជាមុនសិន។",gearFinMgr:"បញ្ចប់ដដែល (ឧបករណ៍នៅតែខ្ចី)",gearFinBlock:"សូមប្រគល់ឧបករណ៍ជាមុនសិន។",
  kitNew:"+ ឈុតថ្មី",kitT:"ឈុត",kitName:"ឈ្មោះឈុត",kitSaved:"បានរក្សាទុកឈុត",kitDel:"លុបឈុត",kitNone:"មិនទាន់មានឈុត។ ឈុតគឺជាសំណុំដែលបានរក្សាទុក ឧ. \"ឈុតសម្ភាសន៍\"។",kitItems:"{a} មុខ",
  outNone:"គ្មានអ្វីកំពុងខ្ចីទេ។",gearRm:"ដកចេញ",eqEditB:"កែ",gearNone:"សូមធីកយ៉ាងហោចណាស់មួយ។",outSince:"តាំងពី {a}",tGearMiss:"{a} បានប្រគល់ឧបករណ៍នៃ {b}៖ {c}",tGearBack:"សូមប្រគល់ឧបករណ៍សម្រាប់ {b}",tGearLate:"ឧបករណ៍សម្រាប់ {b} នៅមិនទាន់ប្រគល់ ({a})"});

const GCATS=["camera","lens","light","audio","stand","power","props","other"];
let equipment=[],gearKits=[],gearStat=null,gearLoading=false;
const EQ=id=>equipment.find(e=>e.id===id);
const gearOfTask=(k,sid)=>(k&&k.gear&&typeof k.gear==="object"?k.gear[sid]:null)||null;
const gearName=x=>x.name+(x.qty>1?" ×"+x.qty:"");
async function loadGear(){if(gearLoading)return;gearLoading=true;
  try{const [a,b,c]=await Promise.all([pb.collection("equipment").getFullList({sort:"category,name"}),pb.collection("gear_kits").getFullList({sort:"name"}),pb.send("/api/pc/gear/status",{method:"GET"})]);
    equipment=a.map(r=>({id:r.id,name:r.name,cat:r.category||"other",qty:r.qty||1,code:r.code||"",note:r.note||"",repair:r.repair||0,lost:r.lost||0}));
    gearKits=b.map(r=>({id:r.id,name:r.name,items:Array.isArray(r.items)?r.items:[],extras:Array.isArray(r.extras)?r.extras:[]}));gearStat=c||{out:[],book:[]}}
  catch(e){gearStat=gearStat||{out:[],book:[]}}
  gearLoading=false;if(S.dlg)rerenderKeep();else render()}
const gearReady=()=>{if(!gearStat){loadGear();return false}return true};
/* how many of an item are out (other shoots than the one given) */
function eqOut(id,skipTask,skipSid){let n=0;(gearStat&&gearStat.out||[]).forEach(o=>{if(o.task===skipTask&&o.stage===skipSid)return;o.items.forEach(x=>{if(x.eq===id)n+=x.qty})});return n}
const eqFreeNow=(e,skipTask,skipSid)=>Math.max(0,e.qty-e.repair-e.lost-eqOut(e.id,skipTask,skipSid));
/* other shoots the same day and time that booked the same item */
function eqClashes(id,taskId,sid,at,end){if(!at)return [];const day=at.slice(0,10),s1=at.slice(11,16)||"00:00",e1=end||addMin(s1,120),out=[];
  (gearStat&&gearStat.book||[]).concat((gearStat&&gearStat.out)||[]).forEach(b=>{if(b.task===taskId&&b.stage===sid)return;if(!b.at||b.at.slice(0,10)!==day)return;
    const s=b.at.slice(11,16)||"00:00",e=b.end||addMin(s,120);if(!(s<e1&&s1<e))return;const x=b.items.find(y=>y.eq===id);if(x)out.push({title:b.title,time:s+(b.end?"–"+b.end:""),qty:x.qty})});
  return out}
/* warnings for a packing list: not enough free, or booked by another shoot at the same time */
function gearWarnings(k,sid,items){const sc=(schedOfTask(k)[sid])||{},out=[];
  items.forEach(x=>{const e=EQ(x.eq);if(!e)return;const cl=eqClashes(e.id,k.id,sid,sc.at,sc.end),free=eqFreeNow(e,k.id,sid)-cl.reduce((a,c)=>a+c.qty,0);
    cl.forEach(c=>out.push(fill(t("gearClash"),e.name,c.title,c.time)));if(free<x.qty)out.push(fill(t("gearLow"),e.name,Math.max(0,free)))});
  return [...new Set(out)]}

/* ---------- in the task window: one equipment part per scheduled stage ---------- */
function gearBox(k,s){if(!k)return "";const g=gearOfTask(k,s.id),st=g&&g.state||"";
  const items=g?(g.items||[]).concat(g.extras||[]):[],m=isTaskMgr(me());
  let chip="";if(st==="plan")chip=`<span class="chip todo">${t("gearPlan")}</span>`;
  if(st==="out")chip=`<span class="chip overdue">${fill(t("gearOutChip"),esc((U(g.out_by)||{name:"?"}).name))}</span>`;
  if(st==="back")chip=g.miss||g.dmg?`<span class="chip overdue">${fill(t("gearBackBad"),g.miss||0,g.dmg||0)}</span>`:`<span class="chip done">${t("gearBackChip")}</span>`;
  const list=items.length?`<p class="gearlist">${items.map(x=>esc(gearName(x))+(st==="back"&&x.back!=null&&x.back<x.qty?` <b class="late">(${t("gearMiss")} ${x.qty-x.back})</b>`:"")+(st==="back"&&x.bad?` <b class="late">(${t("gearDmg")} ${x.bad})</b>`:"")).join(" · ")}</p>`:`<p class="muted cap">${t("gearEmpty")}</p>`;
  const warn=st==="plan"&&gearStat?gearWarnings(k,s.id,g.items||[]):[];
  const canIn=st==="out"&&(g.out_by===S.me||m);
  const btn=(act,l,pri)=>`<button type="button" class="btn small ${pri?"primary":""}" data-act="${act}" data-sid="${s.id}">${l}</button>`;
  const acts=st==="out"?(canIn?btn("gear-in",t("gearInB"),1):`<span class="cap muted">${fill(t("gearWhoIn"),esc((U(g.out_by)||{name:"?"}).name))}</span>`)
    :st==="back"?btn("gear-list",t("gearNew"))
    :btn("gear-list",items.length?t("gearEdit"):t("gearMake"))+(items.length?btn("gear-out",t("gearOutB"),1):"");
  return `<div class="gearbox"><div class="gearhead"><span class="lab">${t("gearT")}</span>${chip}</div>${list}
    ${st==="out"?`<p class="cap muted">${fill(t("gearByOut"),esc((U(g.out_by)||{name:"?"}).name),esc(fmtAt(g.out_at||"")))}</p>`:""}
    ${warn.length?`<div class="schedwarn">${warn.map(w=>`<p>${esc(w)}</p>`).join("")}</div>`:""}<div class="row-acts">${acts}</div></div>`}
{const _sf=schedFields;schedFields=function(px,s,x,c){const h=_sf(px,s,x,c);if(px!=="ts"||!S.dlg)return h;const k=tasks.find(z=>z.id===S.dlg.id);if(!k)return h;gearReady();return h.replace(/<\/div>\s*$/,gearBox(k,s)+"</div>")}}
/* equipment still out on a stage that is already finished (a manager finished anyway): keep the check-in in reach */
{const _sb=schedBlockTask;schedBlockTask=function(k){const h=_sb(k);const g=k.gear||{},shown=h;
  const extra=Object.keys(g).filter(sid=>g[sid]&&g[sid].state==="out"&&!shown.includes(`data-sid="${sid}"`)).map(sid=>{const s=ST(sid);return s?`<div class="schedbox"><span class="lab">🎬 ${fill(t("schedT"),esc(nm(s)))}</span>${gearBox(k,s)}</div>`:""}).join("");
  if(extra)gearReady();return h+extra}}

/* ---------- packing list dialog ---------- */
function gearDraftFromDom(){const d=S.dlg.draft;if(!d||!document.querySelector(".dlg [data-gq]"))return d;
  const items={};document.querySelectorAll(".dlg [data-gq]").forEach(c=>{if(c.checked){const n=document.getElementById("gqn-"+c.dataset.gq);items[c.dataset.gq]=Math.max(1,parseInt(n&&n.value)||1)}});
  const extras=[...document.querySelectorAll(".dlg [data-gx]")].map(r=>({name:(r.querySelector("[data-gxn]")||{}).value||"",qty:Math.max(1,parseInt((r.querySelector("[data-gxq]")||{}).value)||1)}));
  d.items=items;d.extras=extras;return d}
function gearPicker(d,k,sid){const sc=k?(schedOfTask(k)[sid]||{}):{};
  if(!equipment.length)return `<p class="muted">${isTaskMgr(me())?t("eqNoneMgr"):t("eqNone")}</p>`;
  return GCATS.filter(c=>equipment.some(e=>e.cat===c)).map(c=>`<div class="gcat"><span class="lab">${t("cat_"+c)}</span>${equipment.filter(e=>e.cat===c).map(e=>{
    const on=d.items[e.id]!=null,cl=k?eqClashes(e.id,k.id,sid,sc.at,sc.end):[],free=(k?eqFreeNow(e,k.id,sid):e.qty-e.repair-e.lost)-cl.reduce((n,c)=>n+c.qty,0);
    return `<div class="gitem"><label class="c"><input type="checkbox" data-gq="${e.id}" ${on?"checked":""}><span><b>${esc(e.name)}</b>${e.code?` <span class="cap muted">${esc(e.code)}</span>`:""}<br><span class="cap ${free<=0?"late":"muted"}">${fill(t("eqFree"),Math.max(0,free),e.qty)}${cl.length?` · <span class="late">${cl.map(c=>esc(fill(t("gearClash"),"",c.title,c.time).replace(/^⚠️\s*/,""))).join("; ")}</span>`:""}</span></span></label>
      ${e.qty>1?`<input type="number" id="gqn-${e.id}" min="1" max="${e.qty}" value="${d.items[e.id]||1}" aria-label="${t("eqQty")}: ${esc(e.name)}">`:""}</div>`}).join("")}</div>`).join("")}
function gearExtrasEd(d){return `<div class="f"><span class="lab">${t("gearExtras")}</span>${(d.extras||[]).map((x,i)=>`<div class="gxrow" data-gx="${i}"><input type="text" data-gxn maxlength="80" value="${esc(x.name)}" placeholder="${t("gearExtraPh")}"><input type="number" data-gxq min="1" max="99" value="${x.qty||1}"><button type="button" class="btn small" data-act="gx-del" data-i="${i}" aria-label="${t("gearRm")}">✕</button></div>`).join("")}
   <button type="button" class="btn small" data-act="gx-add" style="align-self:flex-start">${t("gearExtraAdd")}</button></div>`}
function dGearList(){const k=tasks.find(x=>x.id===S.dlg.id),s=ST(S.dlg.sid);if(!k||!s)return `<button class="btn" data-act="close">${t("close")}</button>`;
  if(!gearReady())return `<p class="muted">…</p>`;
  const g=gearOfTask(k,s.id);
  const d=S.dlg.draft||(S.dlg.draft={items:Object.fromEntries((g&&g.state==="plan"?g.items:[]).map(x=>[x.eq,x.qty])),extras:(g&&g.state==="plan"?g.extras:[]).map(x=>({name:x.name,qty:x.qty}))});
  const warn=gearWarnings(k,s.id,Object.keys(d.items).map(eq=>({eq,qty:d.items[eq]})));
  return `<h2>${fill(t("gearListT"),esc(nm(s)))}</h2><p><b>${esc(k.title)}</b></p><div class="stack">
   ${gearKits.length?`<label class="f">${t("gearKit")}<select data-x="gkit"><option value="">${t("gearKitPick")}</option>${gearKits.map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join("")}</select></label>`:""}
   ${gearPicker(d,k,s.id)}${gearExtrasEd(d)}
   ${warn.length?`<div class="schedwarn">${warn.map(w=>`<p>${esc(w)}</p>`).join("")}</div>`:""}
   <p class="err" id="gl-err" role="alert" hidden></p>
   <div class="acts"><button type="button" class="btn" data-act="gear-back">${t("backTask")}</button><button type="button" class="btn primary" data-act="gear-save">${t("gearSaveB")}</button></div></div>`}
/* ---------- check out ---------- */
function dGearOut(){const k=tasks.find(x=>x.id===S.dlg.id),s=ST(S.dlg.sid),g=k&&gearOfTask(k,S.dlg.sid);if(!k||!s||!g)return `<button class="btn" data-act="close">${t("close")}</button>`;
  gearReady();const warn=gearStat?gearWarnings(k,s.id,g.items||[]):[];
  return `<h2>${fill(t("gearOutT"),esc(nm(s)))}</h2><p><b>${esc(k.title)}</b><br><span class="cap muted">${t("gearOutH")}</span></p><div class="stack"><div class="gearticks">
   ${(g.items||[]).map(x=>`<label class="c"><input type="checkbox" data-go="${x.eq}" data-q="${x.qty}" checked>${esc(gearName(x))}</label>`).join("")}
   ${(g.extras||[]).map((x,i)=>`<label class="c"><input type="checkbox" data-gox="${i}" checked>${esc(gearName(x))}</label>`).join("")}</div>
   ${warn.length?`<div class="schedwarn">${warn.map(w=>`<p>${esc(w)}</p>`).join("")}</div>`:""}
   <p class="err" id="gl-err" role="alert" hidden></p>
   <div class="acts"><button type="button" class="btn" data-act="gear-back">${t("backTask")}</button><button type="button" class="btn primary" data-act="gear-outgo">${fill(t("gearOutGo"),(g.items||[]).length+(g.extras||[]).length)}</button></div></div>`}
/* ---------- check in ---------- */
function dGearIn(){const k=tasks.find(x=>x.id===S.dlg.id),s=ST(S.dlg.sid),g=k&&gearOfTask(k,S.dlg.sid);if(!k||!s||!g)return `<button class="btn" data-act="close">${t("close")}</button>`;
  const row=(x,key,extra)=>{const one=x.qty===1;
    return `<div class="ginrow" data-gin="${key}"><div><b>${esc(x.name)}</b>${x.qty>1?` <span class="cap muted">${fill(t("gearTook"),x.qty)}</span>`:""}</div>
     ${one?`<select data-gis aria-label="${esc(x.name)}"><option value="ok">${t("gearOk")}</option>${extra?"":`<option value="bad">${t("gearDmg")}</option>`}<option value="miss">${t("gearMiss")}</option></select>`
      :`<div class="ginnums"><label class="f">${t("gearBackN")}<input type="number" data-gib min="0" max="${x.qty}" value="${x.qty}"></label>${extra?"":`<label class="f">${t("gearBadN")}<input type="number" data-gid min="0" max="${x.qty}" value="0"></label>`}</div>`}
     <input type="text" data-gin-note maxlength="300" placeholder="${t("gearNoteQ")}" aria-label="${t("gearNoteQ")}: ${esc(x.name)}"></div>`};
  return `<h2>${fill(t("gearInT"),esc(nm(s)))}</h2><p><b>${esc(k.title)}</b><br><span class="cap muted">${t("gearInH")}</span></p><div class="stack">
   ${(g.items||[]).map(x=>row(x,"i:"+x.eq,false)).join("")}${(g.extras||[]).map((x,i)=>row(x,"x:"+i,true)).join("")}
   <p class="err" id="gl-err" role="alert" hidden></p>
   <div class="acts"><button type="button" class="btn" data-act="gear-back">${t("backTask")}</button><button type="button" class="btn primary" data-act="gear-ingo">${t("gearInGo")}</button></div></div>`}
function readGearIn(){const items=[],extras=[];
  document.querySelectorAll(".dlg [data-gin]").forEach(r=>{const [kind,key]=r.dataset.gin.split(":"),sel=r.querySelector("[data-gis]"),bn=r.querySelector("[data-gib]"),dn=r.querySelector("[data-gid]"),note=(r.querySelector("[data-gin-note]")||{}).value||"";
    let back,bad=0;if(sel){back=sel.value==="miss"?0:1;bad=sel.value==="bad"?1:0}else{back=Math.max(0,parseInt(bn.value)||0);bad=dn?Math.min(back,Math.max(0,parseInt(dn.value)||0)):0}
    if(kind==="i")items.push({eq:key,back,bad,note});else extras.push({i:+key,back,note})});
  return {items,extras}}

/* ---------- finish: the equipment must be checked in first (managers can finish anyway) ---------- */
const gearOutOn=k=>{const s=k&&ST(k.stage);if(!s||!s.scheduled)return null;const g=gearOfTask(k,s.id);return g&&g.state==="out"?g:null};
{const _fd=finDayField;finDayField=function(k){const g=gearOutOn(k);if(!g)return _fd(k);
  return `<div class="gearwarn"><p>${t("gearFinWarn")}</p><div class="row-acts">${(g.out_by===S.me||isTaskMgr(me()))?`<button type="button" class="btn small primary" data-act="gear-in" data-sid="${k.stage}" data-from="finish">${t("gearInB")}</button>`:""}</div>
    ${isTaskMgr(me())?`<label class="c"><input type="checkbox" id="fin-gforce">${t("gearFinMgr")}</label>`:""}</div>`+_fd(k)}}
window.addEventListener("submit",e=>{if(!e.target.dataset||e.target.dataset.form!=="finish"||!S.dlg)return;const k=tasks.find(x=>x.id===S.dlg.id);if(!gearOutOn(k))return;
  const f=document.getElementById("fin-gforce");if(f&&f.checked)return;e.preventDefault();e.stopImmediatePropagation();
  const er=document.getElementById("fin-err");if(er){er.textContent=t("gearFinBlock");er.hidden=false}},true);

/* ---------- Equipment page ---------- */
function eqRow(e){const out=(gearStat&&gearStat.out||[]).filter(o=>o.items.some(x=>x.eq===e.id)),free=eqFreeNow(e);
  const bk=(gearStat&&gearStat.book||[]).filter(b=>b.items.some(x=>x.eq===e.id)).length;
  return `<button class="rrow" data-act="eq-open" data-id="${e.id}"><span style="min-width:0"><b>${esc(e.name)}</b>${e.code?` <span class="cap muted">${esc(e.code)}</span>`:""}<br>
    <span class="cap muted">${t("cat_"+e.cat)} · ${fill(t("eqFree"),free,e.qty)}${bk?` · ${t("eqBooked")} ${bk}`:""}</span>
    ${out.map(o=>`<br><span class="cap late">${esc(fill(t("eqOutBy"),(U(o.by)||{name:"?"}).name,o.title))}</span>`).join("")}</span>
    <span>${e.repair?`<span class="chip doing">${fill(t("eqInRepair"),e.repair)}</span>`:""}${e.lost?`<span class="chip overdue">${fill(t("eqIsLost"),e.lost)}</span>`:""}</span></button>`}
function vEquipment(){const m=isTaskMgr(me()),tab=S.eqTab||"all";
  if(!gearReady())return `<div class="head"><h1>${t("eqT")}</h1></div><p class="muted">…</p>`;
  const tb=(v,l,n)=>`<button data-act="eq-tab" data-v="${v}" aria-pressed="${tab===v}">${l}${n!=null?` (${n})`:""}</button>`;
  const outN=(gearStat.out||[]).length,rep=equipment.filter(e=>e.repair>0),lost=equipment.filter(e=>e.lost>0);
  let body="";
  if(tab==="all")body=equipment.length?GCATS.filter(c=>equipment.some(e=>e.cat===c)).map(c=>`<h3 class="eqcat">${t("cat_"+c)}</h3><div class="rows">${equipment.filter(e=>e.cat===c).map(eqRow).join("")}</div>`).join(""):`<p class="muted">${m?t("eqNoneMgr"):t("eqNone")}</p>`;
  if(tab==="repair")body=rep.length?`<div class="rows">${rep.map(eqRow).join("")}</div>`:`<p class="muted">—</p>`;
  if(tab==="lost")body=lost.length?`<div class="rows">${lost.map(eqRow).join("")}</div>`:`<p class="muted">—</p>`;
  if(tab==="out")body=outN?`<div class="rows">${gearStat.out.map(o=>{const s=ST(o.stage),mine=tasks.some(k=>k.id===o.task);
    return `<div class="rrow outrow"><span style="min-width:0"><b>${esc((U(o.by)||{name:"?"}).name)}</b> · ${esc(o.title)}${s?` <span class="cap muted">(${esc(nm(s))})</span>`:""}<br>
      <span class="cap muted">${fill(t("outSince"),esc(fmtAt(o.since||"")))}${o.at?" · 🎬 "+esc(fmtAt(o.at)):""}</span><br><span class="cap">${o.items.map(x=>esc(gearName({name:(EQ(x.eq)||{name:"?"}).name,qty:x.qty}))).concat((o.extras||[]).map(x=>esc(gearName(x)))).join(" · ")}</span></span>
      ${mine&&(o.by===S.me||m)?`<button type="button" class="btn small primary" data-act="gear-in" data-id="${o.task}" data-sid="${o.stage}">${t("gearInB")}</button>`:""}</div>`}).join("")}</div>`:`<p class="muted">${t("outNone")}</p>`;
  if(tab==="kits")body=(gearKits.length?`<div class="rows">${gearKits.map(x=>`<button class="rrow" data-act="${m?"kit-open":"noop"}" data-id="${x.id}"><span><b>${esc(x.name)}</b><br><span class="cap muted">${esc(x.items.map(i=>gearName({name:(EQ(i.eq)||{name:"?"}).name,qty:i.qty})).concat(x.extras.map(gearName)).join(" · "))}</span></span><span class="cap muted">${fill(t("kitItems"),x.items.length+x.extras.length)}</span></button>`).join("")}</div>`:`<p class="muted">${t("kitNone")}</p>`)
    +(m?`<button class="btn" data-act="kit-open" data-id="" style="align-self:flex-start;margin-top:12px">${t("kitNew")}</button>`:"");
  return `<div class="head"><h1>${t("eqT")}</h1>${m?`<button class="btn primary" data-act="eq-open" data-id="">${t("eqAdd")}</button>`:""}</div>
   <div class="tabs" role="group">${tb("all",t("eqAll"),equipment.length)}${tb("out",t("eqOutNow"),outN)}${tb("repair",t("eqRepair"),rep.length)}${tb("lost",t("eqLost"),lost.length)}${tb("kits",t("eqKits"),gearKits.length)}</div>${body}`}

/* item dialog: details, history, and for managers edit / fixed / found / delete */
function dEqItem(){const m=isTaskMgr(me()),e=S.dlg.id?EQ(S.dlg.id):null;
  if(m&&(!e||S.dlg.edit)){const x=e||{name:"",cat:"camera",qty:1,code:"",note:""};
    return `<h2>${e?t("eqEditT"):t("eqNewT")}</h2><form data-form="eqedit" class="stack" novalidate>
     <label class="f">${t("eqName")}<input type="text" id="eq-name" maxlength="80" value="${esc(x.name)}" required></label>
     <label class="f">${t("eqCat")}<select id="eq-cat">${GCATS.map(c=>`<option value="${c}" ${x.cat===c?"selected":""}>${t("cat_"+c)}</option>`).join("")}</select></label>
     <label class="f">${t("eqQty")}<input type="number" id="eq-qty" min="1" max="999" value="${x.qty}"></label>
     <label class="f">${t("eqCode")}<input type="text" id="eq-code" maxlength="40" value="${esc(x.code)}"></label>
     <label class="f">${t("eqNote")}<input type="text" id="eq-note" maxlength="300" value="${esc(x.note)}"></label>
     <p class="err" id="eq-err" role="alert" hidden></p>
     <div class="acts">${e?`<button type="button" class="btn danger" data-act="eq-del">${t("eqDel")}</button>`:""}<button type="button" class="btn" data-act="close">${t("cancel")}</button><button class="btn primary">${t("saveT")}</button></div></form>`}
  if(!e)return `<button class="btn" data-act="close">${t("close")}</button>`;
  if(!S.dlg.hist){S.dlg.hist="…";pb.collection("gear_log").getList(1,50,{filter:`equipment="${e.id}"`,sort:"-created"}).then(r=>{if(S.dlg&&S.dlg.type==="eqitem"){S.dlg.hist=r.items;render()}},()=>{if(S.dlg)S.dlg.hist=[]})}
  const h=Array.isArray(S.dlg.hist)?S.dlg.hist:null,free=eqFreeNow(e);
  const ab=(d,l)=>`<button type="button" class="btn small" data-act="eq-do" data-do="${d}">${l}</button>`;
  return `<h2>${esc(e.name)}</h2><p class="cap muted">${t("cat_"+e.cat)}${e.code?" · "+esc(e.code):""} · ${fill(t("eqFree"),free,e.qty)}${e.repair?" · "+fill(t("eqInRepair"),e.repair):""}${e.lost?" · "+fill(t("eqIsLost"),e.lost):""}</p>
   ${e.note?`<p>${esc(e.note)}</p>`:""}
   ${m?`<div class="row-acts">${e.repair?ab("fixed",t("eqFixed")):""}${e.lost?ab("found",t("eqFound")):""}${ab("repair",t("eqToRepair"))}${ab("lost",t("eqToLost"))}<button type="button" class="btn small" data-act="eq-edit">${t("eqEditB")}</button></div>`:""}
   <h3>${t("eqHist")}</h3><div class="rows">${h?h.length?h.map(l=>`<div class="rrow"><span style="min-width:0"><b>${t("ga_"+l.action)}</b> ×${l.qty}${l.title?" · "+esc(l.title):""}<br><span class="cap muted">${esc((U(l.user)||{name:""}).name)} · ${esc(fmtAt(l.at||""))}${l.note?" · "+esc(l.note):""}</span></span></div>`).join(""):`<p class="muted">${t("eqHistNone")}</p>`:`<p class="muted">…</p>`}</div>
   <div class="acts"><button type="button" class="btn" data-act="close">${t("close")}</button></div>`}
/* kit dialog (managers) */
function dGearKit(){const x=S.dlg.id?gearKits.find(z=>z.id===S.dlg.id):null;
  const d=S.dlg.draft||(S.dlg.draft={name:x?x.name:"",items:Object.fromEntries((x?x.items:[]).map(i=>[i.eq,i.qty])),extras:(x?x.extras:[]).map(i=>({name:i.name,qty:i.qty}))});
  return `<h2>${t("kitT")}</h2><div class="stack"><label class="f">${t("kitName")}<input type="text" id="kit-name" maxlength="80" value="${esc(d.name)}"></label>
   ${gearPicker(d,null,"")}${gearExtrasEd(d)}<p class="err" id="gl-err" role="alert" hidden></p>
   <div class="acts">${x?`<button type="button" class="btn danger" data-act="kit-del">${t("kitDel")}</button>`:""}<button type="button" class="btn" data-act="close">${t("cancel")}</button><button type="button" class="btn primary" data-act="kit-save">${t("saveT")}</button></div></div>`}

const gearErr=e=>{const el=document.getElementById("gl-err")||document.getElementById("eq-err");const m=(e&&e.response&&e.response.message)||(e&&e.message)||t("error");if(el){el.textContent=m;el.hidden=false}else toast(m)};
async function gearPost(body){const r=await pb.send("/api/pc/gear",{method:"POST",body});await Promise.all([refresh(true),(async()=>{gearStat=null;await loadGear()})()]);return r}
const gearBack=()=>{const from=S.dlg.from;S.dlg=from==="finish"?{type:"finish",id:S.dlg.id}:from==="equipment"?null:{type:"task",id:S.dlg.id}};
document.addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["gear-list","gear-out","gear-in","gear-back","gear-save","gear-outgo","gear-ingo","gx-add","gx-del","eq-tab","eq-open","eq-edit","eq-del","eq-do","kit-open","kit-save","kit-del","noop"].includes(a))return;
  e.preventDefault();e.stopImmediatePropagation();
  try{
    if(a==="noop")return;
    if(a==="gear-list"||a==="gear-out"||a==="gear-in"){const id=b.dataset.id||(S.dlg&&S.dlg.id);const from=b.dataset.from||(S.view==="equipment"&&!S.dlg?"equipment":"task");
      S.dlg={type:a==="gear-list"?"gearlist":a==="gear-out"?"gearout":"gearin",id,sid:b.dataset.sid,from};render();return}
    if(a==="gear-back"){gearBack();render();return}
    if(a==="gx-add"){gearDraftFromDom();S.dlg.draft.extras.push({name:"",qty:1});rerenderKeep();const r=document.querySelectorAll(".dlg [data-gxn]");if(r.length)r[r.length-1].focus();return}
    if(a==="gx-del"){gearDraftFromDom();S.dlg.draft.extras.splice(+b.dataset.i,1);render();return}
    if(a==="gear-save"){const d=gearDraftFromDom();b.disabled=true;
      await gearPost({action:"save",task:S.dlg.id,stage:S.dlg.sid,items:Object.keys(d.items).map(eq=>({eq,qty:d.items[eq]})),extras:d.extras.filter(x=>x.name.trim())});gearBack();render();toast(t("gearSaved"));return}
    if(a==="gear-outgo"){const k=tasks.find(x=>x.id===S.dlg.id),g=gearOfTask(k,S.dlg.sid);
      const items=[...document.querySelectorAll(".dlg [data-go]:checked")].map(c=>({eq:c.dataset.go,qty:+c.dataset.q}));
      const extras=[...document.querySelectorAll(".dlg [data-gox]:checked")].map(c=>g.extras[+c.dataset.gox]).filter(Boolean);
      if(!items.length&&!extras.length){gearErr({message:t("gearNone")});return}
      b.disabled=true;await gearPost({action:"out",task:S.dlg.id,stage:S.dlg.sid,items,extras});gearBack();render();toast(t("gearOutDone"));return}
    if(a==="gear-ingo"){b.disabled=true;await gearPost(Object.assign({action:"in",task:S.dlg.id,stage:S.dlg.sid},readGearIn()));gearBack();render();toast(t("gearInDone"));return}
    if(a==="eq-tab"){S.eqTab=b.dataset.v;render();return}
    if(a==="eq-open"){S.dlg={type:"eqitem",id:b.dataset.id||""};render();return}
    if(a==="eq-edit"){S.dlg.edit=true;render();return}
    if(a==="eq-del"){const x=EQ(S.dlg.id);if(!x||!confirm(fill(t("eqDelQ"),x.name)))return;await pb.collection("equipment").delete(x.id);S.dlg=null;gearStat=null;await loadGear();toast(t("eqDeleted"));return}
    if(a==="eq-do"){b.disabled=true;await pb.send("/api/pc/gear",{method:"POST",body:{action:"item",eq:S.dlg.id,do:b.dataset.do,n:1}});S.dlg.hist=null;gearStat=null;await loadGear();toast(t("savedT"));return}
    if(a==="kit-open"){S.dlg={type:"gearkit",id:b.dataset.id||""};render();return}
    if(a==="kit-save"){const d=gearDraftFromDom(),name=val("kit-name").trim();if(!name){gearErr({message:t("kitName")});return}
      const body={name,items:Object.keys(d.items).map(eq=>({eq,qty:d.items[eq]})),extras:d.extras.filter(x=>x.name.trim())};b.disabled=true;
      if(S.dlg.id)await pb.collection("gear_kits").update(S.dlg.id,body);else await pb.collection("gear_kits").create(body);S.dlg=null;gearStat=null;await loadGear();toast(t("kitSaved"));return}
    if(a==="kit-del"){await pb.collection("gear_kits").delete(S.dlg.id);S.dlg=null;gearStat=null;await loadGear();return}
  }catch(x){b.disabled=false;gearErr(x)}
},true);
document.addEventListener("change",e=>{const el=e.target;if(!el.dataset||el.dataset.x!=="gkit"||!S.dlg)return;e.stopImmediatePropagation();
  const kit=gearKits.find(x=>x.id===el.value);if(!kit)return;const d=gearDraftFromDom();
  kit.items.forEach(i=>{const eq=EQ(i.eq);if(eq)d.items[i.eq]=Math.min(eq.qty,Math.max(d.items[i.eq]||0,i.qty||1))});
  kit.extras.forEach(x=>{if(!d.extras.some(y=>y.name.trim().toLowerCase()===String(x.name).toLowerCase()))d.extras.push({name:x.name,qty:x.qty||1})});render()},true);
/* ticking an item or changing a number: keep the draft and refresh the warnings */
document.addEventListener("change",e=>{const el=e.target;if(!S.dlg||S.dlg.type!=="gearlist"||!(el.dataset&&(el.dataset.gq||el.id&&el.id.startsWith("gqn-"))))return;gearDraftFromDom();rerenderKeep()},true);
document.addEventListener("submit",async e=>{if(!e.target.dataset||e.target.dataset.form!=="eqedit")return;e.preventDefault();e.stopImmediatePropagation();
  const name=val("eq-name").trim(),qty=parseInt(val("eq-qty"))||0;if(!name||qty<1){gearErr({message:t("eqName")+" / "+t("eqQty")});return}
  const body={name,category:val("eq-cat")||"other",qty,code:val("eq-code").trim(),note:val("eq-note").trim()};
  try{if(S.dlg.id)await pb.collection("equipment").update(S.dlg.id,body);else await pb.collection("equipment").create(Object.assign({repair:0,lost:0},body));
    S.dlg=null;gearStat=null;await loadGear();toast(t("eqSaved"))}catch(x){gearErr(x)}},true);
document.addEventListener("click",e=>{const b=e.target.closest('[data-act="nav"][data-v="equipment"]');if(b){gearStat=null}},true);

/* menu: everyone sees Equipment (managers keep the list) */
NI.equipment='<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>';
for(const r of Object.keys(NAV)){const n=NAV[r];if(n.includes("equipment"))continue;const i=n.indexOf("calendar");n.splice(i>=0?i+1:n.length,0,"equipment")}
