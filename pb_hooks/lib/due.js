/// <reference path="../../pb_data/types.d.ts" />
// Due date changes. A later date always needs a reason; when approval is on (the default) people who are not a
// boss of the task only ask, and a boss approves or rejects (app or Telegram). Everything is kept in tasks.due_log.
const pc = require(`${__hooks}/lib/pc.js`)

const REASONS = ["client", "files", "shoot", "work", "other"]

module.exports = {
  approvalOn(app) { const v = pc.getSetting(app, "due_approval"); return !(v && v.on === false) },
  setApproval(app, user, on) {
    if (user.getString("role") !== "admin") throw new ForbiddenError("Only an admin can change this.")
    pc.setSetting(app, "due_approval", { on: !!on })
    return { approval: !!on }
  },
  // admin, manager, assistant manager, or a supervisor of the person doing the task
  isBoss(app, user, task) {
    const role = user.getString("role")
    if (role === "admin" || role === "manager" || role === "assistant") return true
    if (role !== "supervisor") return false
    try { return app.findRecordById("users", task.getString("assignee")).getStringSlice("supervisors").indexOf(user.id) >= 0 } catch (e) { return false }
  },
  logOf(task) { const v = pc.jsonOf(task, "due_log"); return Array.isArray(v) ? v : [] },
  reqOf(task) { const v = pc.jsonOf(task, "due_req"); return v && v.id ? v : null },
  // add one line to the history; `who` is the person doing the task at that moment
  addLog(task, entry) {
    const log = this.logOf(task)
    log.push(Object.assign({ who: task.getString("assignee"), at: pc.ict().stamp }, entry))
    task.set("due_log", log.slice(-100))
  },
  // the notice says what it was about, so it stays right after the request is gone
  info(task, x, by) { return { task: task.id, by: by, from: x.from, to: x.to, reason: x.reason, note: String(x.note || "").substring(0, 300), req: x.id || "" } },
  tell(app, ids, kind, data) { ids.forEach((id) => { if (id && id !== data.by) { try { pc.notify(app, id, kind, data) } catch (e) { console.log("due notice: " + e) } } }) },

  // Change a date, or ask for a later one. body: { due, reason, note }
  set(app, user, task, body) {
    const lang = pc.lang(user)
    if (task.getString("status") === "done") throw new BadRequestError(pc.t(lang, "dueDoneTask"))
    const boss = this.isBoss(app, user, task)
    const mine = task.getString("assignee") === user.id || task.getStringSlice("helpers").indexOf(user.id) >= 0 || task.getString("creator") === user.id
    if (!boss && !mine) throw new ForbiddenError(pc.t(lang, "notYours"))
    const to = String(body.due || ""), from = task.getString("due").substring(0, 10)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(to) || to === from) throw new BadRequestError(pc.t(lang, "duePick"))
    const later = !!from && to > from
    if (later && to < pc.ict().date) throw new BadRequestError(pc.t(lang, "duePast"))
    const reason = REASONS.indexOf(String(body.reason)) >= 0 ? String(body.reason) : ""
    const note = String(body.note || "").trim().substring(0, 500)
    if (later && (!reason || !note)) throw new BadRequestError(pc.t(lang, "dueWhy"))
    const x = { from: from, to: to, reason: later ? reason : "", note: note, by: user.id }

    if (later && !boss && this.approvalOn(app)) {
      const open = this.reqOf(task)
      if (open && open.by !== user.id) throw new BadRequestError(pc.t(lang, "dueWaiting"))
      x.id = $security.randomString(8); x.at = pc.ict().stamp
      task.set("due_req", x)
      app.save(task)
      this.tell(app, pc.delApprovers(app, task, user.id), "duereq", this.info(task, x, user.id))
      return { waiting: true }
    }
    this.addLog(task, Object.assign({}, x, boss ? { ok: user.id } : {}))
    task.set("due", to); task.set("due_req", null)
    app.save(task)
    if (later) {
      if (boss) this.tell(app, [task.getString("assignee")], "dueset", this.info(task, x, user.id))
      else this.tell(app, pc.delApprovers(app, task, user.id), "duechanged", this.info(task, x, user.id))
    }
    return { waiting: false }
  },

  // A boss answers a request; `reqId` makes sure it is still the request they saw
  decide(app, user, task, reqId, yes) {
    const lang = pc.lang(user), r = this.reqOf(task)
    if (!r || r.id !== String(reqId || "") || task.getString("status") === "done") throw new BadRequestError(pc.t(lang, "delGone"))
    if (!this.isBoss(app, user, task)) throw new ForbiddenError(pc.t(lang, "notAllowed"))
    const x = { from: task.getString("due").substring(0, 10), to: r.to, reason: r.reason, note: r.note, by: r.by, id: r.id }
    const entry = Object.assign({}, x, { ok: user.id, asked: r.at }, yes ? {} : { no: true })
    delete entry.id
    this.addLog(task, entry)
    if (yes) task.set("due", r.to)
    task.set("due_req", null)
    app.save(task)
    this.tell(app, [r.by], yes ? "dueok" : "dueno", this.info(task, x, user.id))
    return { approved: !!yes, to: r.to }
  },

  cancel(app, user, task) {
    const r = this.reqOf(task)
    if (!r || r.by !== user.id) throw new BadRequestError(pc.t(pc.lang(user), "delGone"))
    task.set("due_req", null)
    app.save(task)
    return {}
  },

  // A user saving the task directly (runs inside the update request hook, before the save)
  checkUpdate(app, record, user) {
    const o = record.original()
    ;["due_log", "due_req"].forEach((f) => {
      if (String(record.get(f)) !== String(o.get(f))) throw new ForbiddenError("Use the Change date button.")
    })
    const from = o.getString("due").substring(0, 10), to = record.getString("due").substring(0, 10)
    if (!from || from === to) return
    // a later date (or clearing it) only through POST /api/pc/due, with a reason
    if (!to || to > from) throw new ForbiddenError(pc.t(pc.lang(user), "dueUseButton"))
    this.addLog(record, { from: from, to: to, reason: "", note: "", by: user.id })
    record.set("due_req", null)
  },
}
