/* ---------- Invoices and payments: which clients haven't paid ----------
   Admins and managers only (the server checks too: collection "invoices", POST /api/pc/invoice).
   An invoice is unpaid until its payments add up to its amount; after the due date it is overdue. Amounts are US dollars. */
Object.assign(T.en,{n_money:"Payments",ivT:"Invoices and payments",ivHelp:"Who still owes money. Only admins and managers see this.",ivNew:"New invoice",ivEdit:"Edit invoice",
  ivOwed:"Still owed",ivLate:"Overdue",ivGot:"Received this month",ivWho:"Who hasn't paid",ivAllPaid:"Nobody owes anything. 🎉",
  ivCount:"{a} unpaid invoices",ivCount1:"1 unpaid invoice",ivLateAmt:"{a} overdue",ivDays:"{a} days late",ivDay1:"1 day late",ivDueOn:"due {a}",
  ivList:"Invoices",ivF_open:"Unpaid",ivF_paid:"Paid",ivF_void:"Cancelled",ivF_all:"All",ivAnyClient:"All clients",ivNone:"No invoices here.",
  ivNumber:"Invoice number",ivNumberPh:"Leave empty to number it automatically",ivWhat:"What it is for",ivWhatPh:"e.g. Social media, March",ivAmount:"Amount (US$)",ivDate:"Invoice date",ivDue:"Pay by",ivNote:"Note (team only)",
  ivPaid:"Paid",ivPart:"Part paid",ivUnpaid:"Unpaid",ivVoid:"Cancelled",ivLeft:"Left to pay",ivPayments:"Payments received",ivNoPay:"Nothing received yet.",
  ivRecord:"Record a payment",ivPayAmt:"Amount received (US$)",ivPayDay:"Date received",ivMethod:"How",iv_bank:"Bank transfer",iv_cash:"Cash",iv_other:"Other",ivPayNote:"Payment note",ivPaySave:"Save payment",
  ivRemove:"Remove",ivSure:"Click again to remove",ivCancel:"Cancel invoice",ivCancelSure:"Click again to cancel it",ivUncancel:"Bring invoice back",ivDel:"Delete",ivDelSure:"Click again to delete",
  ivSaved:"Invoice saved",ivPaidOk:"Payment saved",ivRemoved:"Payment removed",ivVoided:"Invoice cancelled",ivBack:"Invoice is back",ivDeleted:"Invoice deleted",col_invoices:"invoice",f_amount:"Amount",f_payments:"Payments",f_number:"Number",f_void:"Cancelled"});
