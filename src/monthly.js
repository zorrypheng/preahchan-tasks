/* ---------- Monthly client report: one short report per client per month, to send to the client ----------
   A tab on the client profile for admins and managers: work completed in the month, package progress, and, as of
   that day, work waiting for the client, on hold and coming up. Preview, then send a client link (/r.html#TOKEN,
   no login) or download a PDF; nothing is sent by the app. The link keeps a copy of the report as it was when made
   or last updated (collection monthly_links, server-written: pb_hooks/lib/mr.js).
   No staff names, hours, costs or internal notes. Six months are offered. */
Object.assign(T.en,{tMonthly:"Monthly report",mrHelp:"A report to send to the client. It has no staff names, hours, costs or internal notes. Check the preview, then make a client link (or download the PDF) and send it yourself.",
  mrMonth:"Month",mrLang:"Report language",mrNote:"Message to the client (optional)",mrNotePh:"e.g. Thank you for a great month. Next month we focus on…",mrNotOver:"This month isn't finished yet, so the numbers can still change.",
  mrTitle:"Monthly report",mrDone:"Completed",mrWait:"Waiting for you",mrHold:"On hold",mrComing:"Coming up",mrPkg:"Your monthly package",mrDoneH:"Completed work",mrWaitH:"Waiting for your approval",
  mrTask:"Delivery",mrShoot:"Shoot",mrPost:"Post",mrNow:"In progress",mrNothing:"Nothing to show for this month.",mrAsOf:"Waiting, on hold and coming up show how things stand on {a}.",mrDate:"Date",mrWhat:"Work",mrType:"Type",mrReason:"Reason",mrSince:"Since",mrForClient:"Prepared for {a}",mrPdf:"Download PDF",mrView:"View post ↗",mrViewOn:"View on {a} ↗",mrProjH:"Project progress",mrProjN:"{a} of {b} done",
  mrMake:"🔗 Make client link",mrLinkT:"Client link",mrLinkHelp:"The client opens it without logging in. It shows the report as it was when you last made or updated it: press Update link to send newer numbers, a new message or another language to the same link.",
  mrUpd:"Update link",mrShared:"Shared copy from {a}",mrMade:"Link ready. Copy it and send it to the client.",mrUpdated:"Link updated",mrStopQ:"Stop this link? The client won't be able to open it any more."});
Object.assign(T.km,{tMonthly:"របាយការណ៍ប្រចាំខែ",mrHelp:"របាយការណ៍សម្រាប់ផ្ញើទៅអតិថិជន។ គ្មានឈ្មោះបុគ្គលិក ម៉ោងធ្វើការ ថ្លៃចំណាយ ឬកំណត់ចំណាំផ្ទៃក្នុងទេ។ សូមពិនិត្យមើលជាមុន រួចទាញយក PDF ហើយផ្ញើដោយខ្លួនឯង។",
  mrMonth:"ខែ",mrLang:"ភាសារបាយការណ៍",mrNote:"សារទៅអតិថិជន (ស្រេចចិត្ត)",mrNotePh:"ឧ. សូមអរគុណសម្រាប់ខែដ៏ល្អ។ ខែក្រោយយើងផ្តោតលើ…",mrNotOver:"ខែនេះមិនទាន់ចប់ទេ ដូច្នេះតួលេខអាចផ្លាស់ប្តូរ។",
  mrTitle:"របាយការណ៍ប្រចាំខែ",mrDone:"បានបញ្ចប់",mrWait:"រង់ចាំអ្នក",mrHold:"ផ្អាក",mrComing:"ការងារខាងមុខ",mrPkg:"កញ្ចប់ប្រចាំខែរបស់អ្នក",mrDoneH:"ការងារបានបញ្ចប់",mrWaitH:"រង់ចាំការអនុម័តរបស់អ្នក",
  mrTask:"ប្រគល់ការងារ",mrShoot:"ការថត",mrPost:"ប៉ុស្តិ៍",mrNow:"កំពុងធ្វើ",mrNothing:"មិនមានអ្វីត្រូវបង្ហាញសម្រាប់ខែនេះទេ។",mrAsOf:"ការងាររង់ចាំ ផ្អាក និងខាងមុខ គឺគិតត្រឹម {a}។",mrDate:"កាលបរិច្ឆេទ",mrWhat:"ការងារ",mrType:"ប្រភេទ",mrReason:"ហេតុផល",mrSince:"ចាប់ពី",mrForClient:"រៀបចំសម្រាប់ {a}",mrPdf:"ទាញយក PDF",mrView:"មើលប៉ុស្តិ៍ ↗",mrViewOn:"មើលលើ {a} ↗",mrProjH:"វឌ្ឍនភាពគម្រោង",mrProjN:"បានធ្វើ {a} នៃ {b}",
  mrMake:"🔗 បង្កើតតំណសម្រាប់អតិថិជន",mrLinkT:"តំណសម្រាប់អតិថិជន",mrLinkHelp:"អតិថិជនបើកមើលដោយមិនចាំបាច់ចូលគណនី។ តំណបង្ហាញរបាយការណ៍ដូចពេលអ្នកបង្កើត ឬធ្វើបច្ចុប្បន្នភាពចុងក្រោយ៖ ចុច «ធ្វើបច្ចុប្បន្នភាពតំណ» ដើម្បីផ្ញើតួលេខថ្មី សារថ្មី ឬភាសាផ្សេង ទៅតំណដដែល។",
  mrUpd:"ធ្វើបច្ចុប្បន្នភាពតំណ",mrShared:"ច្បាប់ចែករំលែកកាលពី {a}",mrMade:"តំណរួចរាល់។ សូមចម្លង ហើយផ្ញើទៅអតិថិជន។",mrUpdated:"បានធ្វើបច្ចុប្បន្នភាពតំណ",mrStopQ:"បញ្ឈប់តំណនេះ? អតិថិជននឹងមិនអាចបើកវាបានទៀតទេ។"});

