// Automations: rules kept by managers in the app ("when Editing finishes, create a Caption task for the copywriter").
// Triggers: a stage is finished (the task moves forward past it), a task is created, a task is done.
// Actions: create a task, or notify people. A rule runs once per task (tasks.auto_src = "ruleId:taskId"),
// and tasks made by a rule never start "task created" rules, so rules cannot loop.
const pc = require(`${__hooks}/lib/pc.js`)

module.exports = {
  // kind: "stage" (ctx.stage = the stage just finished, ctx.finisher = who was on it), "created", "done"
  run(app, kind, task, ctx) {
    ctx = ctx || {}
    if (kind === "created" && task.getString("auto_src")) return
    let rules = []
    try { rules = app.findRecordsByFilter("automations", "active = true && when = {:w}", "created", 200, 0, { w: kind }) } catch (e) { return }
    rules.forEach((r) => {
      try {
        if (kind === "stage" && r.getString("stage") !== ctx.stage) return
        if (r.getString("ttype") && r.getString("ttype") !== task.getString("type")) return
        if (r.getString("client") && r.getString("client") !== task.getString("client")) return
        if (this.apply(app, r, task, ctx)) {
          r.set("runs", r.getInt("runs") + 1); r.set("last_at", pc.ict().stamp)
          app.saveNoValidate(r)
        }
      } catch (e) { console.log("automation " + r.id + ": " + e) }
    })
  },
  person(r, task, ctx) {
    const w = r.getString("who")
    if (w === "user") return r.getString("user")
    if (w === "creator") return task.getString("creator")
    if (w === "finisher") return ctx.finisher || task.getString("assignee")
    return task.getString("assignee")
  },
  title(app, r, task) {
    let client = ""
    try { if (task.getString("client")) client = app.findRecordById("clients", task.getString("client")).getString("name") } catch (e) {}
    const tpl = r.getString("title") || "{title}"
    return tpl.replace(/\{title\}/g, task.getString("title")).replace(/\{client\}/g, client).replace(/\s+/g, " ").trim().substring(0, 200)
  },
  apply(app, r, task, ctx) {
    const key = (r.id + ":" + task.id).substring(0, 40)
    const by = r.getString("by") || task.getString("creator")
    if (r.getString("do") === "notify") {
      const ids = r.getStringSlice("notify").slice()
      const p = this.person(r, task, ctx); if (r.getString("who") && p && ids.indexOf(p) < 0) ids.push(p)
      ids.forEach((u) => { try { pc.notify(app, u, "auto", { task: task.id, rule: r.getString("name"), text: this.title(app, r, task), by: by }) } catch (e) {} })
      return ids.length > 0
    }
    // create a task, once per rule and task
    if (app.findRecordsByFilter("tasks", "auto_src = {:k}", "", 1, 0, { k: key }).length) return false
    const who = this.person(r, task, ctx)
    let user = null
    try { user = app.findRecordById("users", who) } catch (e) {}
    if (!user || !user.getBool("active")) { console.log("automation " + r.id + ": nobody to give the task to"); return false }
    const k = new Record(app.findCollectionByNameOrId("tasks"))
    const note = r.getString("note")
    k.set("title", this.title(app, r, task) || task.getString("title"))
    k.set("creator", by)
    k.set("assignee", who)
    k.set("status", "todo")
    k.set("priority", r.getString("prio") || "normal")
    k.set("due", pc.addDays(pc.ict().date, r.getInt("due_days")))
    k.set("est", r.getFloat("est") || 1)
    if (r.getString("new_type")) k.set("type", r.getString("new_type"))
    ;["client", "project", "milestone"].forEach((f) => { if (task.getString(f)) k.set(f, task.getString(f)) })
    k.set("desc", note)
    k.set("body", note ? "<p>" + pc.esc(note).replace(/\n/g, "<br>") + "</p>" : "")
    k.set("auto_src", key)
    try { const f = pc.taskFlow(app, k); if (f.length) k.set("plan", { [f[0].id]: who }) } catch (e) {}
    app.save(k)
    r.getStringSlice("notify").forEach((u) => { if (u !== who) { try { pc.notify(app, u, "auto", { task: k.id, rule: r.getString("name"), text: k.getString("title"), by: by }) } catch (e) {} } })
    return true
  },
  // which forward move a task made: the stage it left, when it moved past it
  movedPast(app, r, o) {
    const a = o.getString("stage"), b = r.getString("stage")
    if (!a || a === b) return ""
    const f = pc.taskFlow(app, r), i = f.findIndex((s) => s.id === a), j = f.findIndex((s) => s.id === b)
    return i >= 0 && j > i ? a : ""
  }
}
