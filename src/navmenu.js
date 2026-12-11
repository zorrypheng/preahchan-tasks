/* ---------- Menu in drop-down groups, phone bottom bar, and "My day" ----------
   NAV[role] still decides what each role may open; this file only arranges it.
   Always visible: Dashboard / My day, Shooting, Calendar, Tasks. The rest sits in groups that open and close. */
Object.assign(T.en,{n_myday:"My day",ng_ctl:"Task control",ng_util:"Utilities",ng_mgmt:"Management",ng_set:"Settings",ng_me:"Me",nMore:"More",
  mdHi:"Hello, {a}",mdDueToday:"Due today",mdOverdue:"Overdue",mdHours:"My hours this week",mdGear:"Equipment I have out",mdShootsToday:"Today's shoots",
  mdNoShoot:"No shoot today.",mdNext:"Next shoot: {a}",mdTasks:"My open tasks",mdAllTasks:"All my tasks →",mdNoTasks:"Nothing open. 🎉",mdWeek:"Coming up this week",
  mdAllShoots:"All shoots →",mdNoWeek:"No shoots in the next 7 days.",mdKpi:"Weekly KPI",mdOfH:"of {a} h"});
Object.assign(T.km,{n_myday:"ថ្ងៃនេះរបស់ខ្ញុំ",ng_ctl:"គ្រប់គ្រងភារកិច្ច",ng_util:"ជំនួយការងារ",ng_mgmt:"ការគ្រប់គ្រង",ng_set:"ការកំណត់",ng_me:"ខ្ញុំ",nMore:"ច្រើនទៀត",
  mdHi:"សួស្តី {a}",mdDueToday:"ត្រូវធ្វើថ្ងៃនេះ",mdOverdue:"ហួសកំណត់",mdHours:"ម៉ោងរបស់ខ្ញុំសប្តាហ៍នេះ",mdGear:"ឧបករណ៍ដែលខ្ញុំយកចេញ",mdShootsToday:"ការថតថ្ងៃនេះ",
  mdNoShoot:"ថ្ងៃនេះគ្មានការថតទេ។",mdNext:"ការថតបន្ទាប់៖ {a}",mdTasks:"ភារកិច្ចរបស់ខ្ញុំដែលនៅបើក",mdAllTasks:"ភារកិច្ចទាំងអស់ →",mdNoTasks:"គ្មានអ្វីនៅបើកទេ។ 🎉",mdWeek:"ការថតសប្តាហ៍នេះ",
  mdAllShoots:"ការថតទាំងអស់ →",mdNoWeek:"គ្មានការថតក្នុង 7 ថ្ងៃខាងមុខទេ។",mdKpi:"KPI ប្រចាំសប្តាហ៍",mdOfH:"ក្នុង {a} ម៉ោង"});
NI.myday='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
/* everyone except the admin lands on My day (the admin keeps the team dashboard) */
for(const r of Object.keys(NAV)){if(r!=="admin"&&!NAV[r].includes("myday"))NAV[r].unshift("myday")}

