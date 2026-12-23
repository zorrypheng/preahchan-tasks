/// <reference path="../pb_data/types.d.ts" />
// The published post link: tasks.post_link, and a per-stage switch (statuses.needs_link) for stages a task
// can't leave without it. Turned on for the "Ready to post" stage; admins change it in Settings.
migrate((app) => {
  try {
    const tasks = app.findCollectionByNameOrId("tasks")
    if (!tasks.fields.getByName("post_link")) { tasks.fields.add(new TextField({ name: "post_link", max: 500 })); app.save(tasks) }
    const st = app.findCollectionByNameOrId("statuses")
    if (!st.fields.getByName("needs_link")) { st.fields.add(new BoolField({ name: "needs_link" })); app.save(st) }
    app.findRecordsByFilter("statuses", "id != ''", "sort", 200, 0).forEach((s) => {
      if (!s.getBool("done") && (/ready.{0,5}post/i.test(s.getString("name")) || s.getString("name_km").indexOf("សម្រាប់បង្ហោះ") >= 0)) { s.set("needs_link", true); app.saveNoValidate(s) }
    })
  } catch (err) { console.log("post link migration failed: " + err) }
}, (app) => {})
