/* ---------- Search everything (Ctrl+K or /), the "+ New" menu, and grouped notifications ---------- */
Object.assign(T.en,{srch:"Search…",srchH:"Search tasks, clients, projects, notes, equipment",srchNone:"Nothing found.",srchHint:"Type at least 2 letters.",
  srTasks:"Tasks",srClients:"Clients",srProjects:"Projects",srNotes:"Notes",srEq:"Equipment",newMenu:"New",newTask:"New task",newNote2:"New note",newGear:"Check out equipment",
  nfAll:"All",nfUnread:"Unread",nfWork:"Work",nfOk:"Approvals",nfShoot:"Shoots & equipment",nfToday:"Today",nfYest:"Yesterday",nfEarlier:"Earlier",nfNone:"Nothing here."});
Object.assign(T.km,{srch:"ស្វែងរក…",srchH:"ស្វែងរកភារកិច្ច អតិថិជន គម្រោង កំណត់ចំណាំ ឧបករណ៍",srchNone:"រកមិនឃើញទេ។",srchHint:"វាយយ៉ាងហោចណាស់ 2 អក្សរ។",
  srTasks:"ភារកិច្ច",srClients:"អតិថិជន",srProjects:"គម្រោង",srNotes:"កំណត់ចំណាំ",srEq:"ឧបករណ៍",newMenu:"ថ្មី",newTask:"ភារកិច្ចថ្មី",newNote2:"កំណត់ចំណាំថ្មី",newGear:"យកឧបករណ៍ចេញ",
  nfAll:"ទាំងអស់",nfUnread:"មិនទាន់អាន",nfWork:"ការងារ",nfOk:"ការអនុម័ត",nfShoot:"ការថត និងឧបករណ៍",nfToday:"ថ្ងៃនេះ",nfYest:"ម្សិលមិញ",nfEarlier:"មុននេះ",nfNone:"គ្មានអ្វីនៅទីនេះទេ។"});

/* ---- top bar: search box and + New ---- */
const isMac=/Mac|iPhone|iPad/.test(navigator.platform||"");
function topTools(){return `<button class="sbtn" data-act="search" aria-label="${t("srch")}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg><span>${t("srch")}</span><kbd>${isMac?"⌘":"Ctrl"} K</kbd></button>
  <details class="more newmenu"><summary class="btn small primary"><span aria-hidden="true">+</span> <span class="lbl">${t("newMenu")}</span></summary><div class="moremenu down">
   <button class="btn small" data-act="new">📝 ${t("newTask")}</button><button class="btn small" data-act="nnew">🗒 ${t("newNote2")}</button>${NAV[me().role].includes("equipment")?`<button class="btn small" data-act="nav" data-v="equipment">🎒 ${t("newGear")}</button>`:""}</div></details>`}
{const _r=render;render=function(){_r.apply(this,arguments);if(!S.me||S.doc)return;const top=document.querySelector("#app header.top");if(!top||top.querySelector(".sbtn"))return;
  const sp=top.querySelector(".sp");if(sp)sp.insertAdjacentHTML("afterend",topTools())}}