Object.assign(T.en,{nShrink:"Shrink menu",nExpand:"Show menu"});Object.assign(T.km,{nShrink:"បង្រួមម៉ឺនុយ",nExpand:"បង្ហាញម៉ឺនុយ"});
const PANEL_DLG=["task","shots"];
/* shrunk sidebar: the person's choice on this device, else automatic on laptop-size screens */
const navMini=()=>{let v=null;try{v=localStorage.getItem("pc_navmini")}catch(e){}return v===null?(innerWidth>=900&&innerWidth<1200):v==="1"};
addEventListener("resize",()=>{const m=navMini();if(m!==document.documentElement.classList.contains("navmini")){document.documentElement.classList.toggle("navmini",m)}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-act=navmini]");if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  try{localStorage.setItem("pc_navmini",navMini()?"0":"1")}catch(x){}render()},true);
const NAV_FIXED=["dash","myday","shooting","calendar","tasks"];
const NAV_GROUPS=[["ctl",["projects","clients"]],["util",["notes","docs","equipment"]],["mgmt",["team","reports","time","costs","auto","board"]],["me",["report"]],["set",["users","audit","backup","settings"]]];
let navOpen={};try{navOpen=JSON.parse(localStorage.getItem("pc_navgrp")||"{}")||{}}catch(e){}
const navCur=v=>S.view===v||S.view==="client"&&v==="clients"||S.view==="project"&&v==="projects";
function navBadge(v){
  if(v==="reports"&&typeof pendingFor==="function")return pendingFor()||0;
  if(v==="equipment")return tasks.filter(k=>k.gear&&typeof k.gear==="object"&&Object.values(k.gear).some(g=>g&&g.state==="out"&&g.out_by===S.me)).length;
  return 0}
function navBtn(v){const n=navBadge(v);return `<button data-act="nav" data-v="${v}" title="${esc(t("n_"+v))}" ${navCur(v)?'aria-current="page"':""}><svg class="ni" viewBox="0 0 24 24" aria-hidden="true">${NI[v]||""}</svg><span>${t("n_"+v)}</span>${n?`<span class="ncount num">${n}</span>`:""}</button>`}
function navGroups(role){const have=NAV[role]||[],used=new Set();
  const fixed=NAV_FIXED.filter(v=>have.includes(v));fixed.forEach(v=>used.add(v));
  const groups=NAV_GROUPS.map(([g,l])=>[g,l.filter(v=>have.includes(v))]);
  const gm=groups.find(x=>x[0]==="mgmt"),gme=groups.find(x=>x[0]==="me");
  /* Ranking alone in Management (staff): show it under Me instead */
  if(gm[1].length===1&&gm[1][0]==="board"){gme[1].push("board");gm[1]=[]}
  groups.forEach(([,l])=>l.forEach(v=>used.add(v)));
  have.forEach(v=>{if(!used.has(v))gme[1].push(v)});
  return {fixed,groups:groups.filter(([,l])=>l.length)}}
function navHTML(role){const {fixed,groups}=navGroups(role);
  return fixed.map(v=>navBtn(v).replace("<button ",'<button class="nfix" ')).join("")+groups.map(([g,l])=>{
    if(l.length===1)return navBtn(l[0]);
    const cur=l.some(navCur),open=cur||!!navOpen[g],n=l.reduce((a,v)=>a+navBadge(v),0);
    return `<div class="ngrp ${open?"open":""}"><button class="nghead" data-act="navgrp" data-g="${g}" aria-expanded="${open}"><span>${t("ng_"+g)}</span>${n&&!open?`<span class="ncount num">${n}</span>`:""}<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="ngitems">${l.map(navBtn).join("")}</div></div>`}).join("")}
function bottomBar(role){const {fixed}=navGroups(role);
  return `<nav class="bbar" aria-label="${t("menu")}">${fixed.slice(0,4).map(v=>`<button data-act="nav" data-v="${v}" ${navCur(v)?'aria-current="page"':""}><svg class="ni" viewBox="0 0 24 24" aria-hidden="true">${NI[v]||""}</svg><span>${t("n_"+v)}</span></button>`).join("")}
   <button data-act="menu" aria-expanded="${!!S.menu}" aria-controls="mainnav"><svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>${t("nMore")}</span></button></nav>`}
{const _render=render;render=function(){_render.apply(this,arguments);if(!S.me||S.doc)return;const m=me();if(!m)return;
  const nav=document.getElementById("mainnav");if(nav)nav.innerHTML=`<a class="sblogo" data-act="nav" data-v="${NAV[m.role][0]}"><img class="big" src="${LOGO}" alt=""><img class="mini" src="icons/icon-192.png" alt=""></a>`+navHTML(m.role)
    +`<button class="sbmini" data-act="navmini" title="${t(navMini()?"nExpand":"nShrink")}"><svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><path d="${navMini()?"m9 18 6-6-6-6":"m15 18-6-6 6-6"}"/></svg><span>${t("nShrink")}</span></button>`;
  document.documentElement.classList.toggle("navmini",navMini());
  /* task and shot list open as a side panel on wide screens */
  const sc=document.querySelector("#app .scrim");if(sc&&S.dlg&&PANEL_DLG.includes(S.dlg.type))sc.classList.add("side");
  const sh=document.querySelector("#app .shell");if(sh){sh.classList.add("hasbbar");sh.insertAdjacentHTML("beforeend",bottomBar(m.role))}}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-act=navgrp]");if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  const g=b.dataset.g,box=b.closest(".ngrp"),open=!box.classList.contains("open");box.classList.toggle("open",open);b.setAttribute("aria-expanded",open);
  const c=b.querySelector(".ncount");if(c)c.hidden=open;
  navOpen[g]=open;try{localStorage.setItem("pc_navgrp",JSON.stringify(navOpen))}catch(x){}},true);

