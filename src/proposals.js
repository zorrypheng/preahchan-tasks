/* ---------- Proposals: library of blocks, one-click proposals for clients, link with Accept, pipeline ----------
   prop_lib = reusable blocks (service, package, deliv, extra, objective, result, roadmap, resp, term).
   proposals = one proposal: its own copy of the blocks (data.sections) and the price (price). Admin and manager only.
   The client opens /p.html#TOKEN (src/proppage.html). Views, accept and questions come back through main.pb.js. */
Object.assign(T.en,{n_proposals:"Proposals",prT:"Proposals",prLibT:"Library",prList:"Proposals",prNew:"+ New proposal",prNewT:"New proposal",prNewMenu:"New proposal",
  prClient:"Client",prClientNew:"— another client (type the name) —",prClientName:"Client name",prContact:"Contact person",prType:"Kind of proposal",
  ty_retainer:"Full plan",ty_retainerH:"Monthly marketing with objectives, deliverables, a month-by-month roadmap and the price. Like a retainer proposal.",
  ty_packages:"Package options",ty_packagesH:"2–3 packages side by side, one marked Recommended. The client picks one when they accept.",
  ty_menu:"Service menu",ty_menuH:"Services with \"start from\" prices and photos. Good for photo, event and one-off jobs.",
  prMonths:"Contract length (months)",prRoadmapTpl:"Roadmap template",prNoTpl:"— none —",prCopyFrom:"Start from an earlier proposal (optional)",prCopyNone:"— no, use the library —",
  prCreate:"Create proposal",prValidDays:"Link valid for",prDays:"{a} days",prTitle:"Proposal title",prDefTitle:"Digital Marketing Proposal",
  st_draft:"Draft",st_sent:"Sent",st_viewed:"Viewed",st_accepted:"Accepted",st_lost:"Lost",st_expired:"Expired",prAll:"All",prOpenN:"Waiting for answer",prWonM:"Won this month",prWinRate:"Win rate (90 days)",prSentM:"Sent this month",
  prNone:"No proposals yet. Make the first one with + New proposal.",prNoMatch:"Nothing matches.",prSearch:"Search client or number…",prViews:"{a} views",prValue:"Value",prPerMonth:"/ month",
  prBasics:"Basics",prDate:"Date",prValid:"Valid until",prOwner:"Salesperson",prNote:"Internal note (only the team sees this)",prSections:"Sections",
  prSave:"Save",prSaved:"Saved",prUnsaved:"Unsaved changes",prLeave:"You have unsaved changes. Leave without saving?",prPreview:"Preview",prSend:"Send to client",prLink:"Client link",
  prCopyLink:"Copy link",prTelegram:"Share on Telegram",prNewLink:"Make a new link",prNewLinkH:"The old link stops working. Use it if you sent the link to the wrong person.",prNewLinkOk:"New link made",
  prMarkLost:"Mark as lost",prLostT:"Mark as lost",prLostWhy:"Why? (helps next time)",prLostR:["Price too high","Chose another agency","No budget now","No answer","Other"],prReopen:"Back to sent",
  prDup:"Duplicate",prDel:"Delete",prDeleted:"Deleted",prDupDone:"Copy made",prBack:"← Proposals",prActivity:"Activity",prAccepted:"Accepted",prSig:"Signature",
  prSecOn:"Show this section",prHeading:"Heading",prIntro:"Line under the heading",prAddLib:"+ Add from library…",prAddBlank:"+ Blank",prUp:"Move up",prDown:"Move down",prRemove:"Remove",
  prLoadTpl:"Load a roadmap template…",prLoadTplQ:"Replace the months with this template?",prRec:"Recommended",prShowPrice:"Show prices next to services",
  prItTitle:"Title",prItBody:"Text",prItPrice:"Price $",prItUnit:"Unit",prItPer:"Per month",prItLines:"What's included (one per line)",prItTier:"Small note (e.g. \"Growth package or higher\")",prItTheme:"Theme",
  prSideUs:"Preahchan Digital",prSideClient:"Client",prImgs:"Pictures",prAddImgs:"+ Add pictures",prUploading:"Uploading…",
  prFee:"Monthly fee $",prFeeLabel:"Fee line",prDisc:"Discount",prDiscPct:"%",prVat:"Add 10% VAT",prDep:"Deposit %",prPay:"Payment",pay_A:"Option A – monthly retainer",pay_B:"Option B – milestones",pay_AB:"Option A or B",pay_:"Don't show",
  prAds:"Ad budget $ / month (client pays)",prPayNote:"Extra note under the price",prExtras:"Extra fees",prTotal:"Total",prSubtotal:"{a} × {b} months",prDeposit:"Deposit",prPkgPrice:"Each package's monthly price is set in the Packages section.",
  prPortH:"Pick from the Creative hub team picks (★). Mark more picks there.",prPortNone:"No team picks in the Creative hub yet.",prHint:"Write {client} for the client's name and {months} for the contract length. **bold** and lines starting with - become bullets.",
  sec_cover:"Cover",sec_situation:"Where you are now",sec_objectives:"Objectives",sec_services:"Services",sec_deliverables:"Deliverables",sec_roadmap:"Roadmap",sec_packages:"Packages",sec_results:"Expected results",
  sec_investment:"Investment",sec_resp:"Responsibilities",sec_terms:"Terms of service",sec_portfolio:"Portfolio",sec_next:"Next steps",
  lk_service:"Services",lk_package:"Packages",lk_deliv:"Deliverables",lk_extra:"Extra fees",lk_objective:"Objectives",lk_result:"Expected results",lk_roadmap:"Roadmap templates",lk_resp:"Responsibilities",lk_term:"Terms",
  prLibH:"Write each block once. New proposals copy them, so changing the library never changes a proposal you already sent.",prLibAdd:"+ Add",prLibEdit:"Edit block",prLibNew:"New block",prLibOff:"Hide from new proposals",prLibOffChip:"Hidden",
  prLibKind:"Kind",prLibGrpRoad:"Industry / name",prLibGrpResp:"Whose responsibility",prMonth:"Month",prAddMonth:"+ Add month",prNoPrice:"no price",
  prLogcreated:"Created",prLogstatus:"Status → {a}",prLogview:"Opened by the client ({a} views)",prLogask:"Question from {a}: {b}",prLogaccept:"Accepted by {a}",prLogfollow:"Follow-up reminder",prLogexpired:"Link expired",
  prSentOk:"Marked as sent. Copy the link and send it to the client.",prNeedName:"Type the client's name.",prDelQ:"Delete this proposal? The client link stops working.",
  tProp_view1:"👀 {a} opened your proposal for the first time.",tProp_view:"👀 {a} opened the proposal again ({b} views).",tProp_accept:"🎉 {a} accepted the proposal! Signed by {b}.",tProp_ask:"💬 {b} ({a}) asked about the proposal: {c}",
  tProp_follow:"⏰ {a} opened the proposal but hasn't answered for 3 days. Time to follow up.",tProp_unopened:"⏰ {a} hasn't opened the proposal yet. Check they got the link.",tProp_expired:"⌛ The proposal for {a} has expired.",
  prNextBody:"1. Accept this proposal online with the button below.\n2. We send the contract and the deposit invoice.\n3. Kickoff meeting and the first month's content plan in week 1.\n4. First shoot and first posts in the first 2 weeks.",
  prSitBody:"[What we see today on {client}'s Facebook / TikTok: followers, how often they post, what works, what is missing.]\n- [Finding 1]\n- [Finding 2]\n- [Opportunity]",
  prDash:"–",prOpenApp:"Open"});

const PR_ED=()=>me()&&["admin","manager"].includes(me().role);
NI.proposals='<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>';
for(const r of ["admin","manager"]){const n=NAV[r];if(n&&!n.includes("proposals")){const i=n.indexOf("clients");n.splice(i>=0?i+1:n.length,0,"proposals")}}
if(typeof NAV_GROUPS!=="undefined"){const g=NAV_GROUPS.find(x=>x[0]==="ctl");if(g&&!g[1].includes("proposals"))g[1].push("proposals")}
if(typeof NF_GROUPS!=="undefined"&&!NF_GROUPS.work.includes("prop"))NF_GROUPS.work.push("prop");