/* ---- search ---- */
const norm=s=>String(s||"").toLowerCase();
function srResults(q){q=norm(q).trim();if(q.length<2)return null;const has=(...xs)=>xs.some(x=>norm(x).includes(q));const out=[];
  const tk=tasks.filter(k=>has(k.title,C(k.client),k.desc)).sort((a,b)=>(a.status==="done")-(b.status==="done")||(b.due||"").localeCompare(a.due||"")).slice(0,8);
  if(tk.length)out.push([t("srTasks"),tk.map(k=>({k:"task",id:k.id,a:k.title,b:[C(k.client),k.status==="done"?t("done"):ST(k.stage)?nm(ST(k.stage)):"",k.due?fmt(k.due):""].filter(Boolean).join(" · ")}))]);
  const cl=clients.filter(c=>has(c.name)).slice(0,5);if(cl.length)out.push([t("srClients"),cl.map(c=>({k:"client",id:c.id,a:c.name,b:""}))]);
  const pj=(typeof projects!=="undefined"?projects:[]).filter(p=>has(p.name,p.goal,C(p.client))).slice(0,5);if(pj.length)out.push([t("srProjects"),pj.map(p=>({k:"project",id:p.id,a:p.name,b:C(p.client)}))]);
  const nt=notes.filter(n=>has(n.title,n.text,(n.items||[]).map(i=>i.text||"").join(" "))).slice(0,5);if(nt.length)out.push([t("srNotes"),nt.map(n=>({k:"note",id:n.id,a:n.title||norm(n.text).slice(0,60)||t("notes"),b:""}))]);
  const eq=(typeof equipment!=="undefined"?equipment:[]).filter(e=>has(e.name,e.code,e.note)).slice(0,5);if(eq.length)out.push([t("srEq"),eq.map(e=>({k:"eq",id:e.id,a:e.name,b:e.code||""}))]);
  return out}
function srList(){const r=srResults(S.dlg.q);if(!r)return `<p class="muted cap">${t("srchHint")}</p>`;if(!r.length)return `<p class="muted">${t("srchNone")}</p>`;let i=0;
  return r.map(([h,l])=>`<h3 class="srh">${esc(h)}</h3>${l.map(x=>`<button class="sritem ${i++===(S.dlg.sel||0)?"sel":""}" data-act="sr-go" data-k="${x.k}" data-id="${x.id}"><b>${esc(x.a)}</b>${x.b?`<span class="cap muted">${esc(x.b)}</span>`:""}</button>`).join("")}`).join("")}
function dSearch(){if(typeof loadGear==="function"&&typeof equipment!=="undefined"&&!equipment.length)loadGear();
  return `<div class="srbox"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg><input type="text" id="sr-q" value="${esc(S.dlg.q||"")}" placeholder="${t("srchH")}" autocomplete="off" aria-label="${t("srch")}"></div>
   <div class="srlist" id="sr-list">${srList()}</div>`}
function srOpen(){S.dlg={type:"search",q:"",sel:0};render();setTimeout(()=>document.getElementById("sr-q")?.focus(),30)}
function srGo(k,id){S.dlg=null;S.menu=false;
  if(k==="task"){S.dlg={type:"task",id};render();return}
  if(k==="client"){S.view="client";S.cid=id;S.ctab="overview";S.cStage="";S.cProj="";S.cWho="";S.wpage="";render();scrollTo(0,0);return}
  if(k==="project"){S.view="project";S.pid=id;render();scrollTo(0,0);return}
  if(k==="note"){S.view="notes";render();openNote(id);return}
  if(k==="eq"){S.view="equipment";S.dlg={type:"eqitem",id};render()}}
const srRefresh=()=>{const l=document.getElementById("sr-list");if(l)l.innerHTML=srList()};
/* window capture: handled here and kept away from the "unsaved typing" guard, the search box is not a form */
window.addEventListener("input",e=>{if(e.target.id!=="sr-q")return;e.stopPropagation();if(!S.dlg||S.dlg.type!=="search")return;S.dlg.q=e.target.value;S.dlg.sel=0;srRefresh()},true);
window.addEventListener("change",e=>{if(e.target.id==="sr-q")e.stopPropagation()},true);
document.addEventListener("keydown",e=>{
  if(S.dlg&&S.dlg.type==="search"&&e.target.id==="sr-q"){const items=[...document.querySelectorAll("#sr-list .sritem")];
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(!items.length)return;S.dlg.sel=((S.dlg.sel||0)+(e.key==="ArrowDown"?1:-1)+items.length)%items.length;srRefresh();document.querySelector("#sr-list .sritem.sel")?.scrollIntoView({block:"nearest"});return}
    if(e.key==="Enter"){e.preventDefault();const it=items[S.dlg.sel||0];if(it)srGo(it.dataset.k,it.dataset.id);return}return}
  if(!S.me||S.doc)return;
  const typing=/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||e.target.isContentEditable;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();srOpen();return}
  if(typing||S.dlg||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==="/"){e.preventDefault();srOpen();return}
  if(e.key==="n"||e.key==="N"){e.preventDefault();document.querySelector('[data-act="new"]')?.click()}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(a==="search"){e.preventDefault();e.stopImmediatePropagation();srOpen();return}
  if(a==="sr-go"){e.preventDefault();e.stopImmediatePropagation();srGo(b.dataset.k,b.dataset.id);return}
  if(b.closest(".newmenu .moremenu")){const d=b.closest("details");if(d)d.open=false}},true);