Object.assign(S,{mr:{month:"",langs:{},notes:{}}});
const mrMonths=()=>{const d=new Date(TODAY+"T00:00:00");return [0,1,2,3,4,5].map(i=>iso(new Date(d.getFullYear(),d.getMonth()-i,1)).slice(0,7))};
const mrMonth=()=>mrMonths().includes(S.mr.month)?S.mr.month:mrMonths()[1];
/* the client links, one per client and month */
const mlinks=[];let mrAt=0;
const mrLink=(c,m)=>mlinks.find(l=>l.client===c.id&&l.month===m);
const mrURL=l=>location.origin+"/r.html#"+l.token;
async function mrLoad(){
  mrAt=Date.now();if(!isMgr(me()))return false;
  try{const r=await pb.collection("monthly_links").getList(1,500,{sort:"-updated"}),was=JSON.stringify(mlinks);mlinks.length=0;
    r.items.forEach(x=>mlinks.push({id:x.id,client:x.client,month:x.month,token:x.token,lang:x.lang||"en",note:x.note||"",shared:x.shared_at||"",views:x.views||0}));
    return was!==JSON.stringify(mlinks)}catch(e){return false}
}
{const _la=loadAll;loadAll=async function(){const r=await _la.apply(this,arguments);await mrLoad();return r}}
/* language and message: what was just chosen, else what the link was made with */
const mrLang=(c,m)=>S.mr.langs[c.id+"|"+m]||(mrLink(c,m)||{}).lang||S.lang;
const mrNote=(c,m)=>{const v=S.mr.notes[c.id+"|"+m];return v!=null?v:(mrLink(c,m)||{}).note||""};
const mrMonthName=m=>new Date(m+"-01T00:00:00").toLocaleDateString(S.lang==="km"?"km-KH":"en-GB",{month:"long",year:"numeric"});
/* the report has its own language, whatever the app is set to */
function mrIn(lang,fn){const was=S.lang;S.lang=lang;try{return fn()}finally{S.lang=was}}