/* ---------- My day ---------- */
function vMyDay(){const m=me(),uid=S.me;if(typeof spStats!=="undefined"&&!spStats&&typeof spLoad==="function")spLoad();
  const open=tasks.filter(k=>isOn(k,uid)&&k.status!=="done");
  const late=open.filter(k=>k.due&&k.due<TODAY),today=open.filter(k=>k.due===TODAY);
  const hours=Math.round(weekItems(uid).reduce((a,x)=>a+x.spent,0)*10)/10,cap=m.cap||44;
  const gearN=navBadge("equipment");
  const shoots=typeof spShoots==="function"?spShoots().filter(x=>x.people.includes(uid)&&x.ahead):[];
  const tShoots=shoots.filter(x=>x.day===TODAY).sort((a,b)=>a.at.localeCompare(b.at));
  const wkEnd=iso(addDays(new Date(TODAY+"T00:00:00"),7)),week=shoots.filter(x=>x.day>TODAY&&x.day<=wkEnd).sort((a,b)=>a.at.localeCompare(b.at));
  const tile=(l,big,rest,cls,v)=>`<button class="kpi mdtile ${cls||""}" ${v?`data-act="nav" data-v="${v}"`:"disabled"}><span class="lab muted">${l}</span><div class="row"><span class="big num">${big}</span><span>${rest||""}</span></div></button>`;
  const list=open.slice().sort((a,b)=>(a.due||"9").localeCompare(b.due||"9")).slice(0,8);
  const dayStr=new Date(TODAY+"T00:00").toLocaleDateString(S.lang==="km"?"km-KH":"en-GB",{weekday:"long",day:"numeric",month:"long"});
  return `<div class="head"><h1>${fill(t("mdHi"),esc(m.name.split(" ")[0]))}</h1><span class="muted lab">${esc(dayStr)}</span></div>
   <div class="tiles mdtiles">${tile(t("mdDueToday"),today.length,"","","tasks")}${tile(t("mdOverdue"),late.length,"",late.length?"bad":"","tasks")}
    ${tile(t("mdHours"),hours,fill(t("mdOfH"),cap))}${tile(t("mdGear"),gearN,"",gearN?"bad":"","equipment")}</div>
   <div class="mdgrid"><section class="mdcol"><div class="mdh"><h2>${t("mdShootsToday")}</h2><button class="btn small" data-act="nav" data-v="shooting">${t("mdAllShoots")}</button></div>
     ${tShoots.length?`<div class="spgrid">${tShoots.map(spCard).join("")}</div>`:`<p class="muted">${t("mdNoShoot")}${week[0]?" "+fill(t("mdNext"),esc(spDay(week[0].day)+" "+week[0].time+" · "+week[0].k.title)):""}</p>`}
     <h2 class="mdh2">${t("mdWeek")}</h2>
     ${week.length?`<div class="mdweek">${week.map(x=>{const c=spCount(x.k.id);return `<button class="mdline" data-act="open" data-id="${x.k.id}"><span class="num"><b>${esc(spDay(x.day))}</b> ${esc(x.time)}</span><span>${esc(x.k.title)}</span><span class="cap muted">${c.n?fill(t("spShots"),c.done,c.n):t("spNoShots")}</span></button>`}).join("")}</div>`:`<p class="muted">${t("mdNoWeek")}</p>`}</section>
    <section class="mdcol"><div class="mdh"><h2>${t("mdTasks")} <span class="muted num">${open.length}</span></h2><button class="btn small" data-act="nav" data-v="tasks">${t("mdAllTasks")}</button></div>
     ${list.length?`<div class="list">${list.map(k=>taskCard(k,false)).join("")}</div>`:`<p class="muted">${t("mdNoTasks")}</p>`}</section></div>`}
