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
  outNone:"Nothing is out now.",catNone:"No category",eqCats:"Categories",catNew:"+ New category…",catNewName:"Name of the new category",catAdd:"Add a category",catAddB:"Add",catNameEn:"Name (English)",catNameKm:"Name (Khmer)",catUsed:"{a} items",catUsed1:"1 item",catDelQ:"Delete the category {a}?",eqPhoto:"Photo",eqPhotoRm:"Remove photo",gearRm:"Remove",eqEditB:"Edit",gearNone:"Tick at least one item.",outSince:"since {a}",tGearMiss:"{a} checked in the equipment of {b}: {c}",tGearBack:"Please check in the equipment for {b}",tGearLate:"Equipment for {b} is still out ({a})"});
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
  outNone:"គ្មានអ្វីកំពុងខ្ចីទេ។",catNone:"គ្មានប្រភេទ",eqCats:"ប្រភេទ",catNew:"+ ប្រភេទថ្មី…",catNewName:"ឈ្មោះប្រភេទថ្មី",catAdd:"បន្ថែមប្រភេទ",catAddB:"បន្ថែម",catNameEn:"ឈ្មោះ (អង់គ្លេស)",catNameKm:"ឈ្មោះ (ខ្មែរ)",catUsed:"{a} មុខ",catUsed1:"1 មុខ",catDelQ:"លុបប្រភេទ {a}?",eqPhoto:"រូបថត",eqPhotoRm:"ដករូបថត",gearRm:"ដកចេញ",eqEditB:"កែ",gearNone:"សូមធីកយ៉ាងហោចណាស់មួយ។",outSince:"តាំងពី {a}",tGearMiss:"{a} បានប្រគល់ឧបករណ៍នៃ {b}៖ {c}",tGearBack:"សូមប្រគល់ឧបករណ៍សម្រាប់ {b}",tGearLate:"ឧបករណ៍សម្រាប់ {b} នៅមិនទាន់ប្រគល់ ({a})"});

/* equipment requests: supervisors and assistant managers add or ask for more; admins and managers approve */
Object.assign(T.en,{eqWaitT:"Waiting for approval",eqWaitNew:"New item ×{a}",eqWaitMore:"More: {a} → {b}",eqWaitBy:"asked by {a}",eqApprove:"Approve",eqReject:"Reject",eqRejectQ:"Reject this request?",
  eqApproved:"Approved",eqRejected:"Rejected",eqPendChip:"⏳ Waiting for approval",eqReqChip:"⏳ Asked: {a}",eqSentApp:"Sent to a manager for approval",eqAskMore:"Ask for more",eqAskT:"Ask for more: {a}",
  eqAskNow:"We have {a} now.",eqAskQty:"New total we should have",eqAskWhy:"Why (optional)",eqAskGo:"Send request",eqAskHelp:"A manager approves it before the new number is used.",
  eqQtyReq:"Changing the number sends a request to a manager.",eqNewReq:"A manager approves the new item before it can be packed or checked out.",eqCancelReq:"Cancel my request",eqCancelQ:"Cancel this request?",
  eqApproveQty:"Number to approve",tGearReq:"🎒 {a} asks to add {b} ×{c}",tGearReqMore:"🎒 {a} asks for more {b}: {c}",tGearOk:"✅ {a} approved {b} ({c})",tGearNo:"❌ {a} didn't approve {b}",ga_added:"Added",ga_more:"Number changed"});