function mrData(c,m){
  const inM=d=>String(d||"").slice(0,7)===m,ks=tasks.filter(k=>k.client===c.id),open=ks.filter(k=>k.status!=="done");
  const done=ks.filter(k=>k.status==="done"&&inM(k.doneAt)).sort((a,b)=>a.doneAt.localeCompare(b.doneAt));
  const pkg=(c.package||[]).filter(p=>p&&p.label).map(p=>({label:p.label,qty:+p.qty||0,n:done.filter(k=>!p.type||k.type===p.type).length}));
  const hold=open.filter(k=>k.hold).sort((a,b)=>a.holdAt.localeCompare(b.holdAt));
  const waiting=open.filter(k=>!k.hold&&(ST(k.stage)||{}).review).sort((a,b)=>a.due.localeCompare(b.due));
  /* coming up: to the end of the month after the report's month */
  const y=+m.slice(0,4),mo=+m.slice(5,7),end=iso(new Date(y,mo+1,0)),ahead=d=>d>=TODAY&&d<=end;
  const coming=open.filter(k=>!k.hold&&!waiting.includes(k)&&k.due<=end).map(k=>({day:k.due<TODAY?"":k.due,title:k.title,kind:"mrTask",ks:[k]}));
  const stages=new Set(schedStagesOf(sortedSt()).map(s=>s.id)),shoots=new Map();
  ks.forEach(k=>{if(k.hold)return;
    Object.entries(schedOfTask(k)).forEach(([sid,x])=>{if(k.status==="done"||!stages.has(sid)||!x||!x.at||!ahead(x.at.slice(0,10)))return;
      /* one shoot = one date, time and place, even when several tasks are filmed there */
      const key=x.at+"|"+String(x.place||"").trim().toLowerCase(),e=shoots.get(key)||{day:x.at.slice(0,10),titles:[],ks:[],place:x.place||"",kind:"mrShoot"};if(!e.ks.includes(k)){e.ks.push(k);e.titles.push(k.title)}shoots.set(key,e)});
    if(k.postAt&&ahead(k.postAt.slice(0,10)))coming.push({day:k.postAt.slice(0,10),title:k.title,kind:"mrPost",ks:[k]})});
  shoots.forEach(e=>coming.push({day:e.day,title:e.titles.join(", ")+(e.place?" · "+e.place:""),kind:"mrShoot",ks:e.ks}));
  coming.sort((a,b)=>a.day.localeCompare(b.day));
  /* project progress: running projects, and any project with work finished in this month */
  const proj=projects.filter(p=>p.client===c.id).map(p=>{const l=ks.filter(k=>k.project===p.id);
    return {name:p.name,n:l.filter(k=>k.status==="done").length,of:l.length,show:l.length&&(p.status==="active"||done.some(k=>k.project===p.id))}}).filter(p=>p.show).sort((a,b)=>a.name.localeCompare(b.name));
  return {done,pkg,hold,waiting,coming,proj};
}
/* under a work name: its project (when all the tasks of the row share it) and the published post */
function mrInfo(ks,shoot){const ids=[...new Set(ks.map(k=>k.project||""))],p=ids.length===1&&projects.find(x=>x.id===ids[0]);
  return [p?p.name:"",shoot?[]:mrLinks(ks[0])]}
/* [words, address] for each published post of a task; none when it was marked "Not posting" */
function mrLinks(k){if(k.noPost)return [];
  const per=(k.platforms||[]).map(p=>[fill(t("mrViewOn"),t("pf_"+p)),pfLink(p,(k.postLinks||{})[p])]).filter(x=>x[1]);
  if(per.length)return per;const one=cleanLink(k.postLink);return one?[[t("mrView"),one]]:[]}

/* the report as plain text in the current language: the preview, the PDF and the client link all come from this.
   It goes to the client, so nothing internal may be added here. */