Object.assign(T.km,{n_money:"ការបង់ប្រាក់",ivT:"វិក្កយបត្រ និងការបង់ប្រាក់",ivHelp:"អ្នកណានៅជំពាក់ប្រាក់។ មានតែអ្នកគ្រប់គ្រងប្រព័ន្ធ និងអ្នកគ្រប់គ្រងទេដែលឃើញ។",ivNew:"វិក្កយបត្រថ្មី",ivEdit:"កែវិក្កយបត្រ",
  ivOwed:"នៅជំពាក់",ivLate:"ហួសកំណត់",ivGot:"ទទួលបានខែនេះ",ivWho:"អ្នកដែលមិនទាន់បង់",ivAllPaid:"គ្មាននរណាជំពាក់ទេ។ 🎉",
  ivCount:"វិក្កយបត្រមិនទាន់បង់ {a}",ivCount1:"វិក្កយបត្រមិនទាន់បង់ ១",ivLateAmt:"ហួសកំណត់ {a}",ivDays:"យឺត {a} ថ្ងៃ",ivDay1:"យឺត ១ ថ្ងៃ",ivDueOn:"កំណត់ {a}",
  ivList:"វិក្កយបត្រ",ivF_open:"មិនទាន់បង់",ivF_paid:"បានបង់",ivF_void:"បានលុបចោល",ivF_all:"ទាំងអស់",ivAnyClient:"អតិថិជនទាំងអស់",ivNone:"គ្មានវិក្កយបត្រនៅទីនេះទេ។",
  ivNumber:"លេខវិក្កយបត្រ",ivNumberPh:"ទុកទទេ ដើម្បីដាក់លេខស្វ័យប្រវត្តិ",ivWhat:"សម្រាប់អ្វី",ivWhatPh:"ឧ. បណ្ដាញសង្គម ខែមីនា",ivAmount:"ចំនួនទឹកប្រាក់ (US$)",ivDate:"ថ្ងៃចេញវិក្កយបត្រ",ivDue:"ត្រូវបង់ត្រឹម",ivNote:"កំណត់ចំណាំ (សម្រាប់ក្រុម)",
  ivPaid:"បានបង់",ivPart:"បានបង់ខ្លះ",ivUnpaid:"មិនទាន់បង់",ivVoid:"បានលុបចោល",ivLeft:"នៅត្រូវបង់",ivPayments:"ប្រាក់ដែលបានទទួល",ivNoPay:"មិនទាន់ទទួលបានអ្វីទេ។",
  ivRecord:"កត់ត្រាការបង់ប្រាក់",ivPayAmt:"ចំនួនដែលបានទទួល (US$)",ivPayDay:"ថ្ងៃទទួល",ivMethod:"តាមរបៀប",iv_bank:"ផ្ទេរតាមធនាគារ",iv_cash:"សាច់ប្រាក់",iv_other:"ផ្សេងៗ",ivPayNote:"កំណត់ចំណាំការបង់",ivPaySave:"រក្សាទុកការបង់",
  ivRemove:"ដកចេញ",ivSure:"ចុចម្តងទៀតដើម្បីដកចេញ",ivCancel:"លុបចោលវិក្កយបត្រ",ivCancelSure:"ចុចម្តងទៀតដើម្បីលុបចោល",ivUncancel:"យកវិក្កយបត្រមកវិញ",ivDel:"លុប",ivDelSure:"ចុចម្តងទៀតដើម្បីលុប",
  ivSaved:"បានរក្សាទុកវិក្កយបត្រ",ivPaidOk:"បានរក្សាទុកការបង់ប្រាក់",ivRemoved:"បានដកការបង់ប្រាក់",ivVoided:"បានលុបចោលវិក្កយបត្រ",ivBack:"បានយកវិក្កយបត្រមកវិញ",ivDeleted:"បានលុបវិក្កយបត្រ",col_invoices:"វិក្កយបត្រ",f_amount:"ចំនួនទឹកប្រាក់",f_payments:"ការបង់ប្រាក់",f_number:"លេខ",f_void:"បានលុបចោល"});

const invoices=[];
Object.assign(S,{ivF:"open",ivClient:""});
for(const r of ["admin","manager"]){const n=NAV[r],i=n.indexOf("costs");if(!n.includes("money"))n.splice(i>=0?i:n.length,0,"money")}
{const g=NAV_GROUPS.find(x=>x[0]==="mgmt")[1];g.splice(g.indexOf("costs"),0,"money")}
NI.money='<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/>';
BLOCKING.push("inv");

async function loadInvoices(){
  const r=pb.authStore.record;
  if(!r||!isMgr(r)){invoices.length=0;return}
  const l=await pb.collection("invoices").getFullList({sort:"-day,-number",batch:500}).catch(()=>null);
  if(l){invoices.length=0;l.forEach(x=>invoices.push({id:x.id,client:x.client,number:x.number,title:x.title||"",day:x.day,due:x.due,amount:x.amount||0,pays:Array.isArray(x.payments)?x.payments:[],note:x.note||"",void:!!x.void}))}
}