const PR_SEC={retainer:["cover","situation","objectives","services","deliverables","roadmap","results","investment","resp","terms","portfolio","next"],
  packages:["cover","situation","objectives","services","packages","results","investment","resp","terms","portfolio","next"],
  menu:["cover","services","packages","investment","terms","portfolio","next"]};
const PR_OFF={retainer:["situation"],packages:["situation","objectives","results"],menu:["packages","investment","terms"]};
const PR_LIBK={objectives:"objective",services:"service",deliverables:"deliv",packages:"package",results:"result",resp:"resp",terms:"term"};
const PR_KINDS=["service","package","deliv","extra","objective","result","roadmap","resp","term"];
const PR_ST=["draft","sent","viewed","accepted","lost","expired"];
let prData=null,prLoading=false,PE=null,prRefs=null;

async function prLoad(){if(prLoading)return;prLoading=true;await ensureFileToken();
  try{const [p,l]=await Promise.all([pb.collection("proposals").getFullList({sort:"-created",batch:500}),pb.collection("prop_lib").getFullList({sort:"kind,sort,created",batch:1000})]);
    prData={list:p,lib:l}}catch(e){prData=prData||{list:[],lib:[]}}
  prLoading=false;render()}
async function prRefsLoad(){try{prRefs=await pb.collection("refs").getFullList({filter:"pick = true && kind = 'inspo'",sort:"-created",batch:200})}catch(e){prRefs=[]}render()}
const prSt=p=>(p.status==="sent"||p.status==="viewed")&&p.valid_until&&p.valid_until<TODAY?"expired":p.status||"draft";
const prChip=s=>`<span class="chip ${({draft:"todo",sent:"doing",viewed:"doing",accepted:"done",lost:"overdue",expired:"overdue"})[s]||"todo"}">${s==="viewed"?"👀 ":""}${t("st_"+s)}</span>`;
const prMoney=n=>{n=Math.round((+n||0)*100)/100;return "$"+n.toLocaleString("en-US",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})};
function prTotals(price,months,fee){const p=price||{},m=Math.max(1,+months||1),sub=(+(fee!=null?fee:p.fee)||0)*m;
  const d=p.discPct?sub*(+p.disc||0)/100:Math.min(sub,+p.disc||0),net=sub-d,vat=p.vat?net*.1:0,tot=net+vat;return {m,sub,d,net,vat,tot,dep:tot*(+p.dep||0)/100}}
// what a proposal is worth per month (accepted package, else recommended package, else the monthly fee)
function prMonthly(p){const secs=(p.data&&p.data.sections)||[],pk=secs.find(s=>s.k==="packages"&&s.on!==false),acc=p.accept||{};
  if(pk&&(pk.items||[]).length){const it=(acc.pkg&&pk.items.find(i=>i.title===acc.pkg))||pk.items.find(i=>i.rec)||pk.items[0];return +it.price||0}
  if(p.type==="menu"){const sv=secs.find(s=>s.k==="services");const pick=acc.items&&acc.items.length?(sv?sv.items.filter(i=>acc.items.includes(i.title)):[]):[];return pick.reduce((a,i)=>a+(+i.price||0),0)}
  return +((p.price||{}).fee)||0}
const prValue=p=>{const m=prMonthly(p);return p.type==="menu"?m:prTotals(p.price,p.months,m).net};
const prLink=p=>location.origin+"/p.html#"+p.token;
const prLibOf=k=>(prData?prData.lib:[]).filter(x=>x.kind===k);
const prLibImg=(id,f)=>{const r=prData&&prData.lib.find(x=>x.id===id);return r?pb.files.getURL(r,f,{thumb:"600x0",token:fileTok||""}):""};
function prImgURL(ref){const a=String(ref||"").split("/");
  if(a[0]==="lib")return prLibImg(a[1],a[2]);
  if(a[0]==="p"&&PE)return pb.files.getURL(PE.rec,a[1],{thumb:"600x0",token:fileTok||""});
  if(a[0]==="ref"&&prRefs){const r=prRefs.find(x=>x.id===a[1]);return r&&r.file?pb.files.getURL(r,r.file,{thumb:"400x0",token:fileTok||""}):""}
  return ""}
function prFromLib(x){const o={lib:x.id,title:x.title||"",body:x.body||"",price:+x.price||0,unit:x.unit||"",grp:x.grp||"",per:+x.per||0};
  if(x.kind==="package")o.lines=Array.isArray(x.lines)?x.lines.slice():[];
  if(x.kind==="service")o.imgs=(x.images||[]).map(f=>"lib/"+x.id+"/"+f);
  return o}
function prSections(type,tplId){const on=x=>!x.off;
  const svc=prLibOf("service").filter(on),startFrom=svc.filter(x=>/start/i.test(x.unit||"")),plan=svc.filter(x=>!/start/i.test(x.unit||""));
  const tpl=tplId?prData.lib.find(x=>x.id===tplId):null;
  return PR_SEC[type].map(k=>{const s={k,on:!PR_OFF[type].includes(k)};
    if(k==="situation")s.body=t("prSitBody");
    else if(k==="next")s.body=t("prNextBody");
    else if(k==="services")s.items=(type==="menu"?(startFrom.length?startFrom:svc):(plan.length?plan:svc)).map(prFromLib);
    else if(k==="roadmap")s.items=tpl&&Array.isArray(tpl.lines)?tpl.lines.map(m=>({title:m.title||"",grp:m.sub||"",body:m.body||""})):[];
    else if(k==="packages"){s.items=prLibOf("package").filter(on).map(prFromLib);if(s.items.length)s.items[Math.min(1,s.items.length-1)].rec=true}
    else if(k==="portfolio")s.items=[];
    else if(PR_LIBK[k])s.items=prLibOf(PR_LIBK[k]).filter(on).map(prFromLib);
    return s})}

/* ---------- list ---------- */
function vProposals(){if(!PR_ED()){S.view=NAV[me().role][0];return ""}
  if(!prData){prLoad();return `<div class="head"><h1>${t("prT")}</h1></div>${skel("100%",90)}<div style="height:12px"></div>${skel("100%",300)}`}
  if(S.pid)return vPropEdit();
  const tab=S.prTab||"list",tb=(v,l)=>`<button data-act="pr-tab" data-v="${v}" aria-pressed="${tab===v}">${l}</button>`;
  return `<div class="head"><h1>${t("prT")}</h1><button class="btn primary" data-act="pr-new">${t("prNew")}</button></div>
   <div class="tabs" role="group">${tb("list",t("prList"))}${tb("lib",t("prLibT"))}</div>${tab==="lib"?prLibView():prListView()}`}
