/* ---------- The published post link ----------
   A stage with statuses.needs_link ("Ready to post") can't be left without a link to the published post:
   Finish asks for it, and so does every other forward move. For a task type that gets posted (task_types.posts)
   it is one link per chosen platform (tasks.post_links), each matching its platform. Admins and managers can
   mark a task "Not posting" with a reason. The server checks the same (pc.linkGate). */
Object.assign(T.en,{linkStage:"🔗 Needs the published post link before the task can move on",linkT:"Link to the published post",linkH:"Paste the address of the post on Facebook, TikTok, Instagram…",linkOpen:"Open ↗",linkBad:"Paste the web address of the post (https://…).",linkSaved:"Link saved",linkMoveT:"Add the post link",linkMoveGo:"Save and move to {a}",
  ttPosts:"📣 This gets posted (needs a platform and a post link for each one)",ttPostsH:"The links are asked when a task leaves: {a}. Include that stage in the steps below.",
  linkPfT:"Where was it posted?",linkPfH:"Tick each platform and paste the link of the post there.",linkPfNone:"Tick at least one platform.",linkPfBad:"Paste the {a} link (an address on {a}).",linkPfTask:"Tick the platforms below, then paste the link of each post here.",linkOn:"{a} link",
  noPostB:"Not posting",noPostWhy:"Why won't it be posted?",noPostSeen:"Only the team sees this reason.",noPostSave:"Mark as not posting",noPostNeed:"Please write a short reason.",noPostOn:"Not posting: {a}",noPostUndo:"Undo",noPostSaved:"Marked as not posting",noPostCleared:"It will be posted again"});
Object.assign(T.km,{linkStage:"🔗 ត្រូវមានតំណប៉ុស្តិ៍ដែលបានបង្ហោះ មុនពេលភារកិច្ចទៅបន្ត",linkT:"តំណប៉ុស្តិ៍ដែលបានបង្ហោះ",linkH:"បិទភ្ជាប់អាសយដ្ឋានប៉ុស្តិ៍លើ Facebook, TikTok, Instagram…",linkOpen:"បើក ↗",linkBad:"សូមបិទភ្ជាប់អាសយដ្ឋានប៉ុស្តិ៍ (https://…)។",linkSaved:"បានរក្សាទុកតំណ",linkMoveT:"បញ្ចូលតំណប៉ុស្តិ៍",linkMoveGo:"រក្សាទុក ហើយផ្លាស់ទៅ {a}",
  ttPosts:"📣 ការងារនេះត្រូវបង្ហោះ (ត្រូវមានបណ្តាញ និងតំណប៉ុស្តិ៍សម្រាប់បណ្តាញនីមួយៗ)",ttPostsH:"តំណត្រូវបានសួរនៅពេលភារកិច្ចចេញពី៖ {a}។ សូមបញ្ចូលដំណាក់កាលនោះក្នុងជំហានខាងក្រោម។",
  linkPfT:"បានបង្ហោះនៅណា?",linkPfH:"ធីកបណ្តាញនីមួយៗ ហើយបិទភ្ជាប់តំណប៉ុស្តិ៍នៅទីនោះ។",linkPfNone:"សូមធីកបណ្តាញយ៉ាងហោចមួយ។",linkPfBad:"សូមបិទភ្ជាប់តំណ {a} (អាសយដ្ឋានលើ {a})។",linkPfTask:"ធីកបណ្តាញខាងក្រោម រួចបិទភ្ជាប់តំណប៉ុស្តិ៍នីមួយៗនៅទីនេះ។",linkOn:"តំណ {a}",
  noPostB:"មិនបង្ហោះ",noPostWhy:"ហេតុអ្វីមិនបង្ហោះ?",noPostSeen:"មានតែក្រុមការងារទេដែលឃើញហេតុផលនេះ។",noPostSave:"កំណត់ថាមិនបង្ហោះ",noPostNeed:"សូមសរសេរហេតុផលខ្លីៗ។",noPostOn:"មិនបង្ហោះ៖ {a}",noPostUndo:"ត្រឡប់វិញ",noPostSaved:"បានកំណត់ថាមិនបង្ហោះ",noPostCleared:"នឹងត្រូវបង្ហោះវិញ"});