/* ---------- the sums, in cents so they add up exactly ---------- */
const ivC=v=>Math.round((+v||0)*100);
const ivPaidC=v=>v.pays.reduce((a,p)=>a+ivC(p.amount),0);
const ivLeftC=v=>v.void?0:Math.max(0,ivC(v.amount)-ivPaidC(v));
const ivDaysLate=v=>ivLeftC(v)>0&&v.due<TODAY?Math.round((new Date(TODAY+"T00:00:00")-new Date(v.due+"T00:00:00"))/86400000):0;
const ivState=v=>v.void?"void":!ivLeftC(v)?"paid":ivDaysLate(v)?"late":ivPaidC(v)?"part":"open";
const ivMoney=c=>usd(c/100);
const ivDate=d=>d?new Date(d+"T00:00").toLocaleDateString(S.lang==="km"?"km-KH":"en-GB",{day:"numeric",month:"short",year:"numeric"}):"";
const ivLateText=n=>n===1?t("ivDay1"):fill(t("ivDays"),n);
const ivClientName=id=>(CL(id)||{name:"?"}).name;
/* one line per client who owes something: the most overdue first */
function ivDebtors(){const m=new Map();
  invoices.forEach(v=>{const left=ivLeftC(v);if(!left)return;const d=m.get(v.client)||{client:v.client,owed:0,late:0,n:0,days:0,due:""};
    d.owed+=left;d.n++;const late=ivDaysLate(v);if(late){d.late+=left;d.days=Math.max(d.days,late)}if(!d.due||v.due<d.due)d.due=v.due;m.set(v.client,d)});
  return [...m.values()].sort((a,b)=>b.days-a.days||b.owed-a.owed)}

/* ---------- screens ---------- */
function ivChip(v){const s=ivState(v);
  const [cls,txt]={paid:["cs-active",t("ivPaid")],void:["cs-ended",t("ivVoid")],late:["chip overdue",ivLateText(ivDaysLate(v))],part:["cs-paused",t("ivPart")],open:["cs-paused",t("ivUnpaid")]}[s];
  return `<span class="${cls.startsWith("chip")?cls:"cstat "+cls}">${txt}</span>`}
function ivRows(list,withClient){
  return list.length?`<div class="rows">${list.map(v=>`<button class="mrow ivrow" data-act="iv-open" data-id="${v.id}"><span class="mdate num">${esc(ivDate(v.day))}</span>
    <span class="ivmain"><b>${withClient?esc(ivClientName(v.client)):esc(v.number)}</b> ${ivChip(v)}<br><span class="cap muted">${withClient?esc(v.number)+" · ":""}${v.title?esc(v.title)+" · ":""}${fill(t("ivDueOn"),esc(ivDate(v.due)))}</span></span>
    <span class="ivsum num"><b>${ivMoney(ivC(v.amount))}</b>${ivLeftC(v)&&ivPaidC(v)?`<br><span class="cap muted">${t("ivLeft")}: ${ivMoney(ivLeftC(v))}</span>`:""}</span></button>`).join("")}</div>`:`<p class="empty">${t("ivNone")}</p>`}
function ivTiles(list){const ms=TODAY.slice(0,7);let owed=0,late=0,got=0;
  list.forEach(v=>{const l=ivLeftC(v);owed+=l;if(ivDaysLate(v))late+=l;v.pays.forEach(p=>{if(p.day.slice(0,7)===ms)got+=ivC(p.amount)})});
  const tile=(l,v,bad)=>`<section class="kpi ${bad?"bad":""}"><span class="lab muted">${l}</span><div class="row"><span class="big num">${v}</span></div></section>`;
  return `<div class="tiles">${tile(t("ivOwed"),ivMoney(owed))}${tile(t("ivLate"),ivMoney(late),late>0)}${tile(t("ivGot"),ivMoney(got))}</div>`}
/* unpaid: oldest due date first; everything else: newest first */
function ivFiltered(list){const f=S.ivF,out=list.filter(v=>f==="all"||(f==="open"?ivLeftC(v)>0:ivState(v)===f));
  return f==="open"?out.sort((a,b)=>a.due.localeCompare(b.due)):out}
const ivTabs=()=>`<div class="tabs" role="group">${["open","paid","void","all"].map(v=>`<button data-act="iv-f" data-v="${v}" aria-pressed="${S.ivF===v}">${t("ivF_"+v)}</button>`).join("")}</div>`;