/* ---- notifications: tabs and day groups ---- */
const NF_GROUPS={work:["assigned","handoff","turn","comment","status","cdone","reopen","overdue","dueTom","post","docedit","file","note","meet","teamlog","auto"],
  ok:["delreq","delok","delno","rep","repback","repdue","repok","repwk","sbask","sbok","cpask","cpok","kpi","backupdue"],shoot:["shoot","gearback","gearlate","gearmiss"]};
function dNotifs(){const all=notifs.filter(n=>n.to===S.me).sort((a,b)=>b.at.localeCompare(a.at)),f=S.dlg.nf||"all";
  const unread=all.filter(n=>!n.read).length;
  const inG=(n,g)=>g==="work"?!NF_GROUPS.ok.includes(n.kind)&&!NF_GROUPS.shoot.includes(n.kind):NF_GROUPS[g].includes(n.kind);
  const list=f==="all"?all:f==="unread"?all.filter(n=>!n.read):all.filter(n=>inG(n,f));
  const cnt=g=>all.filter(n=>!n.read&&inG(n,g)).length;
  const tb=(v,l,c)=>`<button data-act="nf-tab" data-v="${v}" aria-pressed="${f===v}">${l}${c?` <span class="ncount num">${c}</span>`:""}</button>`;
  const yest=iso(addDays(new Date(TODAY+"T00:00:00"),-1));const day=n=>n.at.slice(0,10)===TODAY?"t":n.at.slice(0,10)===yest?"y":"e";
  const item=n=>`<div class="nitem ${n.read?"":"unread"}"><span class="ndot" aria-hidden="true"></span><div class="ntext">
     ${n.kind==="kpi"?`<span class="nmsg">${nText(n)}</span>`:`<button class="nlink" data-act="nopen" data-id="${n.id}">${nText(n)}</button>`}
     <span class="cap muted">${fmtAt(n.at)}</span>
     ${n.kind==="kpi"?(kpiConf[S.me]?`<span class="okline">${t("confirmedOn")} ${fmtAt(kpiConf[S.me])}</span>`:`<button class="btn primary small" data-act="kpi-confirm" style="align-self:flex-start">${t("confirmKpi")}</button>`):""}</div></div>`;
  const body=[["t","nfToday"],["y","nfYest"],["e","nfEarlier"]].map(([d,l])=>{const x=list.filter(n=>day(n)===d);return x.length?`<h3 class="srh">${t(l)}</h3>${x.map(item).join("")}`:""}).join("");
  return `<div class="bar2"><h2>${t("notifs")}</h2>${unread?`<button class="btn small" data-act="markall">${t("markAll")}</button>`:""}</div>
   <div class="tabs nftabs" role="group">${tb("all",t("nfAll"))}${tb("unread",t("nfUnread"),unread)}${tb("work",t("nfWork"),cnt("work"))}${tb("ok",t("nfOk"),cnt("ok"))}${tb("shoot",t("nfShoot"),cnt("shoot"))}</div>
   <div class="nlist">${body||`<p class="empty">${all.length?t("nfNone"):t("noNotifs")}</p>`}</div>
   <div class="acts"><button class="btn" data-act="close">${t("close")}</button></div>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-act=nf-tab]");if(!b)return;e.preventDefault();e.stopImmediatePropagation();S.dlg.nf=b.dataset.v;render()},true);
