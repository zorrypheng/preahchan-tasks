// Browser checks on the local test copy (tools/dev/dev.sh check). Run dev.sh start + seed first.
// 1 people who are not logged in see nothing  2 every screen opens without errors, per role
// 3 Finish takes a task through every stage   4 two people at once: typing kept, changes and deletes arrive
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const D=process.argv[2],B='http://127.0.0.1:'+(process.argv[3]||8099);
const PW=JSON.parse(fs.readFileSync(path.join(D,'users.json'),'utf8')).password;
let bad=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)bad++};
async function login(br,u,vp){const p=await br.newPage({viewport:vp||{width:1280,height:900}});p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
  await p.goto(B+'/');await p.fill('#li-user',u);await p.fill('#li-pw',PW);await p.click('.login .primary');
  await p.waitForFunction(()=>typeof S!=="undefined"&&S.me,null,{timeout:30000});await p.waitForTimeout(4000);return p}
(async()=>{const br=await chromium.launch();
 // 1
 for(const c of ['tasks','work_logs','attachments','comments','approvals']){const r=await (await fetch(B+`/api/collections/${c}/records?perPage=1`)).json();ok((r.totalItems||0)===0,`not logged in: ${c} hidden`)}
 // 2
 for(const u of ['adm1','mgr1','asst1','sup1','staffa']){const p=await login(br,u);const v=await p.evaluate(()=>NAV[me().role]);
   for(const x of v){await p.evaluate(x=>{S.view=x;render()},x);await p.waitForTimeout(150)}ok(!p.errs.length,`${u}: ${v.length} screens without errors ${p.errs.slice(0,2).join(' | ')}`);await p.close()}
 // 3
 {const p=await login(br,'staffa');const id=await p.evaluate(async()=>{const tt=ttypes.find(x=>(x.statuses||[]).length>=5);
    const r=await pb.collection("tasks").create({title:"Check finish "+Date.now(),assignee:S.me,creator:S.me,type:tt.id,stage:tt.statuses[0],status:"todo",due:TODAY,priority:"normal"});await loadAll();return r.id});
  let steps=0;for(let i=0;i<12;i++){await p.evaluate(id=>{S.dlg={type:"finish",id};render()},id);await p.waitForTimeout(250);
    const st=await p.evaluate(id=>{const k=tasks.find(x=>x.id===id);return k.status==="done"||!document.querySelector('[data-form="finish"]')},id);if(st)break;
    await p.evaluate(()=>{const h=document.getElementById('fin-h');if(h)h.value='1';const s=document.getElementById('fin-to');if(s){const o=[...s.options].find(o=>o.value===S.me)||[...s.options].find(o=>o.value);if(o)s.value=o.value}
      document.querySelector('[data-form="finish"] .primary').click()});await p.waitForTimeout(1200);
    const err=await p.evaluate(()=>{const e=document.getElementById('fin-err');return e&&!e.hidden?e.textContent:''});if(err){ok(false,'finish error: '+err);break}steps++}
  ok(steps>=4,`Finish moved a task through ${steps} stages`);await p.close()}
 // 4
 {const A=await login(br,'asst1'),M=await login(br,'mgr1');const [t1,t2]=await M.evaluate(()=>tasks.filter(x=>x.title.startsWith("Sample")).slice(0,2).map(x=>x.id));
  await A.evaluate(id=>{S.dlg={type:"task",id};render()},t1);await A.waitForTimeout(300);
  const has=await A.evaluate(()=>{const e=document.querySelector('.dlg textarea, .dlg input[type=text]');if(!e)return false;e.focus();e.value='half typed';e.dispatchEvent(new Event('input',{bubbles:true}));return true});
  await M.evaluate(async id=>{await pb.collection("tasks").update(id,{desc:"x"+Date.now()})},t2);await A.waitForTimeout(3000);
  if(has)ok(await A.evaluate(()=>{const e=document.querySelector('.dlg textarea, .dlg input[type=text]');return !!e&&e.value==='half typed'}),'typing is kept while a colleague changes another task');
  await A.evaluate(()=>{S.dlg=null;render()});const nt='Renamed '+Date.now();
  await M.evaluate(async([id,nt])=>{await pb.collection("tasks").update(id,{title:nt});await pb.collection("comments").create({task:id,author:S.me,text:"check comment"})},[t2,nt]);
  await A.waitForTimeout(4000);ok(await A.evaluate(([id,nt])=>{const k=tasks.find(x=>x.id===id);return !!k&&k.title===nt&&k.comments.some(c=>c.text==="check comment")},[t2,nt]),'a colleague\'s change and comment arrive');
  const del=await M.evaluate(async()=>{const r=await pb.collection("tasks").create({title:"Check delete",assignee:S.me,creator:S.me,status:"todo",due:TODAY,priority:"normal"});return r.id});
  await A.waitForTimeout(3500);const seen=await A.evaluate(id=>tasks.some(x=>x.id===id),del);await M.evaluate(async id=>{await pb.collection("tasks").delete(id)},del);await A.waitForTimeout(3500);
  ok(seen&&!(await A.evaluate(id=>tasks.some(x=>x.id===id),del)),'a new task appears and a deleted one disappears');
  ok(!A.errs.length&&!M.errs.length,'no errors while two people work');}
 // 5 position limit: managers (and admins) move a task to any stage, assistant managers don't
 {const A=await login(br,'adm1');const d=await A.evaluate(async()=>{const tt=ttypes.find(x=>(x.statuses||[]).length>=5),f=tt.statuses;
    const po=await pb.collection("positions").create({name:"Check limit "+Date.now(),statuses:[f[0]],types:[tt.id]});
    const us=users.filter(u=>["mgr1","asst1"].includes(u.name)).map(u=>({id:u.id,positions:u.positions||[]}));
    for(const u of us)await pb.collection("users").update(u.id,{positions:[po.id]});
    const ids=[];for(const u of us){const r=await pb.collection("tasks").create({title:"Check limit "+Date.now(),assignee:u.id,creator:S.me,type:tt.id,stage:f[0],status:"todo",due:TODAY,priority:"normal"});ids.push(r.id)}
    return {po:po.id,us,ids,far:f[3]}});
  for(const [u,may] of [['mgr1',true],['asst1',false]]){const p=await login(br,u);
    const r=await p.evaluate(async({ids,far})=>{const k=tasks.find(x=>x.assignee===S.me&&ids.includes(x.id))||tasks.find(x=>x.to===S.me&&ids.includes(x.id));
      const ui=canMoveTo(k,far),col=myStages().some(s=>s.id===far);let srv=true;try{await pb.collection("tasks").update(k.id,{stage:far})}catch(e){srv=false}return {ui,col,srv}},d);
    ok(r.ui===may&&r.col===may&&r.srv===may,`${u}: ${may?'can':'cannot'} move past the position limit ${JSON.stringify(r)}`);await p.close()}
  await A.evaluate(async({po,us,ids})=>{for(const id of ids)await pb.collection("tasks").delete(id);for(const u of us)await pb.collection("users").update(u.id,{positions:u.positions});await pb.collection("positions").delete(po)},d);await A.close()}
 await br.close();console.log(bad?`${bad} check(s) failed`:'All checks passed');process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