function vMoney(){
  if(!isMgr(me())){S.view=NAV[me().role][0];return ""}
  const debt=ivDebtors(),ids=[...new Set(invoices.map(v=>v.client))];if(S.ivClient&&!ids.includes(S.ivClient))S.ivClient="";
  const list=ivFiltered(invoices.filter(v=>!S.ivClient||v.client===S.ivClient));
  return `<div class="head"><div class="rhead"><h1>${t("ivT")}</h1><p class="muted">${t("ivHelp")}</p></div><button class="btn primary" data-act="iv-new">${t("ivNew")}</button></div>
   ${ivTiles(invoices)}
   <section class="card"><h2>${t("ivWho")}</h2>${debt.length?`<div class="rows">${debt.map(d=>`<button class="mrow ivrow ivdebt" data-act="iv-client" data-id="${d.client}">${CL(d.client)?clientLogo(CL(d.client)):""}
     <span class="ivmain"><b>${esc(ivClientName(d.client))}</b>${d.days?` <span class="chip overdue">${ivLateText(d.days)}</span>`:""}<br><span class="cap muted">${d.n===1?t("ivCount1"):fill(t("ivCount"),d.n)} · ${fill(t("ivDueOn"),esc(ivDate(d.due)))}</span></span>
     <span class="ivsum num"><b>${ivMoney(d.owed)}</b>${d.late?`<br><span class="cap late">${fill(t("ivLateAmt"),ivMoney(d.late))}</span>`:""}</span></button>`).join("")}</div>`:`<p class="muted">${t("ivAllPaid")}</p>`}</section>
   <div class="head" style="margin-top:8px"><h2>${t("ivList")}</h2>${ivTabs()}</div>
   <div class="filters"><label class="f">${t("client")}<select data-iv="ivClient"><option value="">${t("ivAnyClient")}</option>${ids.map(id=>`<option value="${id}" ${S.ivClient===id?"selected":""}>${esc(ivClientName(id))}</option>`).join("")}</select></label></div>
   ${ivRows(list,true)}`;
}
/* the Payments tab on a client */
function cMoney(c){
  if(!isMgr(me()))return cOverview(c,false);
  const mine=invoices.filter(v=>v.client===c.id);
  return `<div class="acts" style="justify-content:flex-start"><button class="btn primary small" data-act="iv-new" data-c="${c.id}">${t("ivNew")}</button></div>
   ${ivTiles(mine)}${ivTabs()}${ivRows(ivFiltered(mine),false)}`;
}