function prListView(){const L=prData.list,ms=TODAY.slice(0,7),d90=iso(addDays(new Date(TODAY+"T00:00"),-90));
  const open=L.filter(p=>["sent","viewed"].includes(prSt(p))),won=L.filter(p=>p.status==="accepted"&&String(p.accepted_at).slice(0,7)===ms);
  const rec=L.filter(p=>String(p.created).slice(0,10)>=d90),dec=rec.filter(p=>["accepted","lost","expired"].includes(prSt(p))),wr=dec.length?Math.round(rec.filter(p=>p.status==="accepted").length/dec.length*100)+"%":t("prDash");
  const tile=(l,big,rest)=>`<section class="kpi"><span class="lab muted">${l}</span><div class="row"><span class="big num">${big}</span><span>${rest||""}</span></div></section>`;
  const f=S.prSt||"",q=(S.prQ||"").trim().toLowerCase();
  const list=L.filter(p=>(!f||prSt(p)===f)&&(!q||[p.client_name,p.number,p.title,p.contact].join(" ").toLowerCase().includes(q)));
  const cnt=s=>L.filter(p=>prSt(p)===s).length;
  const chip=(v,l)=>`<button data-act="pr-st" data-v="${v}" aria-pressed="${f===v}">${l}${v&&cnt(v)?` <span class="muted num">${cnt(v)}</span>`:""}</button>`;
  return `<div class="tiles prtiles">${tile(t("prOpenN"),open.length,prMoney(open.reduce((a,p)=>a+prValue(p),0)))}${tile(t("prWonM"),won.length,prMoney(won.reduce((a,p)=>a+prValue(p),0)))}${tile(t("prWinRate"),wr,"")}${tile(t("prSentM"),L.filter(p=>String(p.sent_at).slice(0,7)===ms).length,"")}</div>
   <div class="crbar"><input type="search" id="pr-q" value="${esc(S.prQ||"")}" placeholder="${t("prSearch")}" autocomplete="off" aria-label="${t("prSearch")}">
    <div class="tabs crchips" role="group">${chip("",t("prAll"))}${PR_ST.map(s=>chip(s,t("st_"+s))).join("")}</div></div>
   ${list.length?`<div class="rows">${list.map(p=>{const s=prSt(p),v=prValue(p);return `<button class="prow prrow" data-act="pr-open" data-id="${p.id}">
     <span><b>${esc(p.client_name)}</b><br><span class="cap muted">${[p.number,p.title,t("ty_"+p.type)].filter(Boolean).map(esc).join(" · ")}</span></span>
     <span class="cap">${v?`<b class="num">${prMoney(v)}</b>${p.type==="menu"?"":` <span class="muted">· ${p.months||1} mo</span>`}`:`<span class="muted">${t("prNoPrice")}</span>`}<br><span class="muted">${p.sent_at?fmt(p.sent_at.slice(0,10)):fmt(String(p.created).slice(0,10))}${p.views?` · 👀 ${p.views}`:""}${p.valid_until&&["sent","viewed"].includes(s)?` · ${t("prValid")} ${fmt(p.valid_until)}`:""}</span></span>
     ${prChip(s)}</button>`}).join("")}</div>`:`<p class="${L.length?"muted":"empty"}">${L.length?t("prNoMatch"):t("prNone")}</p>`}`}

/* ---------- library ---------- */
function prLibView(){const k=S.prLk||"service",chip=(v)=>`<button data-act="pr-lk" data-v="${v}" aria-pressed="${k===v}">${t("lk_"+v)} <span class="muted num">${prLibOf(v).length}</span></button>`;
  const l=prLibOf(k);
  const row=x=>`<button class="prow prlrow ${x.off?"off":""}" data-act="pr-libedit" data-id="${x.id}"><span><b>${esc(x.title)}</b>${x.off?` <span class="chip todo">${t("prLibOffChip")}</span>`:""}<br><span class="cap muted">${esc(String(k==="roadmap"?(Array.isArray(x.lines)?x.lines.map(m=>m.title).join(" · "):""):k==="package"?(x.lines||[]).join(" · "):x.body||"").slice(0,160))}</span></span>
    <span class="cap num">${+x.price?prMoney(x.price)+" "+esc(x.unit||""):k==="deliv"?esc((x.per||"")+" "+(x.unit||""))+" "+t("prPerMonth"):esc(k==="resp"?(x.grp==="client"?t("prSideClient"):t("prSideUs")):x.unit||"")}</span>
    <span>${(x.images||[]).length?`<img class="prlthumb" src="${esc(prLibImg(x.id,x.images[0]))}" alt="">`:""}</span></button>`;
  return `<p class="muted">${t("prLibH")}</p><div class="tabs crchips" role="group">${PR_KINDS.map(chip).join("")}</div>
   <div class="head" style="margin:12px 0 8px"><h3 style="margin:0">${t("lk_"+k)}</h3><button class="btn small primary" data-act="pr-libnew">${t("prLibAdd")}</button></div>
   ${l.length?`<div class="rows">${l.map(row).join("")}</div>`:`<p class="empty">–</p>`}`}
function dPropLib(){const d=S.dlg,x=d.id?prData.lib.find(r=>r.id===d.id):null,k=x?x.kind:d.kind;
  if(!d.f)d.f=x?{title:x.title,body:x.body||"",price:x.price||"",unit:x.unit||"",grp:x.grp||"",per:x.per||"",off:!!x.off,lines:k==="roadmap"?(x.lines||[]).map(m=>Object.assign({},m)):(x.lines||[]).join("\n"),imgs:(x.images||[]).slice(),del:[]}
    :{title:"",body:"",price:"",unit:k==="package"?"/ month":k==="service"?"":"",grp:k==="resp"?"us":"",per:"",off:false,lines:k==="roadmap"?[{title:"Month 1 – ",sub:"",body:""}]:"",imgs:[],del:[]};
  const f=d.f,inp=(id,v,ty,ph)=>`<input type="${ty||"text"}" id="${id}" data-plf="${id.slice(3)}" value="${esc(v)}" ${ph?`placeholder="${esc(ph)}"`:""} autocomplete="off" ${ty==="number"?'min="0" step="any" inputmode="decimal"':""}>`;
  const roadmap=k==="roadmap"?`<div class="stack">${f.lines.map((m,i)=>`<fieldset class="prmonth"><legend>${t("prMonth")} ${i+1} <button type="button" class="btn small" data-act="pr-lmdel" data-i="${i}" aria-label="${t("prRemove")}">✕</button></legend>
     <label class="f">${t("prItTitle")}<input type="text" data-plm="${i}.title" value="${esc(m.title||"")}"></label><label class="f">${t("prItTheme")}<input type="text" data-plm="${i}.sub" value="${esc(m.sub||"")}"></label>
     <label class="f">${t("prItBody")}<textarea rows="5" data-plm="${i}.body">${esc(m.body||"")}</textarea></label></fieldset>`).join("")}<button type="button" class="btn small" data-act="pr-lmadd">${t("prAddMonth")}</button></div>`:"";
  return `<h2>${x?t("prLibEdit"):t("prLibNew")} · ${t("lk_"+k)}</h2><p class="err" id="pl-err" role="alert" hidden></p>
   <label class="f">${k==="roadmap"?t("prLibGrpRoad"):t("prItTitle")}${inp("pl-title",f.title)}</label>
   ${k==="resp"?`<label class="f">${t("prLibGrpResp")}<select id="pl-grp" data-plf="grp"><option value="us" ${f.grp!=="client"?"selected":""}>${t("prSideUs")}</option><option value="client" ${f.grp==="client"?"selected":""}>${t("prSideClient")}</option></select></label>`:""}
   ${k==="service"?`<label class="f">${t("prItTier")}${inp("pl-grp",f.grp)}</label>`:""}
   ${["service","package","extra"].includes(k)?`<div class="row2"><label class="f">${t("prItPrice")}${inp("pl-price",f.price,"number")}</label><label class="f">${t("prItUnit")}${inp("pl-unit",f.unit,"text",k==="service"?"start from":k==="extra"?"per design":"/ month")}</label></div>`:""}
   ${k==="deliv"?`<div class="row2"><label class="f">${t("prItPer")}${inp("pl-per",f.per,"number")}</label><label class="f">${t("prItUnit")}${inp("pl-unit",f.unit,"text","videos")}</label></div>`:""}
   ${k==="package"?`<label class="f">${t("prItLines")}<textarea id="pl-lines" data-plf="lines" rows="7">${esc(f.lines)}</textarea></label>`:""}
   ${!["deliv","extra","roadmap"].includes(k)?`<label class="f">${t("prItBody")}<textarea id="pl-body" data-plf="body" rows="${k==="term"||k==="resp"?7:4}">${esc(f.body)}</textarea><span class="cap muted">${t("prHint")}</span></label>`:""}
   ${roadmap}
   ${k==="service"?`<div class="f"><span class="lab">${t("prImgs")}</span><div class="prthumbs">${f.imgs.filter(n=>!f.del.includes(n)).map(n=>`<span class="prth"><img src="${esc(prLibImg(x.id,n))}" alt=""><button type="button" class="btn small" data-act="pr-limgdel" data-n="${esc(n)}" aria-label="${t("prRemove")}">✕</button></span>`).join("")}</div>
     <input type="file" id="pl-files" accept="image/jpeg,image/png,image/webp" multiple></div>`:""}
   <label class="c"><input type="checkbox" id="pl-off" data-plf="off" ${f.off?"checked":""}> ${t("prLibOff")}</label>
   <div class="acts">${x?`<button type="button" class="btn ${S.arm==="pl"?"danger":""}" data-act="pr-libdel">${S.arm==="pl"?t("confirmDel"):t("prDel")}</button><span class="sp"></span>`:""}<button type="button" class="btn" data-act="close">${t("cancel")}</button><button type="button" class="btn primary" data-act="pr-libsave">${t("save")}</button></div>`}

