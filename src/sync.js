/* ---------- Working together without getting in each other's way ----------
   1. One reload at a time: if a reload is asked for while one is running, one more runs after it (shared by
      everyone who asked), instead of many reloads running at once and slowing the NAS down.
   2. Our own changes: the app reloads right after them already, so the realtime echo of the same record is skipped,
      and so is any realtime change that a reload started after it has already picked up.
   3. Not while you work: while you type, or have changed something in an open window, other people's changes wait
      until you stop (2 s without typing) or close the window. When the screen does update, the scroll position,
      the cursor and anything typed stay where they were. */
let loadRun=null,loadNext=null,loadStartAt=0,rtLastAt=0,typedAt=0;
const myWrites=new Map();
{const _la=loadAll;
  const once=()=>{loadStartAt=Date.now();loadRun=Promise.resolve().then(()=>_la()).finally(()=>{loadRun=null});return loadRun};
  loadAll=function(){if(!loadRun)return once();
    if(!loadNext)loadNext=loadRun.catch(()=>{}).then(()=>{loadNext=null;return loadRun||once()});
    return loadNext}}
/* remember records this browser just changed */
const writeUrls=new Set();
pb.beforeSend=function(url,options){try{const m=String(options&&options.method||"GET").toUpperCase();if(m!=="GET"&&/\/api\/collections\/[^/]+\/records/.test(url))writeUrls.add(url.split("?")[0])}catch(e){}return {url,options}};
pb.afterSend=function(res,data){try{const u=res&&res.url?res.url.split("?")[0]:"";if(u&&writeUrls.has(u)){writeUrls.delete(u);if(data&&data.id)myWrites.set(data.id,Date.now())}}catch(e){}return data};
function rtSeen(ev){const now=Date.now(),r=ev&&ev.record;
  for(const [id,at] of myWrites)if(now-at>4000)myWrites.delete(id);
  if(r&&myWrites.has(r.id)&&ev.action!=="delete")return false;
  rtLastAt=now;return true}
/* a reload that started after the last realtime change already has it */
function rtFresh(){return loadStartAt>rtLastAt&&!stale}
/* typing anywhere in the app */
["input","keydown"].forEach(ev=>document.addEventListener(ev,e=>{const el=e.target;if(el&&el.matches&&el.matches("input,textarea,select,[contenteditable]"))typedAt=Date.now()},true));
const textField=el=>!!el&&el.matches&&(el.matches("textarea,[contenteditable],[contenteditable] *")||(el.matches("input")&&!/^(checkbox|radio|button|submit|file|range|color)$/.test(el.type)));
function userBusy(){
  if(Date.now()-typedAt<2000)return true;
  if(S.dlg&&typeof trackDlg==="function"){trackDlg();if(dlgDirty)return true}
  const a=document.activeElement;return textField(a)&&!!(a.value||a.isContentEditable)&&Date.now()-typedAt<60000}
/* redraw without losing your place */
function keepRender(){
  const a=document.activeElement,fid=a&&a.id&&textField(a)?a.id:"";let sel=null;try{if(fid&&a.selectionStart!=null)sel=[a.selectionStart,a.selectionEnd]}catch(e){}
  const typed={};document.querySelectorAll("#app input[id],#app textarea[id]").forEach(el=>{if(el.type!=="file"&&el.value!==el.defaultValue&&textField(el))typed[el.id]=el.value});
  const sx=window.scrollX,sy=window.scrollY,d=document.querySelector(".dlg"),ds=d?d.scrollTop:0;
  const boxes=[...document.querySelectorAll(".kboard,.main,[data-keepscroll]")].map(el=>[el.className,el.scrollLeft,el.scrollTop]);
  render();
  for(const id in typed){const el=document.getElementById(id);if(el&&el.type!=="file")el.value=typed[id]}
  window.scrollTo(sx,sy);const d2=document.querySelector(".dlg");if(d2)d2.scrollTop=ds;
  boxes.forEach(([c,l,tp])=>{const el=[...document.querySelectorAll(".kboard,.main,[data-keepscroll]")].find(x=>x.className===c);if(el){el.scrollLeft=l;el.scrollTop=tp}});
  if(fid){const el=document.getElementById(fid);if(el){try{el.focus({preventScroll:true});if(sel&&el.setSelectionRange)el.setSelectionRange(sel[0],sel[1])}catch(e){}}}
}
/* ---------- A new day ----------
   TODAY, this week and the default work day are fixed when the page loads, so an app left open overnight
   reloads itself. It waits while something is typed or a window other than a task is open, and while offline. */
const unsavedText=()=>[...document.querySelectorAll("#app input[id],#app textarea[id]")].some(el=>el.type!=="file"&&textField(el)&&el.value!==el.defaultValue);
function newDay(){
  if(!S.me||iso(new Date())===TODAY||navigator.onLine===false)return;
  if(S.dlg&&(S.dlg.type!=="task"||S.dlg.editing||S.dlg.busy))return;
  if(userBusy()||unsavedText())return;
  location.reload()}
setInterval(newDay,15000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)newDay()});
