/// <reference path="../../pb_data/types.d.ts" />
// Client approval links (see migration 1767500000). The client page is pb_public/a.html#TOKEN.
const pc = require(`${__hooks}/lib/pc.js`)
const str = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u0008\u000b-\u001f]/g, " ").trim().substring(0, n)

module.exports = {
  find(app, token) {
    token = String(token || "")
    if (!/^[A-Za-z0-9]{24,64}$/.test(token)) return null
    const r = app.findRecordsByFilter("approvals", "token = {:t}", "", 1, 0, { t: token })
    return r.length ? r[0] : null
  },
  // who may send a link: the same people who may finish the stage
  mayAct(app, user, task) {
    const role = user.getString("role"), worker = task.getString("assignee")
    if (worker === user.id || task.getStringSlice("helpers").indexOf(user.id) >= 0 || role === "admin" || role === "manager" || role === "assistant") return true
    if (role === "supervisor") { try { return app.findRecordById("users", worker).getStringSlice("supervisors").indexOf(user.id) >= 0 } catch (e) {} }
    return false
  },
  curStage(app, task) { return pc.taskFlow(app, task).find((s) => s.id === task.getString("stage")) || null },
  // a new link for the review stage the task is on; earlier open links of the task stop working
  create(app, user, task, body) {
    const lang = pc.lang(user)
    if (!this.mayAct(app, user, task)) throw new ForbiddenError(pc.t(lang, "notYours"))
    const cur = this.curStage(app, task)
    if (!cur || !cur.getBool("review") || task.getString("status") === "done") throw new BadRequestError(pc.t(lang, "revNotReview"))
    const ids = (Array.isArray(body.items) ? body.items : []).map(String).filter((x, i, a) => /^[a-z0-9]{15}$/.test(x) && a.indexOf(x) === i).slice(0, 30)
    ids.forEach((id) => { let a; try { a = app.findRecordById("attachments", id) } catch (e) { throw new BadRequestError("A file is no longer on the task.") } if (a.getString("task") !== task.id) throw new BadRequestError("A file is not on this task.") })
    const msg = str(body.msg, 2000)
    if (!ids.length && !msg) throw new BadRequestError(pc.t(lang, "apNeed"))
    this.closeOpen(app, task.id)
    const r = new Record(app.findCollectionByNameOrId("approvals"))
    r.set("task", task.id); r.set("token", pc.newToken()); r.set("stage", cur.id); r.set("items", ids); r.set("msg", msg)
    r.set("by", user.id); r.set("status", "open"); r.set("views", 0)
    app.save(r)
    return { id: r.id, token: r.getString("token") }
  },
  closeOpen(app, taskId) {
    app.findRecordsByFilter("approvals", "task = {:t} && status = 'open'", "", 50, 0, { t: taskId }).forEach((x) => { x.set("status", "closed"); app.saveNoValidate(x) })
  },
  close(app, user, id) {
    let r; try { r = app.findRecordById("approvals", String(id || "")) } catch (e) { throw new NotFoundError("Not found.") }
    const task = app.findRecordById("tasks", r.getString("task"))
    if (!this.mayAct(app, user, task) && r.getString("by") !== user.id) throw new ForbiddenError(pc.t(pc.lang(user), "notYours"))
    if (r.getString("status") === "open") { r.set("status", "closed"); app.saveNoValidate(r) }
    return { status: r.getString("status") }
  },
  // still waiting for the client: open, and the task is still on that stage
  live(app, r) {
    if (r.getString("status") !== "open") return false
    try { const k = app.findRecordById("tasks", r.getString("task")); return k.getString("stage") === r.getString("stage") && k.getString("status") !== "done" } catch (e) { return false }
  },
  publicData(app, r) {
    const task = app.findRecordById("tasks", r.getString("task"))
    let client = ""; try { if (task.getString("client")) client = app.findRecordById("clients", task.getString("client")).getString("name") } catch (e) {}
    const ids = pc.jsonOf(r, "items") || []
    const items = []
    ids.forEach((id) => {
      let a; try { a = app.findRecordById("attachments", id) } catch (e) { return }
      if (a.getString("task") !== task.id) return
      const kind = a.getString("kind")
      if (kind === "link") { const u = a.getString("url"); if (/^https?:\/\//i.test(u)) items.push({ id: a.id, kind: kind, url: u, name: a.getString("preview_title") || a.getString("name") || u, site: a.getString("preview_site"), img: !!a.getString("preview_image") }) }
      else if (a.getString("file")) items.push({ id: a.id, kind: kind, name: a.getString("name") || a.getString("file"), size: a.getFloat("size") })
    })
    let n = 0; try { n = app.findRecordsByFilter("revisions", "task = {:t}", "", 500, 0, { t: task.id }).length } catch (e) {}
    const st = r.getString("status")
    return { title: task.getString("title"), client: client, msg: r.getString("msg"), items: items, round: n, by: pc.userName(app, r.getString("by")),
      rating: r.getInt("rating"), canRate: this.canRate(r),
      status: st === "open" && !this.live(app, r) ? "closed" : st, name: r.getString("name"), comment: r.getString("comment"), answered: r.getString("answered_at") }
  },
  viewed(app, r) {
    const first = !r.getInt("views")
    r.set("views", r.getInt("views") + 1); r.set("viewed_at", pc.ict().stamp); app.saveNoValidate(r)
    if (first) { try { pc.notify(app, r.getString("by"), "ap", { ev: "view", task: r.getString("task") }) } catch (e) {} }
  },
  // stream one chosen file of the link (a link's stored preview picture with ?p=1)
  file(e, r, id) {
    const ids = pc.jsonOf(r, "items") || []
    if (ids.indexOf(String(id)) < 0) throw new NotFoundError("Not found.")
    let a; try { a = e.app.findRecordById("attachments", String(id)) } catch (x) { throw new NotFoundError("Not found.") }
    if (a.getString("task") !== r.getString("task")) throw new NotFoundError("Not found.")
    const q = e.request.url.query(), field = a.getString("kind") === "link" ? "preview_image" : "file", fname = a.getString(field)
    if (!fname) throw new NotFoundError("Not found.")
    const fsys = e.app.newFilesystem()
    let rd = null
    try {
      rd = fsys.getFile(a.baseFilesPath() + "/" + fname)
      const nice = String(a.getString("name") || fname).replace(/["\r\n\\]/g, "").substring(0, 150)
      e.response.header().set("Content-Disposition", (q.get("dl") ? "attachment" : "inline") + "; filename=\"" + nice.replace(/[^\x20-\x7e]/g, "_") + "\"; filename*=UTF-8''" + encodeURIComponent(nice))
      e.response.header().set("Cache-Control", "private, max-age=3600")
      e.response.header().set("X-Content-Type-Options", "nosniff")
      let ct = rd.contentType() || "application/octet-stream"
      if (!/^(image\/(png|jpe?g|webp|gif|avif)|video\/|application\/pdf$|audio\/)/i.test(ct)) { ct = "application/octet-stream"; e.response.header().set("Content-Disposition", "attachment; filename=\"" + nice.replace(/[^\x20-\x7e]/g, "_") + "\"") }
      return e.stream(200, ct, rd)
    } finally { try { if (rd) rd.close() } catch (x) {} try { fsys.close() } catch (x) {} }
  },
  // one rating per approved link, for 30 days after the approval
  canRate(r) {
    if (r.getString("status") !== "approved" || r.getInt("rating")) return false
    const t = new Date(r.getString("answered_at").substring(0, 10) + "T00:00:00Z").getTime()
    const now = new Date(pc.ict().stamp.substring(0, 10) + "T00:00:00Z").getTime()
    return !isNaN(t) && now - t <= 30 * 86400000
  },
  // the client's stars (1-5) and comment. The sender, the task's creator and everyone who logged work on the
  // task hear about it; 3 stars or less also goes to admins and managers.
  rate(app, r, body) {
    if (!this.canRate(r)) throw new BadRequestError("This work has already been rated, or the time for rating has passed. Thank you!")
    const n = Number(body.rating)
    if (!Number.isInteger(n) || n < 1 || n > 5) throw new BadRequestError("Please choose 1 to 5 stars.")
    const note = str(body.note, 1000)
    r.set("rating", n); r.set("rating_note", note); r.set("rated_at", pc.ict().stamp); app.saveNoValidate(r)
    const task = app.findRecordById("tasks", r.getString("task"))
    let ids = [r.getString("by"), task.getString("creator")]
    try { app.findRecordsByFilter("work_logs", "task = {:t}", "", 500, 0, { t: task.id }).forEach((l) => ids.push(l.getString("user"))) } catch (e) {}
    if (n <= 3) { try { app.findRecordsByFilter("users", "active = true && (role = 'admin' || role = 'manager')", "", 100, 0).forEach((u) => ids.push(u.id)) } catch (e) {} }
    const stars = "★".repeat(n) + "☆".repeat(5 - n)
    this.tell(app, r, task, "rate", { comment: (stars + " " + n + "/5" + (note ? " · " + note : "")).substring(0, 300) }, ids)
    return { rating: n }
  },
  // the people who hear the answer: the person on the stage, the one who sent the link, the task's creator
  tell(app, r, task, ev, extra, who) {
    const ids = (who || [task.getString("assignee"), r.getString("by"), task.getString("creator")]).filter((x, i, a) => x && a.indexOf(x) === i)
    const d = Object.assign({ ev: ev, task: task.id, name: r.getString("name"), comment: r.getString("comment").substring(0, 300) }, extra || {})
    ids.forEach((id) => { try { pc.notify(app, id, "ap", d) } catch (e) {} })
  },
  // the client answers: approve (finish the review stage) or changes (a revision round)
  answer(app, r, body, files) {
    if (!this.live(app, r)) throw new BadRequestError("This link has already been answered or replaced. Please ask us for the latest link.")
    const act = String(body.action || "")
    if (act !== "approve" && act !== "changes") throw new BadRequestError("Please choose Approve or Request changes.")
    const ok = act === "approve"
    const name = str(body.name, 100), comment = str(body.comment, 4000)
    if (!name) throw new BadRequestError("Please type your name.")
    if (!ok && !comment) throw new BadRequestError("Please write what you would like us to change.")
    const task = app.findRecordById("tasks", r.getString("task"))
    const by = app.findRecordById("users", r.getString("by"))
    const before = [task.getString("assignee"), r.getString("by"), task.getString("creator")]
    r.set("status", ok ? "approved" : "changes"); r.set("name", name); r.set("comment", comment); r.set("answered_at", pc.ict().stamp)
    if (!ok && files && files.length) r.set("files", files.slice(0, 6))
    app.save(r)
    let result = "", failed = ""
    pc.setActor(by.id)
    try {
      if (ok) {
        const res = pc.finishStage(app, by, task, { note: ("Approved by the client (" + name + ")" + (comment ? ": " + comment : "")).substring(0, 300), client: true })
        result = "finished:" + res.stage
      } else {
        const flow = pc.taskFlow(app, task).filter((s) => !s.getBool("done")), ci = flow.findIndex((s) => s.id === task.getString("stage"))
        if (ci < 1) throw new Error("no earlier stage")
        const res = require(`${__hooks}/lib/rev.js`).revise(app, by, task, { note: (name + ": " + comment).substring(0, 4000), reason: "client", to_stage: flow[ci - 1].id, files: files ? files.slice(0, 6) : [] })
        r.set("rev", res.id); result = "rev:" + res.n
      }
    } catch (err) { failed = String(err && err.message || err).substring(0, 200); console.log("client approval action: " + failed) }
    finally { pc.setActor("") }
    r.set("result", failed ? "failed: " + failed : result); app.saveNoValidate(r)
    this.tell(app, r, task, ok ? "ok" : "changes", { failed: failed ? 1 : 0 }, before)
    return { status: r.getString("status") }
  },
}
