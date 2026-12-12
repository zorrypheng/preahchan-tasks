// Proposals: the public link (/p.html#TOKEN), what the client sees, accept / question, view tracking and daily follow-ups.
// Only admin and manager use the proposals collection itself (API rules); the client only reaches these helpers through
// the /api/pc/prop/{token} routes in main.pb.js.
const pc = require(`${__hooks}/lib/pc.js`)

module.exports = {
  ED: ["admin", "manager"],
  isEd(auth) { return !!auth && auth.collection().name === "users" && this.ED.indexOf(auth.getString("role")) >= 0 },
  isUser(auth) { return !!auth && auth.collection().name === "users" },

  find(app, token) {
    if (!/^[A-Za-z0-9]{24,64}$/.test(String(token || ""))) return null
    try { return app.findFirstRecordByFilter("proposals", "token = {:t}", { t: token }) } catch (e) { return null }
  },
  json(r, f, def) { const o = pc.jsonOf(r, f); return o == null ? def : o },
  expired(r) {
    const v = r.getString("valid_until"), st = r.getString("status")
    return (st === "sent" || st === "viewed" || st === "expired") && !!v && v < pc.ict().date
  },
  addLog(r, ev, extra) {
    const l = this.json(r, "log", [])
    l.push(Object.assign({ ev: ev, at: pc.ict().stamp }, extra || {}))
    r.set("log", l.slice(-100))
  },
  // who hears about a proposal: its salesperson (or whoever made it); for an accept, every admin and manager too
  tell(app, r, ev, extra, all) {
    const ids = [r.getString("owner") || r.getString("by")]
    if (all) app.findRecordsByFilter("users", "active = true && (role = 'admin' || role = 'manager')", "", 50, 0).forEach((u) => ids.push(u.id))
    const data = Object.assign({ prop: r.id, ev: ev, client: r.getString("client_name") }, extra || {})
    ids.filter((x, i, a) => x && a.indexOf(x) === i).forEach((id) => { try { pc.notify(app, id, "prop", data) } catch (e) {} })
  },

  // What the client's page gets: the proposal's own copy of the blocks, never internal notes or the history
  publicData(app, r, preview) {
    const acc = this.json(r, "accept", null)
    return {
      number: r.getString("number"), title: r.getString("title"), client: r.getString("client_name"), contact: r.getString("contact"),
      type: r.getString("type"), date: r.getString("date"), valid: r.getString("valid_until"), months: r.getInt("months"),
      status: this.expired(r) ? "expired" : r.getString("status"), preview: !!preview,
      data: this.json(r, "data", {}), price: this.json(r, "price", {}),
      accepted: r.getString("status") === "accepted" && acc ? { name: acc.name || "", role: acc.role || "", pkg: acc.pkg || "", items: acc.items || [], at: r.getString("accepted_at") } : null,
      by: r.getString("owner") ? pc.userName(app, r.getString("owner")) : ""
    }
  },

  // A client (not an app user) opened the link
  viewed(app, r) {
    const now = pc.ict().stamp, st = $app.store(), key = "propview:" + r.id, ms = Date.now()
    r.set("views", r.getInt("views") + 1)
    r.set("last_view", now)
    const first = !r.getString("viewed_at")
    if (first) r.set("viewed_at", now)
    if (r.getString("status") === "sent") r.set("status", "viewed")
    // tell the salesperson on the first view, then at most every 12 hours
    let say = first
    if (!say && ms - (st.get(key) || 0) > 12 * 3600000) say = true
    if (say) { st.set(key, ms); this.addLog(r, "view", { n: r.getInt("views") }) }
    app.saveNoValidate(r)
    if (say) this.tell(app, r, first ? "view1" : "view", { n: r.getInt("views") })
  },

  // Stream an image that this proposal uses: "lib/<id>/<file>", "p/<file>" or "ref/<id>"
  image(e, r, f) {
    f = String(f || "")
    if (!/^(lib\/[a-z0-9]{15}\/[\w.\-]{1,200}|p\/[\w.\-]{1,200}|ref\/[a-z0-9]{15})$/.test(f)) throw new NotFoundError("Not found.")
    if (JSON.stringify(this.json(r, "data", {})).indexOf("\"" + f + "\"") < 0) throw new NotFoundError("Not found.")
    const parts = f.split("/")
    let rec, field, name
    try {
      if (parts[0] === "lib") { rec = e.app.findRecordById("prop_lib", parts[1]); field = "images"; name = parts[2] }
      else if (parts[0] === "p") { rec = r; field = "imgs"; name = parts[1] }
      else { rec = e.app.findRecordById("refs", parts[1]); field = "file"; name = rec.getString("file") }
    } catch (x) { throw new NotFoundError("Not found.") }
    if (!name || rec.getStringSlice(field).indexOf(name) < 0) throw new NotFoundError("Not found.")
    const fsys = e.app.newFilesystem()
    let rd = null
    try {
      rd = fsys.getFile(rec.baseFilesPath() + "/" + name)
      let ct = rd.contentType() || "application/octet-stream"
      if (!/^(image\/(png|jpe?g|webp|gif)|video\/(mp4|quicktime|webm))$/i.test(ct)) throw new NotFoundError("Not found.")
      e.response.header().set("Cache-Control", "private, max-age=86400")
      e.response.header().set("X-Content-Type-Options", "nosniff")
      return e.stream(200, ct, rd)
    } finally { try { if (rd) rd.close() } catch (x) {} try { fsys.close() } catch (x) {} }
  },

  // 09:00 Cambodia time: mark old links expired, and remind the salesperson to follow up
  daily(app) {
    const today = pc.ict().date
    app.findRecordsByFilter("proposals", "status = 'sent' || status = 'viewed'", "", 1000, 0).forEach((r) => {
      try {
        const v = r.getString("valid_until")
        if (v && v < today) { r.set("status", "expired"); this.addLog(r, "expired"); app.saveNoValidate(r); this.tell(app, r, "expired"); return }
        const log = this.json(r, "log", [])
        const since = (r.getString("last_view") || r.getString("sent_at") || "").slice(0, 10)
        if (!since || since > pc.addDays(today, -3)) return
        // one reminder per quiet stretch: skip if we already reminded after the last view / send
        if (log.some((l) => l.ev === "follow" && String(l.at).slice(0, 10) >= since)) return
        this.addLog(r, "follow")
        app.saveNoValidate(r)
        this.tell(app, r, r.getString("status") === "viewed" ? "follow" : "unopened", { day: since })
      } catch (e) { console.log("proposal daily " + r.id + ": " + e) }
    })
  }
}
