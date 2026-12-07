/// <reference path="../pb_data/types.d.ts" />
// "Hide from leaderboard" per person (set by admin). Admins start hidden. Errors are logged.
migrate((app) => {
  try {
    const c = app.findCollectionByNameOrId("users")
    let changed = false
    if (!c.fields.getByName("lb_hide")) { c.fields.add(new BoolField({ name: "lb_hide" })); changed = true }
    const r = c.updateRule || ""
    if (r.indexOf("lb_hide") < 0 && r.indexOf("id = @request.auth.id && ") >= 0) {
      c.updateRule = r.replace("id = @request.auth.id && ", "id = @request.auth.id && @request.body.lb_hide:isset = false && ")
      changed = true
    }
    if (changed) app.save(c)
    app.findRecordsByFilter("users", "role = 'admin' && lb_hide = false", "", 100, 0).forEach((u) => { u.set("lb_hide", true); app.saveNoValidate(u) })
  } catch (err) { console.log("leaderboard hide migration failed: " + err) }
}, (app) => {})
