/// <reference path="../pb_data/types.d.ts" />
// Faster syncing: comments and attachments get an "updated" time like tasks and work logs, so the app can ask
// only for what changed since its last load instead of downloading everything again after every change.
migrate((app) => {
  ;["comments", "attachments"].forEach((name) => {
    const c = app.findCollectionByNameOrId(name)
    if (!c.fields.getByName("updated")) {
      c.fields.add(new AutodateField({ name: "updated", onCreate: true, onUpdate: true }))
      app.save(c)
    }
    app.db().newQuery("UPDATE " + name + " SET updated = created WHERE updated = '' OR updated IS NULL").execute()
  })
}, (app) => {})