Object.assign(T.km,{eqWaitT:"រង់ចាំការអនុម័ត",eqWaitNew:"ឧបករណ៍ថ្មី ×{a}",eqWaitMore:"បន្ថែម៖ {a} → {b}",eqWaitBy:"ស្នើដោយ {a}",eqApprove:"អនុម័ត",eqReject:"បដិសេធ",eqRejectQ:"បដិសេធសំណើនេះ?",
  eqApproved:"បានអនុម័ត",eqRejected:"បានបដិសេធ",eqPendChip:"⏳ រង់ចាំការអនុម័ត",eqReqChip:"⏳ បានស្នើ៖ {a}",eqSentApp:"បានផ្ញើទៅអ្នកគ្រប់គ្រងដើម្បីអនុម័ត",eqAskMore:"ស្នើបន្ថែម",eqAskT:"ស្នើបន្ថែម៖ {a}",
  eqAskNow:"ឥឡូវយើងមាន {a}។",eqAskQty:"ចំនួនសរុបថ្មីដែលគួរមាន",eqAskWhy:"មូលហេតុ (ស្រេចចិត្ត)",eqAskGo:"ផ្ញើសំណើ",eqAskHelp:"អ្នកគ្រប់គ្រងត្រូវអនុម័តមុននឹងប្រើចំនួនថ្មី។",
  eqQtyReq:"ការប្តូរចំនួននឹងផ្ញើសំណើទៅអ្នកគ្រប់គ្រង។",eqNewReq:"អ្នកគ្រប់គ្រងត្រូវអនុម័តឧបករណ៍ថ្មីមុនពេលអាចរៀបចំ ឬយកចេញ។",eqCancelReq:"បោះបង់សំណើរបស់ខ្ញុំ",eqCancelQ:"បោះបង់សំណើនេះ?",
  eqApproveQty:"ចំនួនដែលត្រូវអនុម័ត",tGearReq:"🎒 {a} សុំបន្ថែម {b} ×{c}",tGearReqMore:"🎒 {a} សុំបន្ថែម {b}៖ {c}",tGearOk:"✅ {a} បានអនុម័ត {b} ({c})",tGearNo:"❌ {a} មិនបានអនុម័ត {b}",ga_added:"បានបន្ថែម",ga_more:"បានប្តូរចំនួន"});