/* ---------- new proposal ---------- */
function dPropNew(){const d=S.dlg;if(!d.f)d.f={client:d.client||"",name:"",type:"retainer",months:4,tpl:"",copy:"",days:14};const f=d.f;
  const tpls=prLibOf("roadmap").filter(x=>!x.off);if(f.tpl===""&&tpls.length&&!d.tplSet){d.tplSet=1;f.tpl=(tpls.find(x=>Array.isArray(x.lines)&&x.lines.length===+f.months)||tpls[0]).id}
  const ty=v=>`<label class="prtype ${f.type===v?"on":""}"><input type="radio" name="pn-type" value="${v}" data-pn="type" ${f.type===v?"checked":""}><b>${t("ty_"+v)}</b><span class="cap muted">${t("ty_"+v+"H")}</span></label>`;
  return `<h2>${t("prNewT")}</h2><p class="err" id="pn-err" role="alert" hidden></p>
   <label class="f">${t("prClient")}<select id="pn-client" data-pn="client"><option value="">${t("prClientNew")}</option>${clients.filter(c=>c.status!=="ended").map(c=>`<option value="${c.id}" ${f.client===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select></label>
   ${f.client?"":`<label class="f">${t("prClientName")}<input type="text" id="pn-name" data-pn="name" value="${esc(f.name)}" maxlength="150" autocomplete="off"></label>`}
   <fieldset class="prtypes"><legend class="lab">${t("prType")}</legend>${ty("retainer")}${ty("packages")}${ty("menu")}</fieldset>
   <div class="row2">${f.type!=="menu"?`<label class="f">${t("prMonths")}<input type="number" id="pn-months" data-pn="months" min="1" max="36" value="${esc(f.months)}"></label>`:""}
    <label class="f">${t("prValidDays")}<select id="pn-days" data-pn="days">${[7,14,30].map(n=>`<option value="${n}" ${+f.days===n?"selected":""}>${fill(t("prDays"),n)}</option>`).join("")}</select></label></div>
   ${f.type==="retainer"&&!f.copy?`<label class="f">${t("prRoadmapTpl")}<select id="pn-tpl" data-pn="tpl"><option value="">${t("prNoTpl")}</option>${tpls.map(x=>`<option value="${x.id}" ${f.tpl===x.id?"selected":""}>${esc(x.title)}</option>`).join("")}</select></label>`:""}
   ${prData.list.length?`<label class="f">${t("prCopyFrom")}<select id="pn-copy" data-pn="copy"><option value="">${t("prCopyNone")}</option>${prData.list.filter(p=>p.type===f.type).slice(0,40).map(p=>`<option value="${p.id}" ${f.copy===p.id?"selected":""}>${esc(p.client_name)} · ${esc(p.number||"")}${p.status==="accepted"?" ✓":""}</option>`).join("")}</select></label>`:""}
   <div class="acts"><button type="button" class="btn" data-act="close">${t("cancel")}</button><button type="button" class="btn primary" data-act="pr-create">${t("prCreate")}</button></div>`}
async function prCreate(btn){const f=S.dlg.f,er=document.getElementById("pn-err");const say=m=>{er.textContent=m;er.hidden=false};
  const c=f.client?CL(f.client):null,name=c?c.name:String(f.name||"").trim();if(!name)return say(t("prNeedName"));
  const src=f.copy?prData.list.find(p=>p.id===f.copy):null,months=f.type==="menu"?1:Math.max(1,Math.min(36,+f.months||1));
  const extras=prLibOf("extra").filter(x=>!x.off).map(x=>({lib:x.id,title:x.title,price:+x.price||0,unit:x.unit||""}));
  const data=src?JSON.parse(JSON.stringify(src.data||{})):{sections:prSections(f.type,f.type==="retainer"?f.tpl:"")};
  if(src)(data.sections||[]).forEach(s=>{if(s.k==="situation")s.imgs=[]});
  const price=src?JSON.parse(JSON.stringify(src.price||{})):{fee:0,feeLabel:"",disc:0,discPct:false,vat:false,dep:30,pay:"A",ads:0,note:"",extras};
  btn.disabled=true;
  try{const r=await pb.collection("proposals").create({client:c?c.id:"",client_name:name,contact:src?"":"",type:f.type,title:src?src.title:t("prDefTitle"),date:TODAY,
      valid_until:iso(addDays(new Date(TODAY+"T00:00"),+f.days||14)),months,status:"draft",data,price,owner:S.me,token:prTok()});
    S.dlg=null;S.view="proposals";S.pid=r.id;PE=null;await prLoad();scrollTo(0,0)}
  catch(e){btn.disabled=false;say((e&&e.message)||t("error"))}}
function prTok(){const a=new Uint8Array(32),c="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";crypto.getRandomValues(a);return [...a].map(x=>c[x%62]).join("")}

/* ---------- editor ---------- */
function peOpen(){const p=prData.list.find(x=>x.id===S.pid);if(!p){S.pid=null;return null}
  if(!PE||PE.id!==p.id){const c=JSON.parse(JSON.stringify(p));
    PE={id:p.id,rec:p,dirty:false,f:{title:c.title||"",client_name:c.client_name||"",contact:c.contact||"",client:c.client||"",date:c.date||"",valid_until:c.valid_until||"",months:c.months||1,owner:c.owner||"",note:c.note||""},
      s:(c.data&&c.data.sections)||[],p:Object.assign({fee:0,disc:0,dep:30,pay:"A",extras:[]},c.price||{})};
    if(!prRefs)prRefsLoad()}
  else PE.rec=p;
  return p}
function pGet(path){let o=PE;for(const k of path.split("."))o=o==null?o:o[k];return o}
function pSet(path,v){const a=path.split(".");let o=PE;for(let i=0;i<a.length-1;i++){if(o[a[i]]==null)o[a[i]]={};o=o[a[i]]}o[a[a.length-1]]=v}
const peIn=(path,ty,ph,ex)=>{const v=pGet(path);return `<input type="${ty||"text"}" data-pe="${path}" value="${esc(v==null?"":v)}" ${ph?`placeholder="${esc(ph)}"`:""} autocomplete="off" ${ty==="number"?'min="0" step="any" inputmode="decimal"':""} ${ex||""}>`};
const peTa=(path,rows,ph)=>`<textarea data-pe="${path}" rows="${rows||3}" ${ph?`placeholder="${esc(ph)}"`:""}>${esc(pGet(path)||"")}</textarea>`;
const PE_DEFH={cover:"Project Proposal",situation:"Where you are now",objectives:"Strategic Marketing Objectives",services:"Scope of Services",deliverables:"What we deliver",roadmap:"Campaign Roadmap",
  packages:"Investment & Packages",results:"Expected Results",investment:"Investment",resp:"Responsibilities",terms:"Terms of Service",portfolio:"Portfolio",next:"Next Steps"};
function vPropEdit(){const p=peOpen();if(!p)return vProposals();
  const st=prSt(p),F=PE.f;
  const own=users.filter(u=>u.active&&["admin","manager","assistant","supervisor"].includes(u.role)||u.id===F.owner);
  const basics=`<section class="card prbasics"><h3>${t("prBasics")}</h3>
    <div class="row2"><label class="f">${t("prClientName")}${peIn("f.client_name")}</label><label class="f">${t("prContact")}${peIn("f.contact")}</label></div>
    <label class="f">${t("prTitle")}${peIn("f.title")}</label>
    <div class="row3"><label class="f">${t("prDate")}${peIn("f.date","date")}</label><label class="f">${t("prValid")}${peIn("f.valid_until","date")}</label>${p.type!=="menu"?`<label class="f">${t("prMonths")}${peIn("f.months","number",""," min=\"1\" max=\"36\"")}</label>`:""}</div>
    <div class="row2"><label class="f">${t("prOwner")}<select data-pe="f.owner"><option value=""></option>${own.map(u=>`<option value="${u.id}" ${F.owner===u.id?"selected":""}>${esc(u.name)}</option>`).join("")}</select></label>
     <label class="f">${t("prClient")}<select data-pe="f.client"><option value="">–</option>${clients.map(c=>`<option value="${c.id}" ${F.client===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select></label></div>
    <label class="f">${t("prNote")}${peTa("f.note",2)}</label><p class="cap muted">${t("prHint")}</p></section>`;
  const secs=PE.s.map((s,i)=>peSec(s,i,p)).join("");
  return `<button class="linkbtn backlink" data-act="pr-back">${t("prBack")}</button>
   <div class="head prhead"><div class="rhead"><h1>${esc(F.client_name||p.client_name)}</h1><span class="chmeta">${prChip(st)}<span class="cap muted">${esc(p.number||"")} · ${t("ty_"+p.type)}</span></span></div>
    <span class="row-acts"><span class="cap ${PE.dirty?"late":"muted"}" id="pe-state">${PE.dirty?t("prUnsaved"):""}</span><button class="btn" data-act="pr-preview">${t("prPreview")} ↗</button><button class="btn primary" data-act="pr-save">${t("prSave")}</button></span></div>
   <div class="prgrid"><div class="prmain">${basics}<h3 class="eqcat">${t("prSections")}</h3>${secs}</div><aside class="prside">${peSide(p,st)}</aside></div>`}
function peSide(p,st){const acc=p.accept||null,v=prValue(Object.assign({},p,{data:{sections:PE.s},price:PE.p,months:PE.f.months}));
  const logs=(Array.isArray(p.log)?p.log:[]).slice().reverse().slice(0,25);
  const lt=l=>l.ev==="status"?fill(t("prLogstatus"),t("st_"+l.to)):l.ev==="view"?fill(t("prLogview"),l.n||""):l.ev==="ask"?fill(t("prLogask"),esc(l.name||""),esc(l.msg||"")):l.ev==="accept"?fill(t("prLogaccept"),esc(l.name||"")):t("prLog"+l.ev)||l.ev;
  const send=["draft"].includes(p.status);
  return `<section class="card"><span class="lab muted">${t("prValue")}</span><div class="big num">${v?prMoney(v):t("prDash")}</div>${p.type!=="menu"&&prMonthly({data:{sections:PE.s},price:PE.p,accept:p.accept,type:p.type})?`<span class="cap muted">${prMoney(prMonthly({data:{sections:PE.s},price:PE.p,accept:p.accept,type:p.type}))} ${t("prPerMonth")} × ${PE.f.months||1}</span>`:""}
    ${p.views?`<span class="cap">👀 ${fill(t("prViews"),p.views)}${p.last_view?` · ${fmtAt(p.last_view)}`:""}</span>`:""}</section>
   ${acc?`<section class="card prok"><b>✓ ${t("prAccepted")}</b><span>${esc(acc.name||"")}${acc.role?", "+esc(acc.role):""}</span><span class="cap muted">${p.accepted_at?fmtAt(p.accepted_at):""}</span>
     ${acc.pkg?`<span>${esc(acc.pkg)}</span>`:""}${(acc.items||[]).length?`<span>${acc.items.map(esc).join(", ")}</span>`:""}${acc.note?`<span class="cap">${esc(acc.note)}</span>`:""}
     ${p.sig?`<span class="lab muted">${t("prSig")}</span><img class="prsig" src="${esc(pb.files.getURL(p,p.sig,{token:fileTok||""}))}" alt="${t("prSig")}">`:""}</section>`:""}
   <section class="card"><span class="lab muted">${t("prLink")}</span>
    ${send?`<button class="btn primary" data-act="pr-send">${t("prSend")}</button>`:`<input type="text" id="pr-url" readonly value="${esc(prLink(p))}">
     <div class="row-acts"><button class="btn small primary" data-act="pr-copy">${t("prCopyLink")}</button><a class="btn small" href="https://t.me/share/url?url=${encodeURIComponent(prLink(p))}" target="_blank" rel="noopener noreferrer">${t("prTelegram")}</a></div>`}
    <div class="row-acts">${["sent","viewed","expired"].includes(st)?`<button class="btn small" data-act="pr-lost">${t("prMarkLost")}</button>`:""}${p.status==="lost"||st==="expired"?`<button class="btn small" data-act="pr-reopen">${t("prReopen")}</button>`:""}
     ${p.status!=="draft"?`<button class="btn small" data-act="pr-newlink" title="${t("prNewLinkH")}">${t("prNewLink")}</button>`:""}<button class="btn small" data-act="pr-dup">${t("prDup")}</button><button class="btn small ${S.arm==="pe"?"danger":""}" data-act="pr-del">${S.arm==="pe"?t("confirmDel"):t("prDel")}</button></div>
    ${p.lost_reason?`<span class="cap muted">${t("st_lost")}: ${esc(p.lost_reason)}</span>`:""}</section>
   ${logs.length?`<section class="card"><span class="lab muted">${t("prActivity")}</span><ul class="prlog">${logs.map(l=>`<li><span class="cap muted">${esc(String(l.at||"").replace("T"," "))}</span> ${lt(l)}</li>`).join("")}</ul></section>`:""}`}
function peSec(s,i,p){const n=PE.s.length,k=s.k,on=s.on!==false,P=`s.${i}`;
  const head=`<div class="prsech"><label class="c"><input type="checkbox" data-act="pr-on" data-i="${i}" ${on?"checked":""} ${k==="cover"?"disabled":""} aria-label="${t("prSecOn")}"><b>${t("sec_"+k)}</b></label><span class="sp"></span>
    ${k==="cover"?"":`<button type="button" class="btn small" data-act="pr-smv" data-i="${i}" data-d="-1" ${i<=1?"disabled":""} aria-label="${t("prUp")}">↑</button><button type="button" class="btn small" data-act="pr-smv" data-i="${i}" data-d="1" ${i>=n-1?"disabled":""} aria-label="${t("prDown")}">↓</button>`}</div>`;
  if(!on)return `<section class="card prsec off">${head}</section>`;
  const defH=k==="services"&&p.type==="menu"?"What we can do for you":PE_DEFH[k];
  let body=`<div class="row2"><label class="f">${t("prHeading")}${peIn(P+".title","text",defH)}</label>${k!=="cover"?`<label class="f">${t("prIntro")}${peIn(P+".intro")}</label>`:""}</div>`;
  if(k==="situation"||k==="next")body+=`<label class="f">${t("prItBody")}${peTa(P+".body",6)}</label>`;
  if(k==="situation")body+=`<div class="prthumbs">${(s.imgs||[]).map((f,j)=>`<span class="prth"><img src="${esc(prImgURL(f))}" alt=""><button type="button" class="btn small" data-act="pr-pimgdel" data-i="${i}" data-j="${j}" aria-label="${t("prRemove")}">✕</button></span>`).join("")}</div><label class="btn small prup">${t("prAddImgs")}<input type="file" accept="image/jpeg,image/png,image/webp" multiple data-pimg="${i}" hidden></label>`;
  if(k==="services"&&p.type!=="menu")body+=`<label class="c"><input type="checkbox" data-pe="${P}.showPrice" ${s.showPrice?"checked":""}> ${t("prShowPrice")}</label>`;
  if(k==="roadmap"){const tp=prLibOf("roadmap");body+=tp.length?`<select data-act-change="pr-tpl" data-i="${i}" aria-label="${t("prLoadTpl")}"><option value="">${t("prLoadTpl")}</option>${tp.map(x=>`<option value="${x.id}">${esc(x.title)}</option>`).join("")}</select>`:""}
  if(k==="investment")body+=peInvest(p);
  if(k==="portfolio")body+=pePort(s,i);
  if(s.items&&k!=="portfolio"){body+=`<div class="pritems">${s.items.map((it,j)=>peItem(k,it,`${P}.items.${j}`,i,j,s.items.length,p)).join("")}</div>`;
    const lk=PR_LIBK[k],have=new Set(s.items.map(x=>x.lib).filter(Boolean)),opts=lk?prLibOf(lk).filter(x=>!have.has(x.id)):[];
    body+=`<div class="row-acts">${opts.length?`<select data-act-change="pr-iadd" data-i="${i}" aria-label="${t("prAddLib")}"><option value="">${t("prAddLib")}</option>${opts.map(x=>`<option value="${x.id}">${esc(x.title)}</option>`).join("")}</select>`:""}<button type="button" class="btn small" data-act="pr-iblank" data-i="${i}">${t("prAddBlank")}</button></div>`}
  return `<section class="card prsec">${head}${body}</section>`}
function peItem(k,it,P,i,j,n,p){const ctl=`<span class="pritctl"><button type="button" class="btn small" data-act="pr-imv" data-i="${i}" data-j="${j}" data-d="-1" ${j===0?"disabled":""} aria-label="${t("prUp")}">↑</button><button type="button" class="btn small" data-act="pr-imv" data-i="${i}" data-j="${j}" data-d="1" ${j>=n-1?"disabled":""} aria-label="${t("prDown")}">↓</button><button type="button" class="btn small" data-act="pr-idel" data-i="${i}" data-j="${j}" aria-label="${t("prRemove")}">✕</button></span>`;
  const T_=`<label class="f">${t("prItTitle")}${peIn(P+".title")}</label>`,B=r=>`<label class="f">${t("prItBody")}${peTa(P+".body",r||3)}</label>`;
  let h="";
  if(k==="deliverables")h=`<div class="row3 prdl">${T_}<label class="f">${t("prItPer")}${peIn(P+".per","number")}</label><label class="f">${t("prItUnit")}${peIn(P+".unit")}</label></div>`;
  else if(k==="roadmap")h=`<div class="row2">${T_}<label class="f">${t("prItTheme")}${peIn(P+".grp")}</label></div>${B(6)}`;
  else if(k==="packages")h=`<div class="row3">${T_}<label class="f">${t("prItPrice")}${peIn(P+".price","number")}</label><label class="f">${t("prItUnit")}${peIn(P+".unit")}</label></div>
     <label class="f">${t("prItLines")}<textarea data-pe-lines="${P}.lines" rows="5">${esc((it.lines||[]).join("\n"))}</textarea></label><label class="c"><input type="radio" name="pe-rec" data-act="pr-rec" data-i="${i}" data-j="${j}" ${it.rec?"checked":""}> ${t("prRec")}</label>`;
  else if(k==="services")h=`<div class="row3">${T_}<label class="f">${t("prItPrice")}${peIn(P+".price","number")}</label><label class="f">${t("prItUnit")}${peIn(P+".unit","text","start from")}</label></div>
     ${p.type!=="menu"?`<label class="f">${t("prItTier")}${peIn(P+".grp")}</label>`:""}${B(3)}
     ${(it.imgs||[]).length?`<div class="prthumbs">${it.imgs.map((f,m)=>`<span class="prth"><img src="${esc(prImgURL(f))}" alt=""><button type="button" class="btn small" data-act="pr-iimgdel" data-i="${i}" data-j="${j}" data-m="${m}" aria-label="${t("prRemove")}">✕</button></span>`).join("")}</div>`:""}`;
  else if(k==="resp")h=`<div class="row2">${T_}<label class="f">${t("prLibGrpResp")}<select data-pe="${P}.grp"><option value="us" ${it.grp!=="client"?"selected":""}>${t("prSideUs")}</option><option value="client" ${it.grp==="client"?"selected":""}>${t("prSideClient")}</option></select></label></div>${B(4)}`;
  else h=T_+B(k==="terms"?4:2);
  return `<div class="pritem"><div class="pritemh"><span class="num muted">${j+1}</span>${ctl}</div>${h}</div>`}
function peInvest(p){const P=PE.p,pk=PE.s.find(s=>s.k==="packages"&&s.on!==false&&(s.items||[]).length);
  const tt=prTotals(P,PE.f.months);
  return `${pk?`<p class="cap muted">${t("prPkgPrice")}</p>`:`<div class="row2"><label class="f">${t("prFee")}${peIn("p.fee","number")}</label><label class="f">${t("prFeeLabel")}${peIn("p.feeLabel","text","Monthly fee")}</label></div>`}
   <div class="row3"><label class="f">${t("prDisc")}<span class="prinl">${peIn("p.disc","number")}<label class="c"><input type="checkbox" data-pe="p.discPct" ${P.discPct?"checked":""}> ${t("prDiscPct")}</label></span></label>
    <label class="f">${t("prDep")}${peIn("p.dep","number")}</label><label class="f">${t("prPay")}<select data-pe="p.pay">${["A","B","AB",""].map(v=>`<option value="${v}" ${(P.pay||"")===v?"selected":""}>${t("pay_"+v)}</option>`).join("")}</select></label></div>
   <div class="row2"><label class="c"><input type="checkbox" data-pe="p.vat" ${P.vat?"checked":""}> ${t("prVat")}</label><label class="f">${t("prAds")}${peIn("p.ads","number")}</label></div>
   ${pk?"":`<div class="prtot" id="pe-tot">${peTotHTML(tt)}</div>`}
   <label class="f">${t("prPayNote")}${peTa("p.note",2)}</label>
   <span class="lab">${t("prExtras")}</span><div class="pritems">${(P.extras||[]).map((x,j)=>`<div class="row3 prex">${peIn(`p.extras.${j}.title`)}<span class="prinl">${peIn(`p.extras.${j}.price`,"number")}${peIn(`p.extras.${j}.unit`)}</span><button type="button" class="btn small" data-act="pr-xdel" data-j="${j}" aria-label="${t("prRemove")}">✕</button></div>`).join("")}</div>
   <div class="row-acts">${(()=>{const have=new Set((P.extras||[]).map(x=>x.lib)),o=prLibOf("extra").filter(x=>!have.has(x.id));return o.length?`<select data-act-change="pr-xadd" aria-label="${t("prAddLib")}"><option value="">${t("prAddLib")}</option>${o.map(x=>`<option value="${x.id}">${esc(x.title)}</option>`).join("")}</select>`:""})()}<button type="button" class="btn small" data-act="pr-xblank">${t("prAddBlank")}</button></div>`}
const peTotHTML=tt=>`<span>${fill(t("prSubtotal"),prMoney(PE.p.fee),tt.m)}</span><b class="num">${prMoney(tt.sub)}</b>${tt.d?`<span>${t("prDisc")}</span><b class="num">− ${prMoney(tt.d)}</b>`:""}${tt.vat?`<span>VAT 10%</span><b class="num">${prMoney(tt.vat)}</b>`:""}<span><b>${t("prTotal")}</b></span><b class="num big">${prMoney(tt.tot)}</b>${tt.dep?`<span>${t("prDeposit")} ${esc(PE.p.dep)}%</span><b class="num">${prMoney(tt.dep)}</b>`:""}`;
function pePort(s,i){if(!prRefs)return skel("100%",80);if(!prRefs.length)return `<p class="cap muted">${t("prPortNone")}</p>`;
  const have=new Set((s.items||[]).map(x=>x.ref));
  return `<p class="cap muted">${t("prPortH")}</p><div class="prport">${prRefs.map(r=>`<label class="prpc ${have.has(r.id)?"on":""}"><input type="checkbox" data-act="pr-port" data-i="${i}" data-id="${r.id}" ${have.has(r.id)?"checked":""}>
    ${r.file&&!/\.(mp4|mov|webm)$/i.test(r.file)?`<img src="${esc(pb.files.getURL(r,r.file,{thumb:"400x0",token:fileTok||""}))}" alt="" loading="lazy">`:`<span class="crph"><b>${esc(r.title||r.type||"")}</b></span>`}<span class="cap">${esc(r.title||"")}</span></label>`).join("")}</div>`}

async function peSave(quiet){if(!PE)return false;const F=PE.f;
  if(!String(F.client_name).trim()){toast(t("prNeedName"));return false}
  const body={title:F.title,client_name:String(F.client_name).trim(),contact:F.contact,client:F.client||"",date:F.date,valid_until:F.valid_until,months:Math.max(1,Math.min(36,+F.months||1)),owner:F.owner||"",note:F.note,data:{sections:PE.s},price:PE.p};
  try{const r=await pb.collection("proposals").update(PE.id,body);const i=prData.list.findIndex(x=>x.id===r.id);if(i>=0)prData.list[i]=r;PE.rec=r;PE.dirty=false;if(!quiet)toast(t("prSaved"));render();return true}
  catch(e){toast((e&&e.message)||t("error"));return false}}
function peDirty(){if(!PE)return;PE.dirty=true;const s=document.getElementById("pe-state");if(s){s.textContent=t("prUnsaved");s.className="cap late"}}
function peTotRefresh(){const el=document.getElementById("pe-tot");if(el)el.innerHTML=peTotHTML(prTotals(PE.p,PE.f.months))}
const peLeaveOk=()=>!PE||!PE.dirty||confirm(t("prLeave"));

/* client page button, + New menu, notifications */
{const _v=vClient;vClient=function(){const h=_v.apply(this,arguments);if(!PR_ED()||!S.cid)return h;
  return h.replace('<button class="btn" data-act="cl-edit">',`<button class="btn" data-act="pr-new" data-client="${S.cid}">📄 ${t("prNewMenu")}</button><button class="btn" data-act="cl-edit">`)}}
if(typeof topTools==="function"){const _tt=topTools;topTools=function(){const h=_tt.apply(this,arguments);if(!PR_ED())return h;
  return h.replace(/<\/div><\/details>\s*$/,`<button class="btn small" data-act="pr-new">📄 ${t("prNewMenu")}</button></div></details>`)}}
addEventListener("beforeunload",e=>{if(PE&&PE.dirty&&S.view==="proposals"&&S.pid){e.preventDefault();e.returnValue=""}});

/* ---------- events ---------- */
document.addEventListener("input",e=>{const el=e.target;
  if(el.id==="pr-q"){S.prQ=el.value;const pos=el.selectionStart;render();const i=document.getElementById("pr-q");if(i){i.focus();try{i.setSelectionRange(pos,pos)}catch(x){}}return}
  if(el.dataset.pe&&PE){const v=el.type==="checkbox"?el.checked:el.type==="number"?(el.value===""?"":+el.value):el.value;pSet(el.dataset.pe,v);peDirty();
    if(/^p\.|^f\.months/.test(el.dataset.pe))peTotRefresh();e.stopPropagation();return}
  if(el.dataset.peLines&&PE){pSet(el.dataset.peLines,el.value.split("\n").map(s=>s.trim()).filter(Boolean));peDirty();e.stopPropagation();return}
  if(el.dataset.pn&&S.dlg&&S.dlg.f){S.dlg.f[el.dataset.pn]=el.value;return}
  if(el.dataset.plf&&S.dlg&&S.dlg.f){S.dlg.f[el.dataset.plf]=el.type==="checkbox"?el.checked:el.value;return}
  if(el.dataset.plm&&S.dlg&&S.dlg.f){const [a,b]=el.dataset.plm.split(".");S.dlg.f.lines[+a][b]=el.value;return}},true);
document.addEventListener("change",async e=>{const el=e.target;
  if(el.dataset.pe&&PE&&(el.tagName==="SELECT"||el.type==="checkbox"||el.type==="date")){pSet(el.dataset.pe,el.type==="checkbox"?el.checked:el.value);peDirty();if(/^p\./.test(el.dataset.pe)){peTotRefresh();if(el.dataset.pe==="p.pay")return}e.stopPropagation();return}
  if(el.dataset.pn&&S.dlg&&S.dlg.f){const f=S.dlg.f;f[el.dataset.pn]=el.value;if(el.dataset.pn==="type"){f.months=el.value==="menu"?1:el.value==="packages"?3:4;f.copy="";S.dlg.tplSet=0;f.tpl=""}
    if(el.dataset.pn==="months"&&f.type==="retainer"&&!S.dlg.tplTouched){const tp=prLibOf("roadmap").find(x=>Array.isArray(x.lines)&&x.lines.length===+f.months);if(tp)f.tpl=tp.id}
    if(el.dataset.pn==="tpl")S.dlg.tplTouched=1;
    if(["client","type","copy","months","tpl"].includes(el.dataset.pn))render();return}
  if(el.dataset.plf&&S.dlg&&S.dlg.f){S.dlg.f[el.dataset.plf]=el.type==="checkbox"?el.checked:el.value;return}
  const ac=el.dataset.actChange;
  if(ac&&PE){const i=+el.dataset.i,s=PE.s[i],id=el.value;if(!id)return;const x=prData.lib.find(r=>r.id===id);
    if(ac==="pr-iadd"&&x){s.items.push(prFromLib(x))}
    else if(ac==="pr-tpl"&&x){if(s.items.length&&!confirm(t("prLoadTplQ"))){el.value="";return}s.items=(x.lines||[]).map(m=>({title:m.title||"",grp:m.sub||"",body:m.body||""}))}
    else if(ac==="pr-xadd"&&x){(PE.p.extras=PE.p.extras||[]).push({lib:x.id,title:x.title,price:+x.price||0,unit:x.unit||""})}
    peDirty();render();return}
  if(el.dataset.pimg!=null&&PE&&el.files&&el.files.length){const i=+el.dataset.pimg,fd=new FormData();[...el.files].slice(0,8).forEach(f=>fd.append("imgs+",f));
    const before=new Set(PE.rec.imgs||[]);toast(t("prUploading"));
    try{const r=await pb.collection("proposals").update(PE.id,fd);const added=(r.imgs||[]).filter(n=>!before.has(n));PE.rec=r;const j=prData.list.findIndex(x=>x.id===r.id);if(j>=0)prData.list[j]=Object.assign(prData.list[j],{imgs:r.imgs});
      const s=PE.s[i];s.imgs=(s.imgs||[]).concat(added.map(n=>"p/"+n));peDirty();render()}catch(x){toast((x&&x.message)||t("error"))}}
},true);
document.addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  // leaving the editor through the menu with unsaved changes
  if(PE&&PE.dirty&&S.view==="proposals"&&S.pid&&(a==="nav"||a==="bell")&&!a.startsWith("pr-")){if(!peLeaveOk()){e.preventDefault();e.stopImmediatePropagation();return}PE=null;S.pid=null}
  if(!a.startsWith("pr-"))return;
  e.stopImmediatePropagation();if(b.tagName!=="INPUT")e.preventDefault();
  const i=+b.dataset.i,j=+b.dataset.j,id=b.dataset.id;
  if(a==="pr-tab"){S.prTab=b.dataset.v;render();return}
  if(a==="pr-st"){S.prSt=b.dataset.v;render();return}
  if(a==="pr-lk"){S.prLk=b.dataset.v;render();return}
  if(a==="pr-new"){if(!prData){await prLoad()}S.dlg={type:"propnew",client:b.dataset.client||""};render();return}
  if(a==="pr-create"){prCreate(b);return}
  if(a==="pr-open"){S.pid=id;PE=null;render();scrollTo(0,0);return}
  if(a==="pr-back"){if(!peLeaveOk())return;S.pid=null;PE=null;S.arm=null;render();return}
  if(a==="pr-libnew"){S.arm=null;S.dlg={type:"proplib",kind:S.prLk||"service"};render();return}
  if(a==="pr-libedit"){S.arm=null;S.dlg={type:"proplib",id};render();return}
  if(a==="pr-lmadd"){const l=S.dlg.f.lines;l.push({title:"Month "+(l.length+1)+" – ",sub:"",body:""});render();return}
  if(a==="pr-lmdel"){S.dlg.f.lines.splice(+b.dataset.i,1);render();return}
  if(a==="pr-limgdel"){S.dlg.f.del.push(b.dataset.n);render();return}
  if(a==="pr-libdel"){if(S.arm!=="pl"){S.arm="pl";render();return}S.arm=null;try{await pb.collection("prop_lib").delete(S.dlg.id);S.dlg=null;toast(t("prDeleted"));await prLoad()}catch(x){toast(t("error"))}return}
  if(a==="pr-libsave"){const d=S.dlg,f=d.f,x=d.id?prData.lib.find(r=>r.id===d.id):null,k=x?x.kind:d.kind,er=document.getElementById("pl-err");
    if(!String(f.title).trim()){er.textContent=t("prItTitle");er.hidden=false;return}
    const fd=new FormData();if(!x)fd.append("kind",k);fd.append("title",String(f.title).trim());fd.append("body",f.body||"");fd.append("price",+f.price||0);fd.append("unit",f.unit||"");fd.append("grp",f.grp||"");fd.append("per",+f.per||0);fd.append("off",f.off?"true":"false");
    fd.append("lines",JSON.stringify(k==="roadmap"?f.lines:k==="package"?String(f.lines||"").split("\n").map(s=>s.trim()).filter(Boolean):[]));
    if(!x)fd.append("sort",String((prLibOf(k).reduce((m,r)=>Math.max(m,+r.sort||0),0))+10));
    (f.del||[]).forEach(n=>fd.append("images-",n));
    const fl=document.getElementById("pl-files");if(fl&&fl.files)[...fl.files].slice(0,8).forEach(z=>fd.append("images+",z));
    b.disabled=true;
    try{x?await pb.collection("prop_lib").update(x.id,fd):await pb.collection("prop_lib").create(fd);S.dlg=null;toast(t("prSaved"));await prLoad()}catch(z){b.disabled=false;er.textContent=(z&&z.message)||t("error");er.hidden=false}return}
  if(!PE)return;
  const sec=PE.s[i];
  if(a==="pr-save"){b.disabled=true;await peSave();b.disabled=false;return}
  if(a==="pr-preview"){if(PE.dirty&&!(await peSave(true)))return;window.open(prLink(PE.rec),"_blank","noopener");return}
  if(a==="pr-on"){sec.on=b.checked;peDirty();render();return}
  if(a==="pr-smv"){const d=+b.dataset.d,k=i+d;if(k<1||k>=PE.s.length)return;[PE.s[i],PE.s[k]]=[PE.s[k],PE.s[i]];peDirty();render();return}
  if(a==="pr-imv"){const d=+b.dataset.d,k=j+d,l=sec.items;if(k<0||k>=l.length)return;[l[j],l[k]]=[l[k],l[j]];peDirty();render();return}
  if(a==="pr-idel"){sec.items.splice(j,1);peDirty();render();return}
  if(a==="pr-iblank"){sec.items.push(sec.k==="deliverables"?{title:"",per:1,unit:""}:sec.k==="packages"?{title:"",price:0,unit:"/ month",lines:[]}:sec.k==="resp"?{title:"",body:"",grp:"us"}:{title:"",body:""});peDirty();render();return}
  if(a==="pr-rec"){sec.items.forEach((x,n)=>x.rec=n===j);peDirty();return}
  if(a==="pr-iimgdel"){sec.items[j].imgs.splice(+b.dataset.m,1);peDirty();render();return}
  if(a==="pr-pimgdel"){sec.imgs.splice(j,1);peDirty();render();return}
  if(a==="pr-xdel"){PE.p.extras.splice(j,1);peDirty();render();return}
  if(a==="pr-xblank"){(PE.p.extras=PE.p.extras||[]).push({title:"",price:0,unit:""});peDirty();render();return}
  if(a==="pr-port"){const r=prRefs.find(x=>x.id===id);sec.items=sec.items||[];const k=sec.items.findIndex(x=>x.ref===id);
    if(k>=0)sec.items.splice(k,1);else if(r)sec.items.push({ref:r.id,title:r.title||"",url:r.url||"",file:r.file||"",img:r.file?"ref/"+r.id:""});peDirty();render();return}
  if(a==="pr-send"){if(PE.dirty&&!(await peSave(true)))return;try{const r=await pb.collection("proposals").update(PE.id,{status:"sent"});prReplace(r);toast(t("prSentOk"))}catch(x){toast((x&&x.message)||t("error"))}return}
  if(a==="pr-copy"){copyText(prLink(PE.rec));return}
  if(a==="pr-newlink"){if(!confirm(t("prNewLinkH")))return;try{const r=await pb.collection("proposals").update(PE.id,{token:prTok()});prReplace(r);toast(t("prNewLinkOk"))}catch(x){toast(t("error"))}return}
  if(a==="pr-lost"){S.dlg={type:"proplost"};render();return}
  if(a==="pr-lostsave"){const why=[...document.querySelectorAll('input[name="pl-why"]:checked')].map(x=>x.value).concat([(document.getElementById("pl-whyx")||{}).value||""]).filter(Boolean).join(" · ");
    try{const r=await pb.collection("proposals").update(PE.id,{status:"lost",lost_reason:why.slice(0,500)});S.dlg=null;prReplace(r)}catch(x){toast(t("error"))}return}
  if(a==="pr-reopen"){try{const ext=PE.rec.valid_until&&PE.rec.valid_until<TODAY?iso(addDays(new Date(TODAY+"T00:00"),14)):PE.rec.valid_until;
    const r=await pb.collection("proposals").update(PE.id,{status:"sent",valid_until:ext,lost_reason:""});PE.f.valid_until=ext;prReplace(r)}catch(x){toast(t("error"))}return}
  if(a==="pr-dup"){if(PE.dirty&&!(await peSave(true)))return;const p=PE.rec;
    try{const r=await pb.collection("proposals").create({client:p.client||"",client_name:p.client_name,contact:p.contact,type:p.type,title:p.title,date:TODAY,valid_until:iso(addDays(new Date(TODAY+"T00:00"),14)),months:p.months,status:"draft",
      data:p.data,price:p.price,owner:S.me,note:"",token:prTok()});S.pid=r.id;PE=null;toast(t("prDupDone"));await prLoad();scrollTo(0,0)}catch(x){toast((x&&x.message)||t("error"))}return}
  if(a==="pr-del"){if(S.arm!=="pe"){S.arm="pe";render();return}S.arm=null;try{await pb.collection("proposals").delete(PE.id);PE=null;S.pid=null;toast(t("prDeleted"));await prLoad()}catch(x){toast(t("error"))}return}
},true);
function prReplace(r){const i=prData.list.findIndex(x=>x.id===r.id);if(i>=0)prData.list[i]=r;if(PE&&PE.id===r.id)PE.rec=r;render()}
function dPropLost(){return `<h2>${t("prLostT")}</h2><fieldset class="prtypes"><legend class="lab">${t("prLostWhy")}</legend>${t("prLostR").map(r=>`<label class="c"><input type="checkbox" name="pl-why" value="${esc(r)}"> ${esc(r)}</label>`).join("")}</fieldset>
  <label class="f">${t("prNote")}<input type="text" id="pl-whyx" maxlength="300"></label>
  <div class="acts"><button type="button" class="btn" data-act="close">${t("cancel")}</button><button type="button" class="btn primary" data-act="pr-lostsave">${t("prMarkLost")}</button></div>`}
// reload when a proposal notification is opened, or when the page is opened again
{const _r=render;render=function(){_r.apply(this,arguments);if(S.me&&!S.doc&&S.view==="proposals"&&PR_ED()&&!prData&&!prLoading)prLoad()}}
