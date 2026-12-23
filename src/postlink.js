/* ---------- The published post link ----------
   A stage with statuses.needs_link ("Ready to post") can't be left without a link to the published post:
   Finish asks for it, and so does every other forward move. The server checks the same (pc.checkLink). */
Object.assign(T.en,{linkStage:"🔗 Needs the published post link before the task can move on",linkT:"Link to the published post",linkH:"Paste the address of the post on Facebook, TikTok, Instagram…",linkOpen:"Open ↗",linkBad:"Paste the web address of the post (https://…).",linkSaved:"Link saved",linkMoveT:"Add the post link",linkMoveGo:"Save and move to {a}"});
Object.assign(T.km,{linkStage:"🔗 ត្រូវមានតំណប៉ុស្តិ៍ដែលបានបង្ហោះ មុនពេលភារកិច្ចទៅបន្ត",linkT:"តំណប៉ុស្តិ៍ដែលបានបង្ហោះ",linkH:"បិទភ្ជាប់អាសយដ្ឋានប៉ុស្តិ៍លើ Facebook, TikTok, Instagram…",linkOpen:"បើក ↗",linkBad:"សូមបិទភ្ជាប់អាសយដ្ឋានប៉ុស្តិ៍ (https://…)។",linkSaved:"បានរក្សាទុកតំណ",linkMoveT:"បញ្ចូលតំណប៉ុស្តិ៍",linkMoveGo:"រក្សាទុក ហើយផ្លាស់ទៅ {a}"});

/* "" when the text is not a web address; "https://" is added when it was left out */
function cleanLink(v){v=String(v||"").trim();if(/^[\w-]+(\.[\w-]+)+([\/?#]\S*)?$/.test(v))v="https://"+v;return v.length<=500&&/^https?:\/\/[^\s\/?#]+\.[^\s]+$/i.test(v)?v:""}
/* moving forward to this stage passes a stage that needs the link, and there is none yet */
function linkMissing(k,target){const f=taskFlowOf(k),ci=f.findIndex(s=>s.id===k.stage),ti=f.findIndex(s=>s.id===target);
  return ci>=0&&ti>ci&&f.slice(ci,ti).some(s=>s.needsLink)&&!cleanLink(k.postLink)}
const linkInput=(id,v,extra)=>`<input type="url" inputmode="url" id="${id}" maxlength="500" autocomplete="off" placeholder="https://" value="${esc(v||"")}" ${extra||""}>`;
function finLinkField(k,s){return s&&s.needsLink?`<label class="f">${t("linkT")}${linkInput("fin-link",k.postLink)}<span class="note-hint">${t("linkH")}</span></label>`:""}
/* task window: shown from the stage that needs it onwards */
function linkBox(k){const f=taskFlowOf(k),gi=f.findIndex(s=>s.needsLink),ci=f.findIndex(s=>s.id===k.stage),href=cleanLink(k.postLink);
  if(!k.postLink&&(gi<0||(ci<gi&&k.status!=="done")))return "";
  return `<div class="apbox"><label class="f">🔗 ${t("linkT")}${linkInput("tk-link",k.postLink,`data-ch="postlink" data-id="${k.id}"`)}<span class="note-hint">${t("linkH")}</span></label>
    ${href?`<a class="btn small" href="${esc(href)}" target="_blank" rel="noopener noreferrer" style="align-self:flex-start">${t("linkOpen")}</a>`:""}</div>`}
{const _sb=stageBlock;stageBlock=function(k){return _sb(k)+linkBox(k)}}
function dLinkMove(){const k=tasks.find(x=>x.id===S.dlg.id),s=ST(S.dlg.stage);if(!k||!s)return `<button class="btn" data-act="close">${t("close")}</button>`;
  return `<h2>${t("linkMoveT")}</h2><p><b>${esc(k.title)}</b></p>
   <form data-form="linkmove" class="stack" novalidate><label class="f">${t("linkT")}${linkInput("lm-link",k.postLink)}<span class="note-hint">${t("linkH")}</span></label>
   <p class="err" id="lm-err" role="alert" hidden></p>
   <div class="acts"><button type="button" class="btn" data-act="lm-cancel">${t("cancel")}</button><button class="btn primary">${fill(t("linkMoveGo"),esc(nm(s)))}</button></div></form>`}
BLOCKING.push("linkmove");
const linkBack=(d)=>d.back?{type:"task",id:d.id}:null;
document.addEventListener("click",e=>{const b=e.target.closest('[data-act="lm-cancel"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();S.dlg=linkBack(S.dlg);dlgDirty=false;render()},true);
document.addEventListener("submit",e=>{if(e.target.dataset.form!=="linkmove")return;e.preventDefault();e.stopImmediatePropagation();
  const k=tasks.find(x=>x.id===S.dlg.id),sid=S.dlg.stage,link=cleanLink((document.getElementById("lm-link")||{}).value);
  if(!link){const er=document.getElementById("lm-err");er.textContent=t("linkBad");er.hidden=false;return}
  S.dlg=linkBack(S.dlg);dlgDirty=false;doMove(k,sid,{post_link:link})},true);
document.addEventListener("change",e=>{const el=e.target;if(!el.dataset||el.dataset.ch!=="postlink")return;e.stopImmediatePropagation();
  const v=el.value.trim(),link=cleanLink(v);if(v&&!link){toast(t("linkBad"));return}
  dlgDirty=false;run(()=>pb.collection("tasks").update(el.dataset.id,{post_link:link}),t("linkSaved"))},true);
