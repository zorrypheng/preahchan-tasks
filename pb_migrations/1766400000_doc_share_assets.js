/// <reference path="../pb_data/types.d.ts" />
// Shared descriptions: choose whether attachments and links are shared too (shared unless switched off). Errors are logged.
migrate((app) => {
  try {
    const c = app.findCollectionByNameOrId("tasks")
    let changed = false
    if (!c.fields.getByName("share_nofiles")) { c.fields.add(new BoolField({ name: "share_nofiles" })); changed = true }
    if (!c.fields.getByName("share_nolinks")) { c.fields.add(new BoolField({ name: "share_nolinks" })); changed = true }
    if (changed) app.save(c)
  } catch (err) { console.log("doc share assets migration failed: " + err) }
}, (app) => {})
