/// <reference path="../pb_data/types.d.ts" />
// "On hold" tasks: a short reason and the day it was put on hold. Cleared by the tasks hook on a stage move or finish.
migrate((app) => {
  try {
    const t = app.findCollectionByNameOrId("tasks")
    if (!t.fields.getByName("hold_note")) t.fields.add(new TextField({ name: "hold_note", max: 200 }))
    if (!t.fields.getByName("hold_at")) t.fields.add(new TextField({ name: "hold_at", max: 10 }))
    app.save(t)
  } catch (err) { console.log("task hold migration failed: " + err) }
}, (app) => {})