function mrDoc(c,m){
  const d=mrData(c,m),tname=id=>{const x=ttypes.find(y=>y.id===id);return x?nm(x):""};
  const sec=(title,head,list,row,info)=>({title:t(title),head:head.map(x=>t(x)),rows:list.map(row),info:list.map(info||(k=>mrInfo([k])))});
  return {title:t("mrTitle"),month:mrMonthName(m),client:c.name,prepared:fill(t("mrForClient"),c.name),note:mrNote(c,m).trim(),
   tiles:[[t("mrDone"),String(d.done.length)],[t("mrWait"),String(d.waiting.length)],[t("mrHold"),String(d.hold.length)],[t("mrComing"),String(d.coming.length)]],
   empty:!d.done.length&&!d.waiting.length&&!d.hold.length&&!d.coming.length?t("mrNothing"):"",
   pkgTitle:t("mrPkg"),pkg:d.pkg.map(p=>[p.label,p.qty?fill(t("pkgDone"),p.n,p.qty):String(p.n)]),
   projTitle:t("mrProjH"),proj:d.proj.map(p=>[p.name,fill(t("mrProjN"),p.n,p.of)]),view:t("mrView"),
   sections:[sec("mrWaitH",["mrDate","mrWhat","mrType"],d.waiting,k=>[k.due<TODAY?"–":fmt(k.due),k.title,tname(k.type)||"–"]),
    sec("mrDoneH",["mrDate","mrWhat","mrType"],d.done,k=>[fmt(k.doneAt),k.title,tname(k.type)||"–"]),
    sec("mrHold",["mrSince","mrWhat","mrReason"],d.hold,k=>[k.holdAt?fmt(k.holdAt):"–",k.title,k.hold]),
    sec("mrComing",["mrDate","mrWhat","mrType"],d.coming,x=>[x.day?fmt(x.day):t("mrNow"),x.title,t(x.kind)],x=>mrInfo(x.ks,x.kind==="mrShoot"))].filter(x=>x.rows.length),
   asOf:fill(t("mrAsOf"),fmt(TODAY))};
}

