/* ---------- On hold: a task that is paused, with a short reason ----------
   Put on / taken off from the task window by the people who may change the task. The reason appears in the
   client's monthly report. The server clears it when the task moves to another stage or is finished. */
Object.assign(T.en,{holdBtn:"⏸ Put on hold",holdOff:"▶ Resume",holdChip:"On hold",holdWhy:"Why is it on hold?",holdSeen:"The client can see this reason in the monthly report.",holdSave:"Put on hold",holdNeed:"Please write a short reason.",holdSaved:"Task put on hold",holdCleared:"Task resumed",holdSince:"since {a}"});
Object.assign(T.km,{holdBtn:"⏸ ផ្អាកការងារ",holdOff:"▶ បន្តធ្វើ",holdChip:"ផ្អាក",holdWhy:"ហេតុអ្វីបានជាផ្អាក?",holdSeen:"អតិថិជនអាចមើលឃើញហេតុផលនេះ ក្នុងរបាយការណ៍ប្រចាំខែ។",holdSave:"ផ្អាក",holdNeed:"សូមសរសេរហេតុផលខ្លីៗ។",holdSaved:"បានផ្អាកភារកិច្ច",holdCleared:"បានបន្តភារកិច្ច",holdSince:"ចាប់ពី {a}"});

const mayHold=k=>k.status!=="done"&&(canPlan(k)||k.to===S.me);
function holdBox(k){if(k.status==="done")return "";
  if(k.hold)return `<div class="apbox"><div class="apopen"><span><b>⏸ ${t("holdChip")}</b> <span class="cap muted">${k.holdAt?fill(t("holdSince"),esc(fmt(k.holdAt))):""}</span><br>${esc(k.hold)}</span>${mayHold(k)?`<span class="row-acts"><button type="button" class="btn small" data-act="hold-off" data-id="${k.id}">${t("holdOff")}</button></span>`:""}</div></div>`;
  if(!mayHold(k))return "";
  if(S.holdEdit!==k.id)return `<div class="apbox"><button type="button" class="btn small" data-act="hold-new" data-id="${k.id}" style="align-self:flex-start">${t("holdBtn")}</button></div>`;
  return `<div class="apbox"><label class="f">${t("holdWhy")}<input type="text" id="hold-why" maxlength="200" autocomplete="off"><span class="cap muted">${t("holdSeen")}</span></label>
    <p class="err" id="hold-err" role="alert" hidden></p><div class="row-acts"><button type="button" class="btn small primary" data-act="hold-save" data-id="${k.id}">${t("holdSave")}</button><button type="button" class="btn small" data-act="hold-cancel">${t("cancel")}</button></div></div>`}
{const _sb=stageBlock;stageBlock=function(k){return _sb(k)+holdBox(k)}}
const holdTag=k=>k.hold&&k.status!=="done"?`<span class="chip overdue" title="${esc(k.hold)}">⏸ ${t("holdChip")}</span>`:"";
{const _tc=taskCard;taskCard=function(k,w){const h=_tc(k,w),c=holdTag(k);return c?h.replace('<span class="meta">','<span class="meta">'+c):h}}
{const _kc=kCard;kCard=function(k,a,b){const h=_kc(k,a,b),c=holdTag(k);return c?h.replace("</h3>","</h3>"+c):h}}

document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["hold-new","hold-cancel","hold-save","hold-off"].includes(a))return;e.preventDefault();e.stopImmediatePropagation();
  if(a==="hold-new"){S.holdEdit=b.dataset.id;render();const i=document.getElementById("hold-why");if(i)i.focus();return}
  if(a==="hold-cancel"){S.holdEdit="";dlgDirty=false;render();return}
  if(a==="hold-off"){run(()=>pb.collection("tasks").update(b.dataset.id,{hold_note:"",hold_at:""}),t("holdCleared"));return}
  const why=(document.getElementById("hold-why")||{}).value.trim();
  if(!why){const er=document.getElementById("hold-err");er.textContent=t("holdNeed");er.hidden=false;return}
  S.holdEdit="";dlgDirty=false;run(()=>pb.collection("tasks").update(b.dataset.id,{hold_note:why,hold_at:TODAY}),t("holdSaved"))},true);