const EQ_OK=()=>{const r=(me()||{}).role;return r==="admin"||r==="manager"};
const EQ_ASK=()=>{const r=(me()||{}).role;return r==="assistant"||r==="supervisor"};
const eqUsable=()=>equipment.filter(e=>!e.pending);
let gearCats=[];
const catName=id=>{const c=gearCats.find(x=>x.id===id);return c?(S.lang==="km"&&c.nameKm?c.nameKm:c.name):t("catNone")};
/* the categories that have items, in the managers' order; items without a category last */
const catGroups=list=>gearCats.map(c=>c.id).concat([""]).filter(id=>list.some(e=>e.cat===id));
const eqPhoto=(e,size)=>e&&e.photo&&e.rec?pb.files.getURL(e.rec,e.photo,{token:fileTok||"",thumb:size||"120x120"}):"";
const eqThumb=(e,cls)=>`<span class="${cls||"eqthumb"}">${e.photo?`<img src="${esc(eqPhoto(e))}" alt="" loading="lazy">`:`<span aria-hidden="true">📷</span>`}</span>`;
let equipment=[],gearKits=[],gearStat=null,gearLoading=false;
const EQ=id=>equipment.find(e=>e.id===id);
const gearOfTask=(k,sid)=>(k&&k.gear&&typeof k.gear==="object"?k.gear[sid]:null)||null;
const gearName=x=>x.name+(x.qty>1?" ×"+x.qty:"");
async function loadGear(){if(gearLoading)return;gearLoading=true;
  try{await ensureFileToken();
    const [a,b,c,d]=await Promise.all([pb.collection("equipment").getFullList({sort:"name"}),pb.collection("gear_kits").getFullList({sort:"name"}),pb.send("/api/pc/gear/status",{method:"GET"}),pb.collection("gear_cats").getFullList({sort:"sort,name"}).catch(()=>[])]);
    gearCats=d.map(r=>({id:r.id,name:r.name,nameKm:r.name_km||"",sort:r.sort||0}));
    equipment=a.map(r=>({id:r.id,name:r.name,cat:gearCats.some(c=>c.id===r.cat)?r.cat:"",qty:r.qty||1,code:r.code||"",note:r.note||"",repair:r.repair||0,lost:r.lost||0,photo:r.photo||"",pending:!!r.pending,reqQty:r.req_qty||0,reqBy:r.req_by||"",reqNote:r.req_note||"",rec:r}));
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
  const usable=eqUsable();if(!usable.length)return `<p class="muted">${isTaskMgr(me())?t("eqNoneMgr"):t("eqNone")}</p>`;
  return catGroups(usable).map(c=>`<div class="gcat"><span class="lab">${esc(catName(c))}</span>${usable.filter(e=>e.cat===c).map(e=>{
    const on=d.items[e.id]!=null,cl=k?eqClashes(e.id,k.id,sid,sc.at,sc.end):[],free=(k?eqFreeNow(e,k.id,sid):e.qty-e.repair-e.lost)-cl.reduce((n,c)=>n+c.qty,0);
    return `<div class="gitem"><label class="c"><input type="checkbox" data-gq="${e.id}" ${on?"checked":""}>${eqThumb(e,"eqthumb sm")}<span><b>${esc(e.name)}</b>${e.code?` <span class="cap muted">${esc(e.code)}</span>`:""}<br><span class="cap ${free<=0?"late":"muted"}">${fill(t("eqFree"),Math.max(0,free),e.qty)}${cl.length?` · <span class="late">${cl.map(c=>esc(fill(t("gearClash"),"",c.title,c.time).replace(/^⚠️\s*/,""))).join("; ")}</span>`:""}</span></span></label>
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
  return `<button class="rrow eqrow" data-act="eq-open" data-id="${e.id}">${eqThumb(e)}<span style="min-width:0"><b>${esc(e.name)}</b>${e.code?` <span class="cap muted">${esc(e.code)}</span>`:""}<br>
    <span class="cap muted">${esc(catName(e.cat))} · ${fill(t("eqFree"),free,e.qty)}${bk?` · ${t("eqBooked")} ${bk}`:""}</span>
    ${out.map(o=>`<br><span class="cap late">${esc(fill(t("eqOutBy"),(U(o.by)||{name:"?"}).name,o.title))}</span>`).join("")}</span>
    <span>${e.pending?`<span class="chip todo">${t("eqPendChip")}</span>`:""}${e.reqQty?`<span class="chip todo">${fill(t("eqReqChip"),e.reqQty)}</span>`:""}${e.repair?`<span class="chip doing">${fill(t("eqInRepair"),e.repair)}</span>`:""}${e.lost?`<span class="chip overdue">${fill(t("eqIsLost"),e.lost)}</span>`:""}</span></button>`}
function vEquipment(){const m=isTaskMgr(me()),tab=S.eqTab||"all";
  if(!gearReady())return `<div class="head"><h1>${t("eqT")}</h1></div><p class="muted">…</p>`;
  const tb=(v,l,n)=>`<button data-act="eq-tab" data-v="${v}" aria-pressed="${tab===v}">${l}${n!=null?` (${n})`:""}</button>`;
  const outN=(gearStat.out||[]).length,rep=equipment.filter(e=>e.repair>0),lost=equipment.filter(e=>e.lost>0);
  let body="";
  if(tab==="all")body=eqWaitBox()+(equipment.length?catGroups(equipment).map(c=>`<h3 class="eqcat">${esc(catName(c))}</h3><div class="rows">${equipment.filter(e=>e.cat===c).map(eqRow).join("")}</div>`).join(""):`<p class="muted">${m?t("eqNoneMgr"):t("eqNone")}</p>`);
  if(tab==="repair")body=rep.length?`<div class="rows">${rep.map(eqRow).join("")}</div>`:`<p class="muted">—</p>`;
  if(tab==="lost")body=lost.length?`<div class="rows">${lost.map(eqRow).join("")}</div>`:`<p class="muted">—</p>`;
  if(tab==="out")body=outN?`<div class="rows">${gearStat.out.map(o=>{const s=ST(o.stage),mine=tasks.some(k=>k.id===o.task);
    return `<div class="rrow outrow"><span style="min-width:0"><b>${esc((U(o.by)||{name:"?"}).name)}</b> · ${esc(o.title)}${s?` <span class="cap muted">(${esc(nm(s))})</span>`:""}<br>
      <span class="cap muted">${fill(t("outSince"),esc(fmtAt(o.since||"")))}${o.at?" · 🎬 "+esc(fmtAt(o.at)):""}</span><br><span class="cap">${o.items.map(x=>esc(gearName({name:(EQ(x.eq)||{name:"?"}).name,qty:x.qty}))).concat((o.extras||[]).map(x=>esc(gearName(x)))).join(" · ")}</span></span>
      ${mine&&(o.by===S.me||m)?`<button type="button" class="btn small primary" data-act="gear-in" data-id="${o.task}" data-sid="${o.stage}">${t("gearInB")}</button>`:""}</div>`}).join("")}</div>`:`<p class="muted">${t("outNone")}</p>`;
  if(tab==="kits")body=(gearKits.length?`<div class="rows">${gearKits.map(x=>`<button class="rrow" data-act="${m?"kit-open":"noop"}" data-id="${x.id}"><span><b>${esc(x.name)}</b><br><span class="cap muted">${esc(x.items.map(i=>gearName({name:(EQ(i.eq)||{name:"?"}).name,qty:i.qty})).concat(x.extras.map(gearName)).join(" · "))}</span></span><span class="cap muted">${fill(t("kitItems"),x.items.length+x.extras.length)}</span></button>`).join("")}</div>`:`<p class="muted">${t("kitNone")}</p>`)
    +(m?`<button class="btn" data-act="kit-open" data-id="" style="align-self:flex-start;margin-top:12px">${t("kitNew")}</button>`:"");
  return `<div class="head"><h1>${t("eqT")}</h1>${m||EQ_ASK()?`<span class="row-acts">${m?`<button class="btn" data-act="gc-open">${t("eqCats")}</button>`:""}<button class="btn primary" data-act="eq-open" data-id="">${t("eqAdd")}</button></span>`:""}</div>
   <div class="tabs" role="group">${tb("all",t("eqAll"),equipment.length)}${tb("out",t("eqOutNow"),outN)}${tb("repair",t("eqRepair"),rep.length)}${tb("lost",t("eqLost"),lost.length)}${tb("kits",t("eqKits"),gearKits.length)}</div>${body}`}

/* item dialog: details, history, and for managers edit / fixed / found / delete */
function eqWaitBox(){const l=equipment.filter(e=>e.pending||e.reqQty);if(!l.length)return "";const ok=EQ_OK();
  return `<section class="eqwait"><h3 class="lab">⏳ ${t("eqWaitT")} (${l.length})</h3><div class="rows">${l.map(e=>`<div class="rrow"><button type="button" class="linkbtn eqwname" data-act="eq-open" data-id="${e.id}">${eqThumb(e)}<span><b>${esc(e.name)}</b><br><span class="cap muted">${e.pending?fill(t("eqWaitNew"),e.qty):fill(t("eqWaitMore"),e.qty,e.reqQty)} · ${fill(t("eqWaitBy"),esc((U(e.reqBy)||{name:"?"}).name))}${e.reqNote?" · "+esc(e.reqNote):""}</span></span></button>
    ${ok?`<span class="row-acts"><button type="button" class="btn small" data-act="eq-reject" data-id="${e.id}">${t("eqReject")}</button><button type="button" class="btn small primary" data-act="eq-approve" data-id="${e.id}">${t("eqApprove")}</button></span>`
      :e.pending&&e.reqBy===S.me?`<button type="button" class="btn small" data-act="eq-cancel" data-id="${e.id}">${t("eqCancelReq")}</button>`:""}</div>`).join("")}</div></section>`}
function dEqAsk(e){return `<h2>${fill(t("eqAskT"),esc(e.name))}</h2><form data-form="eqask" class="stack" novalidate><p class="cap muted">${fill(t("eqAskNow"),e.qty)} ${t("eqAskHelp")}</p>
   <label class="f">${t("eqAskQty")}<input type="number" id="eqa-qty" min="1" max="999" value="${e.reqQty||e.qty+1}"></label>
   <label class="f">${t("eqAskWhy")}<input type="text" id="eqa-note" maxlength="300"></label><p class="err" id="eq-err" role="alert" hidden></p>
   <div class="acts"><button type="button" class="btn" data-act="close">${t("cancel")}</button><button class="btn primary">${t("eqAskGo")}</button></div></form>`}
function dEqItem(){const m=isTaskMgr(me()),e=S.dlg.id?EQ(S.dlg.id):null,ok=EQ_OK(),mine=!!e&&e.pending&&e.reqBy===S.me;
  if(e&&S.dlg.ask)return dEqAsk(e);
  // who can open the form: admin/manager and assistant (number changes become a request); a supervisor for a new item or their own waiting one
  if((m||(EQ_ASK()&&(!e||mine)))&&(!e||S.dlg.edit)){const x=e||{name:"",cat:(gearCats[0]||{}).id||"",qty:1,code:"",note:""};
    return `<h2>${e?t("eqEditT"):t("eqNewT")}</h2><form data-form="eqedit" class="stack" novalidate>
     <label class="f">${t("eqName")}<input type="text" id="eq-name" maxlength="80" value="${esc(x.name)}" required></label>
     <label class="f">${t("eqCat")}<select id="eq-cat" data-x="eqcat">${gearCats.map(c=>`<option value="${c.id}" ${x.cat===c.id?"selected":""}>${esc(catName(c.id))}</option>`).join("")}<option value="" ${!x.cat?"selected":""}>${t("catNone")}</option><option value="__new">${t("catNew")}</option></select></label>
     <label class="f" id="eq-newcat-wrap" hidden>${t("catNewName")}<input type="text" id="eq-newcat" maxlength="60"></label>
     <div class="f"><span class="lab">${t("eqPhoto")}</span>${e&&e.photo&&!S.dlg.rmPhoto?`<img src="${esc(eqPhoto(e,"600x0"))}" alt="" class="eqbig"><button type="button" class="btn small" data-act="eq-photorm" style="align-self:flex-start">${t("eqPhotoRm")}</button>`:""}
      <input type="file" id="eq-photo" accept="image/jpeg,image/png,image/webp,image/gif"></div>
     <label class="f">${t("eqQty")}<input type="number" id="eq-qty" min="1" max="999" value="${x.qty}">${!ok&&e&&!e.pending?`<span class="cap muted">${t("eqQtyReq")}</span>`:""}</label>
     ${!ok&&!e?`<p class="cap muted">${t("eqNewReq")}</p>`:""}
     <label class="f">${t("eqCode")}<input type="text" id="eq-code" maxlength="40" value="${esc(x.code)}"></label>
     <label class="f">${t("eqNote")}<input type="text" id="eq-note" maxlength="300" value="${esc(x.note)}"></label>
     <p class="err" id="eq-err" role="alert" hidden></p>
     <div class="acts">${e&&(ok||mine)?`<button type="button" class="btn danger" data-act="eq-del">${t("eqDel")}</button>`:""}<button type="button" class="btn" data-act="close">${t("cancel")}</button><button class="btn primary">${t("saveT")}</button></div></form>`}
  if(!e)return `<button class="btn" data-act="close">${t("close")}</button>`;
  if(!S.dlg.hist){S.dlg.hist="…";pb.collection("gear_log").getList(1,50,{filter:`equipment="${e.id}"`,sort:"-created"}).then(r=>{if(S.dlg&&S.dlg.type==="eqitem"){S.dlg.hist=r.items;render()}},()=>{if(S.dlg)S.dlg.hist=[]})}
  const h=Array.isArray(S.dlg.hist)?S.dlg.hist:null,free=eqFreeNow(e);
  const ab=(d,l)=>`<button type="button" class="btn small" data-act="eq-do" data-do="${d}">${l}</button>`;
  return `<h2>${esc(e.name)}</h2>${e.photo?`<img src="${esc(eqPhoto(e,"600x0"))}" alt="" class="eqbig">`:""}<p class="cap muted">${esc(catName(e.cat))}${e.code?" · "+esc(e.code):""} · ${fill(t("eqFree"),free,e.qty)}${e.repair?" · "+fill(t("eqInRepair"),e.repair):""}${e.lost?" · "+fill(t("eqIsLost"),e.lost):""}</p>
   ${e.note?`<p>${esc(e.note)}</p>`:""}
   ${e.pending||e.reqQty?`<div class="eqwait"><p><b>${e.pending?t("eqPendChip"):fill(t("eqReqChip"),e.reqQty)}</b> <span class="cap muted">${e.pending?fill(t("eqWaitNew"),e.qty):fill(t("eqWaitMore"),e.qty,e.reqQty)} · ${fill(t("eqWaitBy"),esc((U(e.reqBy)||{name:"?"}).name))}${e.reqNote?" · "+esc(e.reqNote):""}</span></p>
     ${ok?`<label class="f">${t("eqApproveQty")}<input type="number" id="eqd-qty" min="1" max="999" value="${e.pending?e.qty:e.reqQty}"></label><div class="row-acts"><button type="button" class="btn small" data-act="eq-reject" data-id="${e.id}">${t("eqReject")}</button><button type="button" class="btn small primary" data-act="eq-approve" data-id="${e.id}">${t("eqApprove")}</button></div>`
       :mine?`<div class="row-acts"><button type="button" class="btn small" data-act="eq-edit">${t("eqEditB")}</button><button type="button" class="btn small" data-act="eq-cancel" data-id="${e.id}">${t("eqCancelReq")}</button></div>`:""}</div>`:""}
   ${EQ_ASK()&&!e.pending?`<div class="row-acts"><button type="button" class="btn small" data-act="eq-ask">${t("eqAskMore")}</button></div>`:""}
   ${m&&!e.pending?`<div class="row-acts">${e.repair?ab("fixed",t("eqFixed")):""}${e.lost?ab("found",t("eqFound")):""}${ab("repair",t("eqToRepair"))}${ab("lost",t("eqToLost"))}<button type="button" class="btn small" data-act="eq-edit">${t("eqEditB")}</button></div>`:""}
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
const gearBack=()=>{const from=S.dlg.from;S.dlg=from==="finish"?{type:"finish",id:S.dlg.id}:from==="equipment"||from==="page"?null:{type:"task",id:S.dlg.id};if(from==="page"&&typeof spStats!=="undefined")spStats=null};
document.addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["gc-open","gc-add","gc-mv","gc-del","eq-photorm","gear-list","gear-out","gear-in","gear-back","gear-save","gear-outgo","gear-ingo","gx-add","gx-del","eq-tab","eq-open","eq-edit","eq-del","eq-do","kit-open","kit-save","kit-del","noop","eq-approve","eq-reject","eq-cancel","eq-ask"].includes(a))return;
  e.preventDefault();e.stopImmediatePropagation();
  try{
    if(a==="noop")return;
    if(a==="gc-open"){S.dlg={type:"gearcats"};render();return}
    if(a==="eq-photorm"){S.dlg.rmPhoto=true;rerenderKeep();return}
    if(a==="gc-add"){const n=val("gc-new").trim();if(!n)return;b.disabled=true;await pb.collection("gear_cats").create({name:n,name_km:val("gc-newkm").trim(),sort:Math.max(0,...gearCats.map(c=>c.sort))+10});await loadGear();["gc-new","gc-newkm"].forEach(id=>{const el=document.getElementById(id);if(el)el.value=""});toast(t("savedT"));return}
    if(a==="gc-mv"){const i=gearCats.findIndex(c=>c.id===b.dataset.id),j=i+(+b.dataset.d);if(i<0||j<0||j>=gearCats.length)return;const arr=gearCats.slice();[arr[i],arr[j]]=[arr[j],arr[i]];b.disabled=true;
      await Promise.all(arr.map((c,n)=>c.sort===(n+1)*10?null:pb.collection("gear_cats").update(c.id,{sort:(n+1)*10})));await loadGear();return}
    if(a==="gc-del"){const c=gearCats.find(x=>x.id===b.dataset.id);if(!c||!confirm(fill(t("catDelQ"),c.name)))return;await pb.collection("gear_cats").delete(c.id);await loadGear();return}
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
    if(a==="eq-ask"){S.dlg.ask=true;render();return}
    if(a==="eq-approve"||a==="eq-reject"){const x=EQ(b.dataset.id);if(!x)return;if(a==="eq-reject"&&!confirm(t("eqRejectQ")))return;
      const q=document.getElementById("eqd-qty"),body={action:a==="eq-approve"?"approve":"reject",eq:x.id};if(q&&a==="eq-approve")body.qty=parseInt(q.value)||x.qty;
      b.disabled=true;await pb.send("/api/pc/gear",{method:"POST",body});if(S.dlg&&S.dlg.type==="eqitem"&&(a==="eq-reject"&&x.pending))S.dlg=null;else if(S.dlg&&S.dlg.type==="eqitem")S.dlg.hist=null;
      gearStat=null;await loadGear();toast(t(a==="eq-approve"?"eqApproved":"eqRejected"));return}
    if(a==="eq-cancel"){const x=EQ(b.dataset.id);if(!x||!confirm(t("eqCancelQ")))return;b.disabled=true;await pb.collection("equipment").delete(x.id);if(S.dlg&&S.dlg.type==="eqitem")S.dlg=null;gearStat=null;await loadGear();toast(t("eqRejected"));return}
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
  kit.items.forEach(i=>{const eq=EQ(i.eq);if(eq&&!eq.pending)d.items[i.eq]=Math.min(eq.qty,Math.max(d.items[i.eq]||0,i.qty||1))});
  kit.extras.forEach(x=>{if(!d.extras.some(y=>y.name.trim().toLowerCase()===String(x.name).toLowerCase()))d.extras.push({name:x.name,qty:x.qty||1})});render()},true);
/* ticking an item or changing a number: keep the draft and refresh the warnings */
document.addEventListener("change",e=>{const el=e.target;if(!S.dlg||S.dlg.type!=="gearlist"||!(el.dataset&&(el.dataset.gq||el.id&&el.id.startsWith("gqn-"))))return;gearDraftFromDom();rerenderKeep()},true);
document.addEventListener("submit",async e=>{if(!e.target.dataset||e.target.dataset.form!=="eqedit")return;e.preventDefault();e.stopImmediatePropagation();
  const name=val("eq-name").trim(),qty=parseInt(val("eq-qty"))||0;if(!name||qty<1){gearErr({message:t("eqName")+" / "+t("eqQty")});return}
  let cat=val("eq-cat");
  if(cat==="__new"){const n=val("eq-newcat").trim();if(!n){gearErr({message:t("catNewName")});return}
    try{cat=(await pb.collection("gear_cats").create({name:n,sort:(Math.max(0,...gearCats.map(c=>c.sort))+10)})).id}catch(x){gearErr(x);return}}
  const ph=document.getElementById("eq-photo"),file=ph&&ph.files&&ph.files[0];if(file&&file.size>10485760){gearErr({message:"Max 10 MB"});return}
  const f=new FormData();Object.entries({name,cat,qty,code:val("eq-code").trim(),note:val("eq-note").trim()}).forEach(([k,v])=>f.append(k,String(v)));
  if(file)f.append("photo",file);else if(S.dlg.rmPhoto)f.append("photo","");
  const before=S.dlg.id?EQ(S.dlg.id):null,asks=!EQ_OK()&&(!before||(!before.pending&&before.qty!==qty));
  try{if(S.dlg.id)await pb.collection("equipment").update(S.dlg.id,f);else{f.append("repair","0");f.append("lost","0");await pb.collection("equipment").create(f)}
    S.dlg=null;gearStat=null;await loadGear();toast(t(asks?"eqSentApp":"eqSaved"))}catch(x){gearErr(x)}},true);
document.addEventListener("submit",async e=>{if(!e.target.dataset||e.target.dataset.form!=="eqask")return;e.preventDefault();e.stopImmediatePropagation();
  const qty=parseInt(val("eqa-qty"))||0;if(qty<1){gearErr({message:t("eqAskQty")});return}
  try{await pb.send("/api/pc/gear",{method:"POST",body:{action:"ask",eq:S.dlg.id,qty,note:val("eqa-note").trim()}});S.dlg.ask=false;gearStat=null;await loadGear();toast(t("eqSentApp"))}catch(x){gearErr(x)}},true);
{const _nt=nText;nText=function(n){const p=n.p||{},by=p.by&&U(p.by)?esc(U(p.by).name):"",nm2="<b>"+esc(p.name||"")+"</b>";
  if(n.kind==="gearreq")return p.more?fill(t("tGearReqMore"),by,nm2,(p.from||0)+" → "+(p.qty||"")):fill(t("tGearReq"),by,nm2,String(p.qty||""));
  if(n.kind==="gearok")return fill(t("tGearOk"),by,nm2,String(p.qty||""));
  if(n.kind==="gearno")return fill(t("tGearNo"),by,nm2)+(p.note?": "+esc(p.note):"");
  return _nt(n)}}
document.addEventListener("click",e=>{const b=e.target.closest('[data-act="nav"][data-v="equipment"]');if(b){gearStat=null}},true);
/* categories (managers): rename in English and Khmer, reorder, add, delete when no item uses it */
function dGearCats(){if(!gearReady())return `<p class="muted">…</p>`;
  return `<h2>${t("eqCats")}</h2><div class="stack"><div class="rows">${gearCats.map((c,i)=>{const n=equipment.filter(e=>e.cat===c.id).length;
    return `<div class="gcrow"><input type="text" data-gc="${c.id}" data-f="name" maxlength="60" value="${esc(c.name)}" aria-label="${t("catNameEn")}"><input type="text" data-gc="${c.id}" data-f="name_km" maxlength="80" value="${esc(c.nameKm)}" placeholder="ខ្មែរ" aria-label="${t("catNameKm")}">
     <span class="row-acts"><button type="button" class="btn small" data-act="gc-mv" data-id="${c.id}" data-d="-1" ${i?"":"disabled"} aria-label="${t("up")}">↑</button><button type="button" class="btn small" data-act="gc-mv" data-id="${c.id}" data-d="1" ${i<gearCats.length-1?"":"disabled"} aria-label="${t("down")}">↓</button>
     <button type="button" class="btn small" data-act="gc-del" data-id="${c.id}" ${n?`disabled title="${esc(fill(t(n===1?"catUsed1":"catUsed"),n))}"`:""}>${n?esc(fill(t(n===1?"catUsed1":"catUsed"),n)):t("tplDel")}</button></span></div>`}).join("")}</div>
   <div class="f"><span class="lab">${t("catAdd")}</span><div class="gcrow"><input type="text" id="gc-new" maxlength="60" placeholder="${t("catNameEn")}"><input type="text" id="gc-newkm" maxlength="80" placeholder="${t("catNameKm")}"><button type="button" class="btn primary small" data-act="gc-add">${t("catAddB")}</button></div></div>
   <div class="acts"><button type="button" class="btn" data-act="close">${t("close")}</button></div></div>`}
document.addEventListener("change",async e=>{const el=e.target;if(!el.dataset)return;
  if(el.dataset.x==="eqcat"){const w=document.getElementById("eq-newcat-wrap");if(w){w.hidden=el.value!=="__new";if(!w.hidden)document.getElementById("eq-newcat").focus()}return}
  if(el.dataset.gc){e.stopImmediatePropagation();const v=el.value.trim();if(el.dataset.f==="name"&&!v){el.value=(gearCats.find(c=>c.id===el.dataset.gc)||{}).name||"";return}
    try{await pb.collection("gear_cats").update(el.dataset.gc,{[el.dataset.f]:v});const c=gearCats.find(x=>x.id===el.dataset.gc);if(c){if(el.dataset.f==="name")c.name=v;else c.nameKm=v}toast(t("savedT"))}catch(x){gearErr(x)}}},true);

/* menu: everyone sees Equipment (managers keep the list) */
NI.equipment='<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>';
for(const r of Object.keys(NAV)){const n=NAV[r];if(n.includes("equipment"))continue;const i=n.indexOf("calendar");n.splice(i>=0?i+1:n.length,0,"equipment")}
