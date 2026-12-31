/// <reference path="../../pb_data/types.d.ts" />
// Monthly report client links (see migration 1767980000). The client page is pb_public/r.html#TOKEN.
// The report is built by the app (src/monthly.js mrDoc); only the fields listed in clean() are kept and shown.
const pc = require(`${__hooks}/lib/pc.js`)
const str = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u0008\u000b-\u001f]/g, " ").trim().substring(0, n)
const list = (v, n) => (Array.isArray(v) ? v.slice(0, n) : [])
const row = (v, cols, n) => { const out = []; for (let i = 0; i < cols; i++) out.push(str(list(v, cols)[i], n)); return out }

module.exports = {
  isMgr(user) { const r = user.getString("role"); return r === "admin" || r === "manager" },
  clean(d) {
    d = d || {}
    return {
      title: str(d.title, 100), month: str(d.month, 60), prepared: str(d.prepared, 300), note: str(d.note, 1000),
      tiles: list(d.tiles, 4).map((x) => row(x, 2, 60)), empty: str(d.empty, 200),
      pkgTitle: str(d.pkgTitle, 100), pkg: list(d.pkg, 40).map((x) => row(x, 2, 200)),
      projTitle: str(d.projTitle, 100), proj: list(d.proj, 40).map((x) => row(x, 2, 200)), view: str(d.view, 60),
      sections: list(d.sections, 4).map((s) => ({ title: str((s || {}).title, 100), head: row((s || {}).head, 3, 60), rows: list((s || {}).rows, 300).map((x) => row(x, 3, 500)),
        info: list((s || {}).info, 300).map((x) => [str(list(x, 2)[0], 200),
          list(list(x, 2)[1], 4).map((l) => [str(list(l, 2)[0], 80), pc.cleanLink(str(list(l, 2)[1], 500))]).filter((l) => l[1])]) })),
      asOf: str(d.asOf, 200),
    }
  },
  // make the link of a client's month, or put a newer copy of the report on it (same address)
  share(app, user, body) {
    if (!this.isMgr(user)) throw new ForbiddenError(pc.t(pc.lang(user), "notYours"))
    const month = String(body.month || "")
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new BadRequestError("Pick a month.")
    let client; try { client = app.findRecordById("clients", String(body.client || "")) } catch (e) { throw new NotFoundError("Client not found.") }
    const data = this.clean(body.data)
    if (!data.title) throw new BadRequestError("The report is empty.")
    const old = app.findRecordsByFilter("monthly_links", "client = {:c} && month = {:m}", "", 1, 0, { c: client.id, m: month })
    const r = old.length ? old[0] : new Record(app.findCollectionByNameOrId("monthly_links"))
    if (!old.length) { r.set("client", client.id); r.set("month", month); r.set("token", pc.newToken()); r.set("views", 0) }
    r.set("lang", body.lang === "km" ? "km" : "en"); r.set("note", data.note); r.set("data", data)
    r.set("by", user.id); r.set("shared_at", pc.ict().stamp)
    app.save(r)
    return { id: r.id, token: r.getString("token") }
  },
  stop(app, user, id) {
    if (!this.isMgr(user)) throw new ForbiddenError(pc.t(pc.lang(user), "notYours"))
    let r; try { r = app.findRecordById("monthly_links", String(id || "")) } catch (e) { return { ok: true } }
    app.delete(r)
    return { ok: true }
  },
  find(app, token) {
    token = String(token || "")
    if (!/^[A-Za-z0-9]{24,64}$/.test(token)) return null
    const r = app.findRecordsByFilter("monthly_links", "token = {:t}", "", 1, 0, { t: token })
    return r.length ? r[0] : null
  },
  viewed(app, r) {
    r.set("views", r.getInt("views") + 1); r.set("viewed_at", pc.ict().stamp); app.saveNoValidate(r)
  },
}