/* "" when the text is not a web address; "https://" is added when it was left out */
function cleanLink(v){v=String(v||"").trim();if(/^[\w-]+(\.[\w-]+)+([\/?#]\S*)?$/.test(v))v="https://"+v;return v.length<=500&&/^https?:\/\/[^\s\/?#]+\.[^\s]+$/i.test(v)?v:""}
/* the web addresses that belong to each platform (the server has the same list) */
const PF_HOSTS={facebook:["facebook.com","fb.com","fb.watch","fb.me"],instagram:["instagram.com","instagr.am"],tiktok:["tiktok.com"],telegram:["t.me","telegram.me"]};
function pfLink(p,v){const link=cleanLink(v);if(!link)return "";const host=link.replace(/^https?:\/\//i,"").split(/[\/?#]/)[0].toLowerCase().replace(/:\d+$/,"");
  return !host.includes("@")&&(PF_HOSTS[p]||[]).some(h=>host===h||host.endsWith("."+h))?link:""}
const isPostType=id=>!!(TT(id)||{}).posts;
/* what a platform's box starts with: its saved link, or the old single link when it belongs there */
const pfValue=(k,p)=>(k.postLinks||{})[p]||pfLink(p,k.postLink);
const linkDone=k=>!!k.noPost||(isPostType(k.type)?!!(k.platforms||[]).length&&k.platforms.every(p=>pfLink(p,pfValue(k,p))):!!cleanLink(k.postLink));
/* moving forward to this stage passes a stage that needs the link, and it isn't there yet */
function linkMissing(k,target){const f=taskFlowOf(k),ci=f.findIndex(s=>s.id===k.stage),ti=f.findIndex(s=>s.id===target);
  return ci>=0&&ti>ci&&f.slice(ci,ti).some(s=>s.needsLink)&&!linkDone(k)}
const linkInput=(id,v,extra)=>`<input type="url" inputmode="url" id="${id}" maxlength="500" autocomplete="off" placeholder="https://" value="${esc(v||"")}" ${extra||""}>`;
/* the fields inside Finish ("fin") and the move dialog ("lm") */
function linkFields(px,k){if(k.noPost)return `<p class="cap muted">${fill(t("noPostOn"),esc(k.noPost))}</p>`;
  if(!isPostType(k.type))return `<label class="f">${t("linkT")}${linkInput(px+"-link",k.postLink)}<span class="note-hint">${t("linkH")}</span></label>`;
  return `<div class="stack" style="gap:8px"><span class="lab">${t("linkPfT")}</span><span class="note-hint">${t("linkPfH")}</span>${PLATFORMS.map(p=>{const on=(k.platforms||[]).includes(p);return `<div class="stack" style="gap:4px"><label class="c"><input type="checkbox" data-lkpf="${p}" data-px="${px}" ${on?"checked":""}>${t("pf_"+p)}</label>
    <input type="url" inputmode="url" id="${px}-link-${p}" maxlength="500" autocomplete="off" placeholder="https://" aria-label="${fill(t("linkOn"),t("pf_"+p))}" value="${esc(pfValue(k,p))}" ${on?"":"hidden"}></div>`}).join("")}</div>`}
/* what those fields say: {data} to send, or {err, el} to show */
function readLinks(px,k){
  if(k.noPost)return {data:{}};
  if(!isPostType(k.type)){const el=document.getElementById(px+"-link");if(!el)return {data:{}};const link=cleanLink(el.value);return link?{data:{link}}:{err:t("linkBad"),el}}
  const boxes=[...document.querySelectorAll(`.dlg [data-lkpf][data-px="${px}"]`)];if(!boxes.length)return {data:{}};
  const platforms=boxes.filter(c=>c.checked).map(c=>c.dataset.lkpf),links={};if(!platforms.length)return {err:t("linkPfNone"),el:boxes[0]};
  for(const p of platforms){const el=document.getElementById(px+"-link-"+p),link=pfLink(p,el.value);if(!link)return {err:fill(t("linkPfBad"),t("pf_"+p)),el};links[p]=link}
  return {data:{platforms,links}}}
function finLinkField(k,s){return s&&s.needsLink?linkFields("fin",k):""}
/* task window: shown from the stage that needs it onwards */
function linkBox(k){const f=taskFlowOf(k),gi=f.findIndex(s=>s.needsLink),ci=f.findIndex(s=>s.id===k.stage),post=isPostType(k.type),has=!!k.postLink||Object.keys(k.postLinks||{}).length>0,mgr=isMgr(me());
  if(!has&&!k.noPost&&(gi<0||(ci<gi&&k.status!=="done")))return "";
  const open=href=>href?`<a class="btn small" href="${esc(href)}" target="_blank" rel="noopener noreferrer" style="align-self:flex-start">${t("linkOpen")}</a>`:"";
  if(k.noPost)return `<div class="apbox"><div class="apopen"><span>${fill(t("noPostOn"),esc(k.noPost))}</span>${mgr?`<span class="row-acts"><button type="button" class="btn small" data-act="np-undo" data-id="${k.id}">${t("noPostUndo")}</button></span>`:""}</div></div>`;
  const fields=!post?`<label class="f">🔗 ${t("linkT")}${linkInput("tk-link",k.postLink,`data-ch="postlink" data-id="${k.id}"`)}<span class="note-hint">${t("linkH")}</span></label>${open(cleanLink(k.postLink))}`
    :!(k.platforms||[]).length?`<p class="cap muted">🔗 ${t("linkPfTask")}</p>`
    :k.platforms.map(p=>`<label class="f">🔗 ${fill(t("linkOn"),t("pf_"+p))}${linkInput("tk-link-"+p,pfValue(k,p),`data-ch="postlink" data-id="${k.id}" data-pf="${p}"`)}</label>${open(pfLink(p,pfValue(k,p)))}`).join("");
  const np=!mgr||k.status==="done"||gi<0?"":S.npEdit!==k.id?`<button type="button" class="linkbtn" data-act="np-new" data-id="${k.id}" style="align-self:flex-start">${t("noPostB")}</button>`
    :`<label class="f">${t("noPostWhy")}<input type="text" id="np-why" maxlength="200" autocomplete="off"><span class="cap muted">${t("noPostSeen")}</span></label><p class="err" id="np-err" role="alert" hidden></p>
      <div class="row-acts"><button type="button" class="btn small primary" data-act="np-save" data-id="${k.id}">${t("noPostSave")}</button><button type="button" class="btn small" data-act="np-cancel">${t("cancel")}</button></div>`;
  return `<div class="apbox">${fields}${np}</div>`}
{const _sb=stageBlock;stageBlock=function(k){return _sb(k)+linkBox(k)}}
function dLinkMove(){const k=tasks.find(x=>x.id===S.dlg.id),s=ST(S.dlg.stage);if(!k||!s)return `<button class="btn" data-act="close">${t("close")}</button>`;
  return `<h2>${t("linkMoveT")}</h2><p><b>${esc(k.title)}</b></p>
   <form data-form="linkmove" class="stack" novalidate>${linkFields("lm",k)}
   <p class="err" id="lm-err" role="alert" hidden></p>
   <div class="acts"><button type="button" class="btn" data-act="lm-cancel">${t("cancel")}</button><button class="btn primary">${fill(t("linkMoveGo"),esc(nm(s)))}</button></div></form>`}
BLOCKING.push("linkmove");
const linkBack=(d)=>d.back?{type:"task",id:d.id}:null;
document.addEventListener("click",e=>{const b=e.target.closest('[data-act="lm-cancel"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();S.dlg=linkBack(S.dlg);dlgDirty=false;render()},true);
document.addEventListener("submit",e=>{if(e.target.dataset.form!=="linkmove")return;e.preventDefault();e.stopImmediatePropagation();
  const k=tasks.find(x=>x.id===S.dlg.id),sid=S.dlg.stage,r=readLinks("lm",k);
  if(r.err){const er=document.getElementById("lm-err");er.textContent=r.err;er.hidden=false;r.el.focus();return}
  const d=r.data,extra=d.links?{platforms:d.platforms,post_links:d.links}:d.link?{post_link:d.link}:{};
  S.dlg=linkBack(S.dlg);dlgDirty=false;doMove(k,sid,extra)},true);
/* a ticked platform shows its link box */
document.addEventListener("change",e=>{const el=e.target;if(!el.dataset)return;
  if(el.dataset.lkpf){const i=document.getElementById(el.dataset.px+"-link-"+el.dataset.lkpf);if(i){i.hidden=!el.checked;if(el.checked)i.focus()}return}
  if(el.dataset.ch!=="postlink")return;e.stopImmediatePropagation();
  const k=tasks.find(x=>x.id===el.dataset.id),p=el.dataset.pf,v=el.value.trim(),link=p?pfLink(p,v):cleanLink(v);
  if(v&&!link){toast(p?fill(t("linkPfBad"),t("pf_"+p)):t("linkBad"));return}
  let data={post_link:link};
  if(p){const links={};(k.platforms||[]).forEach(x=>{const y=x===p?link:pfValue(k,x);if(y)links[x]=y});data={post_links:links}}
  dlgDirty=false;run(()=>pb.collection("tasks").update(k.id,data),t("linkSaved"))},true);
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["np-new","np-cancel","np-save","np-undo"].includes(a))return;e.preventDefault();e.stopImmediatePropagation();
  if(a==="np-new"){S.npEdit=b.dataset.id;render();const i=document.getElementById("np-why");if(i)i.focus();return}
  if(a==="np-cancel"){S.npEdit="";dlgDirty=false;render();return}
  if(a==="np-undo"){run(()=>pb.collection("tasks").update(b.dataset.id,{no_post:""}),t("noPostCleared"));return}
  const why=document.getElementById("np-why").value.trim();
  if(!why){const er=document.getElementById("np-err");er.textContent=t("noPostNeed");er.hidden=false;return}
  S.npEdit="";dlgDirty=false;run(()=>pb.collection("tasks").update(b.dataset.id,{no_post:why}),t("noPostSaved"))},true);