/* ---------- the window: a form (new / edit) or one invoice with its payments ---------- */
const ivField=(k,label,type,extra)=>`<label class="f">${label}<input type="${type}" id="iv-${k}" data-ivf="${k}" value="${esc(S.dlg[k]==null?"":String(S.dlg[k]))}" ${extra||""}></label>`;
function dInv(){
  const d=S.dlg,v=d.id?invoices.find(x=>x.id===d.id):null;
  if(d.id&&!v)return `<p>${t("ivNone")}</p><div class="acts"><button class="btn" data-act="close">${t("close")}</button></div>`;
  const err=`<p class="err" id="iv-err" role="alert" hidden></p>`;
  if(d.editing){
    const opts=clients.filter(c=>(c.status||"active")!=="ended"||c.id===d.client);
    return `<h2>${d.id?t("ivEdit"):t("ivNew")}</h2>${err}<form data-form="inv" class="stack" novalidate>
     <label class="f">${t("client")}<select id="iv-client" data-ivf="client"><option value="">${t("pickOne")}</option>${opts.map(c=>`<option value="${c.id}" ${d.client===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select></label>
     ${ivField("title",t("ivWhat"),"text",`maxlength="200" placeholder="${t("ivWhatPh")}"`)}
     <div class="two">${ivField("amount",t("ivAmount"),"number",'min="0" step="0.01" inputmode="decimal"')}${ivField("number",t("ivNumber"),"text",`maxlength="30" placeholder="${t("ivNumberPh")}"`)}</div>
     <div class="two">${ivField("day",t("ivDate"),"date")}${ivField("due",t("ivDue"),"date")}</div>
     <label class="f">${t("ivNote")}<textarea id="iv-note" data-ivf="note" rows="2" maxlength="1000">${esc(d.note||"")}</textarea></label>
     <div class="acts"><button type="button" class="btn" data-act="close">${t("cancel")}</button><button class="btn primary">${t("saveT")}</button></div></form>`;
  }
  const left=ivLeftC(v),armed=k=>S.arm===k;
  return `<h2>${esc(v.number)} · ${esc(ivClientName(v.client))}</h2><p class="meta">${ivChip(v)}<span>${esc(ivDate(v.day))}</span><span>${fill(t("ivDueOn"),esc(ivDate(v.due)))}</span></p>
   ${v.title?`<p>${esc(v.title)}</p>`:""}${v.note?`<p class="muted" style="white-space:pre-wrap">${esc(v.note)}</p>`:""}
   <div class="tiles"><section class="kpi"><span class="lab muted">${t("ivAmount")}</span><div class="row"><span class="big num">${ivMoney(ivC(v.amount))}</span></div></section>
    <section class="kpi ${ivDaysLate(v)?"bad":""}"><span class="lab muted">${t("ivLeft")}</span><div class="row"><span class="big num">${ivMoney(left)}</span></div></section></div>
   <div class="stack" style="gap:6px"><span class="lab">${t("ivPayments")}</span>${v.pays.length?v.pays.map(p=>`<div class="ivpay"><span class="num"><b>${ivMoney(ivC(p.amount))}</b></span><span class="cap">${esc(ivDate(p.day))} · ${t("iv_"+(p.method||"other"))}${p.by&&U(p.by)?" · "+esc(U(p.by).name):""}${p.note?" · "+esc(p.note):""}</span>
      <button type="button" class="btn small ${armed("ivp"+p.id)?"danger":""}" data-act="iv-unpay" data-p="${p.id}">${t(armed("ivp"+p.id)?"ivSure":"ivRemove")}</button></div>`).join(""):`<p class="muted">${t("ivNoPay")}</p>`}</div>
   ${err}${left?`<form data-form="invpay" class="card stack" novalidate><h3>${t("ivRecord")}</h3>
     <div class="two">${ivField("pAmount",t("ivPayAmt"),"number",'min="0" step="0.01" inputmode="decimal"')}${ivField("pDay",t("ivPayDay"),"date",`max="${TODAY}"`)}</div>
     <div class="two"><label class="f">${t("ivMethod")}<select id="iv-pMethod" data-ivf="pMethod">${["bank","cash","other"].map(k=>`<option value="${k}" ${d.pMethod===k?"selected":""}>${t("iv_"+k)}</option>`).join("")}</select></label>${ivField("pNote",t("ivPayNote"),"text",'maxlength="200"')}</div>
     <button class="btn primary" style="align-self:flex-start">${t("ivPaySave")}</button></form>`:""}
   <div class="acts">${me().role==="admin"?`<button class="btn ${armed("ivdel")?"danger":""}" data-act="iv-del">${t(armed("ivdel")?"ivDelSure":"ivDel")}</button>`:""}
    ${v.void?`<button class="btn" data-act="iv-unvoid">${t("ivUncancel")}</button>`:!v.pays.length?`<button class="btn ${armed("ivvoid")?"danger":""}" data-act="iv-void">${t(armed("ivvoid")?"ivCancelSure":"ivCancel")}</button>`:""}
    <span class="spacer"></span><button class="btn" data-act="iv-edit">${t("editT")}</button><button class="btn" data-act="close">${t("close")}</button></div>`;
}
const ivDue=d=>iso(addDays(new Date(d+"T00:00:00"),14));
/* a new invoice starts with the client's last amount and description */
function ivPrefill(d){const last=invoices.filter(v=>v.client===d.client&&!v.void).sort((a,b)=>b.day.localeCompare(a.day))[0];
  if(!d.amount)d.amount=last?last.amount:"";if(!d.title&&last)d.title=last.title}
const ivPayDraft=v=>({type:"inv",id:v.id,pAmount:ivLeftC(v)/100||"",pDay:TODAY,pMethod:"bank",pNote:""});

async function ivSend(body,ok,next){
  const btns=[...document.querySelectorAll(".dlg .btn")];btns.forEach(b=>b.disabled=true);
  try{const r=await pb.send("/api/pc/invoice",{method:"POST",body});S.arm=null;dlgDirty=false;await loadInvoices();
    const v=invoices.find(x=>x.id===r.id);S.dlg=next==="close"||!v?null:ivPayDraft(v);render();toast(ok)}
  catch(x){btns.forEach(b=>b.disabled=false);const m=(x&&x.response&&x.response.message)||t("offline"),er=document.getElementById("iv-err");
    if(er){er.textContent=m;er.hidden=false;er.scrollIntoView({block:"nearest"})}else toast(m)}
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["iv-new","iv-open","iv-edit","iv-f","iv-client","iv-unpay","iv-void","iv-unvoid","iv-del"].includes(a))return;e.preventDefault();e.stopImmediatePropagation();const id=b.dataset.id;
  if(a==="iv-f"){S.ivF=b.dataset.v;render();return}
  if(a==="iv-client"){S.ivClient=id;S.ivF="open";render();document.querySelector('[data-iv="ivClient"]')?.scrollIntoView({block:"center"});return}
  if(a==="iv-new"){S.arm=null;const d={type:"inv",id:null,editing:true,client:b.dataset.c||(S.view==="money"?S.ivClient:""),title:"",amount:"",number:"",day:TODAY,due:ivDue(TODAY),note:""};if(d.client)ivPrefill(d);S.dlg=d;render();return}
  if(a==="iv-open"){const v=invoices.find(x=>x.id===id);if(!v)return;S.arm=null;S.dlg=ivPayDraft(v);render();return}
  const v=invoices.find(x=>x.id===(S.dlg&&S.dlg.id));if(!v)return;
  if(a==="iv-edit"){S.arm=null;S.dlg={type:"inv",id:v.id,editing:true,client:v.client,title:v.title,amount:v.amount,number:v.number,day:v.day,due:v.due,note:v.note};render();return}
  if(a==="iv-unvoid"){ivSend({action:"unvoid",id:v.id},t("ivBack"));return}
  const arm=a==="iv-unpay"?"ivp"+b.dataset.p:a==="iv-void"?"ivvoid":"ivdel";
  if(S.arm!==arm){S.arm=arm;render();return}
  if(a==="iv-unpay")ivSend({action:"unpay",id:v.id,payment:b.dataset.p},t("ivRemoved"));
  else if(a==="iv-void")ivSend({action:"void",id:v.id},t("ivVoided"));
  else ivSend({action:"delete",id:v.id},t("ivDeleted"),"close")},true);
document.addEventListener("submit",e=>{const f=e.target.dataset&&e.target.dataset.form;if(f!=="inv"&&f!=="invpay")return;e.preventDefault();e.stopImmediatePropagation();const d=S.dlg;
  if(f==="inv")ivSend({action:"save",id:d.id||"",client:d.client,title:d.title,amount:+d.amount,number:d.number,day:d.day,due:d.due,note:d.note},t("ivSaved"));
  else ivSend({action:"pay",id:d.id,amount:+d.pAmount,day:d.pDay,method:d.pMethod,note:d.pNote},t("ivPaidOk"))},true);
function ivInput(e){const el=e.target,k=el.dataset&&el.dataset.ivf;if(!k||!S.dlg||S.dlg.type!=="inv")return;const d=S.dlg,old=d.day;d[k]=el.value;
  /* moving the invoice date keeps "14 days to pay", unless the due date was set by hand */
  if(k==="day"&&el.value&&(!d.due||(old&&d.due===ivDue(old)))){d.due=ivDue(el.value);const x=document.getElementById("iv-due");if(x)x.value=d.due}
  if(k==="client"&&!d.id&&e.type==="change"){ivPrefill(d);render();document.getElementById("iv-client")?.focus()}}
document.addEventListener("input",ivInput);
document.addEventListener("change",ivInput);
document.addEventListener("change",e=>{const el=e.target;if(!el.dataset||!el.dataset.iv)return;e.stopImmediatePropagation();S[el.dataset.iv]=el.value;render()},true);

/* the menu shows how many invoices are overdue */
{const _nb=navBadge;navBadge=function(v){return v==="money"?invoices.filter(x=>ivDaysLate(x)).length:_nb(v)}}