/* the sheet itself: used for the preview and, at A4 width, for the PDF. data-brk marks where a page may end. */
function mrSheet(c,m,width){
  const r=mrDoc(c,m);
  const td="padding:3px 8px;border-bottom:1px solid #e3ddcf;vertical-align:top;text-align:left",th=td+";background:#f7f4ec;font-weight:600";
  const h2=x=>`<h3 style="font-size:14px;margin:18px 0 6px;color:#14213d">${esc(x)}</h3>`;
  const info=([p,links])=>`${p?`<div style="color:#55607a;font-size:10px">${esc(p)}</div>`:""}${links.map(([l,u])=>`<div><a href="${esc(u)}" target="_blank" rel="noopener noreferrer" style="color:#1d4ed8">${esc(l)}</a></div>`).join("")}`;
  const pairs=(title,l)=>l.length?`<div data-brk>${h2(title)}${l.map(([k,v])=>`<div style="display:flex;justify-content:space-between;gap:10px;font-size:12px;padding:4px 0;border-bottom:1px solid #e3ddcf"><span>${esc(k)}</span><b style="white-space:nowrap">${esc(v)}</b></div>`).join("")}</div>`:"";
  const table=x=>`<div data-brk>${h2(x.title)}</div><table style="width:100%;border-collapse:collapse;font-size:11px;line-height:1.4"><thead><tr data-brk>${x.head.map(v=>`<th style="${th}">${esc(v)}</th>`).join("")}</tr></thead><tbody>${x.rows.map((row,n)=>`<tr data-brk>${row.map((v,i)=>`<td style="${td}${i?"":";white-space:nowrap"}">${esc(v)}${i===1?info(x.info[n]):""}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const tile=([l,v])=>`<div style="flex:1 1 110px;background:#f7f4ec;border-radius:8px;padding:10px 12px"><div style="font-size:11px;color:#55607a">${esc(l)}</div><div style="font-size:22px;font-weight:700;line-height:1.3">${esc(v)}</div></div>`;
  return `<div class="mrsheet" style="width:${width};max-width:100%;padding:${width==="100%"?"20px":"40px"};box-sizing:border-box;background:#fff;color:#14213d;font-family:'Kantumruy Pro',system-ui,sans-serif">
   <div data-brk style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;border-bottom:3px solid #f2b632;padding-bottom:12px"><img src="${LOGO}" alt="Preahchan Digital" style="height:34px"><div style="text-align:right"><div style="font-size:20px;font-weight:700">${esc(r.title)}</div><div style="font-size:13px">${esc(r.month)}</div></div></div>
   <div data-brk style="font-size:15px;font-weight:600;margin:12px 0">${esc(r.prepared)}</div>
   <div data-brk style="display:flex;gap:8px;flex-wrap:wrap">${r.tiles.map(tile).join("")}</div>
   <div data-brk class="mr-note" style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:12.5px;line-height:1.55;margin-top:14px;border-left:3px solid #f2b632;padding-left:10px${r.note?"":";display:none"}">${esc(r.note)}</div>
   ${r.empty?`<p data-brk style="font-size:12.5px;margin-top:16px">${esc(r.empty)}</p>`:""}
   ${pairs(r.pkgTitle,r.pkg)}
   ${pairs(r.projTitle,r.proj)}
   ${r.sections.map(table).join("")}
   <div data-brk style="font-size:10.5px;color:#55607a;margin-top:14px">${esc(r.asOf)}</div>
  </div>`;
}

function mrLinkBox(c,m){const l=mrLink(c,m);if(!l)return "";const url=mrURL(l);
  return `<div class="apbox"><div class="apopen"><span><b>🔗 ${t("mrLinkT")}</b><br><span class="cap muted">${fill(t("mrShared"),esc(fmtAt(l.shared)))} · ${l.views?fill(t("apViews"),l.views):t("apNotOpen")}</span></span>
    <span class="row-acts"><button type="button" class="btn small primary" data-act="mr-copy" data-id="${l.id}">${t("apCopy")}</button><a class="btn small" href="${esc(location.origin+"/r.html?preview=1#"+l.token)}" target="_blank" rel="noopener">${t("apOpen")}</a>
    <a class="btn small" href="https://t.me/share/url?url=${encodeURIComponent(url)}" target="_blank" rel="noopener">${t("apTg")}</a>
    <button type="button" class="btn small" data-act="mr-link">${t("mrUpd")}</button><button type="button" class="btn small" data-act="mr-stop" data-id="${l.id}">${t("apStop")}</button></span></div>
    <input type="text" readonly value="${esc(url)}" aria-label="${t("mrLinkT")}" style="width:100%;margin-top:8px"></div>`}

function cMonthly(c){
  if(!isMgr(me()))return cOverview(c,false);
  /* view counts change without the app knowing, so look again now and then */
  if(Date.now()-mrAt>20000)mrLoad().then(changed=>{if(changed)render()});
  const m=mrMonth(),lang=mrLang(c,m),note=mrNote(c,m),has=!!mrLink(c,m);
  const names=mrIn(S.lang,()=>mrMonths().map(x=>[x,mrMonthName(x)]));
  return `<p class="muted">${t("mrHelp")}</p>
   <div class="filters"><label class="f">${t("mrMonth")}<select data-mr="month">${names.map(([v,l])=>`<option value="${v}" ${v===m?"selected":""}>${esc(l)}</option>`).join("")}</select></label>
    <label class="f">${t("mrLang")}<select data-mr="lang"><option value="en" ${lang==="en"?"selected":""}>English</option><option value="km" ${lang==="km"?"selected":""}>ខ្មែរ</option></select></label></div>
   <label class="f">${t("mrNote")}<textarea id="mr-note" data-mr-note="${c.id}|${m}" rows="2" maxlength="1000" placeholder="${t("mrNotePh")}">${esc(note)}</textarea></label>
   ${m===TODAY.slice(0,7)?`<p class="cap muted">${t("mrNotOver")}</p>`:""}
   <div style="display:flex;gap:8px;flex-wrap:wrap">${has?"":`<button type="button" class="btn primary" data-act="mr-link">${t("mrMake")}</button>`}<button type="button" class="btn" data-act="mr-pdf">${t("mrPdf")}</button></div>
   ${mrLinkBox(c,m)}
   <p class="cap muted">${t("mrLinkHelp")}</p>
   <div style="border:1px solid #e3ddcf;border-radius:12px;overflow:auto;background:#fff;max-width:794px">${mrIn(lang,()=>mrSheet(c,m,"100%"))}</div>`;
}

/* make the link, or put today's report on the existing one */
async function mrShare(btn){
  const c=CL(S.cid);if(!c)return;const m=mrMonth(),lang=mrLang(c,m),had=!!mrLink(c,m),data=mrIn(lang,()=>mrDoc(c,m));
  btn.disabled=true;
  try{await pb.send("/api/pc/mr",{method:"POST",body:{client:c.id,month:m,lang,data}});await mrLoad();render();toast(t(had?"mrUpdated":"mrMade"))}
  catch(e){fail(e);btn.disabled=false}
}

async function mrPDF(btn){
  const c=CL(S.cid);if(!c)return;const m=mrMonth(),html=mrIn(mrLang(c,m),()=>mrSheet(c,m,"794px"));
  btn.disabled=true;let holder=null;
  try{await Promise.all([loadScript("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"),loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js")]);
    holder=document.createElement("div");holder.style.cssText="position:fixed;left:-10000px;top:0;width:794px;z-index:-1";holder.innerHTML=html;document.body.appendChild(holder);
    try{await document.fonts.ready}catch(e){}
    const el=holder.firstElementChild,top=el.getBoundingClientRect().top,scale=2;
    /* page ends only between blocks or table rows, never through a line of text */
    const stops=[...el.querySelectorAll("[data-brk]")].map(x=>Math.round((x.getBoundingClientRect().top-top)*scale)).sort((a,b)=>a-b);
    const left=el.getBoundingClientRect().left,links=[...el.querySelectorAll("a[href]")].map(x=>{const b=x.getBoundingClientRect();return {url:x.href,x:(b.left-left)*scale,y:(b.top-top)*scale,w:b.width*scale,h:b.height*scale}});
    const canvas=await window.html2canvas(el,{scale,backgroundColor:"#ffffff",logging:false});
    const pdf=new window.jspdf.jsPDF({unit:"pt",format:"a4"}),pw=pdf.internal.pageSize.getWidth(),ph=pdf.internal.pageSize.getHeight(),pxPerPt=canvas.width/pw,pageH=Math.floor(ph*pxPerPt),margin=40*scale;
    for(let y=0,i=0;y<canvas.height-4;i++){const lead=i?margin:0,room=pageH-lead-(canvas.height-y>pageH-lead?margin:0);let end=Math.min(canvas.height,y+room);
      if(end<canvas.height){const s=stops.filter(v=>v>y+room/2&&v<=end).pop();if(s)end=s}
      const cv=document.createElement("canvas");cv.width=canvas.width;cv.height=pageH;const ctx=cv.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,cv.width,pageH);ctx.drawImage(canvas,0,y,canvas.width,end-y,0,lead,canvas.width,end-y);
      if(i)pdf.addPage();pdf.addImage(cv.toDataURL("image/jpeg",0.92),"JPEG",0,0,pw,ph);
      links.filter(l=>l.y>=y&&l.y<end).forEach(l=>pdf.link(l.x/pxPerPt,(l.y-y+lead)/pxPerPt,l.w/pxPerPt,l.h/pxPerPt,{url:l.url}));y=end}
    pdf.save(`monthly-report-${c.name.replace(/[^\wក-៿-]+/g,"-")}-${m}.pdf`)}
  catch(e){fail(e)}finally{if(holder)holder.remove();btn.disabled=false}
}

document.addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["mr-pdf","mr-link","mr-copy","mr-stop"].includes(a))return;e.preventDefault();e.stopImmediatePropagation();
  if(a==="mr-pdf")return mrPDF(b);
  if(a==="mr-link")return mrShare(b);
  const l=mlinks.find(x=>x.id===b.dataset.id);if(!l)return;
  if(a==="mr-copy")return copyText(mrURL(l));
  if(!confirm(t("mrStopQ")))return;b.disabled=true;
  try{await pb.send("/api/pc/mr/stop",{method:"POST",body:{id:l.id}});await mrLoad();render();toast(t("apStopped"))}catch(x){fail(x);b.disabled=false}},true);
document.addEventListener("change",e=>{const el=e.target;if(!el.dataset||!el.dataset.mr)return;e.stopImmediatePropagation();
  if(el.dataset.mr==="lang"){const c=CL(S.cid);if(c)S.mr.langs[c.id+"|"+mrMonth()]=el.value}else S.mr[el.dataset.mr]=el.value;render()},true);
/* the message shows in the preview while typing, without redrawing the page */
document.addEventListener("input",e=>{const el=e.target;if(!el.dataset||!el.dataset.mrNote)return;S.mr.notes[el.dataset.mrNote]=el.value;
  const p=document.querySelector(".mrsheet .mr-note");if(p){p.textContent=el.value.trim();p.style.display=el.value.trim()?"":"none"}},true);
